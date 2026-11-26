# 👑 संतोष ❤️ दीपाली - शुभविवाह डिजिटल फोटो पोर्टफोलिओ

एक अत्यंत राजेशाही (Royal Traditional Indian Wedding), रोमँटिक, मोहक आणि सिनेमॅटिक विवाह स्मरणिका वेबसाइट. ही वेबसाइट **React 19**, **Vite 8**, **Tailwind CSS v4** आणि **Framer Motion** वापरून तयार करण्यात आली आहे.

---

## 🎨 डिझाइन आणि थीम (Design & Theme)

- **रंगसंगती (Color Theme):** Deep Maroon (`#24030b`, `#3d0612`), Royal Red (`#e11d48`), Radiant Gold (`#d4af37`, `#fde047`), आणि मखमली Cream/Ivory.
- **सिनेमॅटिक स्प्लॅश स्क्रीन (Splash Screen):**
  - "शुभ विवाह" आणि "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ... ॥" श्लोक.
  - "संतोष ❤️ दीपाली" यांच्यामध्ये सतत धडकणारे ग्लोइंग लाल हार्ट (`animate-heartbeat`).
  - `santoshdeeepali.JPG` चा राजेशाही सुवर्ण फ्रेममधील फोटो.
  - आकाशातून सतत तरंगणाऱ्या गुलाबाच्या पाकळ्या (Rose Petals) आणि सोनेरी लुकलुकणारे कण (Twinkling Gold Particles).
  - "Gallery" या बटणावर क्लिक करताच फुलांचा आणि सुवर्ण कणांचा वर्षाव (Confetti Shower) होऊन मुख्य गॅलरी उघडते.
- **होम पेज (Main Home Page):**
  - भव्य राजेशाही मंडप, कलश, दिवा आणि गणपती बाप्पाचे पारंपरिक मोटिफ्स.
  - संतोष आणि दीपाली यांचा लग्न सोहळ्याचा फोटो.
- **अल्बम निवड (Album Selection Cards):**
  1. **हळदी समारंभ (Haldi Ceremony 🌼):** २७ अस्सल हळदीच्या फोटोंसह पिवळा/सोनेरी उत्सव.
  2. **शुभविवाह (Wedding Ceremony ❤️):** लग्नसोहळ्याचा मुख्य अल्बम.
- **इंटरॅक्टिव्ह फुल-स्क्रीन लाइटबॉक्स (Fullscreen Lightbox):**
  - मोठा हाय-डेफिनिशन फोटो व्ह्यूअर.
  - कीबोर्ड नेव्हिगेशन (डावा बाण, उजवा बाण, Escape की).
  - थेट फोटो डाऊनलोड करण्याचे बटण.
  - खाली सर्व फोटोंची थंबनेल पट्टी (Fast Thumbnail Strip).
- **पारंपरिक विवाह संगीत (Synthesized Royal Shehnai/Flute Audio):**
  - उजव्या कोपऱ्यात फ्लोटिंग म्युझिक बटण (Mute/Unmute), जे कोणत्याही बाह्य ऑडिओ फाईलशिवाय शुद्ध भारतीय राग यामन/भूपालीच्या सुरांमध्ये वाजते.

---

## 📂 फोटोंची रचना आणि नवे फोटो कसे टाकायचे? (How to Add Photos)

| सोहळा | फोल्डर पाथ | सद्यस्थिती |
| :--- | :--- | :--- |
| **मुख्य फोटो (Hero)** | `public/santoshdeeepali.JPG` | ✅ कार्यरत |
| **हळदीचे फोटो** | `public/images/haldi/` किंवा `public/haldi/` | ✅ २७ फोटो उपलब्ध |
| **लग्नाचे फोटो** | `public/images/lagna/` किंवा `public/lagna/` | ✅ १५ फोटो उपलब्ध |

> **टीप:** आपल्याकडे लग्नाचे अजून फोटो असल्यास ते फक्त `public/images/lagna/` फोल्डरमध्ये पेस्ट करा.

---

## 🚀 वेबसाइट कशी चालवायची? (How to Run)

### १. डेव्हलपमेंट सर्व्हर सुरू करण्यासाठी:
टर्मिनलमध्ये खालील कमांड चालवा:
```bash
npm run dev
```
त्यानंतर ब्राऊझरमध्ये `http://localhost:5173` ओपन करा.

### २. प्रॉडक्शन बिल्ड करण्यासाठी:
```bash
npm run build
```

---

## 👨‍💻 आर्किटेक्चर आणि फोल्डर स्ट्रक्चर

```text
santosh-deepali/
├── public/
│   ├── haldi/                   # सर्व २७ हळदीचे फोटो
│   ├── images/
│   │   ├── haldi/               # हळदीचे फोटो
│   │   └── lagna/               # लग्नाचे फोटो
│   └── santoshdeeepali.JPG      # संतोष आणि दीपाली यांचा मुख्य फोटो
├── src/
│   ├── components/
│   │   ├── effects/             # PetalsRain, TraditionalMotifs, MusicPlayer
│   │   ├── gallery/             # GalleryPage, LightboxModal
│   │   ├── home/                # HeroSection, AlbumSelection
│   │   ├── layout/              # WeddingFooter
│   │   └── splash/              # SplashScreen
│   ├── data/
│   │   └── albumData.js         # अल्बम्स आणि जोडप्याची माहिती
│   ├── hooks/                   # useLocalStorage, useTheme, useToggle
│   ├── styles/
│   ├── App.jsx                  # मुख्य ॲप व्ह्यूज व स्टेट मॅनेजमेंट
│   ├── index.css                # Tailwind CSS v4, Heartbeat, Gold Shimmer
│   └── main.jsx                 # एन्ट्री पॉईंट
├── index.html                   # Royal Devanagari Google Fonts
├── package.json
└── vite.config.js
```

**शुभविवाह | संतोष ❤️ दीपाली**
