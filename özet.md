# Bioverse — Kapsamlı Proje Özeti

> Bu belge, Bioverse uygulamasının amacını, mimarisini, tüm modüllerini, veri katmanını,
> sunucu tarafını ve tasarım kararlarını tek bir yerde toplar. Projeye dışarıdan bakan
> biri (geliştirici, eğitimci, yatırımcı ya da yeni bir ekip üyesi) bu dosyayı okuyarak
> uygulamanın tamamını anlayabilir.

---

## 1. Bioverse Nedir? Amaç ve Kapsam

**Bioverse**, biyoloji öğrenmeyi ve keşfetmeyi hedefleyen, tarayıcıda çalışan çok dilli
(Türkçe / İngilizce) bir **dijital biyoloji atlasıdır**. Temel amacı şudur:

- En küçük molekülden en karmaşık canlıya kadar biyolojinin tüm katmanlarını tek bir
  uygulamada birleştirmek,
- Metin tabanlı ansiklopedik bilgiyi **3B modeller, animasyonlar ve etkileşimli
  laboratuvarlarla** birleştirmek,
- Lise düzeyinde (özellikle 9. sınıf) müfredatı, testleri, yazılı sınavları ve
  etkinlikleri kendi içinde barındıran bir öğrenme merkezi sunmak,
- Latince taksonomi, SI birimleri ve resmî kaynaklara (ICTV, NCBI, GBIF, Catalogue of
  Life) dayalı bilimsel doğruluğu korumak,
- Hem masaüstünde hem telefonda kullanılabilen duyarlı (responsive), erişilebilir bir
  arayüz sağlamak.

Uygulama tek sayfa uygulaması (SPA) olarak çalışır ve aynı proje içinde küçük bir Express
sunucusu ile birlikte gelir.

---

## 2. Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Arayüz | React 19, TypeScript |
| Derleme / geliştirme | Vite 8 (`@vitejs/plugin-react`) |
| Stil | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animasyon | `motion` (Motion / eski adıyla Framer Motion) ve özel SVG animasyonları |
| 3B grafik | Three.js (`three`, `@types/three`) |
| İkonlar | `lucide-react` |
| Sunucu | Express 4, `tsx` ile çalıştırılır |
| Yapay zekâ çevirisi | `@google/genai` (Gemini) — opsiyonel |
| Ortam değişkenleri | `dotenv` |
| Paket adı / sürüm | `react-example` · `0.0.0` |

### Temel Komutlar

```bash
npm run dev     # Geliştirme sunucusu (tsx server.ts)  → http://localhost:3000
npm run build   # Üretim derlemesi (vite build)         → dist/
npm start       # Üretim sunucusu (node server.ts)
npm run lint    # Yalnızca tip kontrolü (tsc --noEmit)
npm run preview # Vite önizleme sunucusu
npm run clean   # dist ve server.js temizliği
```

Sunucu varsayılan olarak **3000** portunu ve `127.0.0.1` adresini kullanır; `PORT` ve
`HOST` ortam değişkenleriyle değiştirilebilir.

---

## 3. Genel Mimari

```
┌─────────────────────────────────────────────────────────────┐
│  Tarayıcı (React SPA)                                        │
│  ├─ BioverseProvider  → merkezî durum, tema, dil, kayıt...   │
│  ├─ Header            → 3 farklı gezinme görünümü            │
│  ├─ main (bölüm yönlendirme)                                 │
│  ├─ LanguagePickerModal, toast                              │
│  └─ Footer            → kaynak kod arşivi indirme            │
└──────────────▲──────────────────────────────────────────────┘
               │ fetch / HMR
┌──────────────┴──────────────────────────────────────────────┐
│  Express sunucusu (server.ts)                                │
│  ├─ /api/health                                             │
│  ├─ /api/download-source   → kaynak kod ZIP arşivi           │
│  ├─ /api/translations/:lang, /api/translations-stats         │
│  ├─ /api/translate        → Gemini ile dinamik çeviri        │
│  ├─ /api/taxonomy/gbif    → GBIF Backbone eşleme             │
│  ├─ /api/taxonomy/ncbi    → NCBI Taxonomy araması            │
│  └─ SPA fallback (index.html)                                │
│                                                             │
│  Geliştirmede Vite ara katman (middleware) olarak gömülür;   │
│  üretimde dist/ klasörü statik olarak sunulur.               │
└─────────────────────────────────────────────────────────────┘
```

- **Yönlendirme:** Hash tabanlıdır (`#bölüm` veya `#bölüm/kayıt_id`). Örneğin
  `#organisms/homo-sapiens` doğrudan o canlının detayını açar. Bu sayede paylaşılabilir
  bağlantılar (DetailActionBar'daki "paylaş" özelliği) çalışır.
- **Durum yönetimi:** Redux/Context yerine tek bir React Context (`BioverseContext`)
  kullanılır; kalıcı veriler `localStorage`'a `src/utils/storage.ts` üzerinden yazılır.
- **Çeviri:** Arayüz metinleri statik sözlükten (`t()`), içerik metinleri
  `{ tr, en }` nesnelerinden (`loc()`) gelir. Eksik çeviriler için isteğe bağlı AI
  çevirisi ve yerel önbellek devrededir.

---

## 4. Dizin ve Dosya Yapısı

### Kök Dizin

| Dosya | Görev |
|---|---|
| `index.html` | HTML giriş noktası; Google Fonts (Inter, JetBrains Mono, Plus Jakarta Sans), tema rengi, meta etiketler |
| `server.ts` | Express sunucusu + API uç noktaları + Vite ara katmanı + kaynak ZIP üretimi |
| `vite.config.ts` | Vite ve Tailwind v4 yapılandırması |
| `tsconfig.json` | TypeScript ayarları (`@/*` yol takma adı köke işaret eder) |
| `package.json` | Bağımlılıklar ve komutlar |
| `.env.example` | Ortam değişkenleri şablonu (Gemini anahtarı vb.) |
| `AGENTS.md` | Proje rehberi ve kodlama kuralları |

### `src/` Genel

| Yol | Görev |
|---|---|
| `src/main.tsx` | React kökünü DOM'a bağlar |
| `src/App.tsx` | `BioverseProvider` sarmalayıcısı, bölüm yönlendirmesi, toast, kaynak indirme, dil yönü (`dir`) |
| `src/index.css` | Global stiller, Tailwind girişi, CSS değişkenleri, `.bio-panel`, `.bio-glass` gibi yüzey sınıfları |
| `src/assets/images/` | Logo ve 6 yüksek çözünürlüklü tema görseli (DNA, mikroskop, kardiyovasküler sistem, prokaryot/ökaryot, bakteriyofaj) |

---

## 5. Uygulama Kabuğu (`App.tsx`)

- `BioverseProvider` tüm uygulamayı sarar; `BioverseShell` ise başlık, içerik, alt bilgi ve
  bildirimleri çizer.
- `activeSection` değerine göre `renderSection()` ilgili sayfayı döndürür.
- Kök sarmalayıcı `dir={isRtl ? 'rtl' : 'ltr'}` ve `lang={lang}` öznitelikleriyle RTL
  dillerine hazır bir yapı sunar.
- AI çevirisi sürerken `aria-live` uyumlu bir "çevriliyor" şeridi gösterilir.
- Alt bilgide **"Kaynak kodlarını indir"** düğmesi vardır: önce `/api/download-source`
  denenir, başarısız olursa derleme sırasında üretilen statik ZIP'e düşer.
- Toast bildirimleri ekranın sağ altında gösterilir.

---

## 6. Bölümler (18 Ana Rota)

`BiologySectionId` tipiyle tanımlı tüm bölümler:

| # | Bölüm | Bileşen | Ne yapar |
|---|---|---|---|
| 1 | `home` | `HomePage` | Giriş araması, 9. sınıf ilerleme paneli, öne çıkan 3D lablar, hızlı erişim, günün bilim insanı/canlısı, günün bilgisi |
| 2 | `organisms` | `OrganismsPage` | ~1.100+ canlı kataloğu; taksonomi ağacı, görsel/ızgara/tablo görünümü, filtreler, sıralama, canlı GBIF & NCBI doğrulaması |
| 3 | `viruses` | `VirusesPage` | Virüs kataloğu (Baltimore sınıflandırması, genom tipi, konaklar) ve NCBI taksonomi doğrulaması |
| 4 | `human-biology` | `HumanBiologyPage` | İnsan vücut sistemleri, katmanlı anatomik görseller ve animasyonlar |
| 5 | `biochemistry` | `BiochemistryPage` | Molekül kataloğu, 3B molekül görüntüleyici |
| 6 | `cell-molecular` | `DomainsPage` | Hücre ve moleküler biyoloji alan içerikleri |
| 7 | `genetics` | `DomainsPage` | Genetik alan içerikleri |
| 8 | `ecology` | `DomainsPage` | Ekoloji alan içerikleri |
| 9 | `discover` | `DomainsPage` | Keşfet: sözlük, Flashcards, öğrenme yolları, günlük görevler |
| 10 | `grade9` | `Grade9HubPage` | 9. sınıf biyoloji merkezi (dersler, etkinlikler, sınavlar, ilerleme) |
| 11 | `scientists` | `ScientistsPage` | 179 bilim insanı profili, alan filtreleri, arama, genişleyen kart açıklamaları |
| 12 | `everyday-biology` | `EverydayBiologyPage` | Günlük hayattaki biyoloji konuları |
| 13 | `evolution` | `EvolutionPage` | Evrim zaman çizelgesi ve kavramları |
| 14 | `plant-care` | `PlantCarePage` | Bitki bakım rehberleri, ilkeler ve kaynaklar |
| 15 | `search` | `SearchPage` | Tüm içerikte bulanık (fuzzy) arama, geçmiş ve öneriler |
| 16 | `tools` | `ToolsPage` | Biyoloji araçları ve öğrenme kaynakları |
| 17 | `settings` | `SettingsPage` | Tema, dil, erişilebilirlik ve test ayarları |
| 18 | `labs` | `LabsHubPage` | 9 etkileşimli 3D laboratuvar |

---

## 7. Navigasyon Sistemi

Üç ayrı gezinme görünümü vardır ve cihaz boyutuna göre otomatik seçilir:

1. **Dinamik Ada (telefon, `< 768px`)** — `DynamicIslandNav.tsx`
   - Üst çubukta kompakt bir kapsül; dokununca genişleyen bir menü paneli açılır.
   - İçinde hızlı geçişler (Ana Sayfa, 3D Lab, 9. Sınıf, Virüsler), konu grupları
     (Canlılar ve Yaşam, Hücre ve Moleküler, Keşif ve Kültür), arama, dil, tema ve ayarlar.
2. **Masaüstü Uzun Ada (bilgisayar, `md+`)** — `DesktopMacIslandNav.tsx`
   - MacBook "Ultra" konseptinden esinlenen uzun kapsül; kategori seçilince ada aşağı doğru
     genişleyen bir alt menü paneline dönüşür.
   - `ENABLE_EXPANDING_ISLAND_SUBMENU` bayrağı ile klasik dropdown'a geri dönülebilir.
3. **Klasik Menü (yedek)** — `Header.tsx` içinde; iki bayrak da kapatılırsa devreye girer.

Her iki ada da `Header.tsx` içindeki `ENABLE_DYNAMIC_ISLAND_NAV` ve
`ENABLE_DESKTOP_MAC_ISLAND` bayraklarıyla tek satırdan kapatılabilir. Ayrıca
kullanılabilirlik için mobil uygulama menüleri (hamburger / konular çekmecesi) klasik
modda hazırdır.

Ek olarak 3D Lab ve Bilim İnsanları sayfalarının kendi **telefona özel Dinamik Ada**
kontrolleri vardır (her biri farklı renk ve ikonla ayrıştırılmıştır).

---

## 8. İçerik Kataloğu ve Veri Katmanı

Tüm içerik TypeScript veri dosyalarında, tiplenmiş yapılarda tutulur
(`src/data/`). Her kayıt çoğunlukla şu yapıdadır: `{ tr, en }` yerelleştirilmiş metinler,
taksonomik bilgiler, kaynaklar ve ilişkili görseller.

### 8.1 Canlılar (`organisms.ts` + `species/*Species.ts`)

- `ORGANISMS`: ~1.133 canlı kaydı (arayüzde "kayıtlı tür" sayısı).
- Cins bazında `speciesBuilder.ts` ile üretilir; her tür için ortak ad, bilimsel ad,
  taksonomi, yaşam alanı, beslenme, koruma statüsü (IUCN), coğrafi alemler, boyut,
  özet ve kaynaklar bulunur.
- Dosya grupları: memeliler, kuşlar, sürüngen/amfibiler, balıklar, omurgasızlar,
  bitkiler, mantarlar, protistler, bakteriler, arkeler.
- `VERIFICATION_QUERY_OVERRIDES`: GBIF/NCBI'da eşanlamlı adla kayıtlı türler için sorgu
  adları (ör. *Methanobacterium thermoautotrophicum* → *Methanothermobacter thermautotrophicus*).

### 8.2 Virüsler (`viruses.ts`, `virusesCatalog.ts`)

- **140 virüs** kaydı; tuple formatında: bilimsel ad, TR/EN ad, genom tipi
  (Baltimore I–VII), zarflı olup olmadığı, konak aralığı, boyut, realm, familya, cins,
  konaklar ve özetler.
- ICTV taksonomisi temel alınır; bazı kısaltılmış adlar için NCBI sorgu eşlemeleri vardır.

### 8.3 Moleküller (`molecules.ts`)

- **88 molekül**: DNA/RNA bazları, amino asitler, lipitler, karbonhidratlar, ilaç
  etken maddeleri, metabolitler; molekül formülü, 3B atom koordinatları ve biyolojik rol.

### 8.4 Bilim İnsanları (`scientists*.ts`)

- **179 profil**, 9 alan grubunda: Evrim ve Doğa Tarihi, Genetik ve Moleküler Biyoloji,
  Mikrobiyoloji ve İmmünoloji, Hücre Biyolojisi ve Mikroskopi, Anatomi/Fizyoloji/Tıp,
  Biyokimya ve Biyofizik, Ekoloji ve Çevre Bilimi, Botanik/Mikoloji/Taksonomi,
  Nörobilim ve Davranış.
- Her profilde: ad, yaşam yılları, ülke, alan, biyografi, keşifler, bilime katkısı ve
  mirası.
- Katkılar ortak çalışmalara göre anlatılır; öncelik tartışmaları (ör. Darwin–Wallace)
  metinlerde birlikte anılır.

### 8.5 Diğer Veri Setleri

| Dosya | İçerik |
|---|---|
| `humanSystems.ts` | İnsan vücut sistemleri (ara yüzde 12 sistem olarak sunulur) |
| `domainsAndTools.ts` | `DOMAIN_TOPICS`, `BIOLOGY_FACTS_OF_DAY`, `GLOSSARY_TERMS`, `FLASHCARDS`, `LEARNING_PATHS`, `DAILY_MISSIONS` |
| `glossaryMoreA/B/C.ts` | Genişletilmiş biyoloji sözlüğü |
| `everydayBiology.ts` | Günlük biyoloji konuları |
| `evolutionTimeline.ts` | Evrim zaman çizelgesi ve kavramları |
| `plantCare.ts` | Bitki bakım rehberleri, ilkeler, kaynaklar |
| `flagshipLabsData.ts` | 3D lab hücre mimarileri ve organel kataloğu |
| `biogeographicRealms.ts` | Robinson projeksiyonlu biyocoğrafik alem harita yolları (Natural Earth 1:110m'den üretilmiş) |
| `mediaImageMap.ts` | Medya anahtarları → görsel eşlemesi |

---

## 9. 3D Laboratuvarlar (`src/components/labs/`)

`LabsHubPage` 9 laboratuvarı tek çatı altında toplar. Masaüstünde sol listede,
telefonda kompakt bir "Değiştir" seçicisiyle gezilir.

| # | Lab | Teknoloji / İçerik |
|---|---|---|
| 1 | **3D Hücre** (`Cell3DLab`) | Three.js ile prosedürel hücre mimarisi: hayvan, bitki, bakteri, arke + özelleşmiş hücreler (nöron, kas, alyuvar, sperm, epitel...). Organel kesit alma (cutaway), katman filtreleri, etiketleme, patlatma, izole etme, 3B döndürme |
| 2 | **İnteraktif Biyoloji Lab** (`InteractiveBiologyLab`) | Fizyoloji, hücre ve viroloji senaryoları |
| 3 | **DNA Sarmalı** (`Dna3DLab`) | Baz çiftleri, replikasyon |
| 4 | **Enzim Kinetiği** (`Enzyme3DLab`) | Sıcaklık, pH, denatürasyon deneyleri |
| 5 | **Kloroplast** (`ChloroplastPhotosynthesisLab`) | Işık tepkimesi ve Calvin döngüsü |
| 6 | **Mitoz ve Mayoz** (`CellDivisionLab`) | Bölünme evreleri |
| 7 | **Süreç Simülatörü** (`ProcessSimulatorLab`) | Enzim, fotosentez, nüfus simülasyonları |
| 8 | **Mikroskop Ölçeği** (`MicroscopeScaleLab`) | 0,1 nm – 30 m ölçek yolculuğu |
| 9 | **Filogeni** (`PhylogenyAndRangeLab`) | Zaman kalibreli filogenetik ağaç, jeolojik zaman çizelgesi, gerçek dünya haritalı biyocoğrafya |

### Ortak 3D Altyapı

- **`LabViewportFrame.tsx`** — Tüm 3D sahnelerin ortak kabuğu: yuvarlatılmış görüntü alanı,
  üst HUD (topLeft/topRight), alt kontrol çubuğu, ipucu metinleri, WebGL hata/bağlam
  kaybı katmanı ve yeniden deneme düğmesi.
- **`threeRealism.ts`** — Stüdyo ortam ışığı, zemin gölgesi, yumuşatılmış materyaller,
  organik pürüz.
- **`labInteraction.ts`** — Dokunma/fare için ışın izlemeli (raycast) seçim yardımcıları.
- WebGL bağlam kaybı yakalanır; yazılım render'da (SwiftShader vb.) gölgeler kısılır.

### 9.1 Filogeni Laboratuvarı Detay

Üç alt sekme:

1. **Filogenetik Ağaç** — Zaman kalibreli kladogram (4,0 Ga → günümüz): LUCA kökü,
   Bakteriler / Arkeler / Ökaryotlar ayrışmaları, uç etiketleri, seçilen soy hattının
   renkli vurgusu, jeolojik devir bantları (Arkeen, Proterozoik, Fanerozoik) ve zaman ekseni.
2. **Yaşam Zaman Çizelgesi** — Arkeen'den Senozoik'e dönemler, atmosferik O₂ oranları ve
   dönem özetleri.
3. **Coğrafi Dağılım Haritası** — Robinson projeksiyonlu gerçek dünya haritası
   (Natural Earth 110m ülke sınırlarından üretilmiş SVG yolları). Biyocoğrafik alemler
   (Palearktik, Nearktik, Neotropikal, Afrotropikal, Hint-Malay, Avustralasya) tıklanabilir;
   okyanus tıklanınca deniz alemi seçilir; yanda o alemdeki canlılar listelenir.

---

## 10. 9. Sınıf Biyoloji Merkezi (`src/components/grade9/`)

Uygulamanın en kapsamlı modüllerinden biri. `Grade9HubPage` dört ana sekmeyi yönetir:

| Ana Sekme | Alt İçerikler |
|---|---|
| **Dersler** | 15 konu anlatımı dersi; video oynatıcı, ders görsel sahneleri, özet ve mini kontrol |
| **Etkinlikler** | 3D & Lab Etkinlikleri ve Oyunlarla Öğren |
| **Sınav ve Test** | 4 yazılı sınav dönemi (1. ve 2. dönem × 1. ve 2. yazılı), Test Merkezi, Yazılıya Çalış, Hata Tekrarı |
| **İlerleme** | XP, seviye, kazanım durumu, istatistikler |

Alt bileşenler: `Grade9LessonsView`, `Grade9ActivitiesLab`, `Grade9FunLearningView`,
`Grade9TestCenterView`, `Grade9WrittenExamsView`, `Grade9StudyView`,
`Grade9ReviewView`, `Grade9ProgressView`, `LessonVisualStage`, `LessonVideoScene`,
`Grade9VideoPlayer`, `ExamVisualRenderer`, `Grade9Membrane3DCanvas`,
`grade9ActivitiesData.ts`, `lessonScenesPart1–3.tsx`.

- İlerleme `Grade9ProgressState` olarak saklanır: izlenen dersler, tamamlanan
  etkinlikler, test geçmişi, yazılı sonuçları ve XP.
- XP'den seviye hesaplaması `src/utils/grade9Engine.ts` içindedir.
- Ders video senaryoları ve ses manifestleri JSON/TS veri dosyalarından gelir
  (`lessonVideoScripts.*`, `lessonAudioManifest.*`, `konuAudioTimeline.json`).
- Görsel sahneler özel SVG bileşenleriyle (`lessonScenesPart*`, `BioProcessesSvg`,
  `HumanSystemsSvg`) çizilir.

---

## 11. Çok Dillilik (i18n)

- **Desteklenen diller:** Türkçe (`tr`) ve İngilizce (`en`); ikisinin de kapsamı tamdır.
- `languages.ts`: dil kodları, yerel adlar, kapsam bilgisi, yardımcı fonksiyonlar
  (`getLanguageMeta`, `isSupportedLanguage`).
- `translations.ts`: arayüz sözlüğü ve `t()` altyapısı; `pickLocalized()` içerik
  nesnelerinden doğru dili seçer.
- `translationStore.ts`: AI çeviri önbelleği; `locText()` ve `locDynamic()` yardımcıları.
- `audit.ts`: eksik çeviri anahtarlarını denetler.
- RTL altyapısı hazırdır: `dir` özniteliği, `isRtl` durumu ve `rtl:` Tailwind
  varyantları (ör. okların yönü) kullanılır.
- Dil seçici modalda dil kartları gösterilir; dinamik çeviri sürerken durum şeridi çıkar.

---

## 12. Durum Yönetimi ve Kalıcılık

`BioverseContext.tsx` uygulamanın tek merkezî durum kaynağıdır. Tutulan başlıca
durumlar:

- `lang`, `settings`, `theme` (sistem tercihi dinlenir)
- `activeSection`, `selectedId` (rota)
- `searchQuery`, `searchHistory`
- `favorites`, `notes`
- `grade9Progress`, `completedMissions`
- `compareIds` (karşılaştırma)
- `languageModalOpen`, `toast`
- AI çeviri durumu

Kalıcı veriler `storage.ts` üzerinden güvenli (`try/catch`) şekilde `localStorage`'a
yazılır. Kullanılan anahtarlar:

| Anahtar | İçerik |
|---|---|
| `bioverse_lang` | Seçili dil |
| `bioverse_theme_v2` | Tema |
| `bioverse_settings_v2` | Kullanıcı ayarları |
| `bioverse_favorites_v1` | Favoriler |
| `bioverse_grade9_progress_v1` | 9. sınıf ilerlemesi |
| `bioverse_search_history_v1` | Arama geçmişi |
| `bioverse_notes_v1` | Kullanıcı notları |
| `bioverse_missions_v1` | Tamamlanan görevler |
| `bioverse_ai_translations_v1` | AI çeviri önbelleği |
| `bioverse_custom_flashcards_v1` | Kullanıcı flashcard'ları |
| `bioverse_mastered_cards_v1` | Öğrenilmiş kartlar |

---

## 13. Ayarlar ve Erişilebilirlik

`SettingsPage` ve `UserSettings` tipi şunları kapsar:

- Tema: `light` / `dark` / `system`
- Arayüz yoğunluğu: `comfortable` / `compact`
- Yazı boyutu ölçeği: `normal` / `large` / `xlarge`
- Animasyonların otomatik oynatılması
- Hareketi azaltma (`reduceMotion`)
- Yüksek kontrast (`highContrast`)
- Gelişmiş odak halkaları (`enhancedFocus`)
- Varsayılan test boyutu (10 / 15 / 20 soru) ve zorluk (kolay / orta / zor / karışık)

Arayüz genelinde erişilebilirlik gözetilir: `aria-label`, `aria-expanded`,
`aria-current`, `aria-live` durum bildirimleri, klavye ile kapanabilen paneller (Escape),
büyük dokunma hedefleri (min. 44px) ve odak yönetimi.

---

## 14. Sunucu ve API Uç Noktaları (`server.ts`)

| Uç nokta | Yöntem | Görev |
|---|---|---|
| `/api/health` | GET | Sunucu sağlık kontrolü |
| `/api/download-source` | GET | Projenin kaynak kodunu ZIP olarak döndürür |
| `/api/translations/:lang` | GET | Dil için çeviri sözlüğü |
| `/api/translations-stats` | GET | Çeviri kapsam istatistikleri |
| `/api/translate` | POST | Gemini ile dinamik çeviri (anahtar varsa) |
| `/api/taxonomy/gbif` | GET | `?q=` bilimsel ad → GBIF Backbone eşlemesi |
| `/api/taxonomy/ncbi` | GET | `?q=` bilimsel ad → NCBI Taxonomy ID |
| `*` | GET | SPA geri dönüşü: `index.html` |

- **Kaynak arşivi:** Sunucu açılışında kaynak ağacı `public/bioverse-kaynak-kodlari.zip`
  olarak paketlenir (yaklaşık 8,3 MB); hem API'den hem statik yoldan indirilebilir.
- **Önbellek:** Taksonomi yanıtları bellekte 30 dakika tutulur.
- **Taksonomi servis dayanıklılığı:** GBIF/NCBI istekleri 12 sn zaman aşımı ve
  yeniden deneme ile yapılır; NCBI eutils istekleri hız sınırına (API anahtarsız
  ~3 istek/sn) takılmasın diye sıraya alınır ve 429 yanıtında beklenip tekrar denenir.
- **Güvenlik:** Sorgular uzunluk ve varlık açısından doğrulanır; dış servis hataları
  istemciye anlamlı mesajlarla iletilir.

---

## 15. Arama Motoru (`searchEngine.ts`)

- Tüm içerikten (canlılar, virüsler, moleküller, bilim insanları, sözlük, araçlar)
  aranabilir bir dizin üretir (`buildSearchIndex`).
- Türkçe karakter normalizasyonu (`normalizeSearchText`) ve Levenshtein mesafesiyle
  yazım hatasına toleranslı arama (`levenshteinDistance`).
- `findTaxonomyPath` ile taksonomi ağacında bir canlının yolunu bulur
  (canlı detayında ağaç otomatik açılır).
- Sonuçlar bölüm ve kayıt bazında gruplanır; geçmiş `searchHistory`'de saklanır.

---

## 16. Tasarım Sistemi ve Duyarlı Davranış

- **Tailwind CSS v4** + `index.css` içindeki CSS değişkenleri (`--bio-surface`,
  `--bio-line`, `--bio-ink`, `--bio-accent`...). Açık/koyu tema sınıfı `html.dark` ile yönetilir.
- Ortak yüzey sınıfları: `.bio-panel`, `.bio-panel-strong`, `.bio-glass`, `.bio-chip`,
  `.bio-hairline`, `.bio-page`, `.bio-label`, `.bio-panel-round` (oval varyant).
- Tipografi: Inter (gövde), Plus Jakarta Sans (başlıklar), JetBrains Mono (veri/kod).
- Kırılım noktaları: `sm` (640), `md` (768), `lg` (1024), `xl` (1280).
  - Telefonda: Dinamik Ada navigasyon, alt sekmeler, kompakt kartlar, tek sütun.
  - Masaüstünde: uzun ada navigasyon, çok sütunlu ızgaralar, yan paneller.
- 3B görüntüleyicilerde dokunma hareketleri (sürükle = döndür, iki parmak = yakınlaştır,
  dokun = seç) desteklenir ve ipucu metinleri cihaza göre değişir (`useDeviceProfile`).
- `prefers-reduced-motion` ayarı ve tema sistemi tercihi dinlenir.

---

## 17. Görsel ve Medya Üretimi

- `speciesImage.ts`: Tür fotoğrafı bulunmadığında **prosedürel örnek levhası**
  (`buildSpecimenPlate`) üretir; IUCN durumuna göre renkler kullanır.
- `mediaImageMap.ts`: Hazır görsellerin içerik anahtarlarıyla eşlenmesi.
- `assets/images/`: logo ve 6 geniş tema illüstrasyonu.
- Bilim insanı kartlarında Vikipedi özet API'sinden isim fotoğrafı denenir; bulunamazsa
  baş harflerden oluşan renkli avatar gösterilir.

---

## 18. Test ve Doğrulama

- `src/utils/bioverse.test.ts`: Arama normalizasyonu, taksonomi yardımcıları ve temel
  veri bütünlüğü için birim testleri.
- `npm run lint` → `tsc --noEmit` ile tam tip kontrolü.
- `npm run build` → Vite üretim derlemesi (tip hatası + paketleme doğrulaması).
- Projede ayrıca AGENTS.md'de belirtilen kod kuralları geçerlidir: `any`'den kaçınma,
  sabit metin yerine `t()`/`loc()`, localStorage'a yalnızca `storage.ts` üzerinden
  erişim, Three.js sahnelerinde `dispose()` ve `cancelAnimationFrame` temizliği.

---

## 19. Veri Kaynakları ve Bilimsel Doğruluk İlkeleri

- **Taksonomi:** Catalogue of Life, GBIF Backbone Taxonomy, NCBI Taxonomy.
- **Virüsler:** ICTV (International Committee on Taxonomy of Viruses).
- **Canlı doğrulama:** Canlı detay sayfasından GBIF tür anahtarı ve NCBI TaxID'si
  sorgulanabilir; sonuçlar bağlantılarla birlikte gösterilir.
- **Kaynak künyesi:** Her içerik öğesinde kaynak adı, URL, güncelleme tarihi ve
  güvenilirlik etiketi (`peer-reviewed`, `taxonomic-authority`, `debated`) taşınır;
  `SourcesPanel` bunları kullanıcıya gösterir.
- Latince bilimsel adlar ve SI birimleri çevrilmeden korunur.

---

## 20. Öne Çıkan Özellikler (Kısa Liste)

- 18 ana bölüm, 9 etkileşimli 3B laboratuvar, 4 alt dallı 9. sınıf merkezi
- ~1.133 canlı, 140 virüs, 88 molekül, 179 bilim insanı profili
- Taksonomi ağacı + yaşam haritası + GBIF/NCBI canlı doğrulama
- Three.js tabanlı hücre, DNA, enzim, kloroplast, mitoz/mayoz simülasyonları
- Türkçe/İngilizce arayüz + AI destekli dinamik çeviri altyapısı
- Favoriler, notlar, arama geçmişi, flashcard'lar, günlük görevler, öğrenme yolları
- Karanlık/aydınlık tema, yoğunluk ve erişilebilirlik ayarları
- Hash tabanlı paylaşılabilir derin bağlantılar
- Kaynak kodunu ZIP olarak indirme

---

## 21. Sınırlamalar ve Notlar

- Dış servisler (GBIF, NCBI, Vikipedi, Gemini çeviri) internet erişimine bağlıdır;
  çevrimdışıyken doğrulama ve AI çeviri çalışmaz, içerik ise yerelden çalışmaya devam eder.
- AI çevirisi için `.env` içinde Gemini API anahtarı gerekir; anahtar yoksa yalnızca
  hazır sözlük çevirileri kullanılır.
- Uygulama şu an iki dili (`tr`, `en`) destekler; RTL altyapısı hazırdır ancak yeni dil
  eklenmesi için sözlük ve içerik çevirilerinin tamamlanması gerekir.
- Üretim derlemesi büyük tek JS paketi üretir (≈3,4 MB / gzip ≈1 MB); Three.js ve geniş
  içerik verisi bunun ana nedenidir. Gerekirse dinamik `import()` ile bölünebilir.

---

## 22. Hızlı Referans

```
Giriş noktası        : index.html → src/main.tsx → src/App.tsx
Merkezî durum        : src/context/BioverseContext.tsx
Bölüm bileşenleri    : src/components/*.tsx
3D laboratuvarlar    : src/components/labs/
9. sınıf modülü      : src/components/grade9/
İçerik verisi        : src/data/
Tipler               : src/types/bioverse.ts, src/types/grade9.ts
Yardımcılar          : src/utils/
Sunucu               : server.ts (Varsayılan port 3000)
Varsayılan adres     : http://localhost:3000
```

---

*Bu özet, projenin mevcut kaynak kodundan çıkarılmıştır; yeni modül eklendikçe
güncellenmesi önerilir.*
