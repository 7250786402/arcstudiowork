# Office hours kit: Bounty Board

Focus: the **Bounty Board**. Escrow and Crowdfund are "in development" (Beta tag in the app). Poster says Technical Office Hours are bi-weekly on Thursdays; you will be notified when a slot is available. Slot length and format are not confirmed, so this works for 2 and for 6 minutes.

## 1. What to say about the other two apps (one sentence)

"Escrow and Crowdfund run on the same engine and have passed the same tests, but their screens are still in development, so they are marked Beta."

## 2. Form brief (already submitted; keep this for follow-ups)

- **Project:** Bounty Board on Arc Testnet (USDC).
- **One line:** Someone locks a USDC reward for a task, people submit work, the creator picks one winner and the contract pays them. Built by a non-developer with Arc Studio.
- **Links:** https://arcstudiowork.vercel.app , https://github.com/7250786402/arcstudiowork
- **Stage:** testnet, no third-party audit, contract verified on the explorer.

## 3. What makes the Bounty Board worth showing (all true and tested)

- The reward is locked in the contract when you post. No invoice, no chasing.
- Every bounty has a deadline (up to 365 days). Nobody's money can be stuck forever: after the deadline the creator can take it back, with a 7 day review period first if work was submitted.
- The creator cannot submit to their own bounty.
- If a winner's address cannot receive USDC, the payment fails safely and the creator can pick another submitter.
- Ownership moves in two steps and cannot be renounced.
- A History tab shows everything that happened, with a link to every transaction.
- 177 unit tests, 30 live-chain checks, a browser run through the real screens, and a verified contract.

## 4. Questions worth asking (pick one or two)

1. **Event history.** Per the Arc docs, eth_getLogs is limited to 9,999 blocks per call (about 85 minutes of history), so I built my History tab on the explorer API. Is the explorer API something I can rely on in production, or is there an official indexer or recommended provider?
2. **Funding from another chain.** Can a CCTP transfer into Arc call my contract directly, so someone can post a bounty from another chain in one step?
3. **Reputation.** My contributor reputation can be inflated with extra wallets, so I show it as informational only. Is there a recommended identity or reputation building block on Arc?
4. **Feedback for Arc Studio.** Running a real browser in the agent's sandbox needed manual work (no system fonts, a missing library). A ready browser and wallet mock for tests would help non-developers test their apps.

## 5. Make the demo state (2 days before, with your own MetaMask)

Use https://arcstudiowork.vercel.app . Account A is the creator, account B the worker.

1. **A:** Bounty Board, Post. Title `Demo bounty`, description `Write one line about your app`, what counts as done `One line, under 200 characters`, reward 1, deadline 1 week, tag Content. Allow USDC, then lock it.
2. **B:** Browse, open Demo bounty, write `My app lets people split bills in USDC`, press Submit work.
3. Stop. Do **not** pick a winner before the talk.
4. Three demo bounties from a test wallet are already on the board, so Browse is not empty.

## 6. Two minute demo

| Time | Say | Click |
|---|---|---|
| 0:00 | "I'm not a developer. I built a bounty board on Arc Testnet with Arc Studio. The contract holds the reward until the creator picks a winner." | Show the home page |
| 0:15 | "Each coin is an open bounty. The chart is built from the contract's real events." | Point at the coin stack and chart, then Browse |
| 0:35 | "I posted this bounty and a second wallet submitted work." | Open Demo bounty, show the submission |
| 0:50 | "I pick the winner. It asks me to confirm first." | Press Pick winner, then confirm, then confirm in the wallet |
| 1:10 | "The reward is paid and the transaction is linked." | Success tick, then the Activity list link |
| 1:30 | "Every bounty has a deadline, the creator cannot submit to their own bounty, and a failed payment cannot lock the money." | Open the History tab |
| 1:45 | "One question for you:" | Ask question 1 or 2 |

If the wallet is slow, keep talking over the History tab. If it fails, show the verified contract page. Keep a 60 second backup recording.

## 7. Checklist

Checked by me today: both sites return 200, all three contracts are verified, the board has 3 open demo bounties, account A had 89.35 USDC and B 37.99 USDC.

You check: MetaMask unlocked with A and B on Arc Testnet; the Demo bounty has B's submission and is not awarded; backup recording saved; zoom 125 percent; notifications off; the Bounty Board contract page open in a second tab.

## 8. Short answers

- **Audited?** No third-party audit. A thorough review, a static scan, unit tests and live-chain tests were run.
- **Mainnet?** Not yet. Testnet only.
- **Did you write the Solidity?** No. Arc Studio wrote it from my description and I checked it with tests.
- **What stops spam submissions?** The creator cannot cancel while submissions exist, but after the deadline plus 7 days they can take the reward back, so nothing is locked forever.
- **Can reputation be faked?** Yes, with extra wallets, so it is only informational.
- **What if the USDC issuer blocklists the contract?** All funds in it would freeze. No code here can change that.

More detail is in `docs/presentation-guide.md`.
