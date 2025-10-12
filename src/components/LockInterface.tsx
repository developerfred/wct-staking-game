'use client'

import { useState, useEffect } from 'react'
import { useStakeWeightGame } from '@/hooks/useStakeWeightGame'

export function LockInterface() {
    const {
        userLock,
        wctBalance,
        createLock,
        increaseLockAmount,
        increaseUnlockTime,
        withdrawAll,
        isLockActive,
        isLockExpired,
        formatTimeRemaining
    } = useStakeWeightGame()

    const [amount, setAmount] = useState('')
    const [lockTime, setLockTime] = useState('4')
    const [activeTab, setActiveTab] = useState<'create' | 'manage'>('create')

    const lockDurations = [
        { weeks: 4, bonus: '1.0x', label: '1 Mês' },
        { weeks: 13, bonus: '1.5x', label: '3 Meses' },
        { weeks: 26, bonus: '2.0x', label: '6 Meses' },
        { weeks: 52, bonus: '3.0x', label: '1 Ano' },
        { weeks: 104, bonus: '4.0x', label: '2 Anos' },
    ]

    const availableWCT = wctBalance ? Number(wctBalance) / 1e18 : 0
    const lockedAmount = userLock ? Number(userLock.amount) / 1e18 : 0
    const lockEnd = userLock && userLock.end > 0 ? new Date(Number(userLock.end) * 1000) : null

    useEffect(() => {
        if (isLockActive && activeTab === 'create') {
            setActiveTab('manage')
        }
    }, [isLockActive, activeTab])

    const calculateUnlockTime = (weeks: number) => {
        const now = Math.floor(Date.now() / 1000)
        return now + (weeks * 7 * 24 * 60 * 60)
    }

    const handleCreateLock = async () => {
        if (!amount || parseFloat(amount) <= 0) return

        const amountWei = BigInt(parseFloat(amount) * 1e18)
        const unlockTimestamp = calculateUnlockTime(parseInt(lockTime))

        try {
            await createLock.mutateAsync({ amount: amountWei, unlockTime: unlockTimestamp })
            setAmount('')
        } catch (error) {
            console.error('Error creating lock:', error)
        }
    }

    const handleIncreaseAmount = async () => {
        if (!amount || parseFloat(amount) <= 0) return

        const amountWei = BigInt(parseFloat(amount) * 1e18)

        try {
            await increaseLockAmount.mutateAsync(amountWei)
            setAmount('')
        } catch (error) {
            console.error('Error increasing amount:', error)
        }
    }

    const handleIncreaseTime = async () => {
        const unlockTimestamp = calculateUnlockTime(parseInt(lockTime))

        try {
            await increaseUnlockTime.mutateAsync(unlockTimestamp)
        } catch (error) {
            console.error('Error increasing time:', error)
        }
    }

    const handleWithdraw = async () => {
        try {
            await withdrawAll.mutateAsync()
        } catch (error) {
            console.error('Error withdrawing:', error)
        }
    }

    return (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">

            {/* Header */}
            <div className="border-b border-white/10 px-6 py-4">
                <h2 className="text-xl font-bold text-white font-mono">LOCK MANAGEMENT</h2>
                <p className="text-white/60 text-sm">Manage your WCT token locks</p>
            </div>

            <div className="p-6">
                {/* Balance Card */}
                <div className="bg-white/5 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="text-white font-semibold">WCT Disponível</div>
                            <div className="text-white/60 text-sm">Saldo disponível para lock</div>
                        </div>
                        <div className="text-2xl font-bold text-cyan-400">
                            {availableWCT.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} WCT
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-white/5 rounded-lg p-1 mb-6">
                    <button
                        className={`flex-1 py-3 px-4 rounded-md text-center font-semibold transition-all ${activeTab === 'create'
                                ? 'bg-cyan-500 text-white shadow-lg'
                                : 'text-white/60 hover:text-white'
                            }`}
                        onClick={() => setActiveTab('create')}
                    >
                        Criar Lock
                    </button>
                    <button
                        className={`flex-1 py-3 px-4 rounded-md text-center font-semibold transition-all ${activeTab === 'manage'
                                ? 'bg-cyan-500 text-white shadow-lg'
                                : 'text-white/60 hover:text-white'
                            }`}
                        onClick={() => setActiveTab('manage')}
                    >
                        Gerenciar Lock
                    </button>
                </div>

                {activeTab === 'create' ? (
                    /* Create Lock Form */
                    <div className="space-y-6">
                        <div>
                            <label className="block text-white font-semibold mb-3">Quantidade para Lock</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0.0"
                                    step="0.1"
                                    min="0"
                                    max={availableWCT}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none"
                                />
                                <button
                                    onClick={() => setAmount(availableWCT.toString())}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-cyan-500 text-white text-sm rounded hover:bg-cyan-600"
                                >
                                    MAX
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-white font-semibold mb-3">Duração do Lock</label>
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                                {lockDurations.map((duration) => (
                                    <button
                                        key={duration.weeks}
                                        className={`p-4 rounded-lg border transition-all ${lockTime === duration.weeks.toString()
                                                ? 'border-cyan-500 bg-cyan-500/20 text-white'
                                                : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20'
                                            }`}
                                        onClick={() => setLockTime(duration.weeks.toString())}
                                    >
                                        <div className="font-semibold">{duration.label}</div>
                                        <div className="text-sm opacity-80">{duration.bonus}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleCreateLock}
                            disabled={!amount || parseFloat(amount) <= 0 || createLock.isPending}
                            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {createLock.isPending ? 'Criando Lock...' : 'Criar Lock'}
                        </button>
                    </div>
                ) : (
                    /* Manage Lock */
                    <div className="space-y-6">
                        {isLockActive ? (
                            <>
                                {/* Active Lock Info */}
                                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                                    <h3 className="text-green-400 font-semibold mb-3">Lock Ativo</h3>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <div className="text-white/60">Quantidade Travada</div>
                                            <div className="text-white font-semibold">{lockedAmount.toFixed(2)} WCT</div>
                                        </div>
                                        <div>
                                            <div className="text-white/60">Tempo Restante</div>
                                            <div className="text-white font-semibold">{formatTimeRemaining()}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Increase Amount */}
                                <div>
                                    <label className="block text-white font-semibold mb-2">Adicionar WCT</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            placeholder="0.0"
                                            className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
                                        />
                                        <button
                                            onClick={handleIncreaseAmount}
                                            disabled={!amount || parseFloat(amount) <= 0}
                                            className="px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 disabled:opacity-50"
                                        >
                                            Adicionar
                                        </button>
                                    </div>
                                </div>

                                {/* Increase Time */}
                                <div>
                                    <label className="block text-white font-semibold mb-2">Estender Duração</label>
                                    <div className="flex gap-2">
                                        <select
                                            value={lockTime}
                                            onChange={(e) => setLockTime(e.target.value)}
                                            className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
                                        >
                                            {lockDurations.map((duration) => (
                                                <option key={duration.weeks} value={duration.weeks}>
                                                    {duration.label} ({duration.bonus})
                                                </option>
                                            ))}
                                        </select>
                                        <button
                                            onClick={handleIncreaseTime}
                                            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                                        >
                                            Estender
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : isLockExpired ? (
                            /* Expired Lock */
                            <div className="text-center py-8">
                                <div className="text-yellow-400 text-lg font-semibold mb-2">Lock Expirado</div>
                                <p className="text-white/60 mb-4">Você pode sacar seus tokens</p>
                                <button
                                    onClick={handleWithdraw}
                                    className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
                                >
                                    Sacar WCT
                                </button>
                            </div>
                        ) : (
                            /* No Lock */
                            <div className="text-center py-8">
                                <div className="text-white/60 mb-4">Nenhum lock ativo</div>
                                <button
                                    onClick={() => setActiveTab('create')}
                                    className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
                                >
                                    Criar Primeiro Lock
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}