# How to get a speaker badge on Arc House

Researched on 23 November 2026 from Arc's own pages. Two sources are third-party summaries and are marked. Check the official guides on Arc House before you rely on any tier number.

## What "speaker" means on Arc House

There are three different things. Do not mix them up.

| What | How you get it | Points |
|---|---|---|
| **Event Speaker** badge | You speak at a community event ("Participated as a speaker at an event") | 500 |
| **Video Speaker** badge | You are featured as a speaker in a community video | 200 |
| **Technical Speaker** role (an official Architect role) | You apply and are selected. Speak at meetups, hackathons and events, and make content | role, not points |

Source: the Arc House "Rules for badges & points" page (official).

## The facts that matter

- The **Architects** program is **not application-based**. You earn points by taking part, and your tier grows. (Official Arc blog, 31 March 2026.)
- The **Technical Speaker role** is one you apply for. The official blog lists it next to Community Moderator, Meetup Organizer and Regional Lead.
- Tier needed for the role: sources disagree. One third-party summary says Tier 2 or above, a later one says Tier 1 can apply, and that places are limited per country and you must be selected. **Check the "Roles Guide" and "Tiers and Benefits Guide" on Arc House.**
- Tier points (third-party summary, not confirmed): Tier 1 = 500 points, Tier 2 = 3,500, Tier 3 = 15,000.
- Points are recognition only. They are not money, not a token and not an airdrop promise.
- Architects are independent. You cannot speak on behalf of Circle or Arc unless you have written permission.

## The route that fits you

### Step 1. Know your points
Open your Arc House profile and read your points and tier. This tells you whether you can apply for the Technical Speaker role now or later.

### Step 2. Get a slot to present
Office hours are where builders show what they are working on:
1. Fill the official **"Project submission form for builders"** (Arc House, Resources). It says it is for builders who want to show a project or talk about it in an upcoming office hours session.
2. Read the warning on that page: submitting does **not** guarantee a slot, the Community team reviews for **fit and readiness**, and you may not get a reply. Fill it once.
3. Watch **Arc House, Events**. Examples listed there: "Technical Office Hours" (the invite request you already filled in), "Arc Studio Live: From Idea to Onchain App in One Evening" (26 November 2026), and builder showcases.
4. The office hours sessions are on **Discord**. You do not have Discord access yet. In the form, ask whether you can present on an Arc House event instead.

### Step 3. Be ready when you get the slot ("readiness")
Have these ready:
- A live app (https://arcstudiowork.vercel.app) that works for a stranger, with a few real bounties, deals or campaigns in it.
- The code (https://github.com/7250786402/arcstudiowork) and the verified contracts on the explorer.
- Proof you tested it: 403 contract tests, the live-chain checks, and the browser tests in `contracts/e2e`.
- A 5 to 7 minute talk (outline below).

### Step 4. Earn points while you wait
- Post a tutorial on Arc House (an "Author" badge is 500 points for original content). The contract verification tutorial in `docs/tutorial-verify-on-arc.md` is a good start.
- Join the events and write useful comments in your own words.
- Provide feedback on Arc products (the Arc Studio user badge is 200 points).

### Step 5. After you speak
The Event Speaker badge (500 points) should appear on your profile. If it doesn't, ask the Community team to confirm it.

## A 5 to 7 minute talk (outline)
1. The problem and the idea, in one minute (three USDC apps: bounty board, escrow, crowdfund).
2. A live demo, two minutes: one deal from start to payout, with the transaction link.
3. How I built and tested it as a non-developer with Arc Studio, one minute.
4. What I found: the public RPC rejects log queries over about 5,000 blocks, the Escrow list bug, and the contract gaps my own tests showed. Two minutes.
5. What is not done yet (real wallet popups, timer paths) and one question for the audience, one minute.

## Links (official)
- Rules for badges and points: https://community.arc.io/public/contributors/contribution-rules
- Project submission form (office hours): https://community.arc.io/public/resources/project-submission-form-for-office-hours
- Introducing Arc House and the Architects program: https://www.arc.io/blog/introducing-arc-house-and-the-architects-program
- Arc House events: https://community.arc.io/

Third-party summaries (not official): arc-news.vercel.app, two posts about the Architects tiers and roles.
