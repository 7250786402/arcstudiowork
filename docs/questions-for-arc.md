# Arc team se poochne ke sawal (sab asli, aapke project se nikle)

> **Update (docs padhne ke baad):** Arc ke official docs mein mere pehle ke do sawalon ke jawab pehle se hain. (1) `eth_getLogs` ki limit 10,000 blocks hai aur tareeka 9,999 ke tukdon mein padhna hai (https://docs.arc.io/arc/references/rpc-endpoints.md). (2) Arc par finality 1 second se kam mein deterministic hai, to ek receipt kaafi hai (https://docs.arc.io/arc/concepts/deterministic-finality.md). Isliye in dono ko Arc team se mat poochho. Sawal 1 ab sirf explorer API ke bharose ke baare mein hai. Reputation ke liye Arc par ERC-8004 ke registries bhi hain (https://docs.arc.io/arc/references/contract-addresses.md), to sawal 4 aise poochho: "ERC-8004 ke registries insaani contributors ke liye bhi hain, ya sirf AI agents ke liye?" Poori research `docs/crowdfund-research.md` mein hai.


Har sawal ke saath likha hai: aapke saath asli mein kya hua, kya aapne try kiya, aur kya poochna hai. Isse sawal "fake" nahi lagta, kyunki aap ek sachi dikkat ke saath aa rahe ho.

Kaise poochna hai (3 vaakya): 1) "Mere saath ye hua." 2) "Maine ye try kiya." 3) "To sahi tareeka kya hai?"
Ek baar mein sirf 1 ya 2 sawal poochho.

---

## 1. Purani history kaise padhein (sabse achha sawal)

**Asli mein kya hua:** public RPC se purane events padhne gaya to 10,000 blocks ka range mana kar diya, 5,000 chala (maine 11 November ko naapa). Isliye maine explorer ki API se events padhna shuru kiya.
**Maine kya try kiya:** chhote ranges, aur phir explorer API (`/api/v2/addresses/<address>/logs`), jisme range ki limit nahi mili aur CORS khula hai.
**Sawal (English, bolne ke liye):** "Per the Arc docs, eth_getLogs is limited to 9,999 blocks per call, which is about 85 minutes of history. I built my History tab on the explorer API instead. Is the explorer API something I can rely on in production, or is there an official indexer or a recommended provider?"
**Hinglish:** "Docs ke mutabiq events 9,999 blocks ke tukdon mein padh sakte hain (lagbhag 85 minute). Maine History explorer API se banayi. Kya uspar production mein bharosa kar sakte hain, ya koi official indexer ya recommended provider hai?"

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
