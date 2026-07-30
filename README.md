# 💩 DIAPERS KILO ($DYPR) — BSC Deployment

> **"1,000x Expansion. Zero DEX Tax. Pure In-App Gamification."**

**DIAPERS KILO** is the official evolution of Diapers Finance deployed on the **BNB Smart Chain (BSC)**. Representing a **1,000x scale-up** from the original Polygon supply (from 100 $DYPR to 100,000 $DYPR), DIAPERS KILO retains its signature parody roots while introducing a hardened, high-yield, anti-bankrupt DeFi ecosystem powered by automated game mechanics, MEV protection, and permanent LP burning.

---

## 🌟 Key Ecosystem Features

* **0% DEX Trading Tax:** Zero friction on PancakeSwap buys and sells. No custom tax fees—all game penalties and yields happen strictly inside the dApp.
* **100,000 $DYPR Capped Supply:** 10,000 $DYPR (10%) paired with initial liquidity; 90,000 $DYPR (90%) controlled dynamically by `ShitPool.sol`.
* **Dynamic Emission Rate $\alpha(t)$:** Automatically adjusts daily yield payout (2% to 15%) based on a 7-day inflow health ratio, making the ShitPool mathematically immune to bankruptcy.
* **Single-Sided USDT Fueler Vault:** Deposit USDT to auto-build & burn LP to `0x...dEaD`. Injected USDT is split into **90% LP Burn** (liquidity thickening) and **10% Buy & Refill** (instant chart buy pressure & pool refill).
* **Tiered Multiplier Boosters:**
  * `1 – 4.99 USDT`: **1.25x Multiplier** (7 Days)
  * `5 – 19.99 USDT`: **1.50x Multiplier** (7 Days)
  * `20 – 49.99 USDT`: **2.00x Multiplier** (7 Days)
  * `≥ 50 USDT`: **3.00x Multiplier** (7 Days)
* **Qualified Diaper Raid Engine (70/20/10):** Wallets left unclaimed for $>48\text{ hours}$ become raidable. Only **Active USDT Fuelers** qualify as Raiders, earning a 20% instant bounty while 70% refills the ShitPool and 10% auto-burns to LP.
* **Legacy Polygon OG Boost:** Polygon holders with $\ge 1\text{ }DYPR$ during the snapshot unlock a permanent **1.25x Yield Boost** on BSC via a 1-click Merkle Proof verification.
* **Hardened Security & Zero-MEV:** Protected against Sandwich/MEV attacks with strict on-chain slippage checks (`SLIPPAGE_TOLERANCE_BPS = 300`) and 100% Protocol-Owned Liquidity (POL) locked to `0x000000000000000000000000000000000000dEaD`.

---

## 📐 Tokenomics Breakdown

| Parameter | Value / Allocation |
| :--- | :--- |
| **Token Name** | Diapers Kilo |
| **Symbol** | $DYPR |
| **Network** | BNB Smart Chain (BSC) |
| **Decimals** | 18 |
| **Max Supply** | 100,000 $DYPR (Hard Capped) |
| **Initial LP Pool** | 10,000 $DYPR (10%) + 1 USDT |
| **ShitPool Reserve** | 90,000 $DYPR (90%) |
| **DEX Tax** | 0% Buy / 0% Sell |

---

## 🛠️ Smart Contracts Architecture

* **`DYPR.sol`**: Standard BEP-20 token contract with capped supply and no minting/tax overhead.
* **`ShitPool.sol`**: Main ecosystem controller managing daily claims, dynamic emissions, premature penalties, qualified raids, USDT fueling, and Merkle verification.

### Contract Addresses (BSC Testnet / Mainnet)
```text
DYPR Token     : 0x... [To be updated after deployment]
ShitPool       : 0x... [To be updated after deployment]
PancakeRouter  : 0x10ED43C718714eb63d5aA57B78B54704E256024E (BSC Mainnet)
Dead Address   : 0x000000000000000000000000000000000000dEaD
```
