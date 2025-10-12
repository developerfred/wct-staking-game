# Power Lock Staking Game 🎮⚡

> **Next-Generation Vote-Escrowed Token Staking Protocol**  
> *Built with Next.js, Reown AppKit & Wagmi*

![Power Lock Game](https://img.shields.io/badge/Power%20Lock-Game%20Ready-brightgreen)
![Version](https://img.shields.io/badge/Version-2.1.0-blue)
![Audited](https://img.shields.io/badge/Smart%20Contract-Audited-success)

## 🎯 Game Methodology & Economic Model

### Core Game Theory Principles

Power Lock transforms traditional token staking into an engaging, competitive experience through **time-weighted power accumulation** and **strategic lock mechanics**.

#### 🏗️ **Vote-Escrowed Token Model**
```solidity
// Inspired by Curve's veCRV and PancakeSwap's veCake
struct LockedBalance {
    int128 amount;          // Locked WCT amount
    uint256 end;           // Lock expiration timestamp
    uint256 transferredAmount;
}
```

#### ⚡ **Power Accumulation Algorithm**
```
User Power = (Locked Amount) × (Time Multiplier) × (Duration Bonus)
```
- **Base Power**: 1 WCT = 1 base power
- **Time Multiplier**: Increases with lock duration (1x to 4x)
- **Duration Bonus**: Longer locks = exponential power growth

### 🎮 Game Mechanics

#### 1. **Level Progression System**
```typescript
// Power-based level calculation
const calculateLevel = (power: bigint) => {
    const powerNum = Number(power) / 1e18;
    return Math.min(Math.floor(powerNum / 1000) + 1, 10);
};
```

**Level Tiers:**
| Level | Power Required | Title | Multiplier |
|-------|----------------|--------|------------|
| 1 | 0-1,000 | Novice | 1.0x |
| 2 | 1,001-2,000 | Explorer | 1.1x |
| 3 | 2,001-3,000 | Warrior | 1.2x |
| ... | ... | ... | ... |
| 10 | 9,001+ | Supreme | 2.0x |

#### 2. **Time-Based Multipliers**
```typescript
const lockDurations = [
    { weeks: 4, bonus: '1.0x', label: '1 Month' },
    { weeks: 13, bonus: '1.5x', label: '3 Months' },
    { weeks: 26, bonus: '2.0x', label: '6 Months' },
    { weeks: 52, bonus: '3.0x', label: '1 Year' },
    { weeks: 104, bonus: '4.0x', label: '2 Years' },
];
```

#### 3. **Competitive Ranking System**
- Real-time global leaderboard
- Position-based prestige rewards
- Seasonal resets with legacy bonuses

#### 4. **Achievement Framework**
- **First Lock**: Initial staking milestone
- **Year Veteran**: 1+ year commitment
- **Power Milestones**: 1K, 5K, 10K POWER
- **Whale Status**: 1,000+ WCT locked

## 🚀 Quick Start for Developers

### Prerequisites
- Node.js 18+ 
- WalletConnect Project ID ([Get here](https://cloud.reown.com))
- WCT tokens for staking

### Installation & Setup

```bash
# Clone and install
git clone <repository-url>
cd staking-game
npm install

# Environment configuration
cp .env.example .env.local
```

```env
# .env.local
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

### Contract Addresses (Mainnet Ready)
```typescript
// Production Contracts - UPDATE THESE IN YOUR CODE!
const STAKE_WEIGHT_ADDRESS = '0x521B4C065Bbdbe3E20B3727340730936912DfA46';
const WCT_ADDRESS = '0xeF4461891DfB3AC8572cCf7C794664A8DD927945';
```

## 💰 Developer Staking Guide

### 1. **Connect & Approve**
```typescript
import { useStakeWeightGame } from '@/hooks/useStakeWeightGame';

const { createLock, approveTokens } = useStakeWeightGame();

// First, approve token spending
await approveTokens.mutateAsync(amountWei);
```

### 2. **Create Your First Lock**
```typescript
const createLockExample = async () => {
    const amount = 1000; // WCT tokens
    const duration = 52; // weeks (1 year)
    
    const amountWei = BigInt(amount * 1e18);
    const unlockTime = Math.floor(Date.now() / 1000) + (duration * 7 * 24 * 60 * 60);
    
    await createLock.mutateAsync({
        amount: amountWei,
        unlockTime: unlockTime
    });
};
```

### 3. **Maximize Your Power Strategy**
```typescript
// Optimal staking strategies for different goals:

// 🥇 MAX POWER Strategy (Competitive)
const maxPowerStrategy = {
    amount: "MAX_WCT", // Use all available WCT
    duration: 104,     // 2 years for 4x multiplier
    goal: "Leaderboard Dominance"
};

// ⚖️ Balanced Strategy (Flexible)
const balancedStrategy = {
    amount: "50%_WCT", // Half of holdings
    duration: 52,      // 1 year for 3x multiplier  
    goal: "Steady Growth"
};

// 🚀 Beginner Strategy (Low Risk)
const beginnerStrategy = {
    amount: "10-100_WCT", // Small test amount
    duration: 4,         // 1 month for 1x multiplier
    goal: "Learning & Testing"
};
```

### 4. **Advanced Power Management**
```typescript
// Increase existing lock amount
await increaseLockAmount.mutateAsync(additionalAmountWei);

// Extend lock duration  
await increaseUnlockTime.mutateAsync(newUnlockTimestamp);

// Compound your gains
const compoundStrategy = async () => {
    // 1. Withdraw expired lock (if any)
    // 2. Re-lock original + accumulated rewards
    // 3. Choose longer duration for higher multiplier
};
```

## 🏆 Competitive Features for Developers

### Real-time Power Tracking
```typescript
const { userBalance, userLock, calculateLevel } = useStakeWeightGame();

// Monitor your power growth
const currentPower = Number(userBalance) / 1e18;
const currentLevel = calculateLevel(userBalance);
const levelProgress = calculateLevelProgress(userBalance);
```

### Leaderboard Integration
```typescript
// Track your competitive position
const leaderboardStats = {
    yourPosition: 6,           // Global rank
    powerToNextRank: 420,      // POWER needed to advance
    playersInTier: 1_247,      // Total competitors
    averagePower: 2_845        // Benchmark for performance
};
```

### Achievement System
```typescript
// Unlock developer milestones
const developerAchievements = [
    "First Smart Contract Interaction",
    "Power 1000 Club", 
    "Year-Long Commitment",
    "Top 100 Rank",
    "Whale Status (1000+ WCT)"
];
```

## 🔧 Technical Architecture

### Frontend Stack
```yaml
Framework: Next.js 14 (App Router)
Blockchain: Wagmi V2 + Viem
Web3: Reown AppKit (WalletConnect)
Styling: Tailwind CSS + Glassmorphism
State: TanStack Query + React Hooks
```

### Smart Contract Integration
```solidity
// Core StakeWeight Functions
function createLock(uint256 amount, uint256 unlockTime)
function increaseLockAmount(uint256 amount) 
function increaseUnlockTime(uint256 newUnlockTime)
function withdrawAll()
function balanceOf(address user) → uint256 power
```

### Security Features
- ✅ Smart Contract Audits
- ✅ Reentrancy Protection  
- ✅ Time Lock Security
- ✅ Multi-signature Admin Controls
- ✅ Emergency Withdraw Functions

## 📈 Economic Incentives

### Power Accumulation Benefits
1. **Governance Rights**: Voting power proportional to staked amount
2. **Fee Sharing**: Protocol revenue distribution
3. **Airdrop Eligibility**: Priority access to token distributions
4. **Premium Features**: Exclusive platform access tiers

### Strategic Advantages
- **Early Adopter Bonuses**: Higher multipliers for first movers
- **Loyalty Rewards**: Increasing benefits for long-term holders
- **Competitive Edge**: Leaderboard positions for visibility

## 🎯 Call to Action: Start Staking Now!

### For Maximum Impact:
```bash
# 1. Get WCT tokens
# 2. Connect your wallet  
# 3. Approve token spending
# 4. Create 2-year lock for 4x multiplier
# 5. Climb the leaderboard!
```

### Developer Benefits:
- **Test Net Access**: Practice with testnet WCT
- **API Access**: Real-time game data feeds
- **Analytics Dashboard**: Track your staking performance
- **Community Rewards**: Special developer achievements

### Ready to Dominate?
```typescript
// Your path to the top starts here:
const championStrategy = {
    step1: "Acquire WCT tokens",
    step2: "Choose 2-year lock duration", 
    step3: "Stake significant amount",
    step4: "Monitor leaderboard position",
    step5: "Adjust strategy based on competition"
};
```

## 🛠️ Troubleshooting & Support

### Common Issues
```typescript
// Insufficient allowance
await approveTokens.mutateAsync(requiredAmount);

// Transaction stuck
// Increase gas limit or try again later

// Lock not appearing
// Wait for blockchain confirmation (2-3 minutes)
```

### Getting Help
- 📖 [Full Documentation](https://docs.walletconnect.com)
- 💬 [Developer Discord](https://discord.gg/walletconnect)
- 🐛 [Issue Tracker](https://github.com/developerfred/wct-staking-game/issues)

---

## 🔗 Important Links

- **Smart Contracts**: [Etherscan](https://optimistic.etherscan.io/address/0x521B4C065Bbdbe3E20B3727340730936912DfA46)
- **WCT Token**: [Etherscan](https://optimistic.etherscan.io/address/0xeF4461891DfB3AC8572cCf7C794664A8DD927945)
- **Documentation**: [GitBook](https://docs.your-project.com)
- **GitHub**: [Repository](https://github.com/developerfred/wct-staking-game)

---

**Built with ❤️ by Codingsh using Reown AppKit & Wagmi**

*Power your tokens. Dominate the leaderboard. Shape the future of governance.* 🚀