# Idle Coaching Empire – SHIKSHA (Phase 1)

## Phase 1 में क्या तैयार है
- SHIKSHA logo के साथ branded login screen
- इस browser/device पर local player profile (name + 4-digit PIN)
- $5 से शुरुआत, XP/level और founder dashboard
- Jhansi starter property का CSS-based isometric scene
- Data-driven शुरुआती chapter और clickable preview missions
- Local save using localStorage

## चलाने का तरीका
1. ZIP extract करें।
2. `index.html` को सीधे browser में खोलें। ES modules के कारण बेहतर है VS Code Live Server या कोई local static server इस्तेमाल करें।
3. Player name और 4-digit PIN बनाकर Enter Game दबाएँ।
4. Mission cards पर क्लिक करके Phase 1 preview progress देखें।

## जरूरी सीमा
यह GitHub Pages-compatible offline-first prototype है। अभी login केवल इसी browser/device का local profile है; यह secure online authentication नहीं है। अलग-अलग खिलाड़ियों का shared cloud save और daily/weekly/monthly global leaderboard GitHub Pages अकेले नहीं दे सकता। फिलहाल कोई paid hosting या external backend जोड़ा नहीं गया है।

## आगे के phases
Phase 2: proper mission engine, stage unlock rules, rewards, story chapters.
Phase 3: classroom construction, economy, student admissions and fees.
Phase 4: staff hiring and shopping catalog.
Phase 5: branches, franchise, advertising and city expansion.
Phase 6: achievements and leaderboard design; online sync तभी जब backend decision हो।

## Architecture note
New story content `data/stages.js` में data objects जोड़कर extend किया जा सकता है। Game logic `js/` में अलग है, visual styles `css/` में हैं।
