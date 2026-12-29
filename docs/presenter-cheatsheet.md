# Presenter cheat sheet: Bounty Board (1 page)

Aapko kuch banana nahi hai. Teen cheezein taiyar hain:

| Cheez | File | Kaise kholein |
|---|---|---|
| Slides (8) | `docs/slides/bounty-board.html` | Chrome mein kholo. Aage: arrow key ya click. Fullscreen: **F** |
| Video 1: bounty post karna | `docs/demo/1-bounty-post.webm` | Chrome mein drag karke kholo (ya VLC) |
| Video 2: doosra wallet kaam submit karta hai | `docs/demo/2-submit-work.webm` | Wahi |
| Video 3: winner chunna, paisa milna, History | `docs/demo/3-pick-winner.webm` | Wahi |

Files laptop par laane ke liye: Arc Studio mein **Code** tab se `docs` folder ki files download karo, ya **Download Code** dabao. Videos GitHub par nahi jaati (bade hain).
Slides mein `[Aapka naam]` ko apne naam se badal do (file ko Notepad mein kholo).

## Kaise present karein (teen tareeke, jo aapko aaye)

**Tareeka 1: Sirf video (sabse aasan, koi risk nahi).** Slides 1 se 3, phir video 1, 2, 3 ek ke baad ek chalao aur upar se apni awaaz mein bolte raho (captions Hinglish mein hain). Phir slides 5 se 8.

**Tareeka 2: Aadha live (meri salah).** Slide 4 par aao, apne wallet se **ek bounty live post karo** (2 confirm, 20 second). Coin girte hue dikhao. Phir "winner wala hissa" video 3 se chalao. Isme sirf ek wallet chahiye.

**Tareeka 3: Poora live.** `docs/office-hours-roadmap.md` ka Part 4 (2 din pehle ki taiyari). Sirf tab jab aapne rehearsal kar li ho.

## Slide by slide (ek line mein)

1. **Title (20 sec):** "Main developer nahi hoon. Arc Studio se Bounty Board banaya, testnet par."
2. **Problem (30 sec):** "Kaam ke baad paisa: kaam wala aur paisa wala, dono ko darr."
3. **Hal (30 sec):** "Paisa pehle contract mein lock. Post, Submit, Winner."
4. **Demo (2 min):** video ya live.
5. **4 niyam (40 sec):** deadline zaroori, creator apni bounty par submit nahi kar sakta, payment fail ho to kuch nahi badalta, 7 din ka review.
6. **Jaanch (30 sec):** 177 unit tests, 30 asli chain par, 10 browser mein. **Audit nahi hua.**
7. **Seekha (30 sec):** browser testing ne 3 bug pakde.
8. **Sawal (30 sec):** "Docs ke mutabiq events 9,999 blocks ke tukdon mein padhte hain. Maine History explorer API se banayi. Kya uspar production mein bharosa kar sakte hain, ya koi official indexer hai?" Phir dhanyavaad aur link.

## Agar kuch fail ho

- Video nahi chali: slides se bolte raho, ya `arcstudiowork.vercel.app` live kholo.
- Wallet slow hai: bolte raho, "network confirm kar raha hai".
- Koi tough sawal: **"Mujhe iska pakka pata nahi, main check karke bata dunga."**

## Kya mat bolna

"Audited", "mainnet", "maine Solidity likhi". Sach: testnet, bina audit, Arc Studio ne likhi aur aapne tests se jaanchi.

Poora detail: `docs/office-hours-roadmap.md` aur `docs/office-hours-hinglish.md`.
