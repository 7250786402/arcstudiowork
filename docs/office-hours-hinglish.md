# Regional office hours: Bounty Board (Hinglish script)

Ye script bolne ke liye hai. Sab kuch aapke apne project ke sach par based hai. App ki screens English mein hain, isliye button ke naam English mein hi bolna (jaise Pick winner). Baaki sab aap Hinglish mein bol sakte ho.

## 1. Shuruaat (20 second)

"Namaste, mera naam [aapka naam] hai. Main developer nahi hoon. Maine Arc Studio ki madad se Arc Testnet par ek Bounty Board banaya hai. Isme koi apna kaam aur uska USDC inaam contract mein lock karta hai, aur jo sabse achha kaam kare, contract use paisa de deta hai."

## 2. Do minute ka demo (screen share karte hue)

| Time | Boliye | Click |
|---|---|---|
| 0:00 | "Ye mera Bounty Board hai. Ye abhi testnet par hai, yaani asli paisa nahi." | Home page dikhao |
| 0:20 | "Har coin ek khuli bounty hai. Ye chart contract ke asli events se bana hai, nakli data nahi." | Coin stack aur chart par ungli rakho, phir Browse |
| 0:40 | "Maine ek bounty post ki thi, aur doosre wallet se kisi ne kaam submit kiya." | Demo bounty kholo, submission dikhao |
| 0:55 | "Ab main winner chunta hoon. Pehle ye mujhse confirm karta hai, kyunki ye wapas nahi hota." | Pick winner dabao, confirm panel dikhao, wallet mein confirm |
| 1:15 | "Dekhiye, reward chala gaya, aur transaction ka link bhi hai." | Hara tick, phir Activity ka link |
| 1:35 | "Har bounty ka deadline hota hai, banane wala apni hi bounty par kaam submit nahi kar sakta, aur payment fail ho jaaye to bhi paisa kahin atakta nahi." | History tab kholo |
| 1:50 | "Mera aapse ek sawal hai." | Neeche ke sawal 1 ya 2 poochho |

Wallet slow ho to History tab dikhate hue bolte raho. Fail ho jaaye to explorer par verified contract ka page dikhao, ya 60 second ki backup recording chalao.

## 3. Agar 5 se 6 minute milein, ye hissa jodo

**Problem (30 second):** "Online kaam ke baad paisa lene mein aksar bharosa ki dikkat hoti hai. Ya to kaam karne wala pehle kaam kare aur paise ka intezaar kare, ya paisa dene wala pehle de aur kaam ka. Bounty Board mein paisa pehle se contract mein lock rehta hai."

**Kaise kaam karta hai (1 minute):** "Banane wala task, inaam aur deadline likhta hai aur USDC lock karta hai. Log apna kaam submit karte hain. Banane wala ek winner chunta hai, aur contract seedha use paisa de deta hai."

**Kya kya jaanch hui (45 second):** "Contract explorer par verified hai, yaani koi bhi uska code padh sakta hai. 177 unit tests pass hue, 30 jaanch asli chain par hui, aur ek browser se poori screen bhi asli transaction ke saath chalayi gayi. Ek bhi third-party audit nahi hua, isliye ye abhi sirf testnet ke liye hai."

**Jo seekha (45 second):** "Browser testing ne teen bug pakde jo mere tests nahi pakad paye. Ek yeh ki release ke baad deal list se gayab ho jaati thi jabki paisa abhi nikalna baaki tha."

**Aage ka plan (20 second):** "Escrow aur Crowdfund bhi isi engine par bane hain, par unki screens abhi development mein hain, isliye unhe Beta likha hai."

## 4. Arc ki team se poochne ke sawal (ek ya do chuno)

1. **Purani history kaise padhein.** "Arc ke docs ke mutabiq events sirf 9,999 blocks ke tukdon mein padh sakte hain, jo lagbhag 85 minute ki history hai. Isliye maine apna History tab explorer ki API se banaya. Kya explorer API par production mein bharosa kar sakte hain, ya koi official indexer ya recommended provider hai?"
2. **Doosri chain se bounty.** "Kya CCTP se aaya USDC seedha mere contract ko call kar sakta hai, taaki koi doosri chain se ek hi step mein bounty post kar sake?"
3. **Reputation.** "Extra wallets bana ke kisi ki reputation badhayi ja sakti hai, isliye main use sirf jaankari ke liye dikhata hoon. Kya Arc par koi recommended identity ya reputation ka tareeka hai?"
4. **Arc Studio ke liye feedback.** "Arc Studio ke agent ko asli browser chalane ke liye haath se kaam karna pada, kyunki sandbox mein system fonts aur ek library nahi thi. Agar ready browser aur test ke liye nakli wallet mile, to non-developers apne apps test kar payenge."

Bolne ke liye English mein: "I have one question for you." phir sawal Hinglish mein ya English mein, jo aapko aaye.

## 5. Log aapse ye pooch sakte hain

- **"Kya ye audited hai?"** "Nahi, third-party audit nahi hua. Maine contract ka review, static scan, unit tests aur asli chain par tests chalaye hain. Isliye ye sirf testnet ke liye hai."
- **"Mainnet par kab aayega?"** "Abhi nahi. Pehle audit aur zyada testing chahiye."
- **"Solidity aapne likhi?"** "Nahi, Arc Studio ne meri baat se likhi, aur maine use tests se jaancha."
- **"Spam submissions se kya hoga?"** "Banane wala apni bounty cancel nahi kar sakta jab tak submissions hain, par deadline aur 7 din ke baad wo apna paisa wapas le sakta hai. Isliye paisa hamesha ke liye nahi phansta."
- **"Reputation nakli ho sakti hai?"** "Haan, extra wallets se. Isliye wo sirf jaankari ke liye hai."
- **"Fees kitni?"** "Arc par gas bhi USDC mein hota hai, alag token nahi chahiye. Fees ka exact number mujhe pakka yaad nahi, main check karke bata dunga."
- **"Agar winner ka address USDC le hi na sake?"** "Payment fail ho jaati hai, kuch nahi badalta, aur banane wala doosre kisi ko winner chun sakta hai."
- **"Agar USDC jaari karne wale ne contract block kar diya?"** "To usme jitna paisa hoga wo freeze ho jaayega. Is code se wo theek nahi ho sakta, isliye main use khuleaam batata hoon."

Jo aapko pakka nahi pata, wahi bolo: **"Mujhe iska pakka pata nahi, main check karke aapko bata dunga."** Ye theek hai.

## 6. Chhote shabdon ka matlab

- **Contract:** blockchain par chalne wala program jo paisa rakhta hai aur niyam se bhejta hai.
- **Wallet:** aapka account jisse aap transaction karte ho (jaise MetaMask).
- **Testnet:** practice network, isme paisa asli nahi hota.
- **USDC:** ek stablecoin, jiski keemat 1 dollar ke aas-paas rehti hai.
- **Verified contract:** jiska source code explorer par sabko dikhta hai.
- **Deadline:** jab tak kaam submit ho sakta hai.
- **Event:** contract mein hui har baat ka record (kisne kya kiya).
- **Gas:** transaction chalane ki fees. Arc par ye bhi USDC mein hoti hai.

## 7. Bolne ke tips

- Dheere bolo. Ek vaakya mein ek hi baat.
- Slides ya script padhkar mat bolo. Keywords dekho aur apne shabdon mein bolo.
- Transaction chal rahi ho to chup mat raho: "Abhi network confirm kar raha hai, ek-do second."
- English shabd (wallet, deadline, contract) jaise hain waise bolo, unka Hindi anuvaad mat karo.
- Aakhir mein dhanyavaad bolo aur link repeat karo: arcstudiowork.vercel.app

## 8. Demo se pehle ye jaanch lo

Checklist aur demo ki tayyari (2 din pehle MetaMask se bounty aur submission banana) `docs/office-hours-kit.md` ke section 5 aur 7 mein hai.
