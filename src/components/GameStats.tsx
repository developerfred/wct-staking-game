'use client'

import { useStakeWeightGame } from '@/hooks/useStakeWeightGame'

export function GameStats() {
    const { totalSupply, userLock, userBalance, calculateUserShare } = useStakeWeightGame()

    const totalPower = totalSupply ? Number(totalSupply) / 1e18 : 0
    const userPower = userBalance ? Number(userBalance) / 1e18 : 0
    const userShare = calculateUserShare()
    const lockedAmount = userLock ? Number(userLock.amount) / 1e18 : 0

    const stats = [
        {
            label: 'Seu Power',
            value: userPower.toLocaleString('pt-BR', { maximumFractionDigits: 2 }),
            unit: 'POWER',
            color: 'border-cyan-500'
        },
        {
            label: 'WCT Travados',
            value: lockedAmount.toLocaleString('pt-BR', { maximumFractionDigits: 2 }),
            unit: 'WCT',
            color: 'border-purple-500'
        },
        {
            label: 'Participação',
            value: userShare.toLocaleString('pt-BR', { maximumFractionDigits: 2 }),
            unit: '%',
            color: 'border-green-500'
        },
        {
            label: 'Power Total',
            value: totalPower.toLocaleString('pt-BR', { maximumFractionDigits: 0 }),
            unit: 'POWER',
            color: 'border-blue-500'
        }
    ]

    return (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6 font-mono">ESTATÍSTICAS</h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className={`bg-white/5 rounded-xl p-4 border-l-4 ${stat.color}`}>
                        <div className="text-white/60 text-sm mb-1">{stat.label}</div>
                        <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-white/40 text-xs">{stat.unit}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}