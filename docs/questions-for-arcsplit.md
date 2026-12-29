# Questions for the ArcSplit presenter

What I saw on arcsplit.xyz (I did not connect a wallet or send anything, so I do not know how it works inside):
- "USDC Payment Splitter", with the line "Non-custodial, Arc Mainnet, No fees".
- Tabs: Send, Saved, Templates, History, Analytics.
- Three steps: Amount, Recipients, Review. A note says USDC supports up to 6 decimal places.

Pick ONE or TWO. Ask them as questions, not as claims. Start with one thing you liked, then your question.

## 1. What if one transfer fails in the middle?
- Why: a split sends money to several people. If one address cannot receive USDC (for example it is blocked), the app may stop everything, or send to some people and not others.
- Hinglish: "Agar 5 logon mein split karna hai aur ek ka transfer fail ho jaye, to baaki 4 ko paisa jata hai ya poora split ruk jata hai?"
- English: "If I split to five people and one transfer fails, do the other four still go through, or does the whole split stop?"
- Follow-up: "Agar adhura chala jaye to user ko kaise pata chalta hai ki kise mila aur kise nahi?"

## 2. How many recipients, and what about gas?
- Why: more recipients means more work and more gas (the fee, which is paid in USDC on Arc). A single transaction can only do so much.
- Hinglish: "Ek baar mein kitne logon mein split kar sakte hain, koi limit hai? Zyada log hon to gas kitna lagta hai, aur kya app pehle se dikhata hai?"
- English: "Is there a limit on recipients in one split, and does the app show the gas cost before I confirm?"
- Follow-up: "Agar limit se zyada log hon to app kya karta hai: rok deta hai ya kai transactions mein tod deta hai?"

## 3. How do you handle rounding (6 decimals)?
- Why: USDC has 6 decimals, so 10 USDC split among 3 people is 3.333333 each, and 0.000001 is left over.
- Hinglish: "Jab amount barabar nahi bantta (jaise 10 USDC ko 3 logon mein), to bacha hua chhota hissa kisko jata hai?"
- English: "When the amount does not divide evenly, such as 10 USDC among 3 people, who gets the leftover?"
- Follow-up: "Percentage wale split mein bhi yahi hota hai?"

## 4. Where is Saved, Templates and History stored?
- Why: if it is in the browser only, it disappears when the browser is cleared or on another device. If it is read from the chain, it is permanent.
- Hinglish: "Saved, Templates aur History ka data kahan rehta hai: mere browser mein ya chain par? Doosre device par dikhega?"
- English: "Where are Saved, Templates and History stored, in my browser or onchain? Do I see them on another device?"
- Follow-up: "Analytics ka data kahan se aata hai?"

## 5. Is it live on mainnet with real funds?
- Why: the site says Arc Mainnet. Real money needs a review.
- Hinglish: "Aapne Arc Mainnet likha hai. Kya yeh asli paise ke saath live hai? Kya code ya contract ka koi audit ya review hua hai?"
- English: "It says Arc Mainnet. Is it live with real funds, and has the code or contract been reviewed or audited?"
- Follow-up: "Agar koi bug mile to kaun fix karega, aur kaise pata chalega?"

## 6. What does "non-custodial" mean here, and what do I approve?
- Why: in some apps you approve a contract to spend your USDC. The amount of that approval matters for safety.
- Hinglish: "Non-custodial ka matlab kya hai yahan: paisa contract se jata hai ya mere wallet se alag-alag transfers hote hain? Kya mujhe kisi contract ko USDC kharch karne ki ijazat (approve) deni padti hai, aur kitni?"
- English: "By non-custodial, does the money go through a contract or does my wallet send separate transfers? Do I approve a contract to spend my USDC, and how much?"
- Follow-up: "Approval ko baad mein wapas le sakte hain?"

## 7. How do you protect against a wrong address?
- Why: sending USDC to the wrong address cannot be undone.
- Hinglish: "Galat address par bhejne se bachne ke liye Review step mein kya dikhate ho? Kya address check hota hai?"
- English: "What does the Review step show to protect me from a wrong address? Do you validate addresses?"

## 8. What does "No fees" mean?
- Hinglish: "No fees ka matlab kya hai: sirf network ka gas dena hai, ya app ki bhi koi fee aayegi? Aage plan kya hai?"
- English: "Does no fees mean only network gas, or will the app charge a fee later?"

## 9. How did you build and test it?
- Hinglish: "Aapko banate waqt sabse mushkil kya laga? Kaise test kiya (asli wallets se, ya sirf test ke saath)? Kya Arc Studio ya koi aur tool use kiya?"
- English: "What was the hardest part, and how did you test it? Did you use Arc Studio or another tool?"

## Which to ask first
1. If they have not already explained it, ask number 1 or number 4. Both come directly from what the site shows.
2. If they mention mainnet and real money, ask number 5.
3. Keep it short: one thing you liked, one line from your own experience, one question.

## A few things not to do
- Do not say it is unsafe or has bugs. You do not know that. Ask.
- Do not ask more than two questions.
- If they answer that something is not decided yet, thank them and move on.
