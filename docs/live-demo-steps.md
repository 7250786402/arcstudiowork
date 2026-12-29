# Live demo: wallet A se bounty post karke payment tak (step by step)

Ye file sirf live demo ke liye hai. Sab kuch ek wallet (A) se chalta hai, to aapko beech mein wallet badalna nahi padta.
Site: https://arcstudiowork.vercel.app (ya Netlify wala link). Network: Arc Testnet.

## Plan ek line mein
1. Presentation se 30 se 60 minute pehle (taiyari): ek bounty banao aur doosre wallet B se uspar ek submission bhejo. Winner mat chuno.
2. Live (3 minute): A se ek nayi bounty post karo, phir pehle se taiyar bounty mein winner chuno aur payment dikhao.

Ye kyun: live mein wallet badalna (A se B, phir wapas A) 30 second leta hai aur galti ka khatra hai. Taiyari mein wo kaam pehle hi ho jata hai, aur live mein "post se payment tak" saaf dikhta hai.

---

## Part 1: Taiyari (presentation se 30 se 60 minute pehle)

Chahiye: MetaMask mein A aur B dono accounts, har ek mein kam se kam 5 USDC (Arc Testnet), aur Chrome.

### 1A. A se "taiyar bounty" banao
1. Site kholo, MetaMask mein account **A** chuno, upar **Connect Wallet** dabao aur A connect karo.
2. "Switch to Arc Testnet" ka laal bar aaye to **Switch** dabao aur MetaMask mein approve karo.
3. **Bounty Board** tab, phir neeche **Post** tab dabao.
4. **Upar "Quick start" ke template buttons (Bug fix, Design, ...) ko mat dabana.** Wo poora form apne text se bhar dete hain aur aapka likha hua hata dete hain.
5. Ye bharo (copy-paste kar sakte ho):
   - **Title:** `Poster for Arc community meetup`
   - **Description:** `We need a simple poster for our Arc meetup. It should show the date, the place and the word Arc.`
   - **What counts as done (optional):** `One image link (PNG or JPG). Date, place and the word Arc must be readable.`
   - **Reward:** `1`
   - **Deadline:** **1 week** wala button.
   - **Skills:** niche wale chips mein **Design** (wo chip jo "Skills" ke neeche hai, upar wale Quick start mein nahi).
6. Neeche ek line dikhegi "You are about to: lock 1 USDC...". Padh lo.
7. **Step 1 of 2: Allow USDC** dabao, MetaMask mein **Confirm**. (Agar ye step na dikhe, seedha Step 2 dabao.)
8. **Step 2 of 2: Lock 1 USDC as reward** dabao, MetaMask mein **Confirm**.
9. Hara tick aur "Confirmed on Arc Testnet" aana chahiye. **Browse** tab mein bounty dikhni chahiye.

### 1B. B se kaam submit karo
1. MetaMask mein account **B** chuno.
2. Site mein wallet button (upar-right) dabao, **Disconnect**, phir **Connect Wallet** dabao aur is baar **sirf B** ko tick karke connect karo. Page refresh (F5).
3. Upar-right ka address dekho. Ye B ka hona chahiye.
4. **Browse** mein "Poster for Arc community meetup" par click karo.
5. "Your submission" box mein likho: `Poster link: https://example.com/arc-meetup-poster.png. Blue background, date and place at the top.`
6. **Submit work** dabao, MetaMask mein **Confirm**.
7. Tick aaye aur card mein "1 submission" dikhe.

### 1C. Wapas A par aa jao
1. MetaMask mein **A** chuno, site mein disconnect karke A se connect karo, F5.
2. Upar-right mein A ka address dekho. **Winner mat chuno.**
3. Browser tab ko aise hi khula chhod do (ya presentation ke time dobara kholo).

Check: Browse mein 3 se 4 khuli bounties dikhni chahiye, aur "Poster for Arc community meetup" mein "1 submission".

---

## Part 2: Live demo (3 minute)

Starting screen: Bounty Board ka **Browse** tab, A connected, "Open only" ON.

### Step 1: Board dikhao (20 second)
- Dikhao: bada number (khuli bounties ka total), coin stack, chart, "Live on Arc Testnet".
- Bolo: "Ye Bounty Board hai. Yahan har coin ek khuli bounty hai. Paisa contract mein lock hota hai, kisi insaan ke paas nahi."

### Step 2: Nayi bounty post karo (80 second)
1. **Post** tab dabao. (Quick start templates ko mat chhuna.)
2. Bharo:
   - **Title:** `Logo for a small chai shop`
   - **Description:** `We need a simple logo for our chai shop.`
   - **What counts as done:** optional, time kam ho to khali chhod do.
   - **Reward:** `1`
   - **Deadline:** **1 week**
   - **Skills:** **Design** (neeche wala chip)
3. Bolo (neeche wali "You are about to" line dikhate hue): "Ye line batati hai ki main kya kar raha hoon: 1 USDC lock, aur wapas tab milega jab deadline aaye."
4. **Step 1 of 2: Allow USDC** dabao, wallet mein **Confirm**. (Ho sakta hai ye step na dikhe.)
5. **Step 2 of 2: Lock 1 USDC as reward** dabao, wallet mein **Confirm**.
6. Wait ke dauraan bolo: "Wallet mein 5 se 10 second lagte hain, blockchain ka transaction hai."
7. Hara tick aaye aur **Browse** par jao. Coin stack mein ek aur coin gira dikhega.

### Step 3: Winner chuno aur payment dikhao (60 second)
1. Browse mein **"Poster for Arc community meetup"** par click karo (jisme 1 submission hai).
2. Submission dikhao. Bolo: "Dusre wallet ne kaam bheja hai. Ab main, jisne bounty banayi, winner chunta hoon."
3. **Pick winner** dabao. Wahin **Confirm** / **No** aayega. Bolo: "Yahan ek baar rukne ka mauka hai, kyunki ye wapas nahi hota."
4. **Confirm** dabao, wallet mein **Confirm**.
5. Hara tick aur "Confirmed on Arc Testnet" aayega. **Card list se gayab ho jayega** (kyunki "Open only" ON hai). Ye normal hai.

### Step 4: Proof dikhao (30 second)
1. **Open only** button dabake band karo. Card wapas dikhega "Awarded" ke saath.
2. Card kholo. Neeche **Onchain activity** mein "Reward paid out" hoga, aur **View transaction** ka link.
3. Link dabao (explorer khulega). Bolo: "Ye asli transaction hai, koi bhi dekh sakta hai."
4. Wapas aao, **History** tab dabao. Bolo: "Yahan poora record hai, naye insaan ke samajhne ke liye."

### Aakhir mein (10 second)
"Ye testnet par hai, bina audit ke. Mera ek sawal hai Arc team se..." (sawal `docs/office-hours-hinglish.md` mein).

---

## Agar kuch galat ho (plan B)
- **Wallet popup nahi aaya:** upar browser ke extensions mein MetaMask ka icon dabao. Popup wahin hota hai.
- **Transaction ruka hua hai:** 20 second ruko, bolo "Network thoda busy hai". Phir bhi na chale to `docs/demo/3-pick-winner.webm` video chalao.
- **Site nahi khuli:** doosra link kholo (Vercel ya Netlify).
- **Template ne title hata diya:** ek baar page refresh karke form dobara bharo, ya video chalao.
- **"Confirm" ke baad kuch nahi hua:** list refresh karo (F5), aur History tab dekho. Transaction chala gaya ho sakta hai.

---

## Part 3: Log kya pooch sakte hain, aur aap kya jawab do

Seedhe, sach jawab. Jo pakka nahi pata, uske liye line: "Mujhe iska pakka pata nahi, main check karke bata dunga."

1. **Ye kya hai aur kyun?**
   "Agar koi kaam karwana ho, to aksar bharosa ki dikkat hoti hai: kaam pehle ya paisa pehle. Yahan paisa pehle contract mein lock hota hai, aur kaam theek mile to winner ko seedha mil jata hai."

2. **Paisa kahan rehta hai? Kya aap use nikaal sakte ho?**
   "Contract mein. Bounty banane wala, agar kisi ne kaam bhej diya ho, to deadline se pehle apna paisa wapas nahi le sakta. Contract ka ek owner hai (mera wallet), jo sirf ek emergency mode chala sakta hai. Usme bhi paisa bounty banane wale ko wapas jata hai, mere paas nahi aata. Ye ek bharosa ki baat hai, aur main isey saaf bata deta hoon."

3. **Agar bounty banane wala kisi ko winner na chune to?**
   "Deadline ke baad, agar koi submission aaya hai, to 7 din ka review ka waqt milta hai. Uske baad bounty banane wala apna USDC wapas le sakta hai. Bina submission ke deadline ke baad turant."

4. **Koi spam submissions bhej de to?**
   "Submissions bhejna sasta hai, isliye spam ho sakta hai. Bounty banane wala jise chahe chunta hai, bakiyon ko ignore kar sakta hai. Spam se paisa nahi atakta, kyunki deadline ke baad wapas mil jata hai."

5. **Banane wala khud apni bounty mein submit kar sake to?**
   "Nahi kar sakta. Contract mana karta hai. Lekin koi doosra wallet bana ke kar sakta hai, isliye reputation ko main sirf jaankari ke liye maanta hoon."

6. **Winner ka wallet paisa na le sake to (blocklist)?**
   "Payment fail hoti hai, aur bounty khuli rehti hai. Banane wala doosra winner chun sakta hai. Paisa kahin nahi atakta."

7. **Kya ye audit hua hai?**
   "Nahi. Third-party audit nahi hua. Maine apne review aur tests kiye hain (177 unit tests, 30 live-chain checks, aur browser se poora flow). Ye testnet ka demo hai, mainnet ke liye audit zaroori hoga."

8. **Kya asli paise (mainnet) par chalta hai?**
   "Abhi nahi. Sirf Arc Testnet par. Mainnet se pehle audit aur aur testing chahiye."

9. **Code kisne likha? Kya aap developer ho?**
   "Main developer nahi hoon. Maine Arc Studio se banaya. Wahi contract likhta hai, aur main kya chahiye wo batata hoon aur test karta hoon."

10. **Winner kaise chuna jaata hai? Koi dispute ho to?**
    "Bounty banane wala akela chunta hai. Is app mein koi arbiter nahi hai. Ye ek bharosa ka maanak hai. Jahan arbiter chahiye wahan Escrow app hai (Beta), jisme arbiter hota hai."

11. **Fees kitni hai?**
    "Is app ki koi fees nahi. Sirf network ka gas, jo Arc par USDC mein lagta hai. Exact amount mujhe pakka nahi pata, main check karke bata dunga."

12. **Kya submission aur bounty ki details public hain?**
    "Haan, sab kuch blockchain par hota hai aur public hai. Isliye private jaankari (phone number, password) kabhi submission mein mat daalo."

13. **Kitne log use kar rahe hain?**
    "Abhi tak sirf main aur mere tests. Ye ek shuruaati demo hai, aur main feedback chahta hoon."

14. **Doosre tokens (sirf USDC kyun)?**
    "Abhi sirf USDC, kyunki Arc par gas bhi USDC hai, to ek hi cheez chahiye. Doosre tokens baad mein sochunga."

15. **Ek se zyada winner ho sakte hain?**
    "Abhi nahi. Ek bounty, ek winner. Aage kuch aur modes ho sakte hain."

16. **Kya main contract khud dekh sakta hoon?**
    "Haan. Contract explorer par verified hai, aap code padh sakte ho: https://explorer.testnet.arc.io/address/0x529d7675ad15d92a236a52f86298c3b0b845d02e"

17. **Aage kya plan hai?**
    "Escrow aur Crowdfund (Beta) ko pura karna, feedback lena, aur kisi ke saath audit ke baare mein baat karna."

---

## Part 4: Kuch jo aap present mein jod sakte ho (meri salah)

Aap abhi sirf "post se payment tak" dikha rahe ho. Ye sab 10 se 20 second mein jod sakte ho:

1. **Verified contract ka explorer page (15 second).** Payment ke baad bolo: "Aur ye contract ka code hai, koi bhi padh sakta hai." Isse bharosa banta hai.
2. **History tab (10 second).** Ye naye insaan ke liye samajhne ka sabse achha tareeka hai. Plan mein pehle se hai.
3. **Chart dobara dikhao (5 second).** Post ke baad chart par line badhi hogi, aur payment ke baad ghati hogi. Bolo: "Ye chart contract ke asli events se bana hai."
4. **Escrow ya Crowdfund ka ek screenshot (5 second).** Bolo: "Ye aur do apps Beta mein hain, same tareeka." Isse dikhta hai ki aap ek ecosystem bana rahe ho, sirf ek app nahi.
5. **Ek asli sawal Arc team se (20 second).** Best: "Docs ke mutabiq events 9,999 blocks ke tukdon mein padhte hain (lagbhag 85 minute). Maine History explorer API se banayi. Kya uspar production mein bharosa kar sakte hain, ya koi official indexer hai?"
6. **Aakhir mein link slide:** Vercel ka link aur GitHub, taaki log khud try kar sakein.

**Jo mat jodo:** zyada features dikhana, ya Escrow/Crowdfund ko live chalane ki koshish. Time kam hai aur transactions mein 5 se 10 second lagte hain.

## Practice
Is poori flow ko ek baar (aur behtar do baar) apne wallet se chala ke dekho, taaki wallet ke popups aur wait ki aadat ho jaye. Timer lagake dekho: Part 2 ko 3 minute mein khatam karna hai.
