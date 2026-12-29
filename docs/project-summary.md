# Project summary: Bounty Board, Escrow and Crowdfund on Arc Testnet

A fact sheet you can reuse in forms, posts and talks. Every number below was checked against the repo or the chain on 29 December 2026.

## In one line
A bounty board on Arc Testnet where the USDC reward is locked in a contract and paid to the winner the creator picks. Two more apps (Escrow and Crowdfund) are in Beta. Built by a non-developer with Arc Studio.

## Links
- Live app: https://arcstudiowork.vercel.app
- Code: https://github.com/7250786402/arcstudiowork
- Bounty Board contract (verified): https://explorer.testnet.arc.io/address/0x529d7675ad15d92a236a52f86298c3b0b845d02e

## The three apps
| App | What it does | Status |
|---|---|---|
| Bounty Board | A creator posts a task and locks a USDC reward with a mandatory deadline. People send finished work. The creator picks one winner and the winner is paid from the contract. | Main project |
| Escrow | A buyer locks USDC for a deal. The seller accepts, delivers, and the buyer releases. An arbiter or an agreed timer settles disagreements. | Beta |
| Crowdfund | A creator sets a goal and a deadline. If the goal is reached the money goes to the campaign wallet, otherwise every backer can take their USDC back. | Beta |

Each app has a History tab that lists everything that happened onchain in plain language, with a link to every transaction.

## Contracts (Arc Testnet, all verified on the explorer)
| Contract | Address | Public functions |
|---|---|---|
| BountyBoard | 0x529d7675ad15d92a236a52f86298c3b0b845d02e | 13 |
| EscrowDeal | 0x3addc8c4e5ca5f7e98a61ebc3c7232ef09cb3b6c | 19 |
| Crowdfund | 0x008a328ad702578c39d00517efa8b8abe6d05b39 | 11 |

An earlier BountyBoard version (0x8de137da25631defc4c990b46042daa8ba859fa3) is also verified and its history is still shown in the app as "Earlier version".

## Bounty Board rules (what the contract enforces)
- The reward is locked when the bounty is posted. Every bounty needs a deadline (up to 365 days).
- The creator cannot submit to their own bounty.
- A submission can be withdrawn while the bounty is open.
- The creator picks one winner and the winner is paid immediately. If a payment cannot go through (for example a blocklisted address), the whole call reverts and the creator can pick someone else.
- If nobody is picked: with no submissions the creator can reclaim after the deadline, with submissions only 7 days after the deadline.
- Ownership moves in two steps and cannot be renounced. The owner has an emergency mode that returns funds to creators only.

## How it was checked
- Unit tests (Foundry): 403 tests plus 13 invariant suites, 416 in total (BountyBoard 177, EscrowDeal 145, Crowdfund 94), including fuzz tests.
- Live-chain tests: BountyBoard 30, EscrowDeal 43, Crowdfund 22 checks on a fork of Arc Testnet with the real USDC contract, each run three times in a row.
- Browser end-to-end tests (headless browser with throwaway test wallets, real testnet transactions): Bounty Board 12 checks, Escrow normal path, seller refund and an arbiter dispute, Crowdfund start, pledge, cancel and refund, and a phone-size pass. Scripts are in `contracts/e2e`.
- Static analysis (Slither) and a security review at the highest level. Remaining notes: error messages are plain strings, list getters are not paginated, and an issuer freeze of USDC would affect all funds in a contract.
- Accessibility audit (axe): no violations in the app itself.

## Size of the work
- 793 lines of Solidity for the three contracts and 5,361 lines of tests in 23 files.
- 7,299 lines of app code in 76 files.
- 19 documents (guides, scripts, test plans, questions).
- 12 commits on GitHub.

## Bugs found by testing (and fixed)
- A transaction that reverted onchain was treated as a success.
- A "waiting for confirmation" message could stay forever when a card left the list after an action.
- After an escrow release the deal disappeared from the Active list while the payout was still waiting.
- The public RPC rejects event queries over about 5,000 to 10,000 blocks, so the app reads event history from the explorer API.
- Smaller things: low contrast text, overlapping layout on phones, and guidance that only worked inside Arc Studio.

## Onchain activity so far (honest)
- BountyBoard: 10 bounties (3 open, 5 awarded, 2 cancelled). Escrow: 5 deals. Crowdfund: 3 campaigns.
- Almost all of it is from the author's own wallets and automated test wallets. There are no outside users yet.

## Known limits
- Testnet only, no real money. No third-party audit.
- The creator alone decides the winner. There is no dispute process in the Bounty Board (Escrow has an arbiter).
- Reputation counters can be inflated with extra wallets, so they are informational only.
- Tested with a simulated wallet, not with real MetaMask popups.
- Independent project built with Arc Studio. It is not an official Circle or Arc product.

## Earlier experiments in the same project
A tip jar, a raffle, a wallet dashboard, a payment request page, a bill splitter and a prediction market were built first. The raffle and prediction market contracts are still in the repo.
