# 10 minute ka presentation: Bounty Board (sirf bolna + live demo)

Na slides, na video. Ek screen (browser) aur aapki awaaz. Neeche jo likha hai, wahi bolna hai (apne shabdon mein thoda badal sakte ho).

## Time ka poora plan

| Time | Kya | Kitna |
|---|---|---|
| 0:00 | Namaste aur aap kaun ho | 40 sec |
| 0:40 | Ye kya hai, kyun, aur kahan kaam aata hai | 2 min |
| 2:40 | Kaise kaam karta hai (3 step, bolkar) | 30 sec |
| 3:10 | **Live demo** | 4 min 30 sec |
| 7:40 | Safe kaise hai, aur kya abhi nahi hai | 1 min |
| 8:40 | Arc team se ek sawal, aage ka plan, link | 1 min |
| 9:40 | Dhanyavaad aur sawal | baaki |

Buffer: demo mein transaction ke wait ki wajah se 30 se 60 second zyada lag sakte hain. Isliye "Safe kaise hai" (1 min) ko zaroorat ho to 30 second mein bol do.

---

## 1) Shuruaat (0:00, 40 second)

Bolo:

> Namaste. Mera naam [aapka naam] hai. Main developer nahi hoon. Maine ek chhota app banaya hai, Arc Studio ki madad se, jiska naam hai **Bounty Board**. Ye Arc ke testnet par chalta hai, yaani practice network par, asli paise nahi. Aaj main aapko dikhaunga ki ye kya hai, aur live ek bounty banakar, kaam lekar, payment tak chalaunga.

---

## 2) Ye kya hai aur kis kaam ke liye (0:40, 2 minute)

Bolo (dheere, ek ek vaakya). Poori script `speech-script-hinglish.md` ke hisse 2 aur 3 mein hai:

> **Ye kya hai.** Bounty Board ek website hai, jahan koi bhi insaan ek kaam likh sakta hai, aur us kaam ke liye ek inaam rakh sakta hai. Ye inaam USDC mein hota hai.
>
> **Paisa kahan rehta hai.** Jaise hi kaam likha jaata hai, inaam ki rakam us insaan ke paas nahi rehti. Wo ek **contract** mein lock ho jaati hai. Contract ek program hai jo blockchain par chalta hai aur apne rules khud nibhata hai. Use koi beech mein badal nahi sakta, na banane wala, aur na main.
>
> **Phir** log kaam complete karke bhejte hain. Banane wala saare kaam dekhta hai, aur ek ko **winner** chunta hai. Winner chunte hi paisa seedha winner ke wallet mein chala jaata hai.
>
> **Isse do baatein saaf hoti hain.** Kaam karne wale ko pehle se dikhta hai ki inaam lock hai. Aur banane wale ko pata hai ki paisa sirf winner ko hi jaayega.
>
> **Ek aur baat.** Is network par gas fees, yaani network ka kharcha, USDC mein hi lagta hai.

Ye kis kaam ke liye hai (do vaakya):

> Ye tab kaam aata hai jab aap kisi se koi kaam karwana chahte ho, aur chahte ho ki inaam ka paisa pehle se surakshit rakha ho, aur sabko dikhe. Aur tab bhi, jab ek kaam ke liye kai log kaam complete karke bhej sakte hain, aur aap unme se sabse achha chunna chahte ho.

---

## 3) Kaise kaam karta hai (2:40, 30 second)

Bolo:

> Teen step. **Ek:** bounty banao, paisa lock hota hai. **Do:** log kaam bhejte hain. **Teen:** aap winner chunte ho, paisa seedha winner ko. Ab main ye live karke dikhata hoon.

(Ab browser kholo. Screen par Bounty Board ka Browse tab hona chahiye.)

---

## 4) Live demo (3:10, 4 min 30 sec)

Starting screen: Bounty Board, **Browse** tab, wallet A connected, "Open only" ON.

Taiyari ke steps (presentation se 30 se 60 min pehle) ye hain, poori detail `docs/live-demo-steps.md` ke Part 1 mein:
- A se "Poster for Arc community meetup" bounty banao (1 USDC, deadline 1 week).
- B se uspar ek submission bhejo.
- Wapas A par aao. Winner mat chuno.

### 4A) Board dikhao (20 sec)
Bolo: "Ye Bounty Board hai. Yahan har coin ek khuli bounty hai, aur upar kul inaam dikh raha hai. Ye number aur chart seedha blockchain ke asli events se bante hain."
Dikhao: bada number, coin stack, chart.

### 4B) Nayi bounty post karo (80 sec, wait ke saath)
1. **Post** tab dabao. (Upar "Quick start" templates ko mat chhuna.)
2. Bharo:
   - **Title:** `Logo for a small chai shop`
   - **Description:** `We need a simple logo for our chai shop.`
   - **What counts as done:** optional, time kam ho to khali chhod do.
   - **Reward:** `1`
   - **Deadline:** **1 week**
   - **Skills:** **Design** (neeche wala chip)
3. Bolo (neeche ki "You are about to" line dikhate hue): "Ye line batati hai ki main kya karne wala hoon: 1 USDC lock."
4. **Step 1 of 2: Allow USDC** dabao, wallet mein **Confirm**. (Ho sakta hai ye step na dikhe.)
5. **Step 2 of 2: Lock 1 USDC as reward** dabao, wallet mein **Confirm**.
6. Wait ke dauraan bolo: "Blockchain ka transaction hai, 5 se 10 second lagte hain."
7. Hara tick aayega. **Browse** par jao. Coin stack mein ek aur coin gira dikhega.

### 4C) Winner chuno aur payment dikhao (70 sec)
1. **"Poster for Arc community meetup"** par click karo. Isme pehle se ek submission hai.
2. Bolo: "Dusre wallet ne kaam bheja hai. Ab main, jisne bounty banayi, winner chunta hoon."
3. **Pick winner**, phir **Confirm** dabao (ye ek rukne ka mauka hai), phir wallet mein **Confirm**.
4. Hara tick aur "Confirmed on Arc Testnet". Card list se hat jayega (ye normal hai).

### 4D) Proof dikhao (40 sec)
1. **Open only** band karo. Card "Awarded" ke saath dikhega.
2. Card kholo. **Onchain activity** mein "Reward paid out" aur **View transaction**. Link kholo (explorer). Bolo: "Ye asli transaction hai, koi bhi dekh sakta hai."
3. Wapas aao, **History** tab dabao. Bolo: "Yahan poora record hai."
4. (Time ho to) contract ke explorer page par jao. Bolo: "Code verified hai, koi bhi padh sakta hai."

---

## 5) Safe kaise hai, aur kya abhi nahi hai (7:40, 1 minute)

Bolo:

> Teen cheezein jo maine socheen. **Ek:** har bounty ki deadline zaroori hai, aur agar kisi ne kaam bhej diya hai to banane wala deadline se pehle apna paisa wapas nahi le sakta. **Do:** bounty banane wala khud apni bounty mein kaam nahi bhej sakta. **Teen:** agar winner ka wallet paisa na le sake, to payment fail hoti hai par paisa kahin nahi atakta, banane wala doosra winner chun sakta hai.
>
> **Aur ye saaf bata dun:** ye abhi sirf testnet par hai. Isko kisi third party ne audit nahi kiya. Maine apne tests kiye hain, 177 unit tests aur asli chain par 30 jaanch, aur browser se poora flow. Mainnet par jaane se pehle audit zaroori hoga.

---

## 6) Sawal aur aage (8:40, 1 minute)

Bolo:

> Mera Arc team se ek sawal hai. Arc ke docs ke mutabiq events sirf 9,999 blocks ke tukdon mein padh sakte hain, jo lagbhag 85 minute ki history hai. Isliye maine apna History tab explorer ki API se banaya. Kya explorer API par production mein bharosa kar sakte hain, ya koi official indexer ya recommended provider hai?
>
> Aage ke liye, do aur apps Beta mein hain, Escrow aur Crowdfund. Wo isi tarah ke hain par unme arbiter aur refund jaise features hain. Mujhe feedback chahiye.
>
> Link: arcstudiowork.vercel.app, aur code GitHub par hai. Dhanyavaad.

---

## 7) Taiyari checklist

**1 din pehle:** is poori file ko zor se, timer lagake, ek baar bolo. Live-demo-steps ke Part 1 aur Part 2 ek baar practice karo.
**30 se 60 minute pehle:** taiyar bounty + submission banao. Wallet mein 5+ USDC (A aur B dono). Network "Arc Testnet". Browser zoom 125%. Notifications band. Do tabs: (1) Bounty Board, (2) explorer (contract page).
**5 minute pehle:** site refresh, wallet unlock, A connected dikhe, "Open only" ON, Browse tab.

## 8) Sawal-jawab (sabse zyada puchhe jaane wale)

Jo pakka nahi pata: "Mujhe iska pakka pata nahi, main check karke bata dunga."

1. **Paisa kahan rehta hai?** "Contract mein. Banane wala, agar kaam aa chuka hai, to deadline se pehle wapas nahi le sakta. Contract ka ek owner hai (mera wallet) jo sirf emergency mode chala sakta hai, aur usme bhi paisa banane wale ko wapas jata hai, mere paas nahi."
2. **Winner na chuna to?** "Deadline ke baad 7 din ka review waqt, phir banane wala apna paisa wapas le sakta hai."
3. **Spam?** "Banane wala jise chahe chunta hai. Spam se paisa nahi atakta."
4. **Audit hua?** "Nahi. Testnet demo hai, mainnet se pehle audit zaroori hoga."
5. **Aap developer ho?** "Nahi. Arc Studio se banaya. Mai batata hoon kya chahiye aur test karta hoon."
6. **Dispute kaun suljhata hai?** "Bounty Board mein banane wala akela chunta hai. Jahan arbiter chahiye wahan Escrow (Beta) hai."
7. **Fees?** "App ki koi fees nahi, sirf network ka gas jo USDC mein hai. Exact amount mujhe pakka nahi pata."
8. **Private jaankari?** "Sab blockchain par public hota hai. Phone number ya password kabhi mat daalo."

Baaki sawal: `docs/live-demo-steps.md` Part 3 (17 sawal).

## 9) Agar kuch galat ho
- **Wallet popup nahi aaya:** browser ke extension icon (MetaMask) dabao.
- **Transaction ruka hai:** 20 second ruko, bolo "network thoda busy hai", baat jari rakho.
- **Site nahi khuli:** doosra link kholo (Netlify: gleaming-twilight-94b805.netlify.app).
- **Bilkul na chale:** History tab aur explorer page dikha ke bolo "ye pehle ki asli transactions hain", aur baat khatam karo. Ghabrana nahi, ye testnet hai.
