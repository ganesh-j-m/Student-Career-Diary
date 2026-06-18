# करिअर कट्टा — Multi-Page Architecture

live link : (https://ganesh-j-m.github.io/Student-Career-Diary/)

## 📁 फाईल्स

| फाईल | पेज | काय करते |
|------|-----|---------|
| `index.html` | लॉगिन | WhatsApp नंबरने लॉगिन, Firebase authentication |
| `profile.html` | प्रोफाइल | नवीन/जुने विद्यार्थी माहिती व plan A/B |
| `dashboard.html` | डॅशबोर्ड | Stats, Calendar, Leaderboard |
| `daily.html` | दैनिक नोंद | Exercise, Reading, Screen Time tracker |
| `diary.html` | करिअर डायरी | 12 महिने + Certificate PDF |
| `shared.css` | शेअर्ड CSS | सर्व पेजेसचा एकच design system |
| `shared.js` | शेअर्ड JS | Navbar, Loader, Modal, File compressor |
| `firebase-config.js` | Config | Firebase setup + Session helpers |

## 🚀 Deploy कसे करायचे?

1. Firebase Console मध्ये Realtime Database आणि Hosting enable करा.
2. सर्व HTML, CSS, JS फाईल्स एकत्र एकाच फोल्डरमध्ये ठेवा.
3. तुमचे logo files त्याच फोल्डरमध्ये ठेवा:
   - `left-logo1.png`
   - `right-logo.png`
   - `Sign.jpeg`
   - `maharashtra-map.png`
4. Firebase Hosting वर deploy करा (`firebase deploy`).
5. किंवा Netlify/Vercel वर drag-and-drop करा.

## 🔐 Security Features

- **Session-based auth**: sessionStorage — tab बंद केल्यावर auto logout
- **Profile lock**: एकदा लॉक केल्यावर माहिती बदलता येत नाही
- **Daily lock**: एका दिवसात एकच नोंद, duplicate detection
- **Sequential diary**: मागील महिना पूर्ण केल्याशिवाय पुढचा उघडत नाही
- **Auth guard**: प्रत्येक पेजवर login check, नाही तर index.html वर redirect

## 🗺️ User Flow

```
index.html (Login)
    ↓
profile.html (नवीन → माहिती भरा | जुने → auto-fill)
    ↓
dashboard.html (Stats + Calendar + Leaderboard)
    ↓
daily.html (दैनिक Exercise/Reading/ScreenTime)
    ↓
diary.html (12 महिने + Certificate)
```
