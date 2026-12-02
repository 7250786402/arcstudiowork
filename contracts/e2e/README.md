# End-to-end tests with a real browser

These scripts open the live app in a headless browser, connect a **throwaway test wallet**, click through the screens, send **real transactions on Arc Testnet**, and then check the result onchain.

They cover:

| Script | What it does |
|---|---|
| `bounty.ts` | Bounty Board: post a bounty, a second wallet submits, the creator picks the winner, the winner is paid exactly the reward. Also checks that the creator cannot submit to their own bounty and that "No deadline" is gone. |
| `escrow.ts` | Escrow: the normal path (fund, accept, deliver, release, payout) and the seller-refund path (refund credit, then the buyer is paid). |
| `dispute.ts` | Escrow with an arbiter: the buyer raises a dispute, the arbiter splits the money 70/30, both shares are paid out. |
| `crowdfund.ts` | Crowdfund refund path: start a campaign, pledge, cancel, the backer takes the pledge back. |
| `phone.ts` | Phone-size pass (390 px): no sideways scrolling and no console errors on the three apps. |

## How the wallet works

The browser gets a simulated wallet (an EIP-1193 provider) that signs with a throwaway private key and sends the transaction to the Arc Testnet RPC. **This is not MetaMask.** Real MetaMask popups are not covered.

## What you need

- [Bun](https://bun.sh), run from the project root after `bun install`.
- `playwright-core` and a Chromium build (for example `bun add playwright-core` in a temp folder, then `bunx playwright-core install chromium`). Do not add them to this project's dependencies.
- On Linux, Chromium needs some system libraries and at least one font. If your machine lacks them, install them with your package manager.
- A few Arc Testnet USDC for gas and for the amounts the scripts move (about 20 USDC each for wallets A and B is plenty; wallet C is only the arbiter and needs about 0.5 USDC).

## Run

```bash
cd contracts/e2e
bun run wallets.ts                     # creates three throwaway wallets and prints their addresses (not the keys)
# fund the printed addresses with Arc Testnet USDC, then:
export PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs
export SITE=https://arcstudiowork.vercel.app/   # the site to test
bun run bounty.ts
bun run escrow.ts
bun run dispute.ts
bun run crowdfund.ts
bun run phone.ts
```

Optional settings: `WALLETS_FILE` (default `/tmp/e2e-wallets.json`) and `SHOTS_DIR` (screenshots, default `/tmp/e2e/shots`).

Each script prints `PASS` or `FAIL` for every check and exits with a non-zero code if anything failed.

## Safety

- Only ever use keys created by `wallets.ts`. Never put a real wallet key in these scripts or in `WALLETS_FILE`.
- The keys file is written with owner-only permissions and must never be committed.
- The scripts spend real testnet USDC and create real deals, bounties and campaigns on the deployed contracts.

## Not covered

- Real MetaMask or WalletConnect popups.
- Paths that wait for a timer or a deadline (auto-release, the 14-day arbiter timeout, the Crowdfund success payout after its deadline).
- Phone-size flows with a connected wallet beyond the screens in `phone.ts`.
