# 🎮 GAME-AI - Kompyuteringizga Mos O'yinlar Tahlilchisi

O'yiningi tahlil qiluvchi AI-powered veb-ilovasi. Tizimingizning xarakteristikasini kiriting va eng yaxshi o'yinlar uchun tavsiyalarni oling.

## 📱 Ilovani Turli Platformalarda Joylashtirish

### 1️⃣ **Google Play Store (Android)**

#### Paketlash (Cordova yoki Capacitor orqali):
```bash
npm install -g @capacitor/cli
npm init @capacitor/app
```

#### build.gradle o'zgartirilishi:
```gradle
android {
    compileSdk 34
    defaultConfig {
        minSdk 24
        targetSdk 34
    }
    signingConfigs {
        release {
            storeFile file('game-ai.keystore')
            storePassword 'your_password'
            keyAlias 'game-ai'
            keyPassword 'your_password'
        }
    }
}
```

#### APK yaratish:
```bash
cd android
./gradlew assembleRelease
```

#### Google Play Console:
1. https://play.google.com/console ga kiring
2. "Yangi ilovasi yaratish" ni bosing
3. `game-ai.apk` faylini yuklang
4. Tavsif, screenshot, rasm joylashtiring
5. Kategoriya: **Games**
6. Tasdiq olish uchun jo'nating

---

### 2️⃣ **Apple App Store (iOS)**

#### Paketlash (Capacitor orqali):
```bash
npm install @capacitor/ios
npx cap add ios
```

#### iOS loyihani qurishь:
```bash
open ios/App/App.xcworkspace
```

Xcode-da:
1. **Signing & Capabilities** → Apple ID tanlang
2. **Bundle Identifier**: `uz.gameai.analyzer`
3. **Version**: `1.0.0`
4. **Build** → `Product > Archive`

#### App Store Connect:
1. https://appstoreconnect.apple.com ga kiring
2. "+ Yangi ilovasi" bosing
3. **iOS** tanlang
4. Ilovani o'ziga xos nomni kiriting
5. Bundle ID: `uz.gameai.analyzer`
6. App kategoriyasi: **Games**
7. TestFlight-da testing qiling
8. App Review uchun jibor qiling

---

### 3️⃣ **Alternativ App Stores**

#### F-Droid (Android - Hamkorlik):
- Manba kodini GitHub-ga yuklang
- `fastlane` metadata joriy qiling
- F-Droid jamiga murojaat qiling

#### Microsoft Store (Windows):
```bash
# MSIX paketini yaratish
MsixPackagingTool.exe
```

#### Samsung Galaxy Store:
- Samsung Developers saytiga ro'yxatdan o'ting
- APK va ekran suratlarini yuklang

---

## 🚀 O'yinning Xususiyatlari

✨ **AI-Powered Analysis**
- Zamonaviy algoritm CPU, GPU, RAM tahlili
- 55+ o'yinlar bazasi
- 3 ta daraja: Low-End, Mid-Range, High-End

🎯 **Optimal Tavsiyalar**
- Har bir o'yin uchun eng yaxshi sozlamalar
- FPS prognozi
- Reyting va tavsiflar

🌙 **Zamonaviy Dizayn**
- Neon gradient animatsiyalar
- Glassmorphism UI
- Responsive mobil dizayn

🔒 **Offlain Rejimi**
- Progressive Web App (PWA)
- Service Worker
- Barcha malumot cache-da

---

## 📋 Tekshirish Ro'yxati (App Store Submission)

### Android (Google Play):
- [ ] APK imzolangan
- [ ] Min SDK: 24+
- [ ] Privacy policy joylashtirgan
- [ ] Ekran suratlar (min 2, max 8)
- [ ] Ilovani tavsif (80-4000 belgi)
- [ ] Kategoriya va reyting tanlangan

### iOS (App Store):
- [ ] Apple Developer akkauntiga obuna
- [ ] Sertifikat va provisioning profile
- [ ] Ilovani ikona (1024x1024px)
- [ ] Privacy policy URL
- [ ] TestFlight testori topshirilgan
- [ ] Content rating taqdim qilingan
- [ ] IDFA ruxsati (agar kerak bo'lsa)

### Umumiy:
- [ ] Manifest.json konfiguratsiyasi
- [ ] Service Worker faol
- [ ] Responsive dizayn test qilingan
- [ ] Offline funksiyonalligi test qilingan
- [ ] Barcha kirish punktlari ishchi

---

## 🔧 Local Testing

```bash
# Yuqori server-da test qilish
python3 -m http.server 8000

# PWA simulator-da test
# Chrome DevTools > Application > Manifest

# Mobil Device emulator-da
# Android Studio AVD / Xcode Simulator
```

---

## 📊 Ilovaning Xarakteristikalari

| Feature | Status |
|---------|--------|
| PWA Support | ✅ Faol |
| Offline Mode | ✅ Faol |
| AI Analysis | ✅ Ushbu versiyada |
| Dark Theme | ✅ Default |
| Uzbek Language | ✅ To'liq |
| Responsive Design | ✅ Mobile-First |
| HTTPS Required | ✅ Production uchun |

---

## 🌐 Production Deploy

```bash
# Netlify
netlify deploy --prod

# Vercel
vercel --prod

# Firebase
firebase deploy

# GitHub Pages
git push origin main
```

---

## 📞 Qo'llab-Quvvatlash

**Loyihani Kengaytirish:**
1. O'yinlar bazasiga yangi o'yinlar qo'shing
2. Machine Learning algoritm yaxshilang
3. Ko'p til qo'llab-quvvatlash
4. Web3 integrasiyasi

---

**Yaratildi:** 2026 yil  
**Til:** Uzbek (Kirill)  
**Litsenziya:** MIT  

---

*GAME-AI: Tizimingizning haqiqiy potentsialni aniqlang!* 🎮✨
