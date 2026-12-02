# Vercel update and Escrow wallet test

## Part 1: Vercel ko naye Escrow par lagao (5 minute)

Vercel naya Escrow tabhi dikhayega jab uska address badla ho, kyunki ye address build ke waqt app mein pak jaata hai.

1. vercel.com kholo, apna project **arcstudiowork** par click karo.
2. Upar **Settings** dabao.
3. Left menu mein **Environment Variables** dabao.
4. List mein `VITE_ESCROW_ADDRESS` dhundho. Uske saamne **teen dot (...)** dabao, phir **Edit**.
5. Value ko hata ke ye paste karo:
   `0x3addc8c4e5ca5f7e98a61ebc3c7232ef09cb3b6c`
6. **Save** dabao. Agar "Redeploy" ka option dikhe to abhi mat dabana.
7. **GitHub par push karo** (Integrations, GitHub, push). Vercel apne aap naya build banayega, aur ab usme naya address jayega.
8. Agar push pehle hi ho chuka tha: upar **Deployments** dabao, sabse upar wali deployment ke saamne **teen dot**, phir **Redeploy**. Wahan "Use existing Build Cache" ka tick **hata do**, phir Redeploy.
9. 1 se 2 minute baad `arcstudiowork.vercel.app` kholo, Escrow tab dabao, aur New deal se ek chhoti deal try karo. Ya neeche wale test mein hi ise check kar lo.

**Zaroori:** env var pehle badlo, push baad mein. Ulta karoge to pehle purane address ke saath build ban jaayega aur Redeploy karna padega.

## Part 2: Escrow wallet test, naye contract par (20 minute)

Abhi Netlify link par karo: https://gleaming-twilight-94b805.netlify.app (isme naya Escrow pehle se laga hai).
Accounts: **A** = buyer, `0xDaa2...20A1`. **B** = seller, `0x5b2a9643C31B214946c4fAF978b8df717Dbe8Bf3`.

### Test 2: seedha raasta
**Step 1, A se deal banao.**
1. MetaMask mein A chuno. Site par Disconnect, phir A se Connect, refresh. Upar address `0xDaa2...20A1` hona chahiye.
2. Upar **Escrow** tab, phir **New deal**.
3. Bharo: Seller wallet `0x5b2a9643C31B214946c4fAF978b8df717Dbe8Bf3`, Amount `1`, Title `Test deal: logo`, Terms `Seller delivers one logo file.`, Delivery deadline **1 week**, Auto-release **3 days** (arbiter khali).
4. "You are about to..." line padho. Address B ka hai ya nahi, check karo.
5. **Step 1 of 2: Allow USDC**, MetaMask Confirm. Phir **Step 2 of 2: Lock 1 USDC in escrow**, Confirm.
Dikhna chahiye: toast, hara tick, **My deals** mein deal "Funded", vault ka darwaza band.

**Step 2, B se accept aur deliver.**
1. MetaMask mein B chuno. Site par Disconnect, phir B se Connect (popup mein sirf B tick), refresh. Address `0x5b2a...8Bf3` hona chahiye.
2. **Escrow, My deals** mein deal kholo.
3. **Accept deal** dabao (payout address mein B ka hi rehne do), Confirm.
4. **I have delivered** dabao, Confirm.

**Step 3, A se release.**
1. A chuno, Connect, refresh. Deal kholo.
2. **Release 1 USDC to seller** dabao. Ek panel aayega "Release the payment?" jisme amount aur seller ka address likha hoga. Padho.
3. **Yes, release it** dabao, Confirm.

**Step 4, paisa nikalo (kisi se bhi).**
1. Deal mein **Send 1 USDC to seller payout** dabao, Confirm.
2. B ke MetaMask mein 1 USDC aa jaana chahiye.

**Timeline check:** deal ke andar Timeline mein ye steps tx link ke saath dikhne chahiye: Deal created, **Seller accepted the terms** (ab asli tx link ke saath, naya), Seller marked it delivered, Payment released, Seller withdrew payout.

### Test 2b: seller refund (naya feature)
1. A se ek aur chhoti deal banao (amount `1`, wahi settings).
2. B se **Accept deal** dabao.
3. B se **Return USDC to buyer** dabao, phir **Yes, return it**, Confirm.
4. Ab deal "Refunded" dikhegi aur ek button aayega **Send 1 USDC to buyer**. Wo dabao, Confirm. A ke paas 1 USDC wapas aana chahiye.
Pehle ye ek hi step mein hota tha, ab do step hain (naye contract mein pull-based).

### Kya batana hai
Har step ke baad PASS ya FAIL. FAIL ho to screenshot. Main chain par khud check kar lunga.
