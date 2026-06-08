# 🛡️ QR Poison Detector — App Build Guide

## 📁 Files
```
qr-app/
├── index.html              ← Main app (Web + Desktop mein use hoga)
├── android-build/
│   └── capacitor.config.json
├── desktop/
│   ├── main.js
│   └── package.json
└── README.md
```

---

## 1️⃣ WEB APP — Seedha Browser Mein Chalao

### Option A: Local pe chalao
1. `index.html` file **double-click** karo
2. Browser mein khul jaegi — **bas itna hi!**

### Option B: Online host karo (free)
1. [netlify.com](https://netlify.com) pe jaao
2. Account banao (free)
3. `index.html` file drag karke drop karo
4. Tumhara link mil jaega jaise: `https://qr-detector-xyz.netlify.app`

---

## 2️⃣ ANDROID APK — Phone pe Install

### Requirements
- Node.js installed hona chahiye ([nodejs.org](https://nodejs.org))
- Android Studio installed ([developer.android.com/studio](https://developer.android.com/studio))
- Java JDK 17+

### Steps

**Step 1 — Setup karo**
```bash
npm install -g @capacitor/cli
npm install @capacitor/core @capacitor/android
```

**Step 2 — Project banao**
```bash
# ek naya folder banao
mkdir qr-app-project && cd qr-app-project

# index.html yahan copy karo

# capacitor init
npx cap init "QR Poison Detector" "com.qrpoisondetector.app" --web-dir .
```

**Step 3 — Android add karo**
```bash
npx cap add android
npx cap copy android
```

**Step 4 — Android Studio mein kholo**
```bash
npx cap open android
```

**Step 5 — APK build karo**
- Android Studio mein: `Build` → `Build Bundle/APK` → `Build APK`
- APK mil jaega: `android/app/build/outputs/apk/debug/app-debug.apk`

**Step 6 — Phone pe install**
- APK file phone mein copy karo
- Settings → Unknown sources → Allow
- APK install karo

---

## 3️⃣ DESKTOP APP — Windows/Mac/Linux

### Requirements
- Node.js installed hona chahiye ([nodejs.org](https://nodejs.org))

### Steps

**Step 1 — Files set karo**
```
desktop-app/
├── main.js         ← (desktop/main.js se copy karo)
├── package.json    ← (desktop/package.json se copy karo)
└── index.html      ← (main index.html se copy karo)
```

**Step 2 — Install karo**
```bash
cd desktop-app
npm install
```

**Step 3 — Test run karo**
```bash
npm start
```
App khul jaegi!

**Step 4 — Installer banao**

Windows ke liye (.exe):
```bash
npm run build-win
```

Mac ke liye (.dmg):
```bash
npm run build-mac
```

Linux ke liye (.AppImage):
```bash
npm run build-linux
```

Installer mil jaega `dist/` folder mein.

---

## ✅ App Features

| Feature | Web | Android | Desktop |
|---------|-----|---------|---------|
| URL input & analysis | ✅ | ✅ | ✅ |
| Live camera QR scan | ✅ | ✅ | ✅ |
| QR image upload | ✅ | ✅ | ✅ |
| Risk score (0-100) | ✅ | ✅ | ✅ |
| Threat analysis | ✅ | ✅ | ✅ |
| Scan history | ✅ | ✅ | ✅ |
| Works offline | ✅ | ✅ | ✅ |

---

## 🆘 Help

- Web app kaam nahi kar rahi → Chrome ya Edge use karo
- Camera permission nahi de raha → Browser settings mein manually allow karo
- APK install nahi ho raha → Settings → Security → Unknown sources on karo
