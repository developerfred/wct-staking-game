'use client'

import { useStakeWeightGame } from '@/hooks/useStakeWeightGame'

interface Achievement {
    id: number
    name: string
    description: string
    icon: string
    condition: (lock: any, balance: bigint, power: number) => boolean
    unlocked: boolean
}

export function Achievements() {
    const { userLock, userBalance } = useStakeWeightGame()

    const userPower = userBalance ? Number(userBalance) / 1e18 : 0
    const lockedAmount = userLock ? Number(userLock.amount) / 1e18 : 0

    const achievements: Achievement[] = [
        {
            id: 1,
            name: 'Primeiro Lock',
            description: 'Crie seu primeiro lock de WCT',
            icon: '🎯',
            condition: (lock) => !!lock && Number(lock.amount) > 0,
            unlocked: false
        },
        {
            id: 2,
            name: 'Lock de 1 Ano',
            description: 'Mantenha um lock por 1 ano ou mais',
            icon: '📅',
            condition: (lock) => lock?.end > Date.now() / 1000 + 31536000,
            unlocked: false
        },
        {
            id: 3,
            name: 'Power 1000',
            description: 'Alcance 1000 POWER',
            icon: '⚡',
            condition: (lock, balance, power) => power >= 1000,
            unlocked: false
        },
        {
            id: 4,
            name: 'Whale Lock',
            description: 'Trave mais de 1000 WCT',
            icon: '🐋',
            condition: (lock, balance, power) => lockedAmount >= 1000,
            unlocked: false
        }
    ]

    const unlockedAchievements = achievements.map(achievement => ({
        ...achievement,
        unlocked: achievement.condition(userLock, userBalance || 0n, userPower)
    }))

    const unlockedCount = unlockedAchievements.filter(a => a.unlocked).length

    return (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white font-mono">CONQUISTAS</h2>
                <div className="bg-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {unlockedCount}/{achievements.length}
                </div>
            </div>

            <div className="space-y-3">
                {unlockedAchievements.map((achievement) => (
                    <div
                        key={achievement.id}
                        className={`p-3 rounded-lg border transition-all ${achievement.unlocked
                                ? 'bg-green-500/10 border-green-500/30'
                                : 'bg-white/5 border-white/10'
                            }`}
                    >
                        <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${achievement.unlocked ? 'bg-green-500/20' : 'bg-white/10'
                                }`}>
                                {achievement.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className={`font-semibold ${achievement.unlocked ? 'text-green-400' : 'text-white/60'
                                    }`}>
                                    {achievement.name}
                                </h3>
                                <p className={`text-sm ${achievement.unlocked ? 'text-green-400/80' : 'text-white/40'
                                    }`}>
                                    {achievement.description}
                                </p>
                            </div>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${achievement.unlocked
                                    ? 'bg-green-500 text-white'
                                    : 'bg-white/10 text-white/40'
                                }`}>
                                {achievement.unlocked ? '✓' : '○'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}