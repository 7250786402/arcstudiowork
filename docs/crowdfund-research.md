# Crowdfund: research (sources ke saath)

Ye research maine khud ki hai (web search aur Arc ke official docs). Har baat ke saath source ka link hai. Jahan source blog ya rai hai, wahan saaf likha hai. Jo cheez main verify nahi kar paaya, wo "pakka nahi" likha hai.

---

## 0. Pehle do sudhaar (meri pehle ki salah galat ya adhuri nikli)

**Sudhaar 1: Arc ke official docs mein mere do sawalon ka jawab hai.**
- **Events padhne ki limit:** docs ke mutabiq `eth_getLogs` ki block range limit **10,000 blocks** hai. Error `-32012` aata hai. Tareeka bhi likha hai: **9,999 blocks ke tukdon mein padhte jao.** Arc lagbhag 2 blocks/second chalta hai, to 10,000 blocks lagbhag **85 minute** ki history hota hai. Yani jo maine naapa tha (10,000 par fail) wo sahi tha, par ye koi "bug" ya "sawal" nahi, ye documented limit hai. Source: https://docs.arc.io/arc/references/rpc-endpoints.md
- **Finality:** docs kehte hain ki Arc par transaction **1 second se kam mein final** hota hai aur **"koi confirmation ya reorg ka khatra nahi"**. Yani receipt milte hi "Confirmed" dikhana sahi hai. Source: https://docs.arc.io/arc/concepts/deterministic-finality.md

Isliye mere diye hue sawal "events kaise padhein" aur "kya ek receipt kaafi hai" Arc team se poochna **kamzor** hoga, kyunki jawab docs mein pehle se hai. Neeche naye sawal diye hain.

**Sudhaar 2: mera "Option A" (kagaz jaisa halka background, serif font) khud ek naya "AI jaisa" nishaan nikla.** Research ke mutabiq 2026 ke aakhir mein "cream background + serif + terracotta rang + eyebrow labels + 01/02/03 numbering + hairlines" ek **naya template** ban chuka hai (source 5.1, 5.2). Mera "Newsreader serif, kagaz jaisa rang, 3 numbered steps" wahi dikhta hai. Isliye main use ab "meri salah" nahi kehta. Neeche Part 5 mein sahi tareeka hai.

---

## 1. Doosre onchain crowdfunding / funding tools (jinse aapka project tulna hoga)

| Project | Kya hai | Refund kaise | Kamzori (source ke hisaab se) | Source |
|---|---|---|---|---|
| **Juicebox** | Ethereum par fundraising ka protocol. Rules contract mein lock hote hain. | Campaign ka goal na mile to "overflow" se tokens burn karke refund, agar project ne chalu rakha ho. | Refund options project ki setting par depend karte hain. Docs khud kehte hain: "risks hain, apna research karo". | https://docs.juicebox.money/blog/jb-for-fundraising/ , https://docs.juicebox.money/blog/kickstarter-vs-juicebox/ |
| **Oak Network (AllOrNothing)** | Kickstarter jaisa "all or nothing" treasury contract; backers ko pledge ka NFT receipt milta hai. | Goal na mile ya deadline ke baad `claimRefund`. | Fees, admin roles aur kai treasury types, jo contract ko bada aur complex banate hain. OpenZeppelin ke audit mein admin se judi dikkatein mili thi (neeche 4). | https://oaknetwork.org/contracts/all-or-nothing , https://www.openzeppelin.com/news/oak-network-smart-contracts-audit |
| **crowdfunding-escrow (GitHub)** | Ek portfolio project, ETH mein all-or-nothing. | Deadline ke baad ya creator cancel kare to contributor `claimRefund`. | README khud likhta hai: audit nahi hua, milestones ya dispute nahi, goal poora hone ke baad refund nahi. | https://github.com/themontaserx-cpu/crowdfunding-escrow |
| **DAC-t0wn** | "Dominant assurance": creator apna paisa lagata hai, campaign fail ho to backers ko refund ke saath bonus. | Fail hone par refund + bonus. | Experimental (Goerli testnet link), aur Juicebox par nirbhar. | https://github.com/Starmand6/DAC-t0wn |

**Aapke Crowdfund ki tulna (sach):** aap ka contract chhota hai (11 public functions), koi owner ya admin nahi, koi fee nahi, aur sirf USDC. Oak jaisa NFT receipt, rewards ya fees nahi hain. Aapka design `crowdfunding-escrow` ke sabse kareeb hai, bas ERC-20 (USDC) ke saath aur 94 tests ke saath. **Jo nahi hai:** rewards, milestones, updates, campaign tasveer. "Hum alag hain" ki jagah "hum saaf aur chhote hain" bolna sach hoga.

---

## 2. Campaign page par kya dikhana chahiye (evidence)

- **Kickstarter ka apna guide** (official): campaign page ke key hisse: title aur subtitle, main image, description, **Updates, FAQ, Risks and challenges, Rewards**, comments. Source: https://updates.kickstarter.com/kickstarter-lessons/guide-to-kickstarter-campaign-page/
- **Research (academic, aur kuch chhoti sample par):** progress se judi jaankari, jaise **jama kiya paisa, backers ki ginti, kitne din bache, % funded**, trust aur dekhne ki dilchaspi badhati hai. Ek experiment mein 300 students the (chhota sample, isliye isse zyada mat maanna). Sources: https://aisel.aisnet.org/cgi/viewcontent.cgi?article=1018&context=sighci2015 (2015), https://aisel.aisnet.org/treos_amcis2021/13 (2021), https://doi.org/10.1016/j.dss.2021.113573 (2021).
- **Ek rochak finding (ek paper ka design idea, pakka natija nahi):** "5 mein se 20" jaise **poore numbers** ratio ya % se zyada concrete maane jaate hain (construal level theory). Source: https://aisel.aisnet.org/treos_amcis2021/13
- **Vendor blogs (rai, evidence nahi):** pehli screen par headline, saaf summary, goal aur progress, ek hi primary action; creator ki pehchaan, paisa kaise use hoga, fees, policies, contact; share karne par link ka preview. Sources: https://qrolic.com/blog/best-website-design-crowdfunding-platforms/ (2026), https://www.pledgebox.com/post/crowdfunding-campaign-design (2026).

**Aapke Crowdfund mein kya hai aur kya nahi** (Kickstarter ke official hisson se):
| Hissa | Hai? |
|---|---|
| Title aur summary | Title hai, summary nahi (poora story text hi hai) |
| Progress, raised, goal, time left | Hai |
| Backers ki ginti | **Nahi** |
| Creator ki pehchaan | Sirf address aur avatar |
| Paisa kahan jaata hai | Hai ("Paid out to") |
| Refund ke rules | Hai, par chhote akshar mein |
| Updates, FAQ, Risks | **Nahi** |
| Share link | **Nahi** |

---

## 3. Arc par kya khaas hai (sirf official docs se)

- **USDC gas token hai, sub-second finality:** https://docs.arc.io/arc-chain.md , https://docs.arc.io/arc/concepts/deterministic-finality.md
- **Decimals ka fark:** native USDC 18 decimals, ERC-20 USDC 6 decimals, aur "ek hi asset ke do roop". Docs ki chetawani: dono ko alag asset ki tarah jodna galat hai. Aapka app ERC-20 view (6 decimals) use karta hai, jo sahi hai. Source: https://docs.arc.io/arc/references/evm-differences.md
- **Blocklist:** blocklisted address ko transfer **revert** hota hai, aur included transaction par bhi **gas lagta hai**. Ye aapke "winner ka payment fail hone par creator doosra chun sakta hai" wale design se milta hai. Source: wahi page.
- **Mempool ka 20 Gwei floor:** `maxFeePerGas` 20 Gwei se kam ho to transaction **chup-chaap gir jaata hai**, na error, na receipt. Aapke app mein agar kabhi aisa ho to "Waiting for confirmation" atak sakta hai. Source: wahi page.
- **Arc par ye standards listed hain:** ERC-8004 (agents ki identity, reputation, validation registries; testnet addresses docs mein) aur ERC-8183 (agentic commerce, neeche 3.1). Source: https://docs.arc.io/arc/references/contract-addresses.md
- **CCTP aur Unified Balance Kit:** doosri chain se USDC laane ke tareeke. Mene ye sawal "CCTP se seedha contract call" ka jawab nahi dekha, wo abhi bhi poochne layak hai. Source: https://docs.arc.io/llms.txt
- **Arc Foundry:** docs kehte hain ki Arc ke liye Foundry ka alag fork (`arc-forge`, `arc-anvil`) hai. Aapke tests normal Foundry par chale hain. Source: https://docs.arc.io/arc/tutorials/install-arc-foundry.md (mene yeh page poora nahi padha, sirf docs ka zikr dekha).

### 3.1 ERC-8183 (Agentic Commerce): aapke project se seedha judta hai
Ye ek **Draft** standard hai (final nahi). Ye "job escrow with evaluator" hai: client paisa lock karta hai, provider kaam submit karta hai, aur ek **evaluator** (ya client khud) ya to "complete" kehta hai (provider ko payment) ya "reject" (client ko refund). Deadline ke baad koi bhi refund trigger kar sakta hai. Source: https://eips.ethereum.org/EIPS/eip-8183

**Aapke apps se kaise milta hai (meri vyakhya):**
- **Escrow** (buyer, seller, arbiter, refund timer) ERC-8183 ke bahut kareeb hai. Fark: aapka seller payout address aur dispute split alag hai.
- **Bounty Board** alag hai: kai log submit karte hain, creator ek chunta hai.
- **Crowdfund** is standard ka hissa nahi hai.

Isse ek asli sawal nikalta hai: "ERC-8183 Draft hai, Arc docs mein iska testnet address hai. Kya Arc builders ko isse align karne ko kehta hai?"

### 3.2 ERC-8004 (reputation)
Draft standard: identity, reputation aur validation ke teen registries, mainly **AI agents** ke liye likha hai. Arc testnet par teeno ke addresses docs mein hain. Source: https://eips.ethereum.org/EIPS/eip-8004 , https://docs.arc.io/arc/references/contract-addresses.md
Aapke Bounty Board ki "reputation sirf jaankari ke liye" wali kamzori ka ek sambhavit raasta ye registries ho sakti hain, par ye **agents ke liye bana hai, insaano ke liye nahi**. Mujhe nahi pata ki wo aapke use ke liye theek baithta hai ya nahi.

---

## 4. Smart contract ke khatre (reputed sources)

| Khatra | Source | Aapke contract mein |
|---|---|---|
| **Push payment se DoS:** ek address ka refund fail ho to poora loop ruk jata hai; "pull over push" salah. | ConsenSys best practices: https://github.com/consensysdiligence/smart-contract-best-practices/blob/master/docs/attacks/denial-of-service.md | Aapka refund **pull** hai (har backer apna khud nikalta hai). Bahut achha. |
| **Reentrancy:** `nonReentrant` aur checks-effects-interactions. | OWASP: https://scs.owasp.org/sctop10/SC08-ReentrancyAttacks/ | `nonReentrant` hai, state pehle badalti hai. |
| **Owner/admin ka paisa rokna ya deadline badalna:** audits mein mila ki admin ya creator deadline ya cancel se refund rok sakte hain. | OpenZeppelin, Oak audit (2026): https://www.openzeppelin.com/news/oak-network-smart-contracts-audit ; CC Protocol audit report: https://assets.ctfassets.net/t3wqy70tc3bv/2tyR5x4zf9KL4fKXIEolh4/b5f8abaed3330897555a53904c865b82/CCProtocol-_Audit_Report.pdf | Aapke Crowdfund mein **koi owner nahi**, aur deadline badal nahi sakti. Ye aapki sabse badi taakat hai. |
| **Refund ke liye creator ka cancel:** creator cancel karke refund ki schedule ko galat kar sakta hai. | Wahi Oak audit | Aapke yahan cancel turant refund kholta hai. |
| **Refund liveness:** refund ko kisi trust par nirbhar nahi hona chahiye. | OpenZeppelin Hubii audit: https://www.openzeppelin.com/news/hubii-token-audit-227c0adf50ea | Aapke yahan refund contract se hi hota hai, trustless. |

**Kya khatra aapke paas hai (honest):** (1) USDC blocklist ka freeze, jo koi bhi contract nahi hata sakta. (2) Aapka contract audit-free hai. (3) Creator ke baad ka misuse: goal poora hone ke baad backers ke paas koi raasta nahi (crowdfunding-escrow wale ne bhi yahi likha tha).

---

## 5. "AI jaisa" lagne ke nishaan, aur sahi tareeka

**Sources:** (1) Undefault, catalogue of tells: https://undefaultstudio.com/tells ; (2) Codex Design, 12 tells: https://codexdesign.io/guides/ai-ui-design-tells ; (3) Ulric, "Designing without slop": https://ulric.studio/insights/designing-without-slop (ek lekhak ne khud likha hai ki iska koi census nahi, isse "field note" maano, saboot nahi) ; (4) Ahmad Shadeed: https://ishadeed.com/article/web-personality/ ; (5) Medium (jacob perks): https://medium.com/design-bootcamp/how-to-stop-your-frontend-looking-ai-generated-efbb9681a6a2

### 5.1 Jo nishaan sab sources mein baar baar aaye
1. Neela-se-baingani gradient, gradient wala headline text.
2. Glass cards, neon glow, rangeen shadow.
3. Sab kuch beech mein (centered), teen ek jaise feature cards, har section ek jaisa.
4. Pill badge headline ke upar ("New", "Beta").
5. Ek hi font aur ek hi vajan, Inter ya Space Grotesk jaise default fonts.
6. Hamesha dark mode aur dhundhla grey text (WCAG fail).
7. Emoji ya generic icons, stock 3D blobs.
8. Copy: "unlock", "seamless", "Get Started" har button par, "Trusted by 10,000+ teams" bina naam ke, gol-gol nakli aankde (99.9%).
9. **Doosri lahar (late 2026):** cream background, serif font, terracotta rang, eyebrow labels, 01/02/03 numbering, hairlines, har section par fade-in. (Codex Design aur Ulric dono ise naya default maante hain.)

### 5.2 Aapke Crowdfund mein kya milta hai
Neela gradient aur glow, glass cards, 3D ring jo hero ban jaye, "Live on Arc Testnet" pill, teen stat tiles, Space Grotesk aur DM Sans, chhota halka text, har page par "Beta". Yaani pehli lahar ke kai nishaan.

### 5.3 Sahi tareeka (sources ki salah, mere shabdon mein)
- **Faisla product se aaye:** Ulric ka sawal: "Kya ye page kisi aur product ka bhi ho sakta hai?" Agar haan, to wo generic hai.
- **Real content:** asli numbers (lumpy, jaise "1 backer, 5.00 of 20.00 USDC"), asli addresses, asli transaction links, asli screenshots. Gol nakli aankde nahi.
- **Ek hi accent rang**, flat, aur ek hi garmi (warm ya cool grey, mix nahi). Gradient hata do. (Medium, Codex)
- **Font ki wajah ek vaakya mein** hone chahiye. "Sabse upar thi" wajah nahi hai. Numbers aur addresses ke liye **monospace** theek hai, kyunki wo asli data hain (Ulric).
- **Contrast ka naapa hua gap:** body text ka WCAG AA contrast (4.5:1) aur chhota text 14 px se kam nahi. (Undefault, Ulric)
- **Alag-alag section ki alag lambai**, sab centered nahi, asymmetry sochi-samjhi.
- **Copy mein kaam ki baat:** "Pledge 5 USDC", "Take back 5 USDC", "Send 20 USDC to the campaign wallet" jaise nateeje wale button, "Get Started" nahi. Error mein "kya hua", "Oops!" nahi.
- **Sach hone wale social proof:** jo hai wahi dikhao (1 backer, 1 campaign). "Trusted by" mat likho.

### 5.4 Meri sudhri hui design salah (Option A, dobara)
Jo mene pehle kaha tha (kagaz rang + Newsreader serif + 3 numbered steps) use chhodo. **Product ke andar se nikla hua design:**
- **Idea: campaign ek "bahi-khata" (ledger) ki tarah padhe.** Upar title aur ek bada number block ("5.00 of 20.00 USDC, 1 backer, 29 days left"). Uske neeche asli transaction list (kisne kab kitna diya, tx link) hi poora page hai. Isliye design ka kendra "chain ka asli data" hai, sajawat nahi.
- **Rang:** safed ya bahut halka background, kaala text, ek hi accent (aap Arc ke logo ke gehre neele se le sakte ho, flat). Koi gradient, glow, glass nahi. Hara aur laal sirf "goal reached" aur "error" ke liye.
- **Font:** numbers, addresses aur tx hash ke liye monospace; baaki text ke liye ek saaf, bahut padhne layak sans (jaise Atkinson Hyperlegible, jo padhne ki saafai ke liye hi bana hai, aur projector par kaam aata hai). (Font ka naam mera apna sujhaav hai, kisi source mein nahi.) Wajah ek line mein: "projector aur screen share par kam se kam galti se padhne layak". Inter, Space Grotesk, Fraunces, Newsreader mat lo.
- **Layout:** left-aligned, ek mukhya column (campaign), pledge ka box daayein sticky. Teen ek jaise cards nahi. Section alag-alag lambai ke.
- **Motion:** sirf progress bar ek baar, aur transaction ke baad saada tick. Fade-in har section par nahi.
- **Kya hatana:** hero ring, chart, stat tiles, "Live on ..." pill, har page par "Beta", gradient aur glass.

**Mera andaza:** ye behtar hai kyunki design aapke asli data (onchain) se nikla hai. Mujhe is par pakka nahi hai ki log ise "behtar" maanenge, kyunki ye dikhne wali cheez rai ka sawal hai. Isse banane se pehle ek screenshot-mock bana ke 3 se 5 logon ko dikhana chahiye.

---

## 6. 3 minute ka demo (sources)

- **Structure:** pehle ek asli, pehchaani problem (sirf feature nahi), phir jaldi se kaam karta hua cheez dikhao, phir ek natija jo "maine bhi kar liya" lage. Source: https://lws.io/blog/five-minute-demo-age-of-ai/ (Kevin Lewis, 2026)
- **"Ek sachchi baat" par banao,** feature ki list par nahi. Demo ko ek asli scenario se chalao. Source: https://posthog.com/handbook/marketing/speaker-guide
- **Jo pakka karo:** browser 125 se 150% zoom, notifications band, demo URL bookmark, Wi-Fi fail hone par screenshots, 2 baar poore speaking pace par practice. Source: wahi PostHog guide.
- **Pata na ho to:** "Mujhe nahi pata, main check karke bata dunga" aur phir sach mein follow up karo. Source: wahi PostHog guide.
- **Live demo ka khatra:** failure ho to ek backup kahani taiyar rakho. Source: https://www.writethedocs.org/conf/portland/2023/lightning-talks/
- **Output screen ke bahar bhi dikhe:** wallet mein paisa aana, explorer par transaction. (Twilio ka sabak, lws.io blog mein.)
- **Aapke liye (meri vyakhya):** aapka sabse mazboot "asli problem" ye hai: "Crowdfunding mein sabse bada darr hai ki paisa chala gaya aur project nahi bana. Yahan agar goal poora na ho to paisa contract se hi wapas aata hai, kisi admin ke bharose nahi." Ye aapke contract ki sach baat hai (koi owner nahi).

---

## 7. Aakhir mein: ek page ka saar

**5 cheezein jo presentation se pehle badalni chahiye (meri salah):**
1. Pehli screen par **campaign** dikhao (ring aur chart nahi), aur backers ki ginti aur "kitne din bache" saath mein.
2. Har campaign ka **apna link** aur "Copy link" jodo.
3. **Gradient, glow, glass, "Live on..." pill, hero ring** hatao, ek accent, flat design.
4. Font badlo (Inter ya Space Grotesk nahi), chhota text 14 px se bada, contrast naapo.
5. Do sawal jo docs mein pehle se hain (events ki limit, finality) Arc team se **mat poochho**. Ye likhna kaafi hai: "Arc docs ke mutabiq events 9,999 blocks ke tukdon mein padhte hain, maine explorer API se padha." Ye aapko "dhyan se padhne wala builder" dikhata hai.

**5 cheezein jo mat bolo:**
1. "Ye audited hai." (nahi hai.)
2. "Ye mainnet par ready hai." (sirf testnet.)
3. "Mere users hain" ya "log ise use kar rahe hain." (sirf mere aur aapke test wallets.)
4. "Ye ERC-8183 ke hisaab se bana hai." (nahi bana, wo Draft standard hai aur aap isse align nahi hue.)
5. "Ye Circle ya Arc ka official project hai." (nahi hai.)

**Jo main verify nahi kar paaya:**
- Arc Foundry (`arc-forge`) ke baare mein poora page.
- ERC-8004 ki Arc testnet registries ka asli use aapke jaise insaani contributors ke liye.
- Kisi ki bhi baat ki "kitna asar" (jaise kaunsa design zyada pledge dilata hai): sources mein experiment chhote the.
- Kaunse onchain crowdfunding tools aaj bhi chal rahe hain aur kitne users ke saath. (sirf docs aur repo dekhe, live data nahi.)
