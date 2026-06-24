# 🛠️ GAME-AI Development Setup Guide

## Talablar (Requirements)

- Node.js >= 14.0
- npm >= 6.0
- Git >= 2.0
- Text Editor (VS Code optimal)

## 🚀 Lokal Ishga Tushirish

### 1. Repository klonlash
```bash
git clone https://github.com/yourusername/game-ai.git
cd game-ai
```

### 2. Dependencies o'rnatish (Optional)
```bash
npm install
```

### 3. Local server-da ishga tushirish

**Linux/Mac:**
```bash
npm start
# yoki
python3 -m http.server 8000
```

**Windows (PowerShell):**
```bash
npm run start:win
# yoki
python -m http.server 8000
```

**Browser-da ochish:**
```
http://localhost:8000
```

---

## 📝 O'yin Bazasini Kengaytirish

### Yangi O'yin Qo'shish

`script.js` faylida `gamesDatabase` arrayga:

```javascript
{ 
    title:"O'yin Nomi", 
    level:"low", // yoki "medium" yoki "high"
    tags:["Action","RPG"], 
    fps:"60 FPS", 
    rating:5, // 1-5 oraligida
    year:2024, 
    desc:"O'yinning qisqa tavsifi", 
    config:{
        "Resolution":"1920x1080",
        "Texture Quality":"Ultra",
        "Anti-Aliasing":"4x"
    } 
}
```

---

## 🎨 Dizayn O'zgartirilishi

### Rang Tanlash

`style.css` dagi `:root` bo'limida:

```css
:root {
    --primary: #00f2ff;      /* Asosiy rang */
    --secondary: #7000ff;    /* Ikkinchi rang */
    --tertiary: #ff00ff;     /* Uchinchi rang */
    --bg-black: #020305;     /* Fon */
    --success: #00ff87;      /* Muvaffaqiyat */
    --danger: #ff4444;       /* Xato */
}
```

### Font O'zgartirilishi

Google Fonts-dan tanglang:
```html
<link href="https://fonts.googleapis.com/css2?family=YangiFont:wght@400;700;900&display=swap" rel="stylesheet">
```

Keyin CSS-da:
```css
.title {
    font-family: 'YangiFont', sans-serif;
}
```

---

## 🧪 Testing

### Desktop Browser
- Chrome / Firefox / Safari / Edge

### Mobile Testing
```bash
# Chrome DevTools bilan
1. F12 (DevTools ochish)
2. Ctrl+Shift+M (Mobile mode)
3. Device tanlash (iPhone/Android)
```

### PWA Testing
```bash
# Chrome DevTools
1. Application tab
2. Manifest (tekshirish)
3. Service Workers (faol bo'lishi)
4. Storage > Clear (cache)
```

---

## 🔍 Debug Qilish

### Console Xatoliklarini Tekshirish
```bash
# Browser Console (F12)
console.log('Test') // Test ma'lumotlarni chiqarish
console.error('Xato') // Xato xaborlari
```

### Network Requests
```bash
# DevTools > Network tab
# Requests va response times kuzatish
```

### Performance
```bash
# DevTools > Performance tab
1. Record bosing
2. Ilovani ishlat
3. Stop bosing
4. Tahlilni tekshir
```

---

## 📦 Build qilish Production uchun

### CSS Minify qilish
```bash
npm install -D clean-css-cli
cleancss style.css -o style.min.css
```

### JavaScript Minify qilish
```bash
npm install -D terser
terser script.js -o script.min.js
```

### HTML tayyorlash
```bash
npm install -D html-minifier
html-minifier --input-dir ./ --output-dir ./dist
```

---

## 📤 Deploy qilish

### Netlify
```bash
npm install -D netlify-cli
netlify deploy --prod
```

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages
```bash
git add .
git commit -m "Production release v1.0.0"
git push origin main
```

---

## 🐛 Umumiy Muammolar va Yechim

| Muammo | Yechim |
|--------|--------|
| Service Worker reyist qilinmaydi | HTTPS-ga o'tish kerak |
| CSS o'zgarishlar ko'rinmayapti | Cache clear qiling (Ctrl+Shift+R) |
| Local assets yuklanmaydi | Server root folder-ini tekshiring |
| Mobile layout buzilgan | Media queries-ni tekshiring |

---

## 📚 Qaytla-tmoq

- MDN Web Docs: https://developer.mozilla.org
- CSS Tricks: https://css-tricks.com
- Progressive Web Apps: https://web.dev/pwa
- Google Play: https://play.google.com/console
- App Store Connect: https://appstoreconnect.apple.com

---

## ✨ Best Practices

1. **Code Styling**
   - 2 space indent
   - Camel case variables
   - Descriptive names

2. **Comments**
   ```javascript
   // Muammoli qismni izohlang
   const aiScore = 0; // AI performance ballari
   ```

3. **Git Commits**
   ```bash
   git commit -m "Feature: Add new games to database"
   git commit -m "Fix: Mobile layout alignment"
   ```

4. **Testing**
   - Desktop va mobile test qiling
   - Offline mode test qiling
   - Different browsers test qiling

---

**Version:** 1.0.0  
**Last Updated:** 2026-01-01  

*Happy coding! 🎮✨*
