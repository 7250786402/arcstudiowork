# Crowdfund: poori list, asli kamiyan aur design ka option

Ye document sirf **Crowdfund** ke baare mein hai (https://arcstudiowork.vercel.app/?app=crowdfund). Maine app ko browser mein khol ke desktop (1280px) aur phone (390px) par dekha, code padha, aur contract ke rules check kiye. Jo "mera andaza" hai wo alag likha hai.

---

## Part 1. Is app mein abhi kya kya hai (poori list)

### A. Screens
1. **Discover:** campaigns ki list. Filter: "Live" ya "All".
2. **Start:** naya campaign banane ka form.
3. **History:** chain par ab tak jo hua, seedhi bhasha mein, har line par tx link.
4. **Mine:** jo campaigns aapne shuru kiye ya jinme aapne pledge kiya. Jahan kuch karna ho (refund, payout) wahan laal badge.
5. **Upar ka switch:** Bounty Board, Escrow (Beta), Crowdfund (Beta). Desktop par wallet chip (address aur USDC balance).

### B. Left panel (hero) mein
- Bada progress ring (sab live campaigns ka milaake %), uske neeche bada number "Raised in live campaigns", ek "Live on Arc Testnet, synced ..." pill, ek chart "Held in all campaigns", teen stat tiles (Live, Started, Funded), aur "Start a campaign" button. Mouse se ring halka ghoomta hai (3D tilt).

### C. Har campaign card mein
- Title, status ("Live", "Goal reached", "Paid out", "Not funded", "Cancelled").
- Chhota progress ring, "raised of goal USDC", "% funded", baaki time ("29d 23h left").
- Banane wala (address aur rang wala avatar). Kholne par: story, "Paid out to <wallet>", aur **Onchain activity** (campaign started, pledge received ... time aur tx link ke saath).
- **Backer ke liye:** "Back this campaign" (amount: 5, 10, 25 ya apna), pehle "Step 1 of 2: allow", phir "Pledge X USDC"; "You pledged X USDC" dikhta hai; fail ya cancel hone par "Take back my X USDC".
- **Banane wale ke liye ("Your controls"):** Cancel campaign (deadline se pehle), payout wallet badalna.
- **Koi bhi:** goal poora hone aur deadline ke baad "Send X USDC to the campaign wallet".

### D. Start form mein
- Title (max 100 akshar), Story (max 1000), Goal (50, 100, 500, 1000 ya apna), Runs for (1 hour test, 1, 3, 7, 14, 30 din), "Send the money to" (khali = aapka wallet).
- Button ke upar "You are about to: ..." ek line, aur agar kuch baaki ho to "Still needed: ...".

### E. Beech ke kaam
- Wallet connect, galat network par "Switch to Arc Testnet" bar, transaction ke baad toast ("Confirmed on Arc Testnet", explorer link), hara tick, "Pending" card, naya campaign upar se utarta hai aur chamakta hai, aur 15 second mein data refresh.

### F. Contract ke rules (jo app nahi, contract tay karta hai)
- All or nothing: goal tak na pahunche to har backer apna poora pledge wapas le sakta hai.
- Duration 1 hour se 90 din (app 30 din tak dikhata hai). Title 100 aur story 1000 bytes tak.
- Deadline tak pledge, uske baad nahi. Goal se zyada pledge bhi chalta hai.
- Deadline ke baad goal poora ho to koi bhi paisa campaign wallet ko bhej sakta hai. Wo paisa banane wale ke paas nahi, contract se seedha wallet par jaata hai.
- Banane wala deadline se pehle cancel kar sakta hai, tab sabko refund.
- Contract ka koi owner ya admin nahi hai. Koi fee nahi, sirf network gas (USDC mein).
- 11 public functions, Arc Testnet par verified: 0x008a328ad702578c39d00517efa8b8abe6d05b39

### G. Tests aur proof
- 94 Foundry tests (fuzz aur invariant ke saath), 22 live-chain jaanch (asli USDC par), browser se poora refund raasta (campaign banao, pledge, cancel, refund).
- Safal raasta (pledge se payout tak) aapne khud asli wallet se chalaya tha.
- Slither aur security review: koi bada masla nahi mila.

### H. Sach batane layak kamiyan (app mein)
- Aam visitor ko pehli screen par campaigns nahi, ek bada **ring aur chart** dikhta hai.
- **Backers ki ginti nahi dikhti** (crowdfunding ka sabse basic number).
- **Har campaign ka apna link nahi hai.** Aap kisi ek campaign ko share nahi kar sakte.
- Campaign mein tasveer, updates, ya "paisa kahan lagega" ka koi dhaancha nahi, sirf ek text box.
- Switch aur "Beta" tag har page par, jo Crowdfund akele dikhane mein bhatkata hai.
- Platform ke badge (Arc Studio, Netlify) phone par kuch hisse dhak dete hain (ye mere control mein nahi).
- Sirf testnet, koi audit nahi, abhi koi bahar ka user nahi.

---

## Part 2. Ye "AI jaisa" kyun lagta hai (screenshots se, mera andaza)

"AI slop" ek rai hai, kaanoon nahi. Neeche wo cheezein hain jo aaj ke AI se bane apps mein sab jagah milti hain, aur jo aapke Crowdfund mein dikhti hain. Har ek ke saath likha hai ki wo asli mein kya dikhata hai.

| Nishaan | Aapke app mein |
|---|---|
| Neela gradient background aur chamak (glow) | Poora page neele se hara-neele gradient par, kaarton ke peeche halki roshni. |
| Kaanch jaisa (glass) card, bahut gol kone | Har cheez ek tairta hua kaanch ka dabba hai. |
| Ek sajawati 3D ring jo hero ban jaye | Left mein bada ring, jisme "25% FUNDED". Wo sab campaigns ka milaaya hua number hai. Kisi ek campaign ka nahi. |
| "Live on Arc Testnet, synced just now" wali pill | Har page par. Ye status se zyada sajawat hai. |
| Teen stat tiles (Live, Started, Funded) | Dashboard jaisa filler. Presentation mein koi nahi poochega "Started 4" ka kya matlab. |
| Chart jo kuch nahi kehta | "Held in all campaigns": zyada tar meri aur aapki test ki hui entries. Dekhne wale ko kuch samajh nahi aata. |
| Wahi font jodi | Space Grotesk aur DM Sans, jo bahut saare AI apps mein milti hai. Chhote akshar (11 se 12 px) aur halka rang. |
| Hero mein campaigns nahi | Phone par pehla campaign card 1,000 px neeche hai. |
| Har jagah "Beta" aur chhote chips | Crowdfund akele dikhane par bhatkata hai. |
| Aam naam wale tabs | "Discover", "Start", "Mine" kisi bhi app mein ho sakte hain. Crowdfund ki apni pehchaan nahi. |

**Jo achha hai aur rakhna chahiye:**
- History tab (seedhi bhasha, har line par tx link). Ye asli aur bharose layak hai.
- "You are about to ..." wali line aur confirm panel. Ye ghalti rokta hai.
- Toast, tick aur tx link jo sab asli transaction ki tarah chalta hai.
- Form ki copy mein saaf, simple shabd ("All or nothing: if the goal is not reached by the deadline, every backer can take their USDC back.").
- Accessibility (maine automatic audit kiya: koi violation nahi).

**Presentation ke liye 3 sabse badi asli dikkatein:**
1. Pehli screen par **campaign** nahi dikhta, ring dikhta hai.
2. **Backers ki ginti** aur **har campaign ka link** nahi hai. Crowdfunding ki baat karte waqt log wahi poochte hain.
3. Dikhne mein "ek aur crypto dashboard" lagta hai, isliye log aapki baat se pehle design se faisla kar lete hain.

---

## Part 3. Do design options

### Option A (meri salah): "Ek campaign page, dashboard nahi" (halka, saaf, kitab jaisa)

> **Sudhaar (research ke baad):** neeche jo kagaz jaisa rang aur serif font likha hai, wo ab khud ek "naya AI template" ban chuka hai (cream + serif + numbered steps). Rang aur font ke liye `docs/crowdfund-research.md` ka hissa 5.4 dekho (ledger jaisa design, flat ek accent, monospace numbers). Layout aur "campaign pehle" wali baat waisi hi sahi hai.
**Idea:** aam insaan ko pehle dikhe "ye campaign kya hai, kitna ho chuka, kitna time bacha, mera paisa kab wapas milega". Baaki sab uske neeche.

**Rang (sirf ek accent):**
- Background: halka kagaz jaisa `#F7F5F0`. Text: `#16202B`. Halka text: `#5B6675` (kam se kam 14 px par).
- Accent (links, progress bar, button): gehra neela `#1F5A8A`. Hara `#2F7D4F` sirf "goal reached" ke liye. Laal `#A83232` sirf galtiyon ke liye.
- Koi gradient, chamak, kaanch nahi. Kaarton par 1 px ki line.

**Font:**
- Heading aur bade numbers: ek serif jaise **Newsreader** (ya Fraunces).
- Baaki text: **Source Sans 3** (ya IBM Plex Sans). Kam se kam 16 px body, 14 px chhota text.
- Numbers mein "tabular" figures, taaki 5.00 aur 20.00 seedhi line mein aayen.

**Desktop layout (1280 px):**
```
┌──────────────────────────────────────────────────────────────┐
│ Crowdfund  · Arc Testnet                    [Connect wallet] │  top bar (56 px)
├──────────────────────────────────────────────────────────────┤
│ Back an idea. If it falls short, you get your USDC back.     │  heading
│ A campaign sets a goal and a deadline. All or nothing.       │  1 line
│ [Start a campaign]   How it works ↓                          │
├──────────────────────────────────────────────────────────────┤
│ Open campaigns (1)                       Open | Ended | All  │
│ ┌────────────────────────┐ ┌────────────────────────┐        │
│ │ Hindi translation ...  │ │ (agla campaign)        │        │
│ │ A demo campaign for... │ │                        │        │
│ │ ███████░░░░░░░░ 25%    │ │                        │        │
│ │ 5.00 of 20.00 USDC     │ │                        │        │
│ │ 1 backer · 29 days left│ │                        │        │
│ └────────────────────────┘ └────────────────────────┘        │
├──────────────────────────────────────────────────────────────┤
│ How it works   1 Set goal+deadline  2 People pledge  3 ...   │
│ The rules in plain words (khulne wale sawal)                  │
├──────────────────────────────────────────────────────────────┤
│ Contract (verified) · GitHub · Independent project, not an    │
│ official Circle or Arc product. Testnet only, no real money.  │
└──────────────────────────────────────────────────────────────┘
```

**Campaign ka alag page (naya, sabse zaroori):** `?campaign=3`
```
Hindi translation of the Arc quickstart                 ┌────────────────────┐
Started by 0x4A41…C703 · ends 28 Jan                    │ 5.00 of 20.00 USDC │
                                                        │ ███░░░░░░░ 25%     │
Story (poora text)                                      │ 1 backer           │
                                                        │ 29 days left       │
What happens next                                       │ Pledge: 5 10 25 __ │
• Goal reached by the deadline: anyone can send the     │ [Pledge 5 USDC]    │
  money to the campaign wallet 0x… (copy)               │ You can take it    │
• Goal missed or cancelled: every backer takes their    │ back if it falls   │
  pledge back. Nobody can stop that.                    │ short.             │
Onchain activity (tx links)                             └────────────────────┘
[Copy link]  [Contract on explorer]
```
Phone par ye ek hi column hota hai, pledge box sticky neeche.

**Kya hatana hai:** hero ring aur 3D tilt, "Held in all campaigns" chart, teen stat tiles, "Live on ... synced" pill, gradient aur glass, count-up animation, har page par "Beta" aur app switcher (Crowdfund akele page par switcher chhota "More apps" link ban jaaye).

**Kya jodna hai:** backers ki ginti (events se nikalti hai, contract badalne ki zaroorat nahi), har campaign ka link, "Copy link", "How it works" (3 line), rules khulne wale sawalon mein, footer mein contract ka explorer link, aur wallet button ka apna style.

**Motion:** sirf do cheezein: progress bar ek baar bharti hai, aur transaction ke baad ek saada tick. Reduced-motion ka dhyan rakhna.

**Kyun Option A:** (1) projector aur screen-share (Zoom, Meet) par halka background saaf padhne mein aata hai. (2) Zyada tar crypto apps dark aur glow wale hain, ye alag dikhega. (3) Pehli screen par asli content hai, to log turant samajhte hain.

### Option B (kam kaam): abhi ka dark theme, bas saaf aur shaant
Dark rakho, par: chamak, kaanch, 3D ring aur chart hata do. Campaign list ko pehle laao. Backers ki ginti aur campaign link jodo. Font badlo aur chhota text bada karo. Ye jaldi hota hai, par "ek aur crypto dashboard" wali pehchaan poori tarah nahi jaayegi.

---

## Part 4. App ke bahar ka kaam (aksar yahi pehle dikhta hai)
1. **Naam:** "Crowdfund" generic hai aur website ke naam mein "arcstudio" hai. Ek saada, alag naam chuno aur apna domain lo (ye aapka faisla, paise lagte hain). Naam mein Arc ya Circle mat rakho.
2. **README ka pehla hissa:** ek line, ek screenshot, live link, "how it works" 3 line, tests ka saar, saaf kamiyan. Abhi README Arc Studio ke style mein hai.
3. **GitHub page:** description, topics, ek LICENSE (abhi nahi hai), social preview image.
4. **Share image:** har campaign ke liye alag nahi, par ek achhi image jisme asli screen ho (abhi `og.png` Bounty Board ki hai).
5. **Demo video:** naye design ke saath dobara record (main kar sakta hoon).
6. **Ek page ka PDF:** problem, kaise kaam karta hai, safe kaise hai, kitna jaancha gaya, aur kya abhi nahi hai.
7. **Sach hone ki line:** "Testnet, no audit, no outside users yet." Ise chhupana nahi, saamne rakho.

---

## Part 5. Kya pehle karein (priority)

**P0, presentation se pehle (Option A ya B, jo bhi chuno):**
1. Campaigns ko pehli screen par laao, hero ring aur chart hatao.
2. Backers ki ginti aur har campaign ka link (`?campaign=ID`) jodo.
3. Font aur chhote text sudharo.
4. "How it works", rules, aur footer mein contract ka link jodo.
5. Crowdfund par switcher aur "Beta" shaant karo.

**P1:** apna naam aur domain, README, LICENSE, naya demo video, ek page ka PDF.

**P2 (baad mein):** campaign mein tasveer ya updates, milestones (contract badalna padega), asli MetaMask ke saath test.

---

## Part 6. Crowdfund ke saath 2-3 minute ka demo (mere paas jo chain par taiyar hai)
Maine ek **live demo campaign** banaya hai: "Hindi translation of the Arc quickstart", goal 20 USDC, 30 din, 5 USDC pehle se pledge (mere test wallet se). Ye mere throwaway wallet ka hai, aapka nahi, aur History mein test data ki tarah dikhega. Mere paas iska control hai (cancel kar sakta hoon), lekin keys sirf is sandbox mein hain, reset hone par nahi rahengi. 30 din baad ya cancel par pledge wapas lena possible hai.
1. Campaign list dikhao: "Ye ek live campaign hai: 5 mein se 20 USDC."
2. Apne wallet se 1 USDC pledge karo (2 confirm: allow aur pledge). Progress badhta dikhao.
3. Contract rules batao (upar Part 1 F), aur History tab aur explorer par verified contract dikhao.
4. Saaf bolo: "Sirf testnet, koi audit nahi, abhi koi bahar ka user nahi."
