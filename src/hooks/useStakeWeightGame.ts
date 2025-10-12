'use client'

import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { STAKE_WEIGHT_ABI, WCT_ABI } from '@/abis/stakeWeightABI'
import { useState, useEffect } from 'react'
import { type Address } from 'viem'

const STAKE_WEIGHT_ADDRESS = '0x521B4C065Bbdbe3E20B3727340730936912DfA46'
const WCT_ADDRESS = '0xeF4461891DfB3AC8572cCf7C794664A8DD927945'

export function useStakeWeightGame() {
    const { address, isConnected, chain } = useAccount()
    const { writeContractAsync } = useWriteContract()
    const queryClient = useQueryClient()

    // Estado para power animado
    const [animatedPower, setAnimatedPower] = useState(0n)

    // Ler lock do usuário
    const {
        data: userLock,
        refetch: refetchLock,
        isLoading: isLoadingLock
    } = useReadContract({
        address: STAKE_WEIGHT_ADDRESS,
        abi: STAKE_WEIGHT_ABI,
        functionName: 'locks',
        args: address ? [address] : undefined,
        query: {
            enabled: isConnected && !!address,
            refetchInterval: 30000, // Atualizar a cada 30 segundos
        }
    })

    // Ler balance do usuário no StakeWeight
    const {
        data: userBalance,
        refetch: refetchBalance,
        isLoading: isLoadingBalance
    } = useReadContract({
        address: STAKE_WEIGHT_ADDRESS,
        abi: STAKE_WEIGHT_ABI,
        functionName: 'balanceOf',
        args: address ? [address] : undefined,
        query: {
            enabled: isConnected && !!address,
            refetchInterval: 30000,
        }
    })

    // Ler balance do token WCT
    const {
        data: wctBalance,
        refetch: refetchWctBalance,
        isLoading: isLoadingWctBalance
    } = useReadContract({
        address: WCT_ADDRESS,
        abi: WCT_ABI,
        functionName: 'balanceOf',
        args: address ? [address] : undefined,
        query: {
            enabled: isConnected && !!address,
            refetchInterval: 30000,
        }
    })

    // Ler allowance do WCT para StakeWeight
    const {
        data: allowance,
        refetch: refetchAllowance
    } = useReadContract({
        address: WCT_ADDRESS,
        abi: WCT_ABI,
        functionName: 'allowance',
        args: address ? [address, STAKE_WEIGHT_ADDRESS] : undefined,
        query: {
            enabled: isConnected && !!address,
        }
    })

    // Ler supply total
    const {
        data: totalSupply,
        isLoading: isLoadingTotalSupply
    } = useReadContract({
        address: STAKE_WEIGHT_ADDRESS,
        abi: STAKE_WEIGHT_ABI,
        functionName: 'totalSupply',
    })

    // Ler max lock duration
    const {
        data: maxLock,
        isLoading: isLoadingMaxLock
    } = useReadContract({
        address: STAKE_WEIGHT_ADDRESS,
        abi: STAKE_WEIGHT_ABI,
        functionName: 'maxLock',
    })

    // Animação do power
    useEffect(() => {
        if (userBalance !== undefined) {
            const timer = setTimeout(() => {
                setAnimatedPower(userBalance || 0n)
            }, 500)
            return () => clearTimeout(timer)
        }
    }, [userBalance])

    // Mutation para aprovar tokens
    const approveTokens = useMutation({
        mutationFn: async (amount: bigint) => {
            const hash = await writeContractAsync({
                address: WCT_ADDRESS,
                abi: WCT_ABI,
                functionName: 'approve',
                args: [STAKE_WEIGHT_ADDRESS, amount],
            })
            return hash
        },
        onSuccess: (hash) => {
            // Aguardar confirmação e atualizar allowance
            setTimeout(() => {
                refetchAllowance()
            }, 2000)
        }
    })

    // Mutation para criar lock
    const createLock = useMutation({
        mutationFn: async ({ amount, unlockTime }: { amount: bigint; unlockTime: number }) => {
            // Verificar se precisa aprovar
            const currentAllowance = allowance || 0n
            if (currentAllowance < amount) {
                const approveHash = await approveTokens.mutateAsync(amount)
                // Aguardar aprovação ser minerada
                await new Promise(resolve => setTimeout(resolve, 3000))
            }

            // Criar o lock
            const hash = await writeContractAsync({
                address: STAKE_WEIGHT_ADDRESS,
                abi: STAKE_WEIGHT_ABI,
                functionName: 'createLock',
                args: [amount, BigInt(unlockTime)],
            })

            return hash
        },
        onSuccess: (hash) => {
            // Invalidar queries para atualizar dados
            queryClient.invalidateQueries({ queryKey: ['readContract'] })
            setTimeout(() => {
                refetchLock()
                refetchBalance()
                refetchWctBalance()
                refetchAllowance()
            }, 5000)
        },
        onError: (error) => {
            console.error('Error creating lock:', error)
        }
    })

    // Mutation para aumentar amount do lock
    const increaseLockAmount = useMutation({
        mutationFn: async (amount: bigint) => {
            // Verificar se precisa aprovar
            const currentAllowance = allowance || 0n
            if (currentAllowance < amount) {
                const approveHash = await approveTokens.mutateAsync(amount)
                await new Promise(resolve => setTimeout(resolve, 3000))
            }

            const hash = await writeContractAsync({
                address: STAKE_WEIGHT_ADDRESS,
                abi: STAKE_WEIGHT_ABI,
                functionName: 'increaseLockAmount',
                args: [amount],
            })

            return hash
        },
        onSuccess: (hash) => {
            queryClient.invalidateQueries({ queryKey: ['readContract'] })
            setTimeout(() => {
                refetchLock()
                refetchBalance()
                refetchWctBalance()
                refetchAllowance()
            }, 5000)
        },
        onError: (error) => {
            console.error('Error increasing lock amount:', error)
        }
    })

    // Mutation para aumentar tempo do lock
    const increaseUnlockTime = useMutation({
        mutationFn: async (unlockTime: number) => {
            const hash = await writeContractAsync({
                address: STAKE_WEIGHT_ADDRESS,
                abi: STAKE_WEIGHT_ABI,
                functionName: 'increaseUnlockTime',
                args: [BigInt(unlockTime)],
            })

            return hash
        },
        onSuccess: (hash) => {
            queryClient.invalidateQueries({ queryKey: ['readContract'] })
            setTimeout(() => {
                refetchLock()
                refetchBalance()
            }, 5000)
        },
        onError: (error) => {
            console.error('Error increasing unlock time:', error)
        }
    })

    // Mutation para withdraw
    const withdrawAll = useMutation({
        mutationFn: async () => {
            const hash = await writeContractAsync({
                address: STAKE_WEIGHT_ADDRESS,
                abi: STAKE_WEIGHT_ABI,
                functionName: 'withdrawAll',
                args: [],
            })

            return hash
        },
        onSuccess: (hash) => {
            queryClient.invalidateQueries({ queryKey: ['readContract'] })
            setTimeout(() => {
                refetchLock()
                refetchBalance()
                refetchWctBalance()
            }, 5000)
        },
        onError: (error) => {
            console.error('Error withdrawing:', error)
        }
    })

    // Mutation para depositar para outro endereço
    const depositFor = useMutation({
        mutationFn: async ({ forAddress, amount }: { forAddress: Address; amount: bigint }) => {
            // Verificar se precisa aprovar
            const currentAllowance = allowance || 0n
            if (currentAllowance < amount) {
                const approveHash = await approveTokens.mutateAsync(amount)
                await new Promise(resolve => setTimeout(resolve, 3000))
            }

            const hash = await writeContractAsync({
                address: STAKE_WEIGHT_ADDRESS,
                abi: STAKE_WEIGHT_ABI,
                functionName: 'depositFor',
                args: [forAddress, amount],
            })

            return hash
        },
        onSuccess: (hash) => {
            queryClient.invalidateQueries({ queryKey: ['readContract'] })
            setTimeout(() => {
                refetchLock()
                refetchBalance()
                refetchWctBalance()
                refetchAllowance()
            }, 5000)
        }
    })

    // Calcular nível baseado no power
    const calculateLevel = (power: bigint) => {
        const powerNum = Number(power) / 1e18
        return Math.min(Math.floor(powerNum / 1000) + 1, 10)
    }

    // Calcular progresso para próximo nível
    const calculateLevelProgress = (power: bigint) => {
        const powerNum = Number(power) / 1e18
        const currentLevel = calculateLevel(power)
        const currentLevelMin = (currentLevel - 1) * 1000
        const nextLevelMin = currentLevel * 1000
        const progress = ((powerNum - currentLevelMin) / (nextLevelMin - currentLevelMin)) * 100
        return Math.min(Math.max(progress, 0), 100)
    }

    // Verificar se o lock está ativo
    const isLockActive = userLock && Number(userLock.amount) > 0 && Number(userLock.end) > Math.floor(Date.now() / 1000)

    // Verificar se o lock expirou
    const isLockExpired = userLock && Number(userLock.amount) > 0 && Number(userLock.end) <= Math.floor(Date.now() / 1000)

    // Calcular tempo restante do lock
    const getTimeRemaining = () => {
        if (!userLock || Number(userLock.end) === 0) return 0
        const now = Math.floor(Date.now() / 1000)
        return Math.max(0, Number(userLock.end) - now)
    }

    // Formatar tempo restante
    const formatTimeRemaining = () => {
        const seconds = getTimeRemaining()
        if (seconds === 0) return 'Expirado'

        const days = Math.floor(seconds / (24 * 60 * 60))
        const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60))

        if (days > 0) {
            return `${days}d ${hours}h`
        } else {
            const minutes = Math.floor((seconds % (60 * 60)) / 60)
            return `${hours}h ${minutes}m`
        }
    }

    // Calcular share do usuário no supply total
    const calculateUserShare = () => {
        if (!userBalance || !totalSupply || totalSupply === 0n) return 0
        const userPower = Number(userBalance)
        const totalPower = Number(totalSupply)
        return (userPower / totalPower) * 100
    }

    return {
        // Dados
        userLock,
        userBalance: animatedPower,
        wctBalance,
        totalSupply,
        maxLock,
        allowance,

        // Estados de loading
        isLoading: isLoadingLock || isLoadingBalance || isLoadingWctBalance,
        isLoadingLock,
        isLoadingBalance,
        isLoadingWctBalance,
        isLoadingTotalSupply,
        isLoadingMaxLock,

        // Mutations
        createLock,
        increaseLockAmount,
        increaseUnlockTime,
        withdrawAll,
        depositFor,
        approveTokens,

        // Utilitários
        calculateLevel,
        calculateLevelProgress,
        calculateUserShare,
        formatTimeRemaining,
        getTimeRemaining,
        isLockActive,
        isLockExpired,

        // Refetch functions
        refetchLock,
        refetchBalance,
        refetchWctBalance,
        refetchAllowance,

        // Estados
        isConnected,
        address,
        chain,

        // Constantes
        STAKE_WEIGHT_ADDRESS,
        WCT_ADDRESS
    }
}