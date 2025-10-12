'use client'

import { ConnectButton } from "@/components/ConnectButton";
import { StakingGame } from "@/components/StakingGame";
import { useAccount } from 'wagmi';
import { useEffect, useState } from 'react';

export default function Home() {
  const { isConnected } = useAccount();
  const [mounted, setMounted] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setShowIntro(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="text-6xl mb-4">🎮</div>
            <div className="text-xl text-white/80 font-mono">LOADING GAME ASSETS...</div>
          </div>
        </div>
      </div>
    );
  }

  if (showIntro && !isConnected) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="text-8xl mb-8">⚡</div>
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-white font-mono tracking-wider">
              POWER LOCK
            </h1>
            <div className="text-xl text-white/60 font-mono">
              STAKING ARENA
            </div>
            <div className="pt-8">
              <div className="text-sm text-white/40 font-mono animate-pulse">
                CONNECTING TO BLOCKCHAIN NETWORK...
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>

      {/* Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      {/* Header */}
      <header className="relative bg-black/40 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <span className="text-white font-bold text-xl">⚡</span>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-mono tracking-tight">
                  POWER_LOCK
                </h1>
                <p className="text-sm text-white/60 font-mono">STAKING_PROTOCOL_V2</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isConnected ? (
          <div className="text-center py-16">
            <div className="max-w-4xl mx-auto">
              {/* Main Hero */}
              <div className="relative mb-12">
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
                <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-12 shadow-2xl">
                  <div className="w-40 h-40 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-cyan-500/25 animate-float">
                    <span className="text-6xl">🎮</span>
                  </div>

                  <h2 className="text-5xl font-bold text-white mb-6 font-mono tracking-tight">
                    WELCOME TO <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">POWER LOCK</span>
                  </h2>

                  <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Lock your WCT tokens to accumulate voting power, level up your rank, and dominate the global leaderboard in this competitive staking arena.
                  </p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300 group">
                      <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                        <span className="text-2xl">⚡</span>
                      </div>
                      <h3 className="font-bold text-white mb-3 text-lg">ACCUMULATE POWER</h3>
                      <p className="text-sm text-white/60 leading-relaxed">
                        Time-lock your tokens to generate exponential voting power and climb the ranks
                      </p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300 group">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                        <span className="text-2xl">🏆</span>
                      </div>
                      <h3 className="font-bold text-white mb-3 text-lg">GLOBAL RANKING</h3>
                      <p className="text-sm text-white/60 leading-relaxed">
                        Compete with players worldwide and prove your dominance in the staking arena
                      </p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:border-green-500/30 transition-all duration-300 group">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                        <span className="text-2xl">🎯</span>
                      </div>
                      <h3 className="font-bold text-white mb-3 text-lg">ACHIEVEMENT SYSTEM</h3>
                      <p className="text-sm text-white/60 leading-relaxed">
                        Unlock rare badges and special rewards through strategic staking maneuvers
                      </p>
                    </div>
                  </div>

                  {/* CTA Section */}
                  <div className="text-center">
                    <div className="inline-flex flex-col items-center space-y-4">
                      <div className="text-white/50 text-sm font-mono tracking-wider animate-pulse">
                        READY TO BEGIN YOUR JOURNEY?
                      </div>
                      <ConnectButton />
                      <div className="text-xs text-white/30 font-mono mt-4">
                        CONNECT YOUR WALLET TO ENTER THE ARENA
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🔥</span>
                    </div>
                    <h3 className="text-xl font-bold text-white font-mono">LIVE STATISTICS</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed">
                    Real-time tracking of your staking power, global rankings, and achievement progress with live updates from the blockchain.
                  </p>
                </div>

                <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🛡️</span>
                    </div>
                    <h3 className="text-xl font-bold text-white font-mono">SECURE STAKING</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed">
                    Enterprise-grade security with smart contract audits and battle-tested protocols ensuring your assets remain safe.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <StakingGame />
        )}
      </main>

      {/* Footer */}
      <footer className="relative bg-black/40 backdrop-blur-xl border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="text-white/40 text-sm font-mono tracking-wider">
              POWERED BY CODINGSH USING REOWN APPKIT & WAGMI
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              <div className="text-xs text-white/30 font-mono">v2.1.0</div>
              <div className="text-xs text-white/30 font-mono">•</div>
              <div className="text-xs text-white/30 font-mono">MAINNET READY</div>
              <div className="text-xs text-white/30 font-mono">•</div>
              <div className="text-xs text-white/30 font-mono">AUDITED</div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 right-20 w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
    </div>
  );
}