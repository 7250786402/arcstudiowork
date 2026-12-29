# Arc team se poochne ke sawal (sab asli, aapke project se nikle)

Har sawal ke saath likha hai: aapke saath asli mein kya hua, kya aapne try kiya, aur kya poochna hai. Isse sawal "fake" nahi lagta, kyunki aap ek sachi dikkat ke saath aa rahe ho.

Kaise poochna hai (3 vaakya): 1) "Mere saath ye hua." 2) "Maine ye try kiya." 3) "To sahi tareeka kya hai?"
Ek baar mein sirf 1 ya 2 sawal poochho.

---

## 1. Purani history kaise padhein (sabse achha sawal)

**Asli mein kya hua:** public RPC se purane events padhne gaya to 10,000 blocks ka range mana kar diya, 5,000 chala (maine 11 November ko naapa). Isliye maine explorer ki API se events padhna shuru kiya.
**Maine kya try kiya:** chhote ranges, aur phir explorer API (`/api/v2/addresses/<address>/logs`), jisme range ki limit nahi mili aur CORS khula hai.
**Sawal (English, bolne ke liye):** "The public RPC rejected an eth_getLogs range of 10,000 blocks. I switched to the explorer API. Is that the recommended way to read old events on Arc, and is it stable enough to build on, or should I use a provider?"
**Hinglish:** "Purane events padhne ke liye public RPC 10,000 blocks mana karta hai. Maine explorer API use ki. Kya ye sahi tareeka hai aur kya uspar bharosa kar sakte hain, ya koi provider lena chahiye?"

## 2. Kya ek transaction ka receipt hi "final" maanein

**Asli mein kya hua:** mera app transaction ke receipt (status success) ke baad hi "Confirmed" dikhata hai. Arc ke baare mein padha hai ki yahan finality deterministic hoti hai.
**Maine kya try kiya:** sirf ek receipt ka wait. Zyada confirmations ka wait nahi kiya.
**Sawal (English):** "My app shows 'Confirmed' as soon as it gets a successful receipt. Because Arc has deterministic finality, is one receipt enough to treat the transaction as final, or should an app wait for something else?"
**Hinglish:** "Mera app receipt milte hi 'Confirmed' dikhata hai. Arc par finality deterministic hai, to kya ek receipt kaafi hai, ya kuch aur bhi dekhna chahiye?"

## 3. Blocklisted address ko payment

**Asli mein kya hua:** USDC ke blocklist ke karan agar winner ka address blocked ho, to payment fail hoti hai. Maine live-chain test mein ye asli USDC par dekha, aur contract aise banaya ki payment fail ho to bounty khuli rahe aur banane wala doosra winner chun sake.
**Maine kya try kiya:** payment ko revert karna, taaki paisa na atke.
**Sawal (English):** "If a winner's address is blocklisted in USDC, my payout fails and the creator has to pick someone else. Is there a recommended pattern on Arc for handling recipients who cannot receive USDC?"
**Hinglish:** "Agar winner ka address USDC mein blocklisted ho to payout fail hota hai, aur banane wale ko doosra winner chunna padta hai. Kya Arc par aise recipients ke liye koi recommended tareeka hai?"

## 4. Reputation aur Sybil

**Asli mein kya hua:** mere contract mein har wallet ki "earned" aur "won" ginti hai. Koi extra wallets banake ise badha sakta hai, isliye maine ise sirf jaankari ke liye maana hai, aur UI mein dikhaya bhi nahi.
**Maine kya try kiya:** creator ko apni bounty mein submit karne se roka, par naye wallets se wo phir bhi ho sakta hai.
**Sawal (English):** "Contributor reputation in my app can be inflated with extra wallets, so I treat it as informational only. Is there a recommended identity or reputation building block on Arc I should use instead?"
**Hinglish:** "Meri app mein reputation extra wallets se badhayi ja sakti hai, isliye main use sirf jaankari ke liye maanta hoon. Kya Arc par koi recommended identity ya reputation ka tareeka hai?"

## 5. Doosri chain se bounty post karna (jigyasa ka sawal)

**Asli mein kya hua:** ye maine abhi **try nahi kiya**. Ye ek asli jigyasa hai: log doosri chain se USDC la kar seedha bounty post karna chahenge.
**Sawal (English):** "I haven't tried this yet. Can a CCTP transfer into Arc call my contract directly, so someone can post a bounty from another chain in one step?"
**Hinglish:** "Ye maine abhi try nahi kiya. Kya CCTP se aaya USDC seedha mere contract ko call kar sakta hai, taaki koi doosri chain se ek hi step mein bounty post kar sake?"
(Ye "maine try nahi kiya" saaf bolna, fake nahi lagega.)

## 6. Arc Studio ke liye feedback (agar Arc Studio team se koi ho)

**Asli mein kya hua:** Arc Studio ke agent ko asli browser mein test chalane ke liye haath se kaam karna pada, kyunki sandbox mein system fonts aur ek library (libnspr4) nahi thi. Phir ek nakli wallet bana ke asli transactions ke saath UI test kiya.
**Sawal (English):** "Running a real browser to test my app needed manual setup: no system fonts and a missing library. A ready browser and a wallet mock for tests would help non-developers test what they build. Is that something Arc Studio plans?"
**Hinglish:** "Asli browser mein test chalane ke liye haath se setup karna pada (fonts aur ek library nahi thi). Agar ek ready browser aur test ke liye wallet mock mil jaye to non-developers apne apps test kar payenge. Kya Arc Studio mein aisa planned hai?"

---

## Kaunsa kab poochna

- **Pehle (agar ek hi poochna ho):** sawal 1. Ye aapne khud naapa hai aur isi se aap ek asli builder dikhte ho.
- **Doosra (agar mauka mile):** sawal 2 ya 3, kyunki ye seedha contract design se judte hain.
- **Agar Arc Studio ki team maujood ho:** sawal 6.
- **Jigyasa:** sawal 5, bas "maine try nahi kiya" ke saath.

## Kya nahi karna
- Aise sawal mat poochho jinka jawab aap khud docs mein dhundh sakte ho ("Arc kya hai?").
- Token ya price ke baare mein mat poochho.
- Jo aapne nahi kiya wo kiya hua mat bolo. Sirf sach.
