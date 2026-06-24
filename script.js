const gamesDatabase = [
    // ===== LOW-END =====
    { 
        title: "GTA San Andreas", 
        icon: "🌆", 
        level: "low", 
        tags: ["Action", "Open World"], 
        fps: "60-100 FPS", 
        rating: 5, 
        year: 2004, 
        desc: "Afsonaviy ochiq olam. Eski kompyuterlarda ham mukammal ishlaydi.", 
        config: {"Resolution": "1920x1080", "Visual FX Quality": "Very High", "Anti-Aliasing": "2x", "Frame Limiter": "OFF"}, 
        sysReq: {cpu: "Pentium 4", gpu: "GeForce 4", ram: "256MB", vram: "64MB"},
        size: "4.7 GB",
        publisher: "Rockstar Games",
        modes: "Yakka o'yinchi",
        playtime: "30+ soat",
        pros: ["Afsonaviy radio va atmosfera", "Katta ochiq olam erkinligi", "Cheksiz modifikatsiyalar (SA-MP)"],
        cons: ["Eski vizual effektlar", "Zamonaviy boshqaruv standartlaridan orqada"]
    },
    { 
        title: "Minecraft (OptiFine)", 
        icon: "⛏️", 
        level: "low", 
        tags: ["Sandbox", "Survival"], 
        fps: "60+ FPS", 
        rating: 5, 
        year: 2011, 
        desc: "Cheksiz kublar dunyosi. APU grafikada ham uchadi.", 
        config: {"Graphics": "Fast", "Render Distance": "8 Chunks", "Smooth Lighting": "OFF", "Particles": "Decreased"}, 
        sysReq: {cpu: "Intel Core i3", gpu: "Integrated", ram: "2GB", vram: "Shared"},
        size: "2 GB",
        publisher: "Mojang Studios",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "150+ soat",
        pros: ["Cheksiz qurilish erkinligi", "Do'stlar bilan o'ynash juda qiziqarli", "Katta modlar hamjamiyati"],
        cons: ["Boshlang'ich qo'llanmalarsiz o'rganish qiyin", "Baza grafika juda sodda"]
    },
    { 
        title: "Counter-Strike 1.6", 
        icon: "🎯", 
        level: "low", 
        tags: ["Shooter", "Classic"], 
        fps: "100+ FPS", 
        rating: 5, 
        year: 2000, 
        desc: "Klassik onlayn otishma. Har qanday protsessorda maksimal tezlik.", 
        config: {"Video Renderer": "OpenGL", "Resolution": "1024x768", "FPS Lock": "fps_max 101"}, 
        sysReq: {cpu: "Pentium 3", gpu: "GeForce 3", ram: "128MB", vram: "32MB"},
        size: "800 MB",
        publisher: "Valve",
        modes: "Ko'p o'yinchili (LAN / Online)",
        playtime: "500+ soat",
        pros: ["Sof mahoratga asoslangan geympley", "Juda past kechikish (Ping/Input lag)", "Juda katta xaritalar bazasi"],
        cons: ["Eski grafika", "Serverlarda ko'plab chetlar bor"]
    },
    { 
        title: "Left 4 Dead 2", 
        icon: "🧟", 
        level: "low", 
        tags: ["Zombie", "Co-op"], 
        fps: "60 FPS", 
        rating: 4, 
        year: 2009, 
        desc: "Do'stlar bilan zombi to'dalariga qarshi klassik shuter.", 
        config: {"Resolution": "1280x720", "Effect Detail": "Medium", "Shader Detail": "Low", "Multicore Rendering": "Enabled"}, 
        sysReq: {cpu: "Intel Core 2 Duo", gpu: "GeForce 7600", ram: "1GB", vram: "256MB"},
        size: "13 GB",
        publisher: "Valve",
        modes: "Yakka va Ko'p o'yinchili hamkorlik",
        playtime: "40+ soat",
        pros: ["Yuqori dinamika va adrenalin", "Do'stlar bilan mukammal hamkorlik", "Katta xaritalar tanlovi"],
        cons: ["Yakka o'ynaganda zerikarli", "AI jamoadoshlar ba'zida xato qiladi"]
    },
    { 
        title: "NFS: Most Wanted (2005)", 
        icon: "🏎️", 
        level: "low", 
        tags: ["Racing", "Classic"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2005, 
        desc: "Eng mashhur ko'cha poygasi. Kuchsiz noutbuklar uchun ajoyib.", 
        config: {"Resolution": "1024x768", "Texture Filter": "Anisotropic", "Shadow Detail": "Medium"}, 
        sysReq: {cpu: "Pentium 4", gpu: "GeForce 6600", ram: "512MB", vram: "128MB"},
        size: "3 GB",
        publisher: "EA Black Box",
        modes: "Yakka o'yinchi",
        playtime: "20+ soat",
        pros: ["Dunyodagi eng yaxshi politsiya ta'qiblari", "Ajoyib saundtreklar to'plami", "Avtomobillarni sozlash tizimi"],
        cons: ["Zamonaviy ekran o'lchamlari uchun patch kerak", "Ssenariy juda sodda"]
    },
    { 
        title: "The Elder Scrolls V: Skyrim", 
        icon: "⚔️", 
        level: "low", 
        tags: ["RPG", "Open World"], 
        fps: "45-60 FPS", 
        rating: 5, 
        year: 2011, 
        desc: "Ajdaholar va sehrgarlar dunyosiga sayohat. Juda katta syujet.", 
        config: {"Texture Quality": "Medium", "Shadow Detail": "Low", "FXAA": "ON", "Anisotropic Filtering": "OFF"}, 
        sysReq: {cpu: "Intel i5", gpu: "GTX 460", ram: "2GB", vram: "512MB"},
        size: "12 GB",
        publisher: "Bethesda Softworks",
        modes: "Yakka o'yinchi",
        playtime: "100+ soat",
        pros: ["Cheksiz erkinlik va sarguzashtlar", "Ajoyib afsona (Lore) va dunyo dizayni", "Minglab modlar bilan o'yinni o'zgartirish mumkin"],
        cons: ["Texnik xatolar (Buglar) ko'p", "Jang tizimi biroz sodda"]
    },
    { 
        title: "FlatOut 2", 
        icon: "💥", 
        level: "low", 
        tags: ["Racing", "Destruction"], 
        fps: "60+ FPS", 
        rating: 4, 
        year: 2006, 
        desc: "Mashinalar dabdala bo'lishi va aqldan ozgan poygalar.", 
        config: {"Resolution": "1920x1080", "Texture Quality": "High", "Antialiasing": "4x"}, 
        sysReq: {cpu: "Pentium 4", gpu: "GeForce 6", ram: "512MB", vram: "128MB"},
        size: "3.5 GB",
        publisher: "Empire Interactive",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "15+ soat",
        pros: ["Mashinalarning chiroyli sinishi fizikasi", "Kulgili mini-o'yinlar (Darts, Balandlikka sakrash)", "Dinamik rok saundtreklar"],
        cons: ["Sun'iy intellekt juda agressiv va ba'zida nohaq", "Mashinalar soni cheklangan"]
    },
    { 
        title: "Assassin's Creed 2", 
        icon: "🗡️", 
        level: "low", 
        tags: ["Stealth", "Action"], 
        fps: "45-60 FPS", 
        rating: 4, 
        year: 2009, 
        desc: "Etsio Auditorning Italiyadagi qasos tarixi.", 
        config: {"Resolution": "1366x768", "Texture Quality": "High", "Shadows": "Low"}, 
        sysReq: {cpu: "Intel Core 2 Duo", gpu: "GeForce 8600", ram: "1.5GB", vram: "256MB"},
        size: "8 GB",
        publisher: "Ubisoft",
        modes: "Yakka o'yinchi",
        playtime: "25+ soat",
        pros: ["Renesans davri Italiyasining ajoyib muhiti", "Etsio Auditorining kuchli ssenariysi", "Chiroyli parkur tizimi"],
        cons: ["Jang tizimi juda oson va bir xil", "Missiyalar ba'zan zerikarli takrorlanadi"]
    },
    { 
        title: "Dota 2 (Low Mode)", 
        icon: "⚡", 
        level: "low", 
        tags: ["MOBA", "Strategy"], 
        fps: "50 FPS", 
        rating: 4, 
        year: 2013, 
        desc: "Dunyoga mashhur strategik onlayn o'yin. Minimal sozlamada.", 
        config: {"Render Quality": "80%", "Effects/Shadows": "OFF", "Texture Quality": "Medium"}, 
        sysReq: {cpu: "Dual Core 2.0", gpu: "GeForce 8400", ram: "2GB", vram: "256MB"},
        size: "45 GB",
        publisher: "Valve",
        modes: "Ko'p o'yinchili onlayn",
        playtime: "1000+ soat",
        pros: ["Cheksiz chuqur strategiya va taktika", "Doimiy yangilanishlar", "Butunlay bepul o'yin mexanikasi"],
        cons: ["Zaharli (Toxic) o'yinchilar ko'p", "O'rganish va moslashish juda qiyin"]
    },
    { 
        title: "Tomb Raider (2013)", 
        icon: "🏹", 
        level: "low", 
        tags: ["Adventure", "Action"], 
        fps: "40-55 FPS", 
        rating: 4, 
        year: 2013, 
        desc: "Lara Kroftning birinchi jiddiy sarguzashtlari.", 
        config: {"Resolution": "1280x720", "Quality Preset": "Normal", "TressFX Hair": "OFF", "Shadows": "Low"}, 
        sysReq: {cpu: "Intel Core i5", gpu: "GTX 650", ram: "2GB", vram: "512MB"},
        size: "12 GB",
        publisher: "Square Enix",
        modes: "Yakka o'yinchi",
        playtime: "15+ soat",
        pros: ["Lara Kroft xarakterining rivojlanishi", "Dinamik omon qolish va jang tizimi", "Chiroyli tabiat manzaralari"],
        cons: ["Jumboqlar (Puzzles) biroz juda oson", "Ko'p o'yinchi rejimi deyarli o'lik"]
    },
    { 
        title: "Portal 2", 
        icon: "🚪", 
        level: "low", 
        tags: ["Puzzle", "Co-op"], 
        fps: "60+ FPS", 
        rating: 5, 
        year: 2011, 
        desc: "Aqlli jumboqlar va ajoyib o'yin mexanikasi. Juda qiziq syujet.", 
        config: {"Resolution": "1280x720", "Shader Detail": "Low", "Effect Detail": "Low", "Multicore Rendering": "ON"}, 
        sysReq: {cpu: "Pentium 4", gpu: "GeForce 6", ram: "1GB", vram: "256MB"},
        size: "8 GB",
        publisher: "Valve",
        modes: "Yakka va Ikki kishilik hamkorlik",
        playtime: "12+ soat",
        pros: ["Nodir va mukammal portal jumboqlari", "Ajoyib yumor va GladOS qahramoni", "Ikki kishi bo'lib o'ynash juda qiziq"],
        cons: ["Bir marta tugatgandan so'ng qayta o'ynash qiziqishi kamayadi"]
    },
    { 
        title: "Team Fortress 2", 
        icon: "🎖️", 
        level: "low", 
        tags: ["Shooter", "Cartoon"], 
        fps: "80+ FPS", 
        rating: 4, 
        year: 2007, 
        desc: "Rangli va kulgili komandalik otishma. Bepul o'ynash mumkin.", 
        config: {"DX Level": "DX9", "Resolution": "1280x720", "Model Detail": "Low", "Effect Detail": "Low"}, 
        sysReq: {cpu: "Pentium 4", gpu: "GeForce 3", ram: "1GB", vram: "128MB"},
        size: "15 GB",
        publisher: "Valve",
        modes: "Ko'p o'yinchili",
        playtime: "100+ soat",
        pros: ["Turli xil qiziqarli sinflar (Classes)", "Multfilm uslubidagi o'lmas dizayn", "Kulgili geympley"],
        cons: ["Rasmiy serverlarda botlar muammosi bor", "Yangilanishlar juda kam keladi"]
    },
    { 
        title: "Terraria", 
        icon: "🪨", 
        level: "low", 
        tags: ["Sandbox", "Adventure"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2011, 
        desc: "2D dunyoda qazish, qurish va jang qilish. Cheksiz o'yin.", 
        config: {"Frame Skip": "ON", "Lighting": "Retro", "Background": "OFF"}, 
        sysReq: {cpu: "Dual Core", gpu: "Integrated", ram: "512MB", vram: "Shared"},
        size: "500 MB",
        publisher: "Re-Logic",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "80+ soat",
        pros: ["Katta miqdordagi qurollar va bosslar", "Chuqur rivojlanish tizimi", "2D Minecraft uslubidagi erkinlik"],
        cons: ["Wiki qo'llanmalarisiz o'ynash qiyin", "Piksel grafika hammaga ham yoqmaydi"]
    },
    { 
        title: "Half-Life 2", 
        icon: "🔫", 
        level: "low", 
        tags: ["Shooter", "Classic"], 
        fps: "100+ FPS", 
        rating: 5, 
        year: 2004, 
        desc: "Gordon Frimanning sarguzashtlari. Klassiklar klassigi.", 
        config: {"Resolution": "1366x768", "Model Detail": "High", "Effect Detail": "Medium", "DX Level": "DX9"}, 
        sysReq: {cpu: "Pentium 4", gpu: "GeForce 3", ram: "512MB", vram: "128MB"},
        size: "7 GB",
        publisher: "Valve",
        modes: "Yakka o'yinchi",
        playtime: "15+ soat",
        pros: ["O'z davri uchun inqilobiy fizika (Gravi-gun)", "Tarang va qiziqarli syujet", "Zo'r daraja dizayni"],
        cons: ["Grafika bugungi kunda eskirgan", "Yakuniy qism (HL3) yo'qligi alamli"]
    },
    { 
        title: "Stardew Valley", 
        icon: "🌾", 
        level: "low", 
        tags: ["Farming", "RPG"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2016, 
        desc: "Qishloq hayoti simulyatori. Dam olish va ekin ekish.", 
        config: {"Resolution": "Istalgan", "Zoom Level": "75%", "Vsync": "ON"}, 
        sysReq: {cpu: "Dual Core 2.0", gpu: "Integrated", ram: "512MB", vram: "Shared"},
        size: "500 MB",
        publisher: "ConcernedApe",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "60+ soat",
        pros: ["Juda tinchlantiruvchi va taskin beruvchi geympley", "Katta fermerlik va ijtimoiy tizim", "Yoqimli musiqa va dizayn"],
        cons: ["Kunlik vazifalar biroz vaqt o'tib takroriy tuyulishi mumkin"]
    },
    { 
        title: "Grand Theft Auto: Vice City", 
        icon: "🌃", 
        level: "low", 
        tags: ["Action", "Classic"], 
        fps: "60+ FPS", 
        rating: 5, 
        year: 2002, 
        desc: "80-yillar uslubidagi Miami shahrida jinoiy dunyo.", 
        config: {"Resolution": "1920x1080", "Frame Limiter": "OFF", "Draw Distance": "Max"}, 
        sysReq: {cpu: "Pentium 2", gpu: "GeForce 3", ram: "128MB", vram: "32MB"},
        size: "1.5 GB",
        publisher: "Rockstar Games",
        modes: "Yakka o'yinchi",
        playtime: "15+ soat",
        pros: ["Ajoyib neon estetika va 80-yillar musiqalari", "Klassik va esda qolarli missiyalar", "Tommi Versetti obrazi"],
        cons: ["Boshqaruv tizimi va kamera noqulay", "O'yin dunyosi nisbatan kichik"]
    },
    { 
        title: "Age of Empires II HD", 
        icon: "🏰", 
        level: "low", 
        tags: ["Strategy", "History"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2013, 
        desc: "O'rta asr davlatlari quriladigan strategik o'yin.", 
        config: {"Resolution": "1366x768", "Shadow Quality": "Low", "Texture Quality": "Medium"}, 
        sysReq: {cpu: "Intel Pentium", gpu: "GeForce FX", ram: "512MB", vram: "128MB"},
        size: "5 GB",
        publisher: "Microsoft Studios",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "50+ soat",
        pros: ["Tarixga asoslangan ajoyib kampaniyalar", "Chuqur strategik muvozanat", "Yuqori takroriy o'ynaluvchanlik"],
        cons: ["HD versiyada ba'zi mexanikalar hali ham eski", "O'yin sur'ati biroz sekin"]
    },
    { 
        title: "Warcraft III: Reforged", 
        icon: "👹", 
        level: "low", 
        tags: ["Strategy", "Fantasy"], 
        fps: "60 FPS", 
        rating: 4, 
        year: 2020, 
        desc: "Afsonaviy real-vaqt strategiyasi yangilangan versiyasi.", 
        config: {"Graphics Preset": "Low", "Anti-Aliasing": "OFF", "Render Scale": "80%"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 660", ram: "2GB", vram: "512MB"},
        size: "30 GB",
        publisher: "Blizzard Entertainment",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "35+ soat",
        pros: ["Fantastik ssenariy (Artas tarixi)", "Katta maxsus xaritalar bazasi (Dota asosi)", "Yaxshi ovozlashtirish"],
        cons: ["Asl versiyadagi ba'zi va'da qilingan funksiyalar yo'q", "Katta yuklash hajmi va optimizatsiya kamchiliklari"]
    },
    { 
        title: "Rocket League", 
        icon: "⚽", 
        level: "low", 
        tags: ["Sports", "Racing"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2015, 
        desc: "Mashinalar bilan futbol o'ynash. Juda dinamik va qiziqarli.", 
        config: {"Quality Preset": "Performance", "Motion Blur": "OFF", "Bloom": "OFF", "Anti-Aliasing": "FXAA"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 750", ram: "4GB", vram: "1GB"},
        size: "20 GB",
        publisher: "Psyonix",
        modes: "Ko'p o'yinchili onlayn",
        playtime: "100+ soat",
        pros: ["Nodir va qiziqarli o'yin gibridi", "Yuqori kiber-sport raqobati", "Tezkor va qiziq matchlar"],
        cons: ["Mashq qilmasdan yaxshi o'ynab ketish qiyin (Physics based)", "Kosmetik buyumlar qimmat"]
    },
    { 
        title: "Cuphead", 
        icon: "☕", 
        level: "low", 
        tags: ["Action", "Indie"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2017, 
        desc: "1930-yillar multfilm uslubidagi qiyin lekin go'zal o'yin.", 
        config: {"Resolution": "1920x1080", "Fullscreen": "ON", "Vsync": "OFF"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 950", ram: "2GB", vram: "512MB"},
        size: "4 GB",
        publisher: "Studio MDHR",
        modes: "Yakka va Ikki kishilik hamkorlik",
        playtime: "15+ soat",
        pros: ["Qo'lda chizilgan benuqson vizual uslub", "Ajoyib jaz saundtreklari", "Juda qattiq va adolatli boss-fightlar"],
        cons: ["O'ta yuqori qiyinchilik darajasi (asabiylashish)", "Kichik xatolarga ham joy yo'q"]
    },

    // ===== MEDIUM =====
    { 
        title: "GTA V", 
        icon: "🚗", 
        level: "medium", 
        tags: ["Action", "Open World"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2015, 
        desc: "Uchta qahramonning Los-Santosdagi jinoiy sarguzashtlari.", 
        config: {"Resolution": "1920x1080", "Texture Quality": "High", "Shadow Quality": "Medium", "MSAA": "OFF", "FXAA": "ON"}, 
        sysReq: {cpu: "Core i5 3470", gpu: "GTX 960", ram: "8GB", vram: "2GB"},
        size: "110 GB",
        publisher: "Rockstar Games",
        modes: "Yakka va Ko'p o'yinchili (GTA Online)",
        playtime: "50+ soat",
        pros: ["Uchta qahramon almashinish mexanikasi", "Los-Santos o'ta jonli va katta", "Katta miqdordagi onlayn kontent"],
        cons: ["GTA Online yuklanishi juda uzoq", "Hajmi juda katta"]
    },
    { 
        title: "The Witcher 3: Wild Hunt", 
        icon: "🐺", 
        level: "medium", 
        tags: ["RPG", "Story"], 
        fps: "50-60 FPS", 
        rating: 5, 
        year: 2015, 
        desc: "Geralt ismli maxluqlar ovchisining ochiq dunyodagi sarguzashtlari.", 
        config: {"HairWorks": "OFF", "Foliage Visibility": "Medium", "Texture Quality": "High", "Shadow Quality": "Medium"}, 
        sysReq: {cpu: "Core i7", gpu: "GTX 1060", ram: "8GB", vram: "3GB"},
        size: "50 GB",
        publisher: "CD Projekt Red",
        modes: "Yakka o'yinchi",
        playtime: "80+ soat",
        pros: ["O'yinlar tarixidagi eng yaxshi qo'shimcha kvestlar", "Qiziqarli dunyo va ssenariy", "Chiroyli musiqa va atmosfera"],
        cons: ["Jang mexanikasi va qilichbozlik biroz oddiy", "Ot (Plotva) boshqaruvi ba'zan g'alati"]
    },
    { 
        title: "Forza Horizon 4", 
        icon: "🏁", 
        level: "medium", 
        tags: ["Racing", "Open World"], 
        fps: "60-80 FPS", 
        rating: 5, 
        year: 2018, 
        desc: "Maftunkor poyga simulyatori. Optimizatsiya dunyoda eng yaxshi.", 
        config: {"Preset": "High", "Dynamic Optimization": "ON", "MSAA": "2x", "V-Sync": "ON"}, 
        sysReq: {cpu: "Core i7 4790", gpu: "GTX 970", ram: "12GB", vram: "4GB"},
        size: "80 GB",
        publisher: "Xbox Game Studios",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "40+ soat",
        pros: ["Fasllarning o'zgarishi mexanikasi (Yoz, Kuz, Qish, Bahor)", "Ideal optimizatsiya", "Katta avtopark (450+ mashina)"],
        cons: ["Poygalar orasida aniq syujet yo'q", "Musiqalar to'plami biroz zerikarli bo'lishi mumkin"]
    },
    { 
        title: "PUBG: BATTLEGROUNDS", 
        icon: "🎖️", 
        level: "medium", 
        tags: ["Battle Royale", "Shooter"], 
        fps: "70-95 FPS", 
        rating: 4, 
        year: 2017, 
        desc: "Omon qolish uchun yuzlab o'yinchilar jangi. Kiber-sport.", 
        config: {"Anti-Aliasing": "Ultra", "View Distance": "Ultra", "Textures": "Medium", "Shadows": "Very Low"}, 
        sysReq: {cpu: "Core i5 4430", gpu: "GTX 960", ram: "8GB", vram: "2GB"},
        size: "40 GB",
        publisher: "Krafton",
        modes: "Ko'p o'yinchili",
        playtime: "100+ soat",
        pros: ["Realistik qurol otish fizikasi", "Har bir o'yindagi kuchli taranglik va taktik yondashuv", "Doimiy yangi xaritalar"],
        cons: ["Optimizatsiya hali ham ba'zan oqsoqlaydi", "Cheating (Aldamchilar) muammosi mavjud"]
    },
    { 
        title: "Valorant", 
        icon: "💣", 
        level: "medium", 
        tags: ["E-Sports", "Shooter"], 
        fps: "120-160 FPS", 
        rating: 5, 
        year: 2020, 
        desc: "Riot Games dan taktika va qobiliyatlarga asoslangan shuter.", 
        config: {"Material Quality": "Medium", "Texture Quality": "High", "Detail Quality": "Medium", "Vignette": "OFF"}, 
        sysReq: {cpu: "Intel i5-4460", gpu: "GTX 1050", ram: "4GB", vram: "1GB"},
        size: "35 GB",
        publisher: "Riot Games",
        modes: "Ko'p o'yinchili onlayn",
        playtime: "200+ soat",
        pros: ["Juda yuqori kadrlar tezligi (FPS)", "Anti-cheat tizimi (Vanguard) ishonchli", "Qahramonlarning qobiliyatlari taktik xilma-xillik beradi"],
        cons: ["Qattiq raqobat tufayli yangi o'yinchilar uchun bosim kuchli", "Terilar (Skins) juda qimmat"]
    },
    { 
        title: "Apex Legends", 
        icon: "🦅", 
        level: "medium", 
        tags: ["Battle Royale", "Sci-Fi"], 
        fps: "60-90 FPS", 
        rating: 4, 
        year: 2019, 
        desc: "Dinamik va tezkor jamoaviy Battle Royale o'yini.", 
        config: {"Texture Budget": "4GB VRAM", "Model Detail": "Medium", "Effects Detail": "Low", "Volumetric Lighting": "Disabled"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 970", ram: "8GB", vram: "4GB"},
        size: "75 GB",
        publisher: "EA / Respawn",
        modes: "Ko'p o'yinchili onlayn",
        playtime: "80+ soat",
        pros: ["O'ta tezkor va yoqimli harakatlanish (Parkour)", "Chiroyli qahramonlar va jamoaviy geympley", "Zo'r belgilash (Ping) tizimi"],
        cons: ["Matchmaking ba'zida muvozanatsiz", "Serverlarning uzilishi ko'p kuzatiladi"]
    },
    { 
        title: "Far Cry 5", 
        icon: "🔫", 
        level: "medium", 
        tags: ["Shooter", "Open World"], 
        fps: "60 FPS", 
        rating: 4, 
        year: 2018, 
        desc: "Amerikadagi aqldan ozgan diniy sektaga qarshi kurash.", 
        config: {"Graphics Preset": "High", "Motion Blur": "OFF", "Anti-Aliasing": "SMAA"}, 
        sysReq: {cpu: "Core i5 5550", gpu: "GTX 960", ram: "8GB", vram: "2GB"},
        size: "45 GB",
        publisher: "Ubisoft",
        modes: "Yakka va Hamkorlik rejimi",
        playtime: "25+ soat",
        pros: ["Ajoyib Amerika chekkasi muhiti va tabiat", "Qiziqarli yordamchi qahramonlar", "Benuqson otish mexanikasi"],
        cons: ["Asosiy antagonizm missiyalari majburiy va takroriy", "Syujet yakuni bahsli"]
    },
    { 
        title: "Resident Evil 7: Biohazard", 
        icon: "👻", 
        level: "medium", 
        tags: ["Horror", "Survival"], 
        fps: "60 FPS+", 
        rating: 5, 
        year: 2017, 
        desc: "Birinchi shaxsdan o'ta qo'rqinchli va atmosferali daxshat.", 
        config: {"Texture Quality": "Medium", "Ambient Occlusion": "SSAO", "Shadow Quality": "Medium", "V-Sync": "OFF"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 1050", ram: "8GB", vram: "2GB"},
        size: "24 GB",
        publisher: "Capcom",
        modes: "Yakka o'yinchi",
        playtime: "10+ soat",
        pros: ["Seriyani klassik dahshat va jumboqlarga qaytargani", "Fotorealistik grafika (RE Engine)", "Haqiqiy daxshat va taranglik"],
        cons: ["O'yin oxiridagi kemadagi qism biroz zerikarli", "Dushman turlari nisbatan kam"]
    },
    { 
        title: "Assassin's Creed Odyssey", 
        icon: "⛵", 
        level: "medium", 
        tags: ["RPG", "History"], 
        fps: "45-55 FPS", 
        rating: 4, 
        year: 2018, 
        desc: "Qadimgi Gretsiyadagi shafqatsiz urushlar va mifologiya.", 
        config: {"Environment Detail": "Medium", "Volumetric Clouds": "Low", "Shadows": "Medium", "Texture Quality": "High"}, 
        sysReq: {cpu: "Core i5 5600", gpu: "GTX 1060", ram: "8GB", vram: "3GB"},
        size: "70 GB",
        publisher: "Ubisoft",
        modes: "Yakka o'yinchi",
        playtime: "60+ soat",
        pros: ["Ulkan va rang-barang Qadimgi Gretsiya xaritasi", "RPG elementlari va tanlovlar", "Qiziqarli kemalar jangi"],
        cons: ["Grind (bir xil missiyalarni takrorlash) juda ko'p", "AC klassik g'oyasidan ancha uzoqlashgan"]
    },
    { 
        title: "Red Dead Redemption 2 (FSR)", 
        icon: "🤠", 
        level: "medium", 
        tags: ["Western", "Action"], 
        fps: "40-55 FPS", 
        rating: 5, 
        year: 2019, 
        desc: "Yovvoyi G'arbdagi hayot. Grafikasi og'ir lekin juda go'zal.", 
        config: {"Texture Quality": "Ultra", "Lighting Quality": "Medium", "Water Physics": "Lowest", "AMD FSR": "Quality"}, 
        sysReq: {cpu: "Core i7 9700", gpu: "RTX 2070", ram: "12GB", vram: "6GB"},
        size: "120 GB",
        publisher: "Rockstar Games",
        modes: "Yakka va Ko'p o'yinchili (RDO)",
        playtime: "60+ soat",
        pros: ["Tarixdagi eng batafsil ishlangan ochiq dunyo", "Artur Morganning dramatizmga boy hikoyasi", "Yuqori darajadagi interaktivlik"],
        cons: ["O'yin sur'ati biroz juda sekin", "Boshqaruv elementlari murakkab"]
    },
    { 
        title: "Control", 
        icon: "✨", 
        level: "medium", 
        tags: ["Action", "Sci-Fi"], 
        fps: "50-60 FPS", 
        rating: 4, 
        year: 2019, 
        desc: "Sirli federal byuro ichidagi paranormal hodisalar tahlili.", 
        config: {"Preset": "Medium", "Motion Blur": "OFF", "Film Grain": "OFF", "Anti-Aliasing": "TAA"}, 
        sysReq: {cpu: "Core i5 7600", gpu: "GTX 1070", ram: "8GB", vram: "4GB"},
        size: "42 GB",
        publisher: "505 Games / Remedy",
        modes: "Yakka o'yinchi",
        playtime: "15+ soat",
        pros: ["Nodir va sirli atmosfera (SCP/X-Files uslubi)", "Kreativ telekinez va jang mexanikasi", "Ajoyib fizika va atrof-muhit buzilishi"],
        cons: ["Xarita juda chigal va adashib qolish oson", "Hikoya hamma uchun ham tushunarli emas"]
    },
    { 
        title: "Sekiro: Shadows Die Twice", 
        icon: "🗡️", 
        level: "medium", 
        tags: ["Action", "Samurai"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2019, 
        desc: "Yaponiyada ninja yo'li. O'ta qiyin lekin judda qiziqarli jangi.", 
        config: {"Resolution": "1920x1080", "Anti-Aliasing": "MLAA", "Shadow Quality": "Medium"}, 
        sysReq: {cpu: "Core i7", gpu: "GTX 1070", ram: "10GB", vram: "4GB"},
        size: "25 GB",
        publisher: "Activision / FromSoftware",
        modes: "Yakka o'yinchi",
        playtime: "30+ soat",
        pros: ["Tarixdagi eng mukammal parri (qilich qaytarish) tizimi", "Samuray va Shinobilar ajoyib estetikasi", "Har bir g'alabadan keyingi kuchli qoniqish"],
        cons: ["Juda yuqori qiyinchilik (Hamma ham tugata olmaydi)", "Ko'p o'yinchili rejim yo'q"]
    },
    { 
        title: "Monster Hunter: World", 
        icon: "🐲", 
        level: "medium", 
        tags: ["Action", "RPG"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2018, 
        desc: "Ulkan maxluqlar ovlash uchun sarguzasht. Do'stlar bilan ko'proq.", 
        config: {"Image Quality": "50%", "Anti-Aliasing": "TAA", "Volumetric Fog": "OFF", "Grass Sway": "OFF"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 1070", ram: "8GB", vram: "4GB"},
        size: "48 GB",
        publisher: "Capcom",
        modes: "Yakka va Ko'p o'yinchili (Co-op)",
        playtime: "60+ soat",
        pros: ["Har xil va murakkab hayvonlar ekotizimi", "14 xildagi qurol tizimi", "Do'stlar bilan ov qilish juda qiziq"],
        cons: ["Boshlang'ich darslar va interfeys juda chigal", "Grafika ba'zi joylarda optimallashmagan"]
    },
    { 
        title: "Doom Eternal", 
        icon: "😈", 
        level: "medium", 
        tags: ["Shooter", "Action"], 
        fps: "100+ FPS", 
        rating: 5, 
        year: 2020, 
        desc: "Eng tezkor va adrenalinli otishma. Qurollar va iblislar.", 
        config: {"Resolution": "1920x1080", "Preset": "High", "Volumetric Fog": "Low", "Chromatic Aberration": "OFF"}, 
        sysReq: {cpu: "Ryzen 5 3600", gpu: "RTX 2060", ram: "8GB", vram: "6GB"},
        size: "80 GB",
        publisher: "Bethesda Softworks",
        modes: "Yakka va Onlayn rejimi",
        playtime: "15+ soat",
        pros: ["Tengsiz tezlik va dinamik geympley", "Zo'r metal saundtrek (Mik Gordon)", "Ideal darajadagi optimizatsiya"],
        cons: ["O'q-dorilarning tez-tez tugashi sizni arra ishlatishga majburlaydi", "Platformer sakrash elementlari biroz ko'p"]
    },
    { 
        title: "Cyberpunk 2077 (No RT)", 
        icon: "🤖", 
        level: "medium", 
        tags: ["Sci-Fi", "RPG"], 
        fps: "50-60 FPS", 
        rating: 5, 
        year: 2020, 
        desc: "Kelajak shahri neonli tunlari. Ray Tracing o'chirib.", 
        config: {"Preset": "Medium", "Ray Tracing": "OFF", "FSR": "Quality", "Crowd Density": "Low"}, 
        sysReq: {cpu: "Core i5 6600", gpu: "RTX 2060", ram: "12GB", vram: "6GB"},
        size: "70 GB",
        publisher: "CD Projekt Red",
        modes: "Yakka o'yinchi",
        playtime: "30+ soat",
        pros: ["Tungi shahar (Night City) vizual go'zalligi", "Zo'r hikoya va ssenariy", "Qahramonlarni to'liq kiber-modifikatsiya qilish"],
        cons: ["Ray Tracing-siz yoritish biroz oddiy", "Hali ham mayda buglar uchrab turadi"]
    },
    { 
        title: "Dark Souls III", 
        icon: "👻", 
        level: "medium", 
        tags: ["Souls-like", "Action"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2016, 
        desc: "O'lim bilan kurash. Har o'lim yangi saboq beradi.", 
        config: {"Texture Quality": "Max", "Shadow Quality": "High", "Anti-Aliasing": "ON", "Motion Blur": "OFF"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 970", ram: "10GB", vram: "4GB"},
        size: "25 GB",
        publisher: "FromSoftware",
        modes: "Yakka va Onlayn elementlar",
        playtime: "40+ soat",
        pros: ["Atmosferali qorong'u fantaziya dunyosi", "Ajoyib bosslar jangi", "Katta miqdordagi qurol va kiyimlar"],
        cons: ["Yangilar uchun o'yin tizimini tushunish juda qiyin", "Kamera burchaklari ba'zida noqulay"]
    },
    { 
        title: "Hollow Knight", 
        icon: "🦗", 
        level: "medium", 
        tags: ["Indie", "Platformer"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2017, 
        desc: "Hasharot-qahramonning yer osti sarguzashtlari. Juda go'zal.", 
        config: {"Resolution": "1920x1080", "Fullscreen": "ON", "V-Sync": "OFF"}, 
        sysReq: {cpu: "Dual Core", gpu: "Integrated", ram: "2GB", vram: "Shared"},
        size: "9 GB",
        publisher: "Team Cherry",
        modes: "Yakka o'yinchi",
        playtime: "30+ soat",
        pros: ["Katta va sirlarga boy yer osti dunyosi (Hallownest)", "Ajoyib vizual va musiqiy uslub", "Chuqur va sirli syujet"],
        cons: ["Ba'zan o'limdan keyin pullarni qaytarish qiyin va uzoq", "Yo'lni yo'qotib qo'yish juda oson"]
    },
    { 
        title: "Subnautica", 
        icon: "🌊", 
        level: "medium", 
        tags: ["Survival", "Ocean"], 
        fps: "50 FPS", 
        rating: 5, 
        year: 2018, 
        desc: "Begona sayyoradagi okean tubiga sho'ng'ish. Juda sirli.", 
        config: {"Preset": "Medium", "Shadow Quality": "Low", "Anti-Aliasing": "OFF", "LOD Bias": "1.0"}, 
        sysReq: {cpu: "Core i5", gpu: "GTX 960", ram: "8GB", vram: "2GB"},
        size: "20 GB",
        publisher: "Unknown Worlds Entertainment",
        modes: "Yakka o'yinchi",
        playtime: "35+ soat",
        pros: ["Okeandagi chuqurlik qo'rquvi va kashfiyotlar", "Boy qurilish va resurs yig'ish tizimi", "Qiziqarli ilmiy-fantastik syujet"],
        cons: ["Ba'zi joylarda geympley zerikarli bo'lib qoladi", "Optimizatsiyaning oqsoqlanishi"]
    },
    { 
        title: "It Takes Two", 
        icon: "💕", 
        level: "medium", 
        tags: ["Co-op", "Adventure"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2021, 
        desc: "Ikki kishi uchun mo'jizakor hamkorlik sarguzashti.", 
        config: {"Preset": "Medium", "Motion Blur": "OFF", "V-Sync": "ON"}, 
        sysReq: {cpu: "Ryzen 5 3600", gpu: "RTX 2070", ram: "12GB", vram: "6GB"},
        size: "50 GB",
        publisher: "Electronic Arts",
        modes: "Faqat 2 kishilik hamkorlik",
        playtime: "15+ soat",
        pros: ["Har 10 daqiqada yangilanadigan o'yin mexanikalari", "Ushbu janrdagi eng zo'r ssenariy", "Vizual xilma-xillik va kreativlik"],
        cons: ["Yakka o'ynashning umuman iloji yo'q (Faqat ikki kishi)", "Ba'zi mini-o'yinlar sodda"]
    },
    { 
        title: "Hades", 
        icon: "👑", 
        level: "medium", 
        tags: ["Roguelike", "Action"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2020, 
        desc: "Yunoniston dunyosidan qochish uchun har safar yangi yo'l.", 
        config: {"Resolution": "1920x1080", "Preset": "High", "V-Sync": "OFF"}, 
        sysReq: {cpu: "Ryzen 5", gpu: "RTX 2060", ram: "8GB", vram: "4GB"},
        size: "15 GB",
        publisher: "Supergiant Games",
        modes: "Yakka o'yinchi",
        playtime: "40+ soat",
        pros: ["Ideal jang dinamikasi", "Ajoyib yozilgan qahramonlar va dialoglar", "Har bir urinishda yangilik ochilishi"],
        cons: ["Barcha yakunlarni ko'rish uchun ko'p marta qaytadan o'ynash kerak", "Faqat 2.5D izometriya"]
    },

    // ===== HIGH-END =====
    { 
        title: "Cyberpunk 2077 (Phantom Liberty)", 
        icon: "🌃", 
        level: "high", 
        tags: ["Sci-Fi", "RPG"], 
        fps: "70-100 FPS", 
        rating: 5, 
        year: 2023, 
        desc: "Kelajak shahri neonli tunlari va og'ir grafik texnologiyalar.", 
        config: {"Ray Tracing": "Path Tracing (Overdrive)", "DLSS/FSR": "Quality Mode", "Frame Generation": "ON", "Texture Quality": "Ultra", "Crowd Density": "High", "Volumetric Fog": "Ultra", "Screen Space Reflections": "Psycho", "Color Precision": "High"}, 
        sysReq: {cpu: "Core i7 10700", gpu: "RTX 3080", ram: "20GB", vram: "10GB"},
        size: "90 GB",
        publisher: "CD Projekt Red",
        modes: "Yakka o'yinchi",
        playtime: "50+ soat",
        pros: ["Tarixdagi eng ilg'or grafik va yoritish (Ray Reconstruction)", "Phantom Liberty ning ajoyib josuslik hikoyasi", "Night City dagi yuqori darajadagi atmosferi"],
        cons: ["Haddan tashqari yuqori tizim talablari", "Ray Tracing yoqilganda FPS keskin tushadi"]
    },
    { 
        title: "Red Dead Redemption 2 (4K)", 
        icon: "🤠", 
        level: "high", 
        tags: ["Masterpiece", "Western"], 
        fps: "80-110 FPS", 
        rating: 5, 
        year: 2019, 
        desc: "Dunyodagi eng realistik ochiq olam o'yini. Badiiy asar.", 
        config: {"Texture Quality": "Ultra", "Lighting Quality": "High", "Water Physics": "50%", "TAA Anti-aliasing": "High", "Shadow Quality": "Ultra", "Volumetric Raymarch": "High", "Soft Shadows": "Ultra", "Tessellation": "High"}, 
        sysReq: {cpu: "Core i9 10900", gpu: "RTX 3080 Ti", ram: "32GB", vram: "12GB"},
        size: "150 GB",
        publisher: "Rockstar Games",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "100+ soat",
        pros: ["4K o'lchamda ko'zni qamashtiradigan tabiat manzaralari", "O'ta realistik hayvonlar va odamlar xulq-atvori", "Mukammal ovozlashtirish va aktyorlik mahorati"],
        cons: ["Yuklanish fayli juda katta", "Ba'zi missiyalar chiziqli (Erkinlik yo'q)"]
    },
    { 
        title: "Alan Wake 2", 
        icon: "🔦", 
        level: "high", 
        tags: ["Horror", "Next-Gen"], 
        fps: "60+ FPS", 
        rating: 5, 
        year: 2023, 
        desc: "Eng zamonaviy grafik texnologiyalar jamlanmasi. Detektiv daxshat.", 
        config: {"Global Illumination": "High", "Ray Reconstruction": "ON", "DLSS/FSR": "Balanced", "Mesh Shaders": "ON"}, 
        sysReq: {cpu: "Ryzen 7 5700X", gpu: "RTX 3090", ram: "32GB", vram: "12GB"},
        size: "86 GB",
        publisher: "Epic Games Publishing",
        modes: "Yakka o'yinchi",
        playtime: "20+ soat",
        pros: ["Inqilobiy grafika (Northlight Engine)", "Ikki xil qahramonning qiziqarli detektiv syujeti", "O'ta kuchli daxshat muhiti"],
        cons: ["Mesh Shaders tufayli eski video kartalarda ishlamaydi", "Jumboqlar ba'zida juda cho'zilgan"]
    },
    { 
        title: "God of War", 
        icon: "⚒️", 
        level: "high", 
        tags: ["Action", "Story"], 
        fps: "90+ FPS", 
        rating: 5, 
        year: 2022, 
        desc: "Kratos va uning o'g'lining Skandinaviya xudolariga qarshi jangi.", 
        config: {"Ultra Settings": "Maksimal", "DLSS/FSR": "Quality", "Original Shadows": "ON", "AF": "16x"}, 
        sysReq: {cpu: "Ryzen 5 5500", gpu: "RTX 2080", ram: "32GB", vram: "8GB"},
        size: "70 GB",
        publisher: "Sony Interactive",
        modes: "Yakka o'yinchi",
        playtime: "30+ soat",
        pros: ["Bitta kadrda olingan kinematik kamera (No cuts)", "Kratosning qudratli jang mexanikasi (Leviathan boltasi)", "Ota va o'g'il o'rtasidagi ta'sirli munosabat"],
        cons: ["Qalqon va kiyimlar tizimi biroz chigal", "Bosslar turi unchalik ko'p emas"]
    },
    { 
        title: "Elden Ring", 
        icon: "💍", 
        level: "high", 
        tags: ["Souls-like", "RPG"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2022, 
        desc: "Yil o'yini. O'ta qiyin va go'zal qorong'u fantaziya olami.", 
        config: {"Max Settings": "Maksimal", "Ray Tracing": "OFF", "Motion Blur": "OFF", "Volumetric Quality": "Maximum"}, 
        sysReq: {cpu: "Core i7 10700", gpu: "RTX 2080 Ti", ram: "12GB", vram: "8GB"},
        size: "60 GB",
        publisher: "Bandai Namco",
        modes: "Yakka va Ko'p o'yinchili hamkorlik",
        playtime: "100+ soat",
        pros: ["Mislsiz kashfiyot va dunyo tuzilishi erkinligi", "Ajoyib va daxshatli bosslar", "Yuzlab qurol va sehrlar kombinatsiyasi"],
        cons: ["Kompyuter uchun 60 FPS cheklovi (FPS Lock) bor", "Hikoya matnlari va lore juda yopiq"]
    },
    { 
        title: "Spider-Man Remastered", 
        icon: "🕸️", 
        level: "high", 
        tags: ["Action", "Open World"], 
        fps: "100+ FPS", 
        rating: 5, 
        year: 2022, 
        desc: "Nyu-York ko'chalari uzra o'rgimchak odam parvozi.", 
        config: {"RT Reflections": "ON (Range:6)", "Crowd Density": "Medium", "DLSS/FSR": "Quality", "Texture Quality": "Ultra"}, 
        sysReq: {cpu: "Core i7 10700", gpu: "RTX 3080", ram: "32GB", vram: "10GB"},
        size: "75 GB",
        publisher: "Sony Interactive",
        modes: "Yakka o'yinchi",
        playtime: "25+ soat",
        pros: ["O'rgimchak to'rida uchishning ajoyib fizikasi", "Rang-barang jang tizimi va kostyumlar", "Kino darajasidagi ssenariy"],
        cons: ["Yon vazifalar ba'zida juda takroriy", "Ochiq olamdagi minoralar (Towers) eskirgan mexanika"]
    },
    { 
        title: "Hogwarts Legacy", 
        icon: "✨", 
        level: "high", 
        tags: ["Magic", "Open World"], 
        fps: "80-100 FPS", 
        rating: 5, 
        year: 2023, 
        desc: "Garri Potter dunyosidagi sehrgarlik akademiyasi hayoti.", 
        config: {"Global Illumination": "Ultra", "Ray Tracing": "OFF", "DLSS/FSR": "Quality", "Material Quality": "Ultra"}, 
        sysReq: {cpu: "Ryzen 5 5500", gpu: "RTX 3070", ram: "16GB", vram: "8GB"},
        size: "85 GB",
        publisher: "Warner Bros. Games",
        modes: "Yakka o'yinchi",
        playtime: "40+ soat",
        pros: ["Xogvarts akademiyasining mukammal arxitekturasi va dizayni", "Sehrlar bilan chiroyli va tezkor janglar", "Sehrli olamni to'liq o'rganish erkinligi"],
        cons: ["Ochiq dunyoda kashfiyotlar biroz sayoz", "Bosh qahramonning xarakteri biroz ruhsiz"]
    },
    { 
        title: "Resident Evil 4 Remake", 
        icon: "🧟", 
        level: "high", 
        tags: ["Horror", "Action"], 
        fps: "100 FPS+", 
        rating: 5, 
        year: 2023, 
        desc: "Afsonaviy o'yinning mutlaqo yangidan ishlangan zamonaviy varianti.", 
        config: {"Texture Resource": "High (8GB)", "Ray Tracing": "Normal", "Lens Distortion": "OFF", "Hair Quality": "High"}, 
        sysReq: {cpu: "Ryzen 7 3700X", gpu: "RTX 3080", ram: "16GB", vram: "10GB"},
        size: "60 GB",
        publisher: "Capcom",
        modes: "Yakka o'yinchi",
        playtime: "20+ soat",
        pros: ["Asl geympleyni mukammal darajada saqlab zamonaviylashtirish", "Zo'r janglar va qurol yaxshilash tizimi", "Leon Kennedining cool harakatlari"],
        cons: ["Ba'zi hududlar o'yindan olib tashlangan", "Ashley ovozi ba'zida asabga tegadi"]
    },
    { 
        title: "Ghost of Tsushima (PC)", 
        icon: "⛩️", 
        level: "high", 
        tags: ["Samurai", "Action"], 
        fps: "90+ FPS", 
        rating: 5, 
        year: 2024, 
        desc: "Mo'g'ullar bosqiniga qarshi kurashayotgan samuray haqida kinofilm.", 
        config: {"Preset": "Very High", "DLSS/FSR 3": "Quality", "Frame Generation": "ON", "AF": "16x"}, 
        sysReq: {cpu: "Core i7 10700", gpu: "RTX 2080 Ti", ram: "32GB", vram: "8GB"},
        size: "75 GB",
        publisher: "Sony Interactive",
        modes: "Yakka va Ko'p o'yinchili (Legends)",
        playtime: "45+ soat",
        pros: ["Dunyodagi eng chiroyli yapon manzaralari va shamol yo'llanmasi", "Qilichbozlik turli uslublarining aniqligi (Stances)", "Kuchli samuray sharafi hikoyasi"],
        cons: ["Qal'alarni bosib olish bir xillik kiritadi", "Yuz mimikasi ba'zan yaxshi ishlamaydi"]
    },
    { 
        title: "Forza Horizon 5", 
        icon: "🏎️", 
        level: "high", 
        tags: ["Racing", "Open World"], 
        fps: "120+ FPS", 
        rating: 5, 
        year: 2021, 
        desc: "Meksika ko'chalari va sahrolaridagi eng so'nggi go'zal poygalar.", 
        config: {"Preset": "Extreme", "Ray Tracing": "High", "MSAA": "4x", "Deformable Terrain": "Ultra"}, 
        sysReq: {cpu: "Core i7 10700", gpu: "RTX 3080", ram: "16GB", vram: "10GB"},
        size: "130 GB",
        publisher: "Xbox Game Studios",
        modes: "Yakka va Ko'p o'yinchili",
        playtime: "50+ soat",
        pros: ["Meksika hududining foto-realistik ko'rinishi", "Mashinalar ovozi va boshqaruvining yaxshilanishi", "Doimiy haftalik yangiliklar"],
        cons: ["Forza Horizon 4 dan juda kam farq qiladi", "Progressiya tizimi biroz oson va chalkash"]
    },
    { 
        title: "Black Myth: Wukong", 
        icon: "🐵", 
        level: "high", 
        tags: ["Action", "Mythology"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2024, 
        desc: "Xitoy mifologiyasidagi afsonaviy maymun qahramonning jangi.", 
        config: {"Preset": "High", "Global Illumination": "High", "DLSS/FSR": "Quality", "Frame Generation": "ON"}, 
        sysReq: {cpu: "Ryzen 5 5500", gpu: "RTX 3070 Ti", ram: "16GB", vram: "8GB"},
        size: "130 GB",
        publisher: "Game Science",
        modes: "Yakka o'yinchi",
        playtime: "35+ soat",
        pros: ["Xitoy madaniyati va mifologiyasining ajoyib ifodasi", "O'ta xilma-xil va qiziqarli boss janglari", "Sehrli o'zgarishlar mexanikasi"],
        cons: ["Ko'rinmas devorlar xaritani o'rganishda xalaqit beradi", "Kuchli video kartalarda ham Unreal Engine 5 da qiziydi"]
    },
    { 
        title: "Baldur's Gate 3", 
        icon: "🐉", 
        level: "high", 
        tags: ["RPG", "Strategy"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2023, 
        desc: "Dungeons & Dragons asosidagi ulkan va chuqur RPG sarguzasht.", 
        config: {"Preset": "High", "Model Quality": "High", "Anti-Aliasing": "TAA", "Shadow Quality": "High"}, 
        sysReq: {cpu: "Core i9 10900", gpu: "RTX 3080", ram: "32GB", vram: "12GB"},
        size: "150 GB",
        publisher: "Larian Studios",
        modes: "Yakka va 4 kishilik hamkorlik",
        playtime: "120+ soat",
        pros: ["Mislsiz darajadagi tanlov erkinligi va oqibatlar", "Qiziqarli sheriklar va chuqur dialoglar", "Mukammal taktik jang tizimi"],
        cons: ["O'yinning 3-akti biroz optimizatsiya muammolariga ega", "Ushbu janrga o'rganish juda ko'p vaqt oladi"]
    },
    { 
        title: "Star Wars Outlaws", 
        icon: "⚔️", 
        level: "high", 
        tags: ["Action", "Sci-Fi"], 
        fps: "60 FPS", 
        rating: 4, 
        year: 2024, 
        desc: "Yulduzli urushlar koinotida ochiq olam sarguzashti.", 
        config: {"Preset": "High", "Ray Tracing": "Medium", "DLSS/FSR": "Quality", "Texture Quality": "Ultra"}, 
        sysReq: {cpu: "Ryzen 7 5800X", gpu: "RTX 3090", ram: "32GB", vram: "12GB"},
        size: "65 GB",
        publisher: "Ubisoft",
        modes: "Yakka o'yinchi",
        playtime: "30+ soat",
        pros: ["Yulduzli urushlar muhiti va ajoyib sayyoralar", "Nik va Key o'rtasidagi hamkorlik mexanikasi", "Chiroyli kosmik janglar"],
        cons: ["Yashirinish (Stealth) mexanikasi biroz sodda", "Chiqish vaqtidagi mayda texnik xatolar"]
    },
    { 
        title: "Helldivers 2", 
        icon: "💣", 
        level: "high", 
        tags: ["Shooter", "Co-op"], 
        fps: "60 FPS", 
        rating: 5, 
        year: 2024, 
        desc: "To'rt kishi bilan galaktikani himoya qilish. Juda qiziqarli.", 
        config: {"Preset": "Medium-High", "Anti-Aliasing": "DLSS/FSR", "Motion Blur": "OFF"}, 
        sysReq: {cpu: "Ryzen 5 3600", gpu: "RTX 2080", ram: "16GB", vram: "8GB"},
        size: "70 GB",
        publisher: "PlayStation Publishing",
        modes: "Hamkorlikdagi ko'p o'yinchili shooter",
        playtime: "50+ soat",
        pros: ["Dunyodagi eng zo'r jamoaviy dinamik otishma", "Quvnoq va xavfli geympley (Friendly Fire yoqilgan!)", "Doimiy o'zgaruvchan galaktik urush xaritasi"],
        cons: ["Yakka o'ynash juda qiyin va zerikarli", "Serverlardagi navbatlar va ba'zida qotishlar"]
    },
    { 
        title: "Avatar: Frontiers of Pandora", 
        icon: "🌿", 
        level: "high", 
        tags: ["Action", "Sci-Fi"], 
        fps: "60 FPS", 
        rating: 4, 
        year: 2023, 
        desc: "Pandora sayyorasining cheksiz o'rmonlari va ajoyib grafikasi.", 
        config: {"Preset": "High", "Ray Tracing": "Medium", "DLSS/XeSS": "Quality", "Upscaling": "ON"}, 
        sysReq: {cpu: "Core i7 10700", gpu: "RTX 3070", ram: "16GB", vram: "8GB"},
        size: "90 GB",
        publisher: "Ubisoft",
        modes: "Yakka va 2 kishilik hamkorlik",
        playtime: "35+ soat",
        pros: ["Pandoraning hayratlanarli va go'zal tabiat dizayni", "Ikran (uchar maxluq) boshqaruvi juda zo'r", "Ajoyib yoritish effektlari"],
        cons: ["Tarixiy syujet biroz an'anaviy va kutilganidek", "Far Cry o'yinlariga juda o'xshab ketadi"]
    }
];

// ===== STATE =====
let currentFilteredData = [];
let activeTag = 'Barchasi';
let currentSystemLevel = null; // Stored user system level after analysis ('low', 'medium', 'high')

// ===== DOM ELEMENTS =====
const analyzeBtn = document.getElementById('analyze-btn');
const loader = document.getElementById('loader');
const percentText = document.getElementById('percent');
const progressFill = document.querySelector('.progress-fill');
const resultsArea = document.getElementById('results-area');
const gameGrid = document.getElementById('game-grid');
const searchInput = document.getElementById('game-search');
const levelBadge = document.getElementById('level-badge');
const gameCount = document.getElementById('game-count');
const statsBar = document.getElementById('stats-bar');

// NAV SEARCH ELEMENTS
const navSearchInput = document.getElementById('nav-game-search');
const navSearchResults = document.getElementById('nav-search-results');

// Initial loading of games list (Landing Page Database Rendering)
window.addEventListener('DOMContentLoaded', () => {
    // Show results section initially in "Browse Database" mode
    resultsArea.classList.remove('hidden');
    if (statsBar) statsBar.classList.add('hidden'); // Hide stats bar before analysis
    
    // Sort all games by year desc
    let initialGames = [...gamesDatabase];
    initialGames.sort((a, b) => b.year - a.year);
    currentFilteredData = initialGames;
    
    // Set level badge to default browse mode
    levelBadge.textContent = "🔍 Barcha O'yinlar Bazasi";
    levelBadge.style.background = 'rgba(255,255,255,0.05)';
    levelBadge.style.borderColor = 'rgba(255,255,255,0.2)';
    levelBadge.style.color = '#ccc';
    
    buildTagFilters(initialGames);
    renderGames(initialGames);
});

// ===== SCORE-BASED HARDWARE ENGINE =====
// Each CPU/GPU gets a performance score from 0-100

const CPU_SCORES = {
    'pentium 4': 5, 'pentium g series': 15, 'core 2 duo': 20,
    'i3 2100': 25, 'i3 6100': 35, 'ryzen 3 1200': 33, 'ryzen 3 2200g': 40,
    'i5 4460': 45, 'i5 7400': 52, 'i5 9400f': 60, 'i5 10400': 65, 'i5 12400': 72,
    'ryzen 5 1600': 55, 'ryzen 5 3600': 68, 'ryzen 5 5600': 75,
    'i7 12700k': 85, 'i7 14700k': 90, 'i9 13900k': 95, 'i9 14900k': 97,
    'core ultra 9 285k': 98, 'ryzen 7 5800x3d': 88, 'ryzen 7 9800x3d': 96,
    'ryzen 9 7950x': 94, 'ryzen 9 9950x': 98, 'threadripper': 99
};

const GPU_SCORES = {
    'integrated hd graphics': 5, 'vega 8': 12,
    'gtx 750': 18, 'gtx 950': 27, 'gtx 960': 32, 'rx 480': 38, 'rx 570': 40,
    'gtx 1050 ti': 43, 'gtx 1060': 50, 'gtx 1070': 58, 'gtx 1080': 64,
    'rtx 2060': 65, 'rtx 2070': 72, 'rx 5600 xt': 64, 'rx 6600': 67,
    'rtx 3070': 80, 'rtx 3080': 88, 'rtx 4070': 85, 'rtx 4080': 93,
    'rx 6800 xt': 82, 'rx 7800 xt': 83,
    'rtx 3090': 91, 'rtx 4090': 99, 'rtx 5070': 92, 'rtx 5080': 96,
    'rtx 5090': 100, 'rx 7900 xtx': 95
};

function getCpuScore(cpuVal) {
    return CPU_SCORES[cpuVal] || 30;
}

function getGpuScore(gpuVal) {
    return GPU_SCORES[gpuVal] || 20;
}

// Still keep tier functions for backward compat with processAIAnalysis level badge
function getCpuTier(cpu) {
    const score = getCpuScore(cpu);
    if (score >= 75) return 'high';
    if (score >= 45) return 'mid';
    return 'low';
}
function getGpuTier(gpu) {
    const score = getGpuScore(gpu);
    if (score >= 90) return 'ultra';
    if (score >= 70) return 'high';
    if (score >= 45) return 'mid';
    return 'low';
}

// Parse required GPU score from game's sysReq.gpu string
function parseReqGpuScore(gpuStr) {
    const s = gpuStr.toLowerCase();
    if (s.includes('rtx 3090') || s.includes('rtx 4080') || s.includes('rtx 3080 ti')) return 91;
    if (s.includes('rtx 3080')) return 88;
    if (s.includes('rtx 2080 ti')) return 85;
    if (s.includes('rtx 2080') || s.includes('rtx 3070 ti')) return 82;
    if (s.includes('rtx 3070') || s.includes('rtx 2070 super')) return 80;
    if (s.includes('rtx 2070')) return 73;
    if (s.includes('rtx 2060') || s.includes('rx 6700') || s.includes('rx 6600')) return 65;
    if (s.includes('gtx 1080') || s.includes('rx 5700')) return 64;
    if (s.includes('gtx 1070') || s.includes('rx 5600') || s.includes('rx 580')) return 58;
    if (s.includes('gtx 1060') || s.includes('gtx 970') || s.includes('rx 570')) return 50;
    if (s.includes('gtx 1050') || s.includes('gtx 960') || s.includes('gtx 950') || s.includes('rx 480')) return 32;
    if (s.includes('geforce 4') || s.includes('geforce 3') || s.includes('geforce 6')) return 5;
    if (s.includes('integrated') || s.includes('vega') || s.includes('iris')) return 8;
    return 28; // default fallback
}

// Parse required CPU score from game's sysReq.cpu string
function parseReqCpuScore(cpuStr) {
    const s = cpuStr.toLowerCase();
    if (s.includes('i9') || s.includes('ryzen 9') || s.includes('10900') || s.includes('13900')) return 90;
    if (s.includes('i7') || s.includes('ryzen 7') || s.includes('3700x') || s.includes('5700x') || s.includes('10700')) return 75;
    if (s.includes('i5') || s.includes('ryzen 5') || s.includes('3600') || s.includes('5600')) return 55;
    if (s.includes('i3') || s.includes('ryzen 3')) return 35;
    if (s.includes('dual core') || s.includes('core 2')) return 20;
    if (s.includes('pentium')) return 10;
    return 35; // default fallback
}

function parseRamSize(ramStr) {
    const val = parseInt(ramStr);
    if (ramStr.toLowerCase().includes('mb')) return val / 1024;
    return isNaN(val) ? 2 : val;
}

// Score-based CPU match check
function checkCpuMatch(userCpu, gameReqCpu) {
    const userScore = getCpuScore(userCpu);
    const reqScore = parseReqCpuScore(gameReqCpu);
    return userScore >= reqScore * 0.85; // 15% buffer
}

// Score-based GPU match check
function checkGpuMatch(userGpu, gameReqGpu) {
    const userScore = getGpuScore(userGpu);
    const reqScore = parseReqGpuScore(gameReqGpu);
    return userScore >= reqScore * 0.85;
}

// Calculate precise compatibility ratio for a game
function calcCompatibilityRatio(cpuVal, gpuVal, ram, game) {
    const userCpu = getCpuScore(cpuVal);
    const userGpu = getGpuScore(gpuVal);
    const reqCpu = parseReqCpuScore(game.sysReq.cpu);
    const reqGpu = parseReqGpuScore(game.sysReq.gpu);
    const reqRam = parseRamSize(game.sysReq.ram);

    const cpuRatio = reqCpu > 0 ? userCpu / reqCpu : 1;
    const gpuRatio = reqGpu > 0 ? userGpu / reqGpu : 1;

    // Bottleneck: weakest component is the limiting factor (weighted 70%)
    const bottleneck = Math.min(cpuRatio, gpuRatio) * 0.7 + Math.max(cpuRatio, gpuRatio) * 0.3;

    // RAM factor: penalize if RAM is under requirement
    const ramFactor = ram >= reqRam ? 1.0 : Math.max(0.3, ram / reqRam);

    return bottleneck * Math.min(1.0, ramFactor * 1.2);
}

// Get compatibility info based on precise ratio
function getCompatibilityInfo(gameLevel, userLevel, cpuVal, gpuVal, ram, game) {
    // If no hardware selected yet, use simple level comparison
    if (!userLevel) return null;

    // If we have full hardware info, calculate precise score
    if (cpuVal && gpuVal && ram && game) {
        const ratio = calcCompatibilityRatio(cpuVal, gpuVal, ram, game);

        if (ratio >= 2.5) return { badge: '⚡ ULTRA (200+ FPS)', class: 'comp-ultra', fps: '200+', desc: 'Bu o\'yin tizimingiz uchun juda yengil. Maksimal grafika va 200+ FPS.' };
        if (ratio >= 1.8) return { badge: '🚀 ULTRA (144+ FPS)', class: 'comp-ultra', fps: '144+', desc: 'Tizimingiz bu o\'yinni juda osonlikcha ko\'tara oladi.' };
        if (ratio >= 1.35) return { badge: '🟢 MUKAMMAL (100+ FPS)', class: 'comp-perfect', fps: '100+', desc: 'Maksimal grafika sozlamalarida bemalol o\'ynash mumkin.' };
        if (ratio >= 1.0) return { badge: '🟡 OPTIMAL (60 FPS)', class: 'comp-optimal', fps: '~60', desc: 'Tavsiya etilgan sozlamalarda 60 FPS ta\'minlanadi.' };
        if (ratio >= 0.78) return { badge: '🟠 OG\'IR (40-55 FPS)', class: 'comp-heavy', fps: '40-55', desc: 'Grafik sozlamalarni pasaytiring. O\'ynash mumkin lekin og\'ir.' };
        if (ratio >= 0.55) return { badge: '🔴 JUDA OG\'IR (25-35 FPS)', class: 'comp-heavy', fps: '25-35', desc: 'Eng past sozlamalarda ham tez-tez qotish bo\'lishi mumkin.' };
        return { badge: '🚫 MOS EMAS', class: 'comp-incompatible', fps: '<20', desc: 'Tizimingiz bu o\'yin uchun juda zaif. O\'ynash tavsiya etilmaydi.' };
    }

    // Fallback to simple level comparison
    const levels = { 'low': 1, 'medium': 2, 'high': 3 };
    const gameVal = levels[gameLevel] || 1;
    const userVal = levels[userLevel] || 1;
    const diff = userVal - gameVal;

    if (diff >= 2) return { badge: '🚀 ULTRA (144+ FPS)', class: 'comp-ultra', fps: '144+', desc: '' };
    if (diff === 1) return { badge: '🟢 MUKAMMAL (100+ FPS)', class: 'comp-perfect', fps: '100+', desc: '' };
    if (diff === 0) return { badge: '🟡 OPTIMAL (60 FPS)', class: 'comp-optimal', fps: '~60', desc: '' };
    if (diff === -1) return { badge: '🟠 OG\'IR (35-45 FPS)', class: 'comp-heavy', fps: '35-45', desc: '' };
    return { badge: '🚫 MOS EMAS', class: 'comp-incompatible', fps: '<20', desc: '' };
}


// Main analysis function
function analyzeSystem() {
    const cpuVal = document.getElementById('pc-cpu').value;
    const ramVal = parseInt(document.getElementById('pc-ram').value);
    const gpuVal = document.getElementById('pc-gpu').value;

    if (!cpuVal || isNaN(ramVal) || !gpuVal) {
        showToast("⚠️ Iltimos, barcha maydonlarni tanlang!");
        return;
    }

    // Hide previous results and summary banner during new analysis
    resultsArea.classList.add('hidden');
    const summaryBanner = document.getElementById('analysis-summary-banner');
    if (summaryBanner) summaryBanner.classList.add('hidden');

    loader.classList.remove('hidden');
    analyzeBtn.disabled = true;
    analyzeBtn.style.opacity = '0.5';

    let progress = 0;
    const messages = ['CPU tahlil qilinmoqda...','GPU tekshirilmoqda...','RAM baholanmoqda...','Ma\'lumotlar bazasi skanlanmoqda...','Natijalar tayyorlanmoqda...'];
    const loadingText = document.querySelector('.loading-text');
    let msgIdx = 0;
    const msgInterval = setInterval(() => { if(loadingText && messages[msgIdx]) { loadingText.textContent = messages[msgIdx++]; } }, 600);

    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 3;
        if (progress > 100) progress = 100;
        percentText.innerText = `${progress}%`;
        progressFill.style.width = `${progress}%`;
        if (progress === 100) {
            clearInterval(interval);
            clearInterval(msgInterval);
            setTimeout(() => {
                loader.classList.add('hidden');
                analyzeBtn.disabled = false;
                analyzeBtn.style.opacity = '1';
                processAIAnalysis(cpuVal, ramVal, gpuVal);
            }, 500);
        }
    }, 30);
}

// System level logic (Bottleneck-based)
function processAIAnalysis(cpu, ram, gpu) {
    const cpuTier = getCpuTier(cpu); 
    const gpuTier = getGpuTier(gpu); 
    
    // Primary level is based on GPU
    let level = 'low';
    if (gpuTier === 'ultra' || gpuTier === 'high') {
        level = 'high';
    } else if (gpuTier === 'mid') {
        level = 'medium';
    } else {
        level = 'low';
    }
    
    // Bottleneck adjustments (demote if RAM or CPU are too weak)
    if (level === 'high') {
        if (ram < 12 || cpuTier === 'low') {
            level = 'medium';
        }
    }
    if (level === 'medium') {
        if (ram < 8) {
            level = 'low';
        }
    }

    currentSystemLevel = level;

    const levelNames = { 
        low: '🔴 Past Daraja (Low-End)', 
        medium: '🟡 O\'rta Daraja (Mid-Range)', 
        high: '🟢 Yuqori Daraja (High-End)' 
    };
    const levelColors = { low: '#ff6b6b', medium: '#ffd93d', high: '#6bcb77' };

    levelBadge.textContent = levelNames[level];
    levelBadge.style.background = levelColors[level] + '22';
    levelBadge.style.borderColor = levelColors[level];
    levelBadge.style.color = levelColors[level];

    // Show all games, but sorted so compatible/better ones come first
    let allGames = [...gamesDatabase];
    
    // Custom sort: user-level matches first, then easier ones, then harder ones
    const order = { 'low': 1, 'medium': 2, 'high': 3 };
    const userVal = order[level];
    
    allGames.sort((a, b) => {
        const aVal = order[a.level];
        const bVal = order[b.level];
        
        // Match userLevel first
        const aDiff = Math.abs(aVal - userVal);
        const bDiff = Math.abs(bVal - userVal);
        if (aDiff !== bDiff) return aDiff - bDiff;
        
        // Otherwise sort by year (newest first)
        return b.year - a.year;
    });
    
    currentFilteredData = allGames;
    activeTag = 'Barchasi';

    buildTagFilters(allGames);
    renderGames(allGames);

    // Count compatible games (games that run optimal, perfect or ultra)
    const compatibleCount = allGames.filter(g => order[g.level] <= userVal).length;

    // Show the summary banner with the match count
    const summaryBanner = document.getElementById('analysis-summary-banner');
    const summaryCount = document.getElementById('summary-count');
    if (summaryBanner && summaryCount) {
        summaryCount.textContent = compatibleCount;
        summaryBanner.classList.remove('hidden');
    }

    if (statsBar) {
        gameCount.textContent = compatibleCount;
        statsBar.classList.remove('hidden');
    }

    // Enable detailed recommendations button
    const recBtn = document.getElementById('show-recommendations-btn');
    if (recBtn) {
        recBtn.disabled = false;
        recBtn.style.opacity = '1';
    }

    showToast(`✅ Tahlil yakunlandi!<br>Tizimingizga mos o'yinlar topildi.<br>Natijalarni ko'rish uchun yuqoridagi ko'k bannerga bosing.`);
}

// Display detailed recommendations based on comprehensive analysis
window.showDetailedRecommendations = function() {
    const cpuVal = document.getElementById('pc-cpu').value;
    const ramVal = parseInt(document.getElementById('pc-ram').value);
    const gpuVal = document.getElementById('pc-gpu').value;

    if (!cpuVal || isNaN(ramVal) || !gpuVal) {
        showToast("⚠️ Oldin tizimingizning parametrlarini tanlang!");
        return;
    }

    // Generate detailed report
    const report = window.generateDetailedReport(cpuVal, gpuVal, ramVal);
    
    // Create modal for recommendations
    const recommendationsModal = document.createElement('div');
    recommendationsModal.id = 'recommendations-modal';
    recommendationsModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: linear-gradient(135deg, rgba(10,25,40,0.95), rgba(20,40,60,0.95));
        border: 2px solid #00f2ff;
        border-radius: 15px;
        padding: 30px;
        max-width: 800px;
        max-height: 80vh;
        overflow-y: auto;
        color: #fff;
        font-family: 'Inter', sans-serif;
        box-shadow: 0 0 30px rgba(0,242,255,0.3);
    `;
    
    content.innerHTML = report + `
        <div style="text-align: center; margin-top: 20px;">
            <button onclick="document.getElementById('recommendations-modal').remove()" 
                    style="padding:10px 20px;background:#00f2ff;color:#000;border:none;border-radius:5px;cursor:pointer;font-weight:bold;">
                Yopish
            </button>
        </div>
    `;
    
    recommendationsModal.appendChild(content);
    document.body.appendChild(recommendationsModal);
    
    // Close on background click
    recommendationsModal.onclick = function(e) {
        if (e.target === recommendationsModal) {
            recommendationsModal.remove();
        }
    };
};

// Global function to scroll to results on summary banner click
window.scrollToResults = function() {
    const resultsArea = document.getElementById('results-area');
    if (resultsArea) {
        resultsArea.classList.remove('hidden');
        resultsArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

function buildTagFilters(games) {
    const tagContainer = document.getElementById('tag-filters');
    if (!tagContainer) return;
    const allTags = ['Barchasi', ...new Set(games.flatMap(g => g.tags))];
    tagContainer.innerHTML = allTags.map(tag =>
        `<button class="tag-btn ${tag === activeTag ? 'active' : ''}" onclick="filterByTag('${tag}')">${tag}</button>`
    ).join('');
}

window.filterByTag = function(tag) {
    activeTag = tag;
    document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tag-btn').forEach(b => { if(b.textContent === tag) b.classList.add('active'); });
    const filtered = tag === 'Barchasi' ? currentFilteredData : currentFilteredData.filter(g => g.tags.includes(tag));
    const search = searchInput.value.toLowerCase();
    renderGames(search ? filtered.filter(g => g.title.toLowerCase().includes(search)) : filtered);
};

function renderGames(games) {
    gameGrid.innerHTML = '';

    // Update nav db-count dynamically
    const dbCountEl = document.querySelector('.db-count');
    if (dbCountEl) {
        const total = gamesDatabase.length;
        if (games.length < total) {
            dbCountEl.innerHTML = `<i class="fas fa-database"></i> ${games.length} / ${total} ta O'yin`;
        } else {
            dbCountEl.innerHTML = `<i class="fas fa-database"></i> ${total} ta O'yin`;
        }
    }

    if (!games.length) {
        gameGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#aaa;padding:40px;font-size:14px;"><i class="fas fa-search" style="color:var(--primary);margin-right:8px;"></i>Katalogda mos keladigan o'yin topilmadi.</p>`;
        return;
    }
    
    games.forEach((game, i) => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.style.animationDelay = `${i * 0.03}s`;
        card.style.cursor = 'pointer';
        
        // Find index of the game inside gamesDatabase to avoid quote escaping issues
        const dbIdx = gamesDatabase.findIndex(g => g.title === game.title);
        card.onclick = () => openGameModalByIndex(dbIdx);
        
        const stars = '★'.repeat(game.rating) + '☆'.repeat(5 - game.rating);
        let configHtml = Object.entries(game.config).map(([k,v]) =>
            `<li><span>${k}:</span><span class="val">${v}</span></li>`).join('');
            
        // Compatibility Badge HTML
        let compBadgeHtml = '';
        if (currentSystemLevel) {
            const comp = getCompatibilityInfo(game.level, currentSystemLevel);
            if (comp) {
                compBadgeHtml = `<span class="comp-badge ${comp.class}">${comp.badge}</span>`;
            }
        } else {
            compBadgeHtml = `<span class="comp-badge comp-unknown"><i class="fas fa-question-circle"></i> Tahlil qilinmagan</span>`;
        }
        
        card.innerHTML = `
            <div>
                <div class="card-top">
                    <div class="tags">
                        <span style="font-size:16px;margin-right:8px;">${game.icon || '🎮'}</span>
                        ${game.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                    <span class="game-year">${game.year}</span>
                </div>
                <h3>${game.title}</h3>
                <div class="card-meta">
                    <div class="fps-badge"><i class="fas fa-tachometer-alt"></i> ${game.fps}</div>
                    <div class="rating">${stars}</div>
                </div>
                <p class="game-desc">${game.desc}</p>
                <div class="game-quick-info">
                    <span><i class="fas fa-hdd"></i> ${game.size || '-'}</span>
                    <span><i class="fas fa-building"></i> ${game.publisher || '-'}</span>
                    <span><i class="fas fa-clock"></i> ${game.playtime || '-'}</span>
                </div>
                ${compBadgeHtml}
            </div>
            <div class="settings-box">
                <strong><i class="fas fa-sliders-h"></i> OPTIMAL SOZLAMALAR:</strong>
                <ul class="settings-details">${configHtml}</ul>
            </div>`;
        gameGrid.appendChild(card);
    });
}


searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    const tagFiltered = activeTag === 'Barchasi' ? currentFilteredData : currentFilteredData.filter(g => g.tags.includes(activeTag));
    renderGames(val ? tagFiltered.filter(g => g.title.toLowerCase().includes(val)) : tagFiltered);
});

function showToast(msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
    t.innerHTML = msg.replace(/\n/g, '<br>');
    t.className = 'toast show';
    setTimeout(() => t.className = 'toast', 4000);
}

// Safe modal open by index (resolves single quote bug)
window.openGameModalByIndex = function(index) {
    const game = gamesDatabase[index];
    if (!game) return;
    
    const modal = document.getElementById('game-modal');
    const stars = '★'.repeat(game.rating) + '☆'.repeat(5 - game.rating);
    
    // Populate basic info
    document.getElementById('modal-icon').textContent = game.icon || '🎮';
    document.getElementById('modal-title').textContent = game.title;
    document.getElementById('modal-rating').textContent = `${stars} (${game.year})`;
    document.getElementById('modal-desc').textContent = game.desc;
    document.getElementById('modal-tags').innerHTML = game.tags.map(t => `<span class="tag">${t}</span>`).join('');
    
    // Populate expanded specs info
    document.getElementById('modal-pub').textContent = game.publisher;
    document.getElementById('modal-size').textContent = game.size;
    document.getElementById('modal-modes').textContent = game.modes;
    document.getElementById('modal-playtime').textContent = game.playtime;
    
    // Populate Pros and Cons
    const prosList = document.getElementById('modal-pros');
    const consList = document.getElementById('modal-cons');
    
    prosList.innerHTML = game.pros.map(pro => `<li><i class="fas fa-check-circle" style="color:var(--success);margin-right:8px;"></i>${pro}</li>`).join('');
    consList.innerHTML = game.cons.map(con => `<li><i class="fas fa-times-circle" style="color:var(--danger);margin-right:8px;"></i>${con}</li>`).join('');
    
    // Settings details
    const settingsHtml = Object.entries(game.config).map(([k,v]) => 
        `<li><span>${k}:</span><span class="val">${v}</span></li>`
    ).join('');
    document.getElementById('modal-settings').innerHTML = settingsHtml;
    
    // Side-by-side system requirements comparison
    const cpuSelect = document.getElementById('pc-cpu');
    const ramSelect = document.getElementById('pc-ram');
    const gpuSelect = document.getElementById('pc-gpu');
    
    const userCpuVal = cpuSelect.value;
    const userRamVal = parseInt(ramSelect.value || 0);
    const userGpuVal = gpuSelect.value;
    
    const userCpuText = cpuSelect.options[cpuSelect.selectedIndex]?.text.split('(')[0].trim() || 'Tanlanmagan';
    const userRamText = userRamVal ? userRamVal + ' GB' : 'Tanlanmagan';
    const userGpuText = gpuSelect.options[gpuSelect.selectedIndex]?.text.split('(')[0].trim() || 'Tanlanmagan';
    
    const isCpuOk = userCpuVal ? checkCpuMatch(userCpuVal, game.sysReq.cpu) : false;
    const isGpuOk = userGpuVal ? checkGpuMatch(userGpuVal, game.sysReq.gpu) : false;
    const isRamOk = userRamVal ? userRamVal >= parseRamSize(game.sysReq.ram) : false;
    
    document.getElementById('req-cpu-label').textContent = game.sysReq.cpu;
    document.getElementById('user-cpu-label').textContent = userCpuText;
    document.getElementById('cpu-status').innerHTML = userCpuVal 
        ? (isCpuOk ? '<span class="status-pass"><i class="fas fa-check-circle"></i> Mos</span>' : '<span class="status-fail"><i class="fas fa-times-circle"></i> Zaif</span>')
        : '<span class="status-empty">Tahlil qilinmagan</span>';
        
    document.getElementById('req-gpu-label').textContent = game.sysReq.gpu;
    document.getElementById('user-gpu-label').textContent = userGpuText;
    document.getElementById('gpu-status').innerHTML = userGpuVal 
        ? (isGpuOk ? '<span class="status-pass"><i class="fas fa-check-circle"></i> Mos</span>' : '<span class="status-fail"><i class="fas fa-times-circle"></i> Zaif</span>')
        : '<span class="status-empty">Tahlil qilinmagan</span>';
        
    document.getElementById('req-ram-label').textContent = game.sysReq.ram;
    document.getElementById('user-ram-label').textContent = userRamText;
    document.getElementById('ram-status').innerHTML = userRamVal 
        ? (isRamOk ? '<span class="status-pass"><i class="fas fa-check-circle"></i> Mos</span>' : '<span class="status-fail"><i class="fas fa-times-circle"></i> Zaif</span>')
        : '<span class="status-empty">Tahlil qilinmagan</span>';
        
    document.getElementById('req-vram-label').textContent = game.sysReq.vram;
    
    // ===== SHOW DETAILED ANALYSIS IF USER HAS SELECTED HARDWARE =====
    const detailedSection = document.getElementById('detailed-analysis-section');
    if (userCpuVal && userGpuVal && userRamVal) {
        // Run thorough analysis
        const analysis = window.analyzeGameThoroughly(game, userCpuVal, userGpuVal, userRamVal);
        const format = window.formatGameAnalysis(analysis);
        
        // Display all scores
        document.getElementById('analysis-compatibility').textContent = analysis.compatibility + '%';
        document.getElementById('analysis-performance').textContent = analysis.performanceScore + '%';
        document.getElementById('analysis-value').textContent = analysis.valueScore + '%';
        document.getElementById('analysis-recommendation').textContent = analysis.recommendationScore + '%';
        
        // Display tier and description
        document.getElementById('analysis-tier').textContent = format.tier;
        document.getElementById('analysis-desc').textContent = format.description;

        const runRatio = calcCompatibilityRatio(userCpuVal, userGpuVal, userRamVal, game);
        const canHandle = runRatio >= 1.0;
        document.getElementById('analysis-ability').textContent = canHandle
            ? '✅ Ha — ushbu o‘yinni tanlangan sozlamalarda tizimingiz ko‘tara oladi.'
            : '❌ Yo‘q — bu sozlamalar ko‘tarilmaydi. Grafik va effektlarni kamaytiring.';
        
        detailedSection.style.display = 'block';
    } else {
        detailedSection.style.display = 'none';
    }
    
    // Show modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    document.querySelector('.modal-overlay').onclick = closeGameModal;
};

// Close modal
window.closeGameModal = function() {
    const modal = document.getElementById('game-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
};

// Button event listeners
analyzeBtn.addEventListener('click', analyzeSystem);

// Keyboard support - Enter key + ESC to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const elem = document.activeElement;
        if (elem && (elem.id === 'pc-cpu' || elem.id === 'pc-ram' || elem.id === 'pc-gpu')) {
            analyzeSystem();
        }
    }
    if (e.key === 'Escape') {
        const modal = document.getElementById('game-modal');
        if (modal && !modal.classList.contains('hidden')) {
            closeGameModal();
        }
    }
});

// Scroll-to-top button show/hide
const scrollTopBtn = document.getElementById('scroll-top-btn');
window.addEventListener('scroll', () => {
    if (scrollTopBtn) {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.remove('hidden');
        } else {
            scrollTopBtn.classList.add('hidden');
        }
    }
}, { passive: true });


// ===== AUTO DETECT SYSTEM FUNCTIONALITY =====
window.autoDetectSystem = function() {
    let detectedGpu = "Integrated Graphics";
    let detectedRam = 4;
    let detectedCores = 4;
    
    // 1. RAM Detection
    if (navigator.deviceMemory) {
        detectedRam = navigator.deviceMemory;
    }
    
    // 2. CPU Cores Detection
    if (navigator.hardwareConcurrency) {
        detectedCores = navigator.hardwareConcurrency;
    }
    
    // 3. GPU Detection
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (gl) {
            const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
            if (debugInfo) {
                const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_VENDOR_GL);
                if (renderer) detectedGpu = renderer;
            }
        }
    } catch (e) {
        console.error("GPU detection failed:", e);
    }
    
    const ramSelect = document.getElementById('pc-ram');
    const cpuSelect = document.getElementById('pc-cpu');
    const gpuSelect = document.getElementById('pc-gpu');
    
    // Select closest RAM
    let closestRam = 1;
    let minDiff = Infinity;
    for (let opt of ramSelect.options) {
        if (!opt.value) continue;
        const optRam = parseInt(opt.value);
        const diff = Math.abs(optRam - detectedRam);
        if (diff < minDiff) {
            minDiff = diff;
            closestRam = optRam;
        }
    }
    ramSelect.value = closestRam.toString();
    
    // Select CPU based on cores count estimation
    if (detectedCores >= 16) {
        cpuSelect.value = "i9 14900k";
    } else if (detectedCores >= 8) {
        cpuSelect.value = "ryzen 5 5600";
    } else if (detectedCores >= 6) {
        cpuSelect.value = "i5 10400";
    } else if (detectedCores >= 4) {
        cpuSelect.value = "ryzen 3 2200g";
    } else {
        cpuSelect.value = "core 2 duo";
    }
    
    // Select GPU by keyword matching
    const gpuLower = detectedGpu.toLowerCase();
    let gpuMatched = false;
    
    for (let opt of gpuSelect.options) {
        if (!opt.value) continue;
        const cleanVal = opt.value.split('/')[0].trim();
        if (gpuLower.includes(cleanVal)) {
            gpuSelect.value = opt.value;
            gpuMatched = true;
            break;
        }
    }
    
    if (!gpuMatched) {
        if (gpuLower.includes('rtx 4090')) gpuSelect.value = 'rtx 4090';
        else if (gpuLower.includes('rtx 4080')) gpuSelect.value = 'rtx 4080';
        else if (gpuLower.includes('rtx 4070')) gpuSelect.value = 'rtx 4070';
        else if (gpuLower.includes('rtx 3080')) gpuSelect.value = 'rtx 3080';
        else if (gpuLower.includes('rtx 3070')) gpuSelect.value = 'rtx 3070';
        else if (gpuLower.includes('rtx 3060')) gpuSelect.value = 'rtx 2060';
        else if (gpuLower.includes('rtx 2060')) gpuSelect.value = 'rtx 2060';
        else if (gpuLower.includes('rtx 2070')) gpuSelect.value = 'rtx 2070';
        else if (gpuLower.includes('gtx 1080')) gpuSelect.value = 'gtx 1080';
        else if (gpuLower.includes('gtx 1070')) gpuSelect.value = 'gtx 1070';
        else if (gpuLower.includes('gtx 1060')) gpuSelect.value = 'gtx 1060';
        else if (gpuLower.includes('gtx 1050')) gpuSelect.value = 'gtx 1050 ti';
        else if (gpuLower.includes('intel') || gpuLower.includes('hd graphics') || gpuLower.includes('iris') || gpuLower.includes('uhd')) gpuSelect.value = 'integrated hd graphics';
        else if (gpuLower.includes('vega')) gpuSelect.value = 'vega 8';
        else gpuSelect.value = 'gtx 750'; 
    }
    
    // Clean up GPU display name for toast
    let cleanGpuName = detectedGpu;
    if (detectedGpu.includes('ANGLE (')) {
        const match = detectedGpu.match(/ANGLE \(([^,)]+)/);
        if (match && match[1]) {
            cleanGpuName = match[1].replace(/Direct3D.*/, '').trim();
        }
    }
    
    // Trigger change events to update game recommendations
    const cpuEvent = new Event('change', { bubbles: true });
    const gpuEvent = new Event('change', { bubbles: true });
    const ramEvent = new Event('change', { bubbles: true });
    
    cpuSelect.dispatchEvent(cpuEvent);
    gpuSelect.dispatchEvent(gpuEvent);
    ramSelect.dispatchEvent(ramEvent);
    
    showToast(`🤖 <strong>Tizimingiz muvaffaqiyatli aniqlandi!</strong><br>🖥️ GPU: ${cleanGpuName}<br>🧠 RAM: ${detectedRam} GB (Taxminan)<br>⚡ CPU yadrolari: ${detectedCores} ta`);
};

// ===== NAV SEARCH FUNCTIONALITY =====
navSearchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    if (!query) {
        navSearchResults.classList.add('hidden');
        return;
    }
    
    const results = gamesDatabase.filter(game => 
        game.title.toLowerCase().includes(query) ||
        game.desc.toLowerCase().includes(query) ||
        game.tags.some(tag => tag.toLowerCase().includes(query))
    ).slice(0, 8);
    
    if (results.length === 0) {
        navSearchResults.innerHTML = `<div style="padding:15px;text-align:center;color:#888;font-size:12px;">Hech qanday o'yin topilmadi</div>`;
        navSearchResults.classList.remove('hidden');
        return;
    }
    
    navSearchResults.innerHTML = results.map(game => {
        const dbIndex = gamesDatabase.findIndex(g => g.title === game.title);
        return `
            <div class="search-result-item" onclick="selectNavGameByIndex(${dbIndex})">
                <span class="search-result-icon">🎮</span>
                <div class="search-result-text">
                    <div class="search-result-title">${game.title}</div>
                    <div class="search-result-info">${game.level.toUpperCase()} • ${game.year}</div>
                </div>
            </div>
        `;
    }).join('');
    
    navSearchResults.classList.remove('hidden');
});

// Hide results on outside click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search-container')) {
        navSearchResults.classList.add('hidden');
    }
});

// Select game from nav search (directly open modal index)
window.selectNavGameByIndex = function(index) {
    const selectedGame = gamesDatabase[index];
    if (selectedGame) {
        openGameModalByIndex(index);
        navSearchInput.value = '';
        navSearchResults.classList.add('hidden');
    }
};

// ===== ADVANCED GAME ANALYSIS ENGINE =====
// Comprehensive game scoring system with multiple factors
window.analyzeGameThoroughly = function(game, userCpu, userGpu, userRam) {
    const analysis = {
        game: game.title,
        compatibility: 0,
        performanceScore: 0,
        valueScore: 0,
        recommendationScore: 0,
        details: {}
    };

    // 1. COMPATIBILITY SCORE (0-100)
    const userCpuScore = getCpuScore(userCpu);
    const userGpuScore = getGpuScore(userGpu);
    const reqCpuScore = parseReqCpuScore(game.sysReq.cpu);
    const reqGpuScore = parseReqGpuScore(game.sysReq.gpu);
    const reqRamSize = parseRamSize(game.sysReq.ram);

    const cpuRatio = Math.min(1, userCpuScore / Math.max(1, reqCpuScore));
    const gpuRatio = Math.min(1, userGpuScore / Math.max(1, reqGpuScore));
    const ramRatio = Math.min(1, userRam / Math.max(1, reqRamSize));
    
    // Bottleneck calculation
    const bottleneck = Math.min(cpuRatio, gpuRatio);
    analysis.compatibility = Math.round(((bottleneck * 0.6 + ramRatio * 0.4) * 100));

    // 2. PERFORMANCE POTENTIAL SCORE
    // Combines user's hardware vs game requirements
    const headroom = ((cpuRatio + gpuRatio + ramRatio) / 3);
    analysis.performanceScore = Math.round(Math.min(100, headroom * 100 + 20)); // Bonus for headroom

    // 3. VALUE SCORE (0-100) - Based on game characteristics
    let valueScore = 50;
    
    // Rating/Quality
    valueScore += game.rating * 8;
    
    // Playtime
    const playtimeNum = parseInt(game.playtime);
    if (playtimeNum >= 100) valueScore += 15;
    else if (playtimeNum >= 50) valueScore += 12;
    else if (playtimeNum >= 30) valueScore += 8;
    else if (playtimeNum >= 15) valueScore += 5;
    
    // File size (smaller is better for budget storage)
    const sizeNum = parseFloat(game.size);
    if (sizeNum <= 2) valueScore += 10;
    else if (sizeNum <= 5) valueScore += 7;
    else if (sizeNum <= 15) valueScore += 3;
    
    // Multiplayer support adds value
    if (game.modes && game.modes.includes('Ko\'p o\'yinchili')) valueScore += 5;
    
    // Price factor consideration (classics/free games get bonus)
    if (game.year < 2015) valueScore += 5;
    
    analysis.valueScore = Math.min(100, valueScore);

    // 4. RECOMMENDATION SCORE (Final Score)
    // Weighted average of all factors
    analysis.recommendationScore = Math.round(
        (analysis.compatibility * 0.40) +
        (analysis.performanceScore * 0.30) +
        (analysis.valueScore * 0.30)
    );

    // 5. DETAILED BREAKDOWN
    analysis.details = {
        cpu: {
            userScore: userCpuScore,
            requiredScore: reqCpuScore,
            ratio: Math.round(cpuRatio * 100),
            status: cpuRatio >= 0.9 ? '✅ Üstün' : cpuRatio >= 0.7 ? '🟡 Yetarli' : '⚠️ Zaif'
        },
        gpu: {
            userScore: userGpuScore,
            requiredScore: reqGpuScore,
            ratio: Math.round(gpuRatio * 100),
            status: gpuRatio >= 0.9 ? '✅ Üstün' : gpuRatio >= 0.7 ? '🟡 Yetarli' : '⚠️ Zaif'
        },
        ram: {
            userAmount: userRam,
            requiredAmount: reqRamSize,
            ratio: Math.round(ramRatio * 100),
            status: ramRatio >= 1.0 ? '✅ Yetarli' : ramRatio >= 0.8 ? '🟡 Chegaralash' : '⚠️ Zaif'
        },
        performance: {
            fpsEstimate: analysis.performanceScore >= 80 ? '60+ FPS' : 
                        analysis.performanceScore >= 60 ? '40-60 FPS' : 
                        analysis.performanceScore >= 40 ? '25-40 FPS' : '<25 FPS',
            quality: analysis.performanceScore >= 80 ? 'Ultra' : 
                    analysis.performanceScore >= 60 ? 'High' : 
                    analysis.performanceScore >= 40 ? 'Medium' : 'Low'
        },
        value: {
            rating: `${game.rating}/5 ⭐`,
            playtime: game.playtime,
            size: game.size,
            multiplayer: game.modes.includes('Ko\'p o\'yinchili') ? 'Ha ✅' : 'Yo\'q ❌'
        }
    };

    return analysis;
};

// Get top recommendations based on comprehensive analysis
window.getTopRecommendations = function(userCpu, userGpu, userRam, limit = 5) {
    const analyses = gamesDatabase.map(game => 
        window.analyzeGameThoroughly(game, userCpu, userGpu, userRam)
    );

    // Sort by recommendation score
    analyses.sort((a, b) => b.recommendationScore - a.recommendationScore);

    return analyses.slice(0, limit);
};

// Format analysis for display
window.formatGameAnalysis = function(analysis) {
    const recommendation = analysis.recommendationScore;
    let tier, emoji, description;

    if (recommendation >= 85) {
        tier = '🏆 JUDA TAVSIYA ETILGAN';
        emoji = '🟢';
        description = 'Bu o\'yin tizimingiz uchun ajoyib. Shoshalmay o\'ynash mumkin!';
    } else if (recommendation >= 70) {
        tier = '✅ TAVSIYA ETILGAN';
        emoji = '🟡';
        description = 'Yaxshi variantdir. Muhim hechnarsa masalasi yo\'q.';
    } else if (recommendation >= 50) {
        tier = '🟠 OG\'IR, LEKIN O\'YNOQ MUMKIN';
        emoji = '⚠️';
        description = 'Grafik sozlamalarni pasaytirish kerak. O\'ynoq mumkin lekin qiyin.';
    } else {
        tier = '🔴 TAVSIYA ETILMAGAN';
        emoji = '❌';
        description = 'Tizimingiz bu o\'yin uchun zaifroq. Chuqur muammolar bo\'lishi mumkin.';
    }

    return {
        tier: tier,
        emoji: emoji,
        description: description,
        scores: {
            compatibility: `Moslik: ${analysis.compatibility}%`,
            performance: `Ishlash: ${analysis.performanceScore}%`,
            value: `Qiymat: ${analysis.valueScore}%`
        }
    };
};

// Generate detailed report
window.generateDetailedReport = function(userCpu, userGpu, userRam) {
    const recommendations = window.getTopRecommendations(userCpu, userGpu, userRam, 10);
    let report = `
    <div class="analysis-report">
        <h3>📊 Chuqur Tahlil va Tavsiyalar</h3>
        <p>Sizning tizim uchun tahlilga asoslangan eng yaxshi o'yinlar:</p>
        <div class="recommendations-list">
    `;

    recommendations.forEach((analysis, idx) => {
        const format = window.formatGameAnalysis(analysis);
        const game = gamesDatabase.find(g => g.title === analysis.game);
        
        report += `
            <div class="recommendation-item" style="margin-bottom:15px;padding:10px;border:1px solid #444;border-radius:5px;background:rgba(0,242,255,0.05);">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div>
                        <strong>${idx + 1}. ${analysis.game}</strong>
                        <br><small>${format.tier}</small>
                    </div>
                    <div style="font-size:32px;">${game?.icon || '🎮'}</div>
                </div>
                <div style="margin-top:8px;font-size:12px;color:#aaa;">
                    <div>🎯 ${format.scores.compatibility}</div>
                    <div>⚡ ${format.scores.performance}</div>
                    <div>💎 ${format.scores.value}</div>
                </div>
                <div style="margin-top:8px;font-size:11px;color:#ccc;font-style:italic;">
                    ${format.description}
                </div>
            </div>
        `;
    });

    report += `</div></div>`;
    return report;
};

// ===== VOICE COMMAND FOR AUTO-DETECTION =====
window.initVoiceCommand = function() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        console.warn("Voice recognition not supported in this browser");
        return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'uz-UZ'; // Uzbek language
    recognition.continuous = false;
    recognition.interimResults = false;
    
    // Voice command keywords (Uzbek)
    const keywords = [
        'avto aniqlash',
        'avtomatik aniqlash', 
        'tizimni aniqlash',
        'auto detect',
        'detect system'
    ];
    
    recognition.onstart = function() {
        showToast('🎤 Ovoz kuting...');
    };
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        
        // Check if user said auto-detection command
        if (keywords.some(keyword => transcript.includes(keyword))) {
            showToast('🎤 Tushunildi! Tizim aniqlashni boshladim...');
            setTimeout(() => {
                window.autoDetectSystem();
            }, 300);
        } else {
            showToast(`❌ Noto'g'ri buyruq: "${transcript}". "Avto aniqlash" deyin.`);
        }
    };
    
    recognition.onerror = function(event) {
        showToast(`❌ Ovoz xatosi: ${event.error}`);
    };
    
    return recognition;
};

// Initialize voice recognition
window.voiceRecognition = window.initVoiceCommand();

// Voice command button handler
window.toggleVoiceCommand = function() {
    if (window.voiceRecognition) {
        window.voiceRecognition.start();
    } else {
        showToast('❌ Ovoz buyruqlari bu brauzerda qo\'llab-quvvatlanmaydi');
    }
};