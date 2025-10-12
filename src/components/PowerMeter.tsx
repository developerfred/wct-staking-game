'use client'

import { useStakeWeightGame } from '@/hooks/useStakeWeightGame'

export function PowerMeter() {
    const { userBalance, calculateLevel, calculateLevelProgress } = useStakeWeightGame()

    const level = calculateLevel(userBalance || 0n)
    const progress = calculateLevelProgress(userBalance || 0n)
    const powerNumber = Number(userBalance || 0n) / 1e18

    const getLevelInfo = (level: number) => {
        const levels = [
            { name: 'Iniciante', color: 'from-gray-400 to-gray-500', next: 1000 },
            { name: 'Explorador', color: 'from-green-400 to-green-500', next: 2000 },
            { name: 'Guerreiro', color: 'from-blue-400 to-blue-500', next: 3000 },
            { name: 'Campeão', color: 'from-purple-400 to-purple-500', next: 4000 },
            { name: 'Mestre', color: 'from-yellow-400 to-yellow-500', next: 5000 },
            { name: 'Lenda', color: 'from-orange-400 to-orange-500', next: 6000 },
            { name: 'Mito', color: 'from-red-400 to-red-500', next: 7000 },
            { name: 'Épico', color: 'from-pink-400 to-pink-500', next: 8000 },
            { name: 'Divino', color: 'from-indigo-400 to-indigo-500', next: 9000 },
            { name: 'Supremo', color: 'from-cyan-400 to-cyan-500', next: 10000 }
        ]
        return levels[level - 1] || levels[0]
    }

    const levelInfo = getLevelInfo(level)

    return (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">

                {/* Level Badge */}
                <div className="text-center lg:text-left">
                    <div className="inline-flex flex-col items-center lg:items-start">
                        <div className={`text-6xl font-bold bg-gradient-to-r ${levelInfo.color} bg-clip-text text-transparent mb-2`}>
                            {level}
                        </div>
                        <div className="text-white text-lg font-semibold">{levelInfo.name}</div>
                        <div className="text-white/60 text-sm">Nível atual</div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="lg:col-span-2">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="text-white font-semibold">Progresso para nível {level + 1}</div>
                            <div className="text-cyan-400 font-bold">{progress.toFixed(1)}%</div>
                        </div>

                        <div className="w-full bg-white/10 rounded-full h-4">
                            <div
                                className={`h-4 rounded-full bg-gradient-to-r ${levelInfo.color} transition-all duration-1000 ease-out`}
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        {/* Power Stats */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                            <div className="bg-white/5 rounded-lg p-4 text-center">
                                <div className="text-white/60 text-sm mb-1">Poder Atual</div>
                                <div className="text-2xl font-bold text-white">
                                    {powerNumber.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
                                </div>
                                <div className="text-white/40 text-xs">POWER</div>
                            </div>

                            <div className="bg-white/5 rounded-lg p-4 text-center">
                                <div className="text-white/60 text-sm mb-1">Próximo nível</div>
                                <div className="text-2xl font-bold text-white">
                                    {levelInfo.next}
                                </div>
                                <div className="text-white/40 text-xs">POWER REQUERIDO</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}