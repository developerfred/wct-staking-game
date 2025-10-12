'use client'

import { useStakeWeightGame } from '@/hooks/useStakeWeightGame'
import { PowerMeter } from './PowerMeter'
import { LockInterface } from './LockInterface'
import { Leaderboard } from './Leaderboard'
import { Achievements } from './Achievements'
import { GameStats } from './GameStats'

export function StakingGame() {
    const { userBalance, userLock, isConnected, isLoading } = useStakeWeightGame()

    if (!isConnected) {
        return null
    }

    if (isLoading) {
        return (
            <div className="min-h-96 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
                    <div className="text-white/60 font-mono">LOADING GAME DATA...</div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white mb-4 font-mono tracking-tight">
                    STAKING DASHBOARD
                </h1>
                <PowerMeter />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Left Column - Lock Management */}
                <div className="xl:col-span-2 space-y-8">
                    <LockInterface />
                    <GameStats />
                </div>

                {/* Right Column - Game Elements */}
                <div className="space-y-8">
                    <Achievements />
                    <Leaderboard />
                </div>
            </div>
        </div>
    )
}