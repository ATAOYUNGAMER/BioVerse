# Bioverse — Kapsamlı Platform ve Teknik Mimari Özeti

**Bioverse**, 9. sınıf Türkiye Yüzyılı Maarif Modeli (TYMM) biyoloji müfredatını, 3 boyutlu WebGL sanal laboratuvarlarını, ses senkronlu animasyonlu konu anlatımlarını ve geniş bir biyoloji ansiklopedisini bir araya getiren, **Türkçe ve İngilizce (`tr` / `en`)** çift dilli, açık ve koyu tema destekli etkileşimli eğitim platformudur.

---

## 1. Teknoloji Yığını ve Çalıştırma

- **Frontend:** React 19 (`^19.0.1`), TypeScript (`^7.0.2`), Vite 8 (`^8.3.0`), Tailwind CSS v4 (`@tailwindcss/vite`)
- **3B Görselleştirme ve Animasyon:** Three.js (`^0.187.0` + `OrbitControls` + `RoomEnvironment` + PMREM), `motion` (`^12.23.24`), özel prosedürel SVG simülasyonları
- **İkon Seti:** `lucide-react`
- **Backend / Sunucu:** Express (`server.ts`, `tsx` ile çalıştırılır) + dinamik/statik kaynak kodu ZIP paketleme (`/api/download-source` ve `public/bioverse-kaynak-kodlari.zip`)
- **Yapay Zekâ / Çeviri & Ses Altyapısı:** `@google/genai`, ElevenLabs Türkçe ses dosyaları (`public/audio/`), `video-pipeline/` (FFmpeg / Canvas / Edge TTS / ElevenLabs araçları)

### Temel Komutlar
- `npm run dev` (Windows PowerShell kısıtlamasında `npm.cmd run dev`) — `tsx server.ts` ile geliştirme sunucusunu başlatır.
- `npm run lint` — `tsc --noEmit` ile TypeScript tip kontrolü yapar.
- `npm run build` — `vite build` ile üretim paketini ve kaynak kodu arşivini (`public/bioverse-kaynak-kodlari.zip`) oluşturur.
- `bun test src/utils/bioverse.test.ts` — 13 birim testini çalıştırır.

---

## 2. Mimari, Durum Yönetimi ve Çekirdek Yapı

- **Giriş ve Yönlendirme (`src/App.tsx`, `src/context/BioverseContext.tsx`):**
  - Tüm uygulama `BioverseProvider` ile sarılıdır; sayfa geçişleri `activeSection` (`BiologySectionId`) ve `selectedId` üzerinden yönetilir.
  - Tema (`light` / `dark` / `system`), yazı boyutu ölçeği, yoğunluk, ses/animasyon tercihleri, arama geçmişi, 9. sınıf XP/seviye/ilerleme verileri `src/utils/storage.ts` aracılığıyla güvenli (`try/catch`) biçimde `localStorage` üzerinde saklanır.
- **Tasarım Dili (`src/index.css`):**
  - Sade, göz yormayan nötr yüzeyler (`#f8f9fb` açık, `#0c0e12` koyu) ve sakin safir mavi vurgu paleti (`#1d4ed8` / `#60a5fa`) kullanılır.
  - Erişilebilirlik sınıfları: yüksek kontrast (`high-contrast`), gelişmiş odak halkası (`enhanced-focus`), azaltılmış hareket (`reduce-motion`) ve metin ölçekleme (`text-scale-lg`, `text-scale-xl`).
- **Çok Dillilik (`src/i18n/`):**
  - Platform yalnızca **Türkçe (`tr`)** ve **İngilizce (`en`)** dillerini destekleyecek şekilde sadeleştirilmiştir (`src/i18n/languages.ts`, `src/i18n/translations.ts`, `src/i18n/translationStore.ts`).
  - `t('anahtar')` ve `loc({ tr, en })` / `locText(lang, tr, en)` yardımcılarıyla tüm arayüz ve veri katmanı çift dilli çalışır.
- **Üst Menü (`src/components/Header.tsx`):**
  - Doğrudan bağlantılar: **Ana Sayfa**, **9. Sınıf**, **3D Laboratuvarlar**, **Keşfet**.
  - Açılır mega menü grupları: **Canlılar ve Yaşam** (*Canlılar, Virüsler, İnsan Biyolojisi, Ekoloji, Evrim Merkezi*), **Hücre ve Moleküler** (*Hücre & Moleküler, Biyokimya, Genetik*), **Keşif ve Kültür** (*Bilim İnsanları, Günlük Biyoloji, Bitki Bakımı*).
  - Sağ kontroller: Küresel Arama, Çalışma Araçları, Ayarlar, Dil Seçici (`TR / EN`) ve Tema Değiştirici.

---

## 3. Ana Sayfa (`src/components/HomePage.tsx`)

Sadeleştirilmiş 4 ana bölümden oluşur:
1. **Hero & Hızlı Arama:** Başlık, tek satır açıklama, anında küresel arama çubuğu, **9. Sınıf Merkezi** ve **3D Laboratuvar** kısayol butonları + sağda tıklanabilir *Örnek Canlı* kartı (*Ambystoma mexicanum*).
2. **9. Sınıf İlerleme & 3D Laboratuvarlar Özeti:** Öğrencinin XP, seviye ilerleme çubuğu, izlenen ders/etkinlik/test sayaçları ile en popüler 3 laboratuvara doğrudan geçiş kartı.
3. **Sade Hızlı Erişim Şeridi:** Canlılar, İnsan Biyolojisi, Biyokimya ve Günlük Biyoloji modüllerine 4'lü erişim kartları.
4. **Günün Kısa Bilgisi:** Rastgele değiştirilebilir günlük biyoloji bilgisi şeridi.

---

## 4. 9. Sınıf Biyoloji Modülü (`src/components/grade9/` & `src/data/grade9/`)

Türkiye Yüzyılı Maarif Modeli (TYMM) kazanımlarına (`src/data/grade9/curriculum.ts`) göre yapılandırılmış tam kapsamlı öğrenci modülüdür (`Grade9HubPage.tsx`):

### 4.1. Ses Senkronlu Animasyonlu Konu Anlatımları (`Grade9LessonsView.tsx`, `Grade9VideoPlayer.tsx`, `LessonVideoScene.tsx`)
- **15 Ders, 105 Sahne:** `src/data/grade9/lessons.ts`, `lessonVideoScripts.json` ve `lessonAudioManifest.json`.
  1. Biyoloji Biliminin Dönüm Noktaları (`lesson-milestones`)
  2. Bilimsel Araştırma Süreci ve Etik (`lesson-scientific-method`)
  3. Canlıların Ortak Özellikleri ve Virüsler (`lesson-living-traits`)
  4. İnorganik Bileşikler: Su, Mineraller ve pH (`lesson-inorganic`)
  5. Karbonhidratlar ve Lipitler (`lesson-carbs-lipids`)
  6. Proteinler, Nükleik Asitler, Vitaminler ve ATP (`lesson-proteins-nucleic`)
  7. Enzimlerin Yapısı ve Kinetiği (`lesson-enzymes`)
  8. Prokaryot ve Ökaryot Hücreler (`lesson-cells`)
  9. Hücre Zarı ve Madde Taşınımı (`lesson-membrane`)
  10. Sınıflandırma ve Üç Üst Âlem (`lesson-taxonomy`)
  11. Türkiye Biyoçeşitliliği ve Endemik Türler (`lesson-biodiversity`)
  12. Bilimsel Etik, Veri Güvenilirliği ve Biyoetik (`lesson-scientific-ethics`)
  13. Aktif Taşıma, Endositoz ve Ekzositoz (`lesson-active-transport`)
  14. Üç Üst Âlem: Bacteria, Archaea, Eukarya (`lesson-three-domains`)
  15. Hücre İnceleme Laboratuvarı: Organel-Görev Haritası (`lesson-cell-lab`)
- **Oynatıcı Özellikleri (`Grade9VideoPlayer.tsx`):**
  - **Çift Ses Seçeneği:** Her ders için ElevenLabs ile üretilmiş **Erkek** ve **Kadın** Türkçe seslendirmesi (`public/audio/`), kaldığın yerden kesintisiz ses değiştirme.
  - **60fps Senkron Motoru:** `requestAnimationFrame` ile ses süresi (`audio.currentTime`) takip edilir; sahne ilerleme çubuğu, sahne içi animasyonlar ve cümle bazlı altyazılar (`pickSyncedSentence`) sesle birebir senkron çalışır.
  - **Tam Ekran Deneyimi:** Tam ekranda video sahnesi tüm ekranı kaplar (`h-screen w-screen`), alttaki yardımcı paneller gizlenir; fare 3 saniye hareketsiz kaldığında imleç ve yüzen kontroller otomatik gizlenir, fare oynatılınca geri gelir. Alt barda hız (`1x / 1.25x / 1.5x`), ses kapatma, altyazı aç/kapa, 10 sn ileri/geri sarma ve **Tam ekrandan çık** butonu bulunur.
  - **Konuya Özel Animasyonlar:** İlk 5 dersin 31 sahnesi (`lessonScenesPart1.tsx`) her sahnenin anlattığı kavrama özel adım adım açılan animasyonlara sahiptir; kalan sahneler ortak görsel motor (`LessonVideoScene.tsx`) ile çalışır.
  - **İndirilebilir MP4:** Her dersin erkek/kadın MP4 versiyonları `public/videos/grade9/` altında indirilmeye hazırdır.

### 4.2. Sınav, Test ve Pekiştirme Araçları
- **Yazılı Provaları (`Grade9WrittenExamsView.tsx` & `writtenExams.ts`):** 4 dönem dilimi (1. Dönem 1./2. Yazılı, 2. Dönem 1./2. Yazılı) için toplam **12 açık uçlu yazılı kağıdı** (her biri 20 benzersiz soru, toplam 240 soru, 100 puan üzerinden rubrik değerlendirmeli).
- **Yazılıya Çalışma Modu (`Grade9StudyView.tsx`):** 240 yazılı sorusunu "Cevabı Göster/Gizle" ve "Bildim (+5 XP) / Tekrar Et" akışıyla çalışma.
- **Test Merkezi (`Grade9TestCenterView.tsx` & `topicTests.ts`):** 112 soruluk havuz, kazanım ve zorluk filtresi, çözülmemiş soru öncelikli seçim, anlık bilimsel açıklama, doğru şıkta yeşil (`green`) vurgu ve zayıf kazanım analizi.
- **3D & Lab Etkinlikleri (`Grade9ActivitiesLab.tsx` & `Grade9Membrane3DCanvas.tsx`):** 9 etkileşimli etkinlik, 3B hücre zarı modeli ve Türkiye endemik türler haritası.
- **Eğlenceli Öğrenme (`Grade9FunLearningView.tsx`):** Görevler, rozetler ve hızlı kavram oyunları.
- **Hata Tekrarı & Özet (`Grade9ReviewView.tsx`):** Karıştırılan kavramlar ve karşılaştırma kartları.
- **İlerleme & Başarı (`Grade9ProgressView.tsx`):** XP, seviye, kazanım hakimiyeti ve sınav geçmişi.

---

## 5. 3D ve İnteraktif Laboratuvarlar (`src/components/labs/`)

`LabsHubPage.tsx` altında **9 etkileşimli laboratuvar** yer alır. Tamamı ortak **`LabViewportFrame.tsx`** ve **`src/utils/threeRealism.ts`** (prosedürel organik bump/roughness dokuları, `RoomEnvironment` PMREM stüdyo ışığı, temas gölgesi, güvenli `WebGLRenderer` ve `webglcontextlost` kurtarma kartı) altyapısını kullanır ve her birinde sayfa içi **Tam Ekran (`Esc` destekli)** modu bulunur:

1. **3D Hücre (`Cell3DLab.tsx`):** 13 farklı hücre mimarisi (hayvan, bitki, mantar, bakteri, arke, nöron, kas, alyuvar, lökosit, sperm, yumurta, epitel, alg) ve 24 organel. Anlık kesit (`cutawayPct`) güncellemesi, katman ayırma (Explode), organel gizleme/yalıtma, `Seçili / Tümü / Kapalı` etiket modu ve seçili organel üzerinde 3B altın hedef halkası.
2. **İnteraktif Biyoloji Lab (`InteractiveBiologyLab.tsx`):** 4 kategoride (*İnsan Fizyolojisi, Hücre & Moleküler, Viroloji, Bitki & Karşılaştırmalı*) **13 animasyonlu simülasyon** (`BioProcessesSvg.tsx` & `HumanSystemsSvg.tsx`). Dolaşım, solunum, aksiyon potansiyeli, nefron filtrasyonu, zar taşınımı, hücresel solunum (Glikoliz → Krebs → Krista ETS → ATP), fotosentez, DNA replikasyonu, transkripsiyon/translasyon, faj ve zarflı virüs döngüleri, balık solungacı ve stoma kontrolü; adım adım aşama rehberi ve hız/oynatma kontrolleri içerir.
3. **DNA Sarmalı (`Dna3DLab.tsx`):** Mol\* tarzı fiziksel materyalli 24 baz çiftlik 3B çift sarmal; A=T (2 H bağı) ve G≡C (3 H bağı) baz çifti seçimi ve yarı korunumlu replikasyon animasyonu.
4. **Enzim Kinetiği (`Enzyme3DLab.tsx`):** **Katalaz/Amilaz (pH 7,4)**, **Pepsin (pH 2,0)** ve **Tripsin (pH 8,5)** profilleri. Sıcaklık ve pH değiştikçe aktif bölgenin substratı ürüne dönüştürmesi; **soğuk inaktivasyon (0–12 °C, geri dönüşlü, yapı sağlam)** ile **denatürasyon (>55 °C veya aşırı pH, geri dönüşsüz)** farkını bilimsel olarak gösterir.
5. **Kloroplast & Fotosentez (`ChloroplastPhotosynthesisLab.tsx`):** Çift zarlı 3B kloroplast kesiti, anlık kesit sürgüsü, katman ayırma, 3B altın hedef halkası, `Seçili / Tümü / Kapalı` etiket modu ve ışığa bağımlı tepkimeler / Calvin döngüsü adım oynatıcısı.
6. **Mitoz & Mayoz (`CellDivisionLab.tsx`):** 7 mitoz + 9 mayoz evresi için 60fps akıcı `requestAnimationFrame` animasyonu, evre içi ilerleme çubuğu (`Phase Flow`), Profaz I kiyazma/krossing-over yakınlaştırması ve karşılaştırma matrisi.
7. **Süreç Simülatörü (`ProcessSimulatorLab.tsx`):** Enzim–sıcaklık, enzim–pH, fotosentez hızı, solunum ATP, ozmoz, bakteri üremesi ve lojistik popülasyon büyümesi için anlık matematiksel eğriler.
8. **Mikroskop Ölçeği (`MicroscopeScaleLab.tsx`):** `0,1 nm` moleküllerden `30 m` mavi balinaya logaritmik ölçek yolculuğu.
9. **Filogeni & Biyoçeşitlilik (`PhylogenyAndRangeLab.tsx`):** 3 üst âlem filogenetik ağacı, jeolojik zaman çizelgesi ve biyom/coğrafi dağılım haritası.

---

## 6. Ansiklopedi ve İçerik Modülleri (`src/components/` & `src/data/`)

- **Canlılar Kataloğu ve Taksonomi (`OrganismsPage.tsx`, `DomainsPage.tsx`, `organisms.ts`, `species/`):** 1.133 tür (hayvanlar, bitkiler, mantarlar, protistler, bakteriler, arkeler), hiyerarşik taksonomi ağacı, IUCN koruma statüsü ve türlere özel Wikimedia/SVG plaka görselleri.
- **Virüsler (`VirusesPage.tsx`, `viruses.ts`):** ICTV sınıflandırmasına göre 146 virüs kaydı, genom tipleri (dsDNA, ssRNA vb.) ve replikasyon döngüleri.
- **İnsan Biyolojisi (`HumanBiologyPage.tsx`, `humanSystems.ts`):** 12 vücut sistemi, organ anatomisi/fizyolojisi ve katmanlı etkileşimli SVG diyagramları.
- **Biyokimya & 3B Moleküller (`BiochemistryPage.tsx`, `Molecule3DViewer.tsx`, `molecules.ts`):** 13 biyomolekülün (ATP, glikoz, sükroz, glisin, kolesterol, C vitamini, klorofil-a vb.) etkileşimli 3B atom modelleri.
- **Evrim Merkezi (`EvolutionPage.tsx`, `evolutionTimeline.ts`):** 10 duraklı derin zaman çizelgesi ve evrimsel mekanizmalar.
- **Bilim İnsanları (`ScientistsPage.tsx`, `scientists*.ts`):** Biyoloji tarihine yön veren bilim insanlarının biyografi, keşif ve miras profilleri.
- **Günlük Biyoloji (`EverydayBiologyPage.tsx`, `everydayBiology.ts`):** Uyku, esneme, kas gelişimi, terleme, yara iyileşmesi gibi günlük fizyolojik olayların bilimsel açıklamaları.
- **Bitki Bakımı (`PlantCarePage.tsx`, `plantCare.ts`):** 8 yaygın bitki için ışık, su, toprak, sıcaklık ve hasat rehberi.
- **Küresel Arama (`SearchPage.tsx`, `searchEngine.ts`):** Türkçe karakter normalizasyonlu ve yazım hatası toleranslı (*fuzzy*) arama motoru.
- **Çalışma Araçları & Ayarlar (`ToolsPage.tsx`, `SettingsPage.tsx`):** Bilgi kartları (*flashcards*), terimler sözlüğü (*glossary*) ve kapsamlı tema/erişilebilirlik ayarları.

---

## 7. Klasör Yapısı Özeti

```text
bioverse-source1/
├── index.html                   # HTML giriş noktası
├── server.ts                    # Express sunucusu & kaynak ZIP API
├── package.json                 # Bağımlılıklar ve npm scriptleri
├── public/
│   ├── audio/                   # 15 ders × 2 ses (erkek/kadin) ElevenLabs MP3 dosyaları
│   └── videos/grade9/           # İndirilebilir 15 ders MP4 videoları ve posterler
├── sesler/                      # Ham ses dosyaları ve paragraf metinleri (konu1..konu15)
├── video-pipeline/              # Video/ses üretim ve senkronizasyon betikleri
└── src/
    ├── App.tsx                  # Ana yönlendirici
    ├── index.css                # Tailwind v4 + sakin safir/nötr tema değişkenleri
    ├── context/                 # BioverseContext (global state)
    ├── types/                   # bioverse.ts, grade9.ts
    ├── i18n/                    # Türkçe/İngilizce sözlük ve yerelleştirme motoru
    ├── utils/                   # threeRealism, grade9Engine, searchEngine, storage, testler
    ├── data/                    # 1.133 canlı, 146 virüs, 12 sistem, 13 molekül, 9. sınıf verileri
    └── components/
        ├── grade9/              # 9. sınıf merkezi, video oynatıcı, testler, yazılılar
        ├── labs/                # 9 adet 3D ve etkileşimli laboratuvar + LabViewportFrame
        └── animations/          # BioProcessesSvg, HumanSystemsSvg
```
