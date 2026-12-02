# How to present your project as a speaker

Everything below uses facts from this project. Say only what is true on the day. If a number changes, change it on the slide too.

## 1. Pick the format
| Slot | Length | Use |
|---|---|---|
| Office hours | 3 to 5 min | Demo one flow, one question to the room |
| Builder showcase or meetup | 5 to 7 min | The full talk below |
| Workshop | 15 to 20 min | Same story with a live "do it with me" part |

## 2. One-sentence pitch
"I'm not a developer, and I built and tested three USDC apps on Arc Testnet with Arc Studio: a bounty board, an escrow and a crowdfund, with checks that run the real app in a browser."

## 3. Slides (6, big text, almost no paragraphs)
1. **Title and who you are.** Name, "built with Arc Studio", testnet only.
2. **The three apps.** One line each:
   - Bounty Board: lock a reward, pay the winner you pick.
   - Escrow: lock USDC until both sides agree, with an arbiter or an agreed timer as the way out.
   - Crowdfund: reach the goal or every backer gets a refund.
3. **Live demo** (see section 5).
4. **How I checked it.** Contract unit tests (416), checks against a fork of Arc Testnet with the real USDC (95), contracts verified on the explorer, and browser tests with a throwaway wallet.
5. **What the checks found.** Three examples (section 4).
6. **What is not done, and one question for the room.**

## 4. Talk script (about 6 minutes, spoken English, short sentences)

**0:00 Opening (30 s)**
"Hi, I'm [name]. I'm not a developer. I built three small USDC apps on Arc Testnet with Arc Studio. Today I'll show one working live, and then tell you what testing found that I did not expect."

**0:30 The apps (45 s)**
"A bounty board, an escrow and a crowdfund. In all three, the rule is in the contract: the money is locked first, and every deal has a way out, so funds are never stuck."

**1:15 Live demo (2 min)** Follow section 5. While a transaction confirms, say what is happening: "The buyer approved, the contract credits the seller, and anyone can send the payout."

**3:15 What the checks found (1.5 min)**
- "The public RPC rejects log queries over about 5,000 blocks. My escrow timeline would have come back empty, so I read events from the explorer API instead."
- "A reverted transaction was counted as a success. It checks the receipt now."
- "In a real browser run, an escrow disappeared from the Active list while the seller's payout was still in the contract. It looked finished when it was not. It stays active until the payout is sent."

**4:45 What is not done (45 s)**
"This is testnet only and has no third-party audit. The browser tests use a simulated wallet, so real MetaMask popups are not covered, and I did not automate the paths that wait for a deadline."

**5:30 Close and question (30 s)**
"The code and tests are in the repo. My question: if you build on Arc, which part do you check first, the contract or the screen?"

## 5. Live demo plan (do not improvise)
Prepare before the session:
- Wallet A (buyer) and wallet B (seller) funded with testnet USDC. Keep the browser zoom at 125 percent so the room can read it.
- One tab with `https://arcstudiowork.vercel.app/?app=escrow` open and wallet B connected, another with wallet A.
- **Pre-create one deal** that is already Accepted and Delivered, so the live part is only: open the deal, release (confirm panel), then send the payout. That is two short transactions, about 20 seconds.
- Open the Timeline of an older finished deal in a third tab as a backup to show the transaction links.
- Record a **60 second screen video** of the whole flow. If the network is slow, play the video and say "this is the same flow, recorded".

During the demo:
1. Show the app and the vault visual (closed while money is held).
2. Open the delivered deal. Show the "You are about to" line.
3. Release. Point at the confirm panel (amount and recipient).
4. Send the payout. Open the transaction link in the explorer. "That's the proof."
5. Open the Timeline. Every step has a link.

## 6. Likely questions and honest answers
| Question | Answer |
|---|---|
| Is it audited? | "No third-party audit. I had each contract reviewed with static analysis and automated reviews, and wrote tests. Testnet only." |
| Can it go to mainnet? | "Not as it is. It needs an independent audit first." |
| What if USDC gets blocklisted for the contract? | "All funds in the contract freeze. No code here can change that. It is written in the contract notes." |
| What if the arbiter disappears? | "After 14 days the buyer can get the money back." |
| What if nobody picks a bounty winner? | "Every bounty has a deadline. After it the creator can reclaim, and with 7 days of grace if work was submitted." |
| Did you write the code? | "I'm not a developer. I described what I wanted to Arc Studio, tested it, and had it reviewed." |
| Do the tests use MetaMask? | "No, a simulated wallet. Real wallet popups I tested by hand on some flows." Say this only if it is true for you. |

## 7. Do and do not
- Do say "testnet only" and "no third-party audit" in the first minute.
- Do say Arc Studio helped you build it. Do not say you wrote the Solidity.
- Do not speak for Circle or Arc. Architects are independent participants.
- Do not promise returns, prices or tokens. Do not claim a feature you did not test.
- Keep it short. Stop 30 seconds early.

## 8. One-page brief (for the submission form)
**Project:** Bounty Board, Escrow and Crowdfund on Arc Testnet.
**What it does:** lock USDC in a contract and release it only by the rules: reward to a chosen winner, escrow released by approval or arbiter, crowdfund refunded if the goal is missed.
**Who it is for:** people who want rule-based USDC payments without trusting a middleman.
**Status:** live on testnet, contracts verified on the explorer, 416 unit tests, 95 live-chain checks, browser end-to-end checks.
**Links:** app https://arcstudiowork.vercel.app, code https://github.com/7250786402/arcstudiowork.
**Ask:** a 5 to 7 minute slot to demo one flow and share what testing found.
**Limits:** testnet only, no third-party audit, simulated wallet in the automated browser tests.
