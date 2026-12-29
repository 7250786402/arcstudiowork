# Arc Studio feedback (from my experience building three apps)

Note for me (Rakesh): everything below happened in my chat history. Keep only what matches your own experience, and change the wording to yours.

## Short version (for a form field, about 600 characters)

Arc Studio let me build, review, test, deploy and verify three USDC apps on Arc Testnet without being a developer. The best part was the end to end flow (contract, security review, tests, deploy, explorer verification). The hardest parts were: no real browser or wallet testing at first (it needed manual setup), a source file of an older app being overwritten when the project changed, and new deployments replacing the older app at the same link. A ready browser plus wallet mock for tests, and per-file history, would help most.

## What worked well

- I described what I wanted in plain language (Hinglish) and got a working contract and app, with a security review, unit tests and deployment on Arc Testnet.
- Contracts were verified on the Arc explorer, and the agent walked me through filling forms and preparing a presentation.
- Once a real browser was set up, the agent ran my apps with throwaway wallets and found three real bugs that unit tests missed (a transaction that stayed "pending" forever in the UI, a deal that vanished from the list before the payout was sent, and stale numbers after a transaction).
- It was honest about what was not tested.

## What was hard

1. **No real browser or wallet testing out of the box.** Checking the screens needed a manual setup: a headless browser, missing system libraries and no system fonts. Until then, only code checks were possible, and I had to test wallet flows by hand.
2. **An older app's source was overwritten.** While adding a new app, the previous Bounty Board UI file was replaced by mistake. Only the deployed build was left, and the UI had to be rebuilt.
3. **New deployments replace the older app at the same link.** My posts linked to one site, and later it showed a different app, so a comment on an old post said "it's completely different now".
4. **Some large file writes were saved as placeholder text** and had to be redone. I noticed it only when a page or check failed.
5. **The default font setup did not load**, so the first UI looked plain until it was fixed.
6. **Preview issues after a long break:** a "Forbidden" or blank preview until I refreshed.
7. **Long tasks stopped midway** and I had to type "continue" several times. I also hit a usage limit once.
8. **Inconsistent help with writing posts and comments.** In my session it helped with posts about my own apps. A friend's session refused to write a reply, so I could not predict what it would do.

## What I would ask for

- A ready headless browser with fonts, plus a wallet mock, so non-developers can test their apps end to end.
- Per-file history or undo, so a replaced file can be restored.
- More than one deployment per project (or clear warnings before a new deploy replaces the old one at the same URL).
- Safer large file saves, with a clear message if something was saved incompletely.
- Progress that continues without me typing "continue".
- A clear list of what the agent can and cannot help with (for example posts and replies).

I am a first-time builder and I still managed to ship and test three apps, so thank you.
