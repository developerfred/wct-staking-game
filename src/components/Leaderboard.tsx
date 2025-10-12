'use client'

import { useStakeWeightGame } from '@/hooks/useStakeWeightGame'

interface LeaderboardUser {
    address: string
    power: number
    level: number
    position: number
}

export function Leaderboard() {
    const { address, userBalance } = useStakeWeightGame()

    const leaderboardData: LeaderboardUser[] = [
        { address: '0x742...d35', power: 15420, level: 16, position: 1 },
        { address: '0x8a3...f71', power: 12850, level: 13, position: 2 },
        { address: '0x2b9...c84', power: 11230, level: 12, position: 3 },
        { address: '0x5e1...a92', power: 9850, level: 10, position: 4 },
        { address: '0x9f4...b63', power: 8760, level: 9, position: 5 },
    ].sort((a, b) => b.power - a.power)
        .map((user, index) => ({ ...user, position: index + 1 }))

    const userRank = 6 
    const userPower = userBalance ? Number(userBalance) / 1e18 : 0

    return (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6 font-mono">RANKING</h2>

            {/* User Position */}
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                    <div>
                        <div className="text-cyan-400 text-sm">Sua Posição</div>
                        <div className="text-2xl font-bold text-white">#{userRank}</div>
                    </div>
                    <div className="text-right">
                        <div className="text-cyan-400 text-sm">Seu Power</div>
                        <div className="text-xl font-bold text-white">
                            {userPower.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Leaderboard List */}
            <div className="space-y-3">
                {leaderboardData.map((user) => (
                    <div
                        key={user.address}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                        <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${user.position <= 3
                                    ? 'bg-yellow-500 text-black'
                                    : 'bg-white/10 text-white'
                                }`}>
                                {user.position}
                            </div>
                            <div>
                                <div className="text-white font-semibold text-sm">
                                    {user.address}
                                </div>
                                <div className="text-white/40 text-xs">
                                    Level {user.level}
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-white font-bold">
                                {user.power.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                            </div>
                            <div className="text-white/40 text-xs">POWER</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}