# Crowdfund: AI jaisi lagne wali cheezein, aur kya badla

Ye list purane Crowdfund page ki hai (jo screenshots mein dikha) aur har ek ke saamne naya hal. "Aaj ka status" maine naye page par browser mein dekh ke likha hai (desktop 1280 px aur phone 390 px).

## 1. Purane page mein jo "AI jaisa" tha, aur ab kya hai

| # | Purana (nishaan) | Ab (naya) | Status |
|---|---|---|---|
| 1 | Neela gradient background aur har kone mein chamak | Ek saada halka-grey background (`#F5F6F7`), koi gradient nahi | Hataya |
| 2 | Kaanch jaise (glass) gol cards | Sirf 1 px ki line wale saade dabbe, 6 px ke kone | Hataya |
| 3 | Bada 3D ring jo hero ban jata hai, aur mouse se tilt hota tha | Ring aur tilt hata diye. Har campaign ke liye ek patli progress bar | Hataya |
| 4 | Chart "Held in all campaigns", jo kisi ko kuch nahi batata | Hata diya. Uski jagah sab events ki ek asli table (kab, kya, kaun, kitna, tx link) | Hataya |
| 5 | Teen stat tiles (Live, Started, Funded) | Hata diye. Ginti ab heading mein hai ("Open campaigns (1)") | Hataya |
| 6 | "Live on Arc Testnet, synced just now" pill, sab page par | Hata diya. Sirf ek line: "USDC campaigns on Arc Testnet" | Hataya |
| 7 | Space Grotesk aur DM Sans (jo bahut apps mein hota hai) | Public Sans text ke liye. Numbers, addresses aur tx ke liye system ka monospace | Badla |
| 8 | Chhota (11 se 12 px), halka text | Body 17 px, chhota text kam se kam 14 px, contrast naapa hua: aam aur halka text 7.4:1 se upar, link 10:1, laal 7.3:1, hara status text 6.5:1 (sab AA ke 4.5:1 se upar) | Badla |
| 9 | Pehli screen par campaign nahi, ring dikhta tha | Pehle heading, phir seedhe open campaigns ki list | Badla |
| 10 | Sab kuch ek jaisa gol dabba, kuch bhi alag nahi | Ek hi kaam ke liye ek hi tarah: list (rows), campaign page, table | Badla |
| 11 | Backers ki ginti nahi thi | Har row aur page par "1 backer" (events se gina hua) | Joda |
| 12 | Har campaign ka apna link nahi tha | `/?app=crowdfund&campaign=3` jaisa link, "Copy link" button, browser ka back button kaam karta hai | Joda |
| 13 | Har page par "Beta" chip aur app switcher | Crowdfund ke page par hata diya. Footer mein dusre apps ke links | Hataya |
| 14 | Hara chamakta tick jo screen ke beech aata tha (glow wala) | Crowdfund par hata diya. Confirmation ka toast aur panel mein turant dikhta hai | Hataya |
| 15 | Count-up animation aur har card ka fade-in | Koi nahi. Sirf progress bar. Motion ka asar sirf focus (outline) mein | Hataya |
| 16 | Generic copy ("Discover", "Mine") | Kaam batane wale naam: "Campaigns", "Start", "My activity", "History" | Badla |
| 17 | Default grey wallet button | Wahi flat style ka wallet button, jisme address aur USDC balance dikhta hai | Badla |
| 18 | Test data (E2E campaigns) History mein bhara hua | Default mein chhupa hai. Ek checkbox se dikha sakte ho: "Include N campaigns made by automated test runs" | Badla |

## 2. Maine jo galti pehle ki thi (research ke baad sudhari)
Mere pehle ke "Option A" mein kagaz jaisa rang, serif font aur numbered steps the. Research ke mutabiq wo bhi ab ek naya template hai. Isliye naye page mein: koi serif nahi, koi cream rang nahi, koi `01 / 02 / 03` numbering nahi, koi "eyebrow" label nahi. "How it works" ek saadi bullet list hai jisme har line ka pehla hissa bold hai.

## 3. Jo ab bhi kisi ko generic lag sakta hai (sach batata hoon)
- **Layout ek list hai.** Ye bahut crowdfunding sites jaisa hi hai. Ye jaan-boojh kar saada rakha hai, par ye "alag dikhne wala" design nahi hai.
- **Public Sans** ek achha, kam istemal hone wala font hai, par "kisi ne bahut soch ke chuna" wala nishaan nahi. Maine wajah likhi hai (padhne layak), par ye meri rai hai.
- **Heading:** "Back an idea. If it falls short, you get your USDC back." ek slogan hai. Wo sach hai (contract refund deta hai) par slogan hi hai.
- **Neela button** (`#173B73`) ek hi accent hai. Mujhe nahi pata ki ye Arc ke brand se milta hai ya nahi. Maine sirf ek gehra neela chuna.
- **Bounty Board aur Escrow abhi purane dark glass style mein hain.** Crowdfund ka naya page unse alag dikhta hai. Presentation sirf Crowdfund ki hai to theek hai, par agar log site ke baaki apps kholenge to farq dikhega.
- **Platform ke badge** ("Built with Arc Studio") phone par kuch hisse dhak sakta hai. Wo mere control mein nahi hai.
- **Share image (`og.png`)** abhi Bounty Board ki hai. Crowdfund ka link share karne par wohi image dikhegi. Alag image banane ka kaam baaki hai.
- **Purane Crowdfund components** (`CampaignCard`, `CampaignActivity`) ab use nahi hote par repo mein pade hain. Maine unhe hataya nahi.

## 4. Jo maine check kiya
- Lint aur typecheck: 0 errors, 0 warnings. Production build theek bana.
- Browser mein poora flow (asli UI, asli transactions): campaign banana, pledge, cancel, refund. **4 mein se 4 pass.**
- Accessibility audit (axe) 9 jagah (campaigns, campaign page, start form, History, desktop aur phone, aur wallet connected creator view): **koi violation nahi** (platform ka "Built with Arc Studio" badge chhodkar).
- Phone par campaign page mein ab pehle title, phir funding panel, phir kahani aur table. Desktop par panel daayein sticky.
- Naye page par console mein koi error nahi.

## 5. Jo maine nahi kiya
- **Live site par deploy:** mera deploy tool abhi mere paas nahi hai. GitHub push ke baad Vercel ya Integrations se Netlify deploy karo.
- **Asli MetaMask se ek baar poora flow.**
- **Kisi insaan ko dikha ke feedback lena** ki ye "AI jaisa" lagta hai ya nahi. Ye meri rai hai, aur sirf 3 se 5 logon ko dikha ke hi pakka hoga.
