# Agents.md — Bioverse Proje Rehberi ve Kodlama Kuralları

Bu dosya, **Bioverse** projesinin mimarisini, klasör/dosya yapısını ve yapay zekâ ajanlarının (AI) bu kod tabanında çalışırken uyması gereken teknik kuralları tanımlar.

---

## 1. Proje Özeti ve Teknoloji Yığını

**Bioverse**, etkileşimli biyoloji, biyokimya, taksonomi, insan biyolojisi, viroloji, 3B molekül/hücre görselleştirme, sanal laboratuvarlar ve 9. sınıf müfredat/sınav modüllerini içeren çok dilli (i18n + RTL destekli) bir eğitim uygulamasıdır.

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`)
- **3B & Animasyon:** Three.js (`three`, `@types/three`), `motion`, özel SVG animasyonları
- **İkonlar:** `lucide-react`
- **Backend / Sunucu:** Express (`server.ts`, `tsx` ile çalıştırılır), kaynak kodu arşivleme (`/api/download-source`)
- **Yapay Zekâ Entegrasyonu:** `@google/genai` (dinamik çeviri ve içerik desteği)

### Temel Komutlar
- `npm run dev` — Geliştirme sunucusunu başlatır (`tsx server.ts`).
- `npm run build` — Üretim derlemesini oluşturur (`vite build`).
- `npm run lint` — TypeScript tip kontrolünü çalıştırır (`tsc --noEmit`).
- `npm start` — Üretim sunucusunu başlatır (`node server.ts`).

---

## 2. Dizin ve Dosya Yapısı

### Kök Dizin
- `index.html` — Uygulamanın HTML giriş noktası.
- `server.ts` — Express tabanlı sunucu; geliştirme/üretim servisi ve API uç noktalarını (`/api/download-source` vb.) yönetir.
- `vite.config.ts` — Vite ve Tailwind CSS v4 yapılandırması.
- `tsconfig.json` — TypeScript derleyici ayarları (`@/*` path alias köke işaret eder).
- `package.json` — Bağımlılıklar ve npm scriptleri.
- `.env.example` — Gerekli ortam değişkenleri şablonu (örn. Gemini API anahtarı).

### `src/` Ana Dosyaları
- `src/main.tsx` — React kök bileşenini DOM'a bağlar.
- `src/App.tsx` — `BioverseProvider` ile uygulamayı sarar, `activeSection` durumuna göre sayfa yönlendirmesini yapar, global bildirim (toast) ve kaynak indirme butonunu yönetir.
- `src/index.css` — Global stiller ve Tailwind CSS v4 girişi.

### `src/context/`
- `src/context/BioverseContext.tsx` — Uygulamanın merkezi durum (state) yönetimi: aktif sekme (`activeSection`), dil (`lang`), RTL durumu (`isRtl`), ayarlar (`settings`), çeviri yardımcıları (`t`, `loc`), toast bildirimleri ve AI çeviri durumu.

### `src/types/`
- `src/types/bioverse.ts` — Ana uygulama, taksonomi, molekül, virüs, arama ve ayar tipleri.
- `src/types/grade9.ts` — 9. sınıf müfredat, ders, test, yazılı sınav, etkinlik ve ilerleme tipleri.

### `src/i18n/` (Çok Dillilik ve Yerelleştirme)
- `src/i18n/languages.ts` — Desteklenen dillerin listesi, kodları, yön bilgileri (LTR/RTL).
- `src/i18n/translations.ts` — Ana UI çeviri sözlüğü ve çeviri yardımcı mantığı.
- `src/i18n/translationStore.ts` — Dinamik/AI çeviri önbelleği ve yönetimi.
- `src/i18n/locales/asian.ts` — Asya dilleri yerelleştirme verileri.
- `src/i18n/locales/european.ts` — Avrupa dilleri yerelleştirme verileri.
- `src/i18n/audit.ts` — Eksik çeviri anahtarlarını denetleyen yardımcı araç.

### `src/utils/` (Yardımcı Modüller ve Motorlar)
- `src/utils/grade9Engine.ts` — 9. sınıf ders, test, yazılı sınav ve ilerleme hesaplama motoru.
- `src/utils/searchEngine.ts` — Uygulama içi arama ve filtreleme motoru.
- `src/utils/taxonomyHelper.ts` — Taksonomi ağacı ve sınıflandırma yardımcıları.
- `src/utils/storage.ts` — `localStorage` okuma/yazma ve kalıcı durum yönetimi.
- `src/utils/sourceZip.ts` — Kaynak kodların ZIP olarak paketlenmesiyle ilgili yardımcılar.
- `src/utils/bioverse.test.ts` — Temel birim testleri.

### `src/components/` (Ana Sayfalar ve Ortak Bileşenler)
- `Header.tsx` — Üst gezinme çubuğu, sekme geçişleri, dil seçici tetikleyicisi.
- `HomePage.tsx` — Ana sayfa ve modül özet kartları.
- `DomainsPage.tsx` — Canlılar alemi / domainler ve taksonomi görünümü.
- `OrganismsPage.tsx` — Organizmalar kataloğu ve detayları.
- `BiochemistryPage.tsx` — Biyokimya ve molekül inceleme sayfası.
- `HumanBiologyPage.tsx` — İnsan biyolojisi ve sistemler sayfası.
- `VirusesPage.tsx` — Viroloji ve virüs yapıları sayfası.
- `ToolsPage.tsx` — Biyoloji araçları sayfası.
- `SearchPage.tsx` — Küresel arama sayfası.
- `SettingsPage.tsx` — Tema, dil, erişilebilirlik ve uygulama ayarları.
- `LanguagePickerModal.tsx` — Dil seçim penceresi.
- `Cell3DViewer.tsx` — Three.js tabanlı 3B hücre görüntüleyici.
- `Molecule3DViewer.tsx` — Three.js tabanlı 3B molekül görüntüleyici.
- `BiologicalAnimationStage.tsx` — Biyolojik süreç animasyon sahnesi.
- `DetailActionBar.tsx` — Detay görünümlerindeki ortak eylem çubuğu.
- `SourcesPanel.tsx` — Kaynakça ve referans paneli.

### `src/components/animations/`
- `BioProcessesSvg.tsx` — Biyolojik süreçler için özel SVG animasyonları.
- `HumanSystemsSvg.tsx` — İnsan sistemleri için özel SVG animasyonları.

### `src/components/grade9/` (9. Sınıf Müfredat Modülü)
- `Grade9HubPage.tsx` — 9. sınıf modülünün ana merkezi ve alt sekme yönlendiricisi.
- `Grade9LessonsView.tsx` — Konu anlatımları ve ders görünümü.
- `LessonVisualStage.tsx` — Ders içi görsel sahne.
- `Grade9Membrane3DCanvas.tsx` — Hücre zarı 3B görselleştirmesi.
- `Grade9ActivitiesLab.tsx` — Etkileşimli 9. sınıf etkinlikleri.
- `Grade9FunLearningView.tsx` — Eğlenceli öğrenme / oyunlaştırılmış içerik.
- `Grade9TestCenterView.tsx` — Çoktan seçmeli test merkezi.
- `Grade9WrittenExamsView.tsx` — Açık uçlu / yazılı sınav simülasyonu.
- `ExamVisualRenderer.tsx` — Sınav sorularındaki görselleri işleyen bileşen.
- `Grade9ReviewView.tsx` — Hata tekrarı ve pekiştirme görünümü.
- `Grade9ProgressView.tsx` — Öğrenci ilerleme ve istatistik ekranı.

### `src/components/labs/` (Sanal Laboratuvarlar)
- `LabsHubPage.tsx` — Sanal laboratuvarlar ana merkezi.
- `Cell3DLab.tsx` — 3B hücre laboratuvarı.
- `CellDivisionLab.tsx` — Hücre bölünmesi (mitoz/mayoz) laboratuvarı.
- `ChloroplastPhotosynthesisLab.tsx` — Kloroplast ve fotosentez laboratuvarı.
- `MicroscopeScaleLab.tsx` — Mikroskop ve ölçek laboratuvarı.
- `PhylogenyAndRangeLab.tsx` — Filogeni ve dağılım laboratuvarı.
- `ProcessSimulatorLab.tsx` — Biyolojik süreç simülatörü.

### `src/assets/images/`
- Uygulama içi yüksek çözünürlüklü görseller (DNA, mikroskopi, kardiyovasküler sistem, prokaryotlar, ökaryotlar, bakteriyofaj).

---

## 3. Yapay Zekâ (AI) Kodlama Kuralları

Bu projede değişiklik yaparken aşağıdaki kurallara **kesinlikle** uyulmalıdır:

1. **Tip Güvenliği (TypeScript):**
   - `any` kullanımından kaçın; yeni veri yapıları için `src/types/bioverse.ts` veya `src/types/grade9.ts` içinde açık tipler tanımla.
   - Her değişiklikten sonra `npm run lint` (`tsc --noEmit`) çalıştırarak tip hatası olmadığını doğrula.

2. **Çok Dillilik (i18n) ve RTL Uyumu:**
   - Kullanıcıya görünen metinleri bileşen içine sabit (hardcoded) yazma; `useBioverse()` içindeki `t()` veya `loc({ tr: ..., en: ... })` yardımcılarını kullan.
   - Yeni UI metinleri eklendiğinde en azından `tr` ve `en` karşılıklarını ekle; mümkünse diğer diller için `translations.ts` yapısını koru.
   - Düzen (layout) sınıflarında `ml-`/`mr-` yerine mümkün olduğunca RTL uyumlu `ms-`/`me-` veya `isRtl` kontrollerini gözet.

3. **Durum Yönetimi ve Veri Kalıcılığı:**
   - Global durumlar için `BioverseContext.tsx` kullan; gereksiz prop drilling yapma.
   - `localStorage` erişimlerini doğrudan bileşenlerde değil, `src/utils/storage.ts` üzerinden güvenli (`try/catch` ile) gerçekleştir.

4. **3B (Three.js) ve Performans:**
   - Three.js sahnelerinde (`Cell3DViewer`, `Molecule3DViewer`, `Grade9Membrane3DCanvas` vb.) `useEffect` temizleme (cleanup) fonksiyonunda `renderer.dispose()`, `geometry.dispose()`, `material.dispose()` ve `cancelAnimationFrame` çağrılarını mutlaka yap; bellek sızıntısı (memory leak) bırakma.
   - Pencere yeniden boyutlandırma (`resize`) dinleyicilerini temizle.

5. **Kod Kalitesi ve Modülerlik:**
   - Tekrarlanan mantıkları ortak yardımcı fonksiyonlara (`src/utils/`) veya yeniden kullanılabilir bileşenlere (`src/components/`) taşı.
   - Fonksiyonları kısa, tek sorumluluklu ve erken dönüş (early return) kullanan yapıda tut.
   - Mevcut yorum satırlarını ve dokümantasyonu bozma.

6. **Doğrulama:**
   - Kod değişikliği yaptıktan sonra en azından `npm run lint` ve mümkünse `npm run build` çalıştırarak derlemenin sorunsuz geçtiğini teyit et.
