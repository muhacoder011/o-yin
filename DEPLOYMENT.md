# 🚀 GAME-AI Deployment Guide - Turli Platformalarga Joylashtirish

## 📋 Fayllar Tuzilishi (File Structure)

```
o'yin/
├── index.html              # Asosiy halaman
├── script.js               # JavaScript logika
├── style.css               # Stillar va dizayn
├── manifest.json           # PWA manifestasi
├── sw.js                   # Service Worker
├── package.json            # NPM paketi
├── .gitignore              # Git ignore fayli
├── APP-STORE-GUIDE.md      # App Store yo'riqnomalari
└── DEPLOYMENT.md           # Bu fayl
```

---

## 🌐 Web Hosting (Veb-Saytda Joylashtirish)

### 1. Netlify-ga Deploy Qilish (Eng Oson)

**1-qadam: Netlify Account Yaratish**
- https://app.netlify.com ga kiring
- GitHub, GitLab yoki Bitbucket bilan sign up qiling

**2-qadam: Repository Ulanish**
```bash
# GitHub-ga push qiling
git init
git add .
git commit -m "Game-AI v1.0"
git branch -M main
git remote add origin https://github.com/yourusername/game-ai.git
git push -u origin main
```

**3-qadam: Netlify Settings**
- New site > Connect git repository
- Repository: `game-ai`
- Build command: (bo'sh qoldiring)
- Publish directory: `.`
- Deploy boshing!

**4-qadam: Domain Sozlash**
- Settings > Domain management
- Custom domain qo'shish: `game-ai.uz` (xoxlaganingiz domen)

### 2. Vercel-ga Deploy Qilish

```bash
npm install -g vercel
vercel login
vercel --prod
```

### 3. GitHub Pages

```bash
git remote set-url origin https://github.com/yourusername/game-ai.git
git push origin main

# GitHub Settings > Pages > Source: main
```

### 4. Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy --only hosting
```

---

## 📱 Google Play Store (Android)

### Xatirjam Qadam-Qadam

#### 1. Android App Paketlash (Cordova)

```bash
# Cordova loyihasi yaratish
npm install -g cordova
cordova create game-ai-app uz.gameai.analyzer "GAME-AI"
cd game-ai-app
cordova platform add android

# Fayllarni ko'chirish
cp ../index.html www/
cp ../script.js www/
cp ../style.css www/
cp ../manifest.json www/

# Android build
cordova build android --release
```

#### 2. APK Imzolash

**a) Keystore yaratish:**
```bash
keytool -genkey -v -keystore game-ai.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias game-ai
```

**b) Build qilish va imzolash:**
```bash
cd platforms/android/

# Unsigned APK
./gradlew assembleRelease

# Signed APK
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
  -keystore ../../game-ai.keystore \
  app/build/outputs/apk/release/app-release-unsigned.apk game-ai

# Zip align
zipalign -v 4 app/build/outputs/apk/release/app-release-unsigned.apk \
  ../../game-ai.apk
```

#### 3. Google Play Console-da Joylashtirish

1. **Google Play Console Ochish**
   - https://play.google.com/console
   - Developer akkaunt yaratish ($25 to'lash kerak)
   - "Yangi ilovasi yaratish" bosing

2. **Ilovani Ro'yxatdan O'tkazish**
   ```
   - Ilovaning nomi: "GAME-AI"
   - Default language: Uzbek
   - Ilovaning kategoriyasi: Games > Action
   - Programma emaili: your@email.com
   ```

3. **APK Yuklash**
   - Taslim etish > Raqamlar (Testing)
   - APK > Yuklash (upload)
   - `game-ai.apk` faylini tanglang

4. **Ilovaning Matnini To'ldirish**
   ```
   Sarlavha (50 belgi):
   "GAME-AI - O'yin Tahlilchisi"
   
   Qisqa tavsif (80 belgi):
   "Tizimingizga mos eng yaxshi o'yinlar topiladi"
   
   To'liq tavsif (4000 belgi):
   "CPU, GPU va RAM xarakteristikalarini kiriting...
   [Toliq tavsif]"
   ```

5. **Ekran Suratlar Yuklash** (minimum 2, maximum 8)
   - Resolution: 1080 x 1920px (portrait)
   - Format: PNG yoki JPG
   - Suratlar faylai: `screenshot_1.png`, `screenshot_2.png` va h.k.

6. **Ilovaning Ikonasi**
   - Size: 512 x 512px
   - Format: PNG (shaffof background)
   - Fayl: `icon.png`

7. **Feature Grafik (Ihtiyoriy)**
   - Size: 1024 x 500px
   - Ilovaning eng yaxshi xususiyatini ko'rsating

8. **Reyting va Tashkil Etish**
   - Content rating: `Everyone` (Barcha odam uchun)
   - Tasdiq kategoriyasi: `Games`
   - Target qilgan darslik: `Teen` yoki `Mature`

9. **Imkon va Huquqlar**
   - Privacy policy URL: (agar kerak bo'lsa)
   - Permissions: INTERNET, ACCESS_NETWORK_STATE

10. **Jibor Qilish**
    - Rollout > Barcha foydalanuvchilarga (100%)
    - "Tasdiqlash va jibor qilish" bosing

---

## 🍎 Apple App Store (iOS)

### Xatirjam Qadam-Qadam

#### 1. iOS App Paketlash (Capacitor)

```bash
# Capacitor loyihasi yaratish
npm install @capacitor/core @capacitor/cli
npx cap init

# iOS platform qo'shish
npm install @capacitor/ios
npx cap add ios

# Fayllarni yangilash
npx cap copy
npx cap sync
```

#### 2. Xcode-da Imzolash

```bash
# Xcode-ni ochish
open ios/App/App.xcworkspace
```

**Xcode-da:**
1. App Target > Signing & Capabilities
2. Team: Sizning Apple Developer teamingiz
3. Bundle Identifier: `uz.gameai.analyzer`
4. Version: `1.0.0`
5. Build Number: `1`

#### 3. Archive Yaratish

```bash
# Xcode-da Product > Archive
# Archive organizer > Upload
```

#### 4. App Store Connect-da Joylashtirish

1. **App Store Connect Ochish**
   - https://appstoreconnect.apple.com
   - Apple ID bilan kirish (Developer akkaunt kerak)

2. **Ilovani Ro'yxatdan O'tkazish**
   ```
   "Yangi ilovasi" > iOS
   - Ilovaning nomi: "GAME-AI"
   - Bundle ID: uz.gameai.analyzer
   - Foydalanuvchi qobiliyati (SKU): game-ai-v1
   ```

3. **Ilovaning Matnini To'ldirish**
   ```
   Sarlavha: "GAME-AI - O'yin Tahlilchisi"
   Subtitle: "Tizimga Mos O'yinlar Topiladi"
   
   Izoh (170 belgi):
   "Kompyuteringizning xarakteristikasiga qarab..."
   
   Kalit so'zlar:
   "game, analyzer, performance, gaming, recommendation"
   
   Kategoriya: Games > Action
   ```

4. **Ekran Suratlar Yuklash**
   ```
   Sizes:
   - 6.5-inch (iPhone 12 Pro Max): 1242 x 2688px
   - 5.5-inch (iPhone 8 Plus): 1242 x 2208px
   - iPad Pro 12.9-inch: 2048 x 2732px
   
   Barchasi PNG yoki JPG formatida
   ```

5. **Ilovaning Ikonasi**
   - Size: 1024 x 1024px
   - Format: PNG (shaffof background yo'q)

6. **Privacy Policy**
   - URL: https://yourdomain.com/privacy (kerak bo'lsa)

7. **Reyting**
   - Content rating: Ages 4+
   - Violence: None
   - Unrestrictred Web Access: None

8. **TestFlight Testing** (Opciya)
   - Internal Testers > Add emails
   - TestFlight-da 10 kun testing
   - Beta testers-dan feedback oling

9. **Submishen Uchun Jibor Qilish**
   - Version Release > Automatic Release
   - "Save" > "Submit for Review"

---

## 💾 Offline Backup & Distribution

### Android APK Direct Download

```bash
# Foydalanuvchilar bu qolda yuklab olishi mumkin:
1. Google Drive-ga yuklash
2. GitHub Releases-ga yuklash
3. O'z veb-saytiga yuklash
```

**GitHub Releases Example:**
```bash
# Release yaratish
git tag -a v1.0.0 -m "Game-AI v1.0.0"
git push origin v1.0.0

# GitHub-da Releases > Upload game-ai.apk
```

---

## 🔒 Security Checklist

- [ ] HTTPS hamma joyda faol
- [ ] Privacy Policy qabul qilingan
- [ ] Terms of Service tayyorlangan
- [ ] Rasm haqqi muamolari (Game screenshots/artwork)
- [ ] Ilovaning tavsifi aksiomatik
- [ ] Ikonalar va grafikalar professional
- [ ] Parollar va API kalitlari `.env` filida
- [ ] Service Worker cache strategiyasi test qilingan

---

## 📊 Performance Optimization

```bash
# CSS Minification
css-minify style.css -o style.min.css

# JS Minification
terser script.js -o script.min.js

# Image Optimization
imagemin *.png --out-dir=optimized

# Production build
npm run build
```

---

## 📞 Muammolarni Hal Qilish

| Muammo | Yechim |
|--------|--------|
| APK imzolash xatosi | Keystore parolini tekshiring |
| iOS CodeSign error | Xcode-da Team o'zgartiring |
| Upload Xatosi | Internet ulanishni tekshiring |
| Slow loading | Cache strategy-ni takomillashtiring |
| Layout broken (Mobile) | Media queries test qiling |

---

## 🎯 Post-Launch Tasks

1. **Analytics Qo'shish**
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
   ```

2. **Social Media**
   - Instagram, Twitter, TikTok-da promosyon
   - Reviews va ratings kuzatish

3. **Updates**
   - Yangi o'yinlar qo'shish
   - Performance takomillashtirish
   - Bug fixes

---

**Yaratildi:** 2026 yil  
**Versiya:** 1.0.0  
**Dil:** Uzbek  

*GAME-AI: Tizimingizning haqiqiy potentsialni aniqlang!* 🎮✨
