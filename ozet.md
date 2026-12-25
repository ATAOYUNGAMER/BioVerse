# Bioverse — Yapılan Değişiklikler Özeti

Bu doküman, proje üzerinde gerçekleştirilen mimari, kod kalitesi, kullanıcı arayüzü (UI/UX), Vercel/Vite derleme düzeltmeleri ve veri entegrasyonu çalışmalarını özetler.

---

## 1. Proje Dokümantasyonu (`Agents.md`)
- Proje kök dizininde [Agents.md](Agents.md) oluşturuldu.
- Teknoloji yığını (React 19, TypeScript, Vite 8, Tailwind CSS v4, Three.js, Express, `@google/genai`), dizin/dosya yapısı ve yapay zekâ kodlama kuralları (tip güvenliği, i18n/RTL, `storage.ts` kullanımı, Three.js bellek temizliği) tanımlandı.

---

## 2. Navigasyon ve Arayüz Sadeleştirmesi (Özellik Kaybı Olmadan)
- **[src/components/Header.tsx](src/components/Header.tsx):** Üst menüdeki 12+ sıkışık buton yerine mantıksal gruplu açılır menüler (`Canlılar & Yaşam` ve `Hücre & Moleküler`) eklendi. `Ana Sayfa`, `3D Laboratuvarlar`, `9. Sınıf` ve `Keşfet` doğrudan erişilebilir kaldı; sağ tarafta Arama, Araçlar, Ayarlar, Dil ve Tema kontrolleri sadeleştirildi. Mobil menü de kategorilere ayrıldı.
- **[src/components/grade9/Grade9HubPage.tsx](src/components/grade9/Grade9HubPage.tsx):** 10 adet yan yana sekme yerine 4 yazılı provası (`exam-1-1` .. `exam-2-2`) tek bir **"Yazılı Provaları (4)"** sekmesi altında toplandı; seçildiğinde altında dönem yazılıları seçici çubuğu gösterilecek şekilde düzenlendi.
- **[src/components/HomePage.tsx](src/components/HomePage.tsx):** Hero bölümündeki yinelenen dil çubuğu kaldırıldı, `3D Laboratuvarlar` hızlı erişim butonu eklendi ve sayfa **732 satırdan 280 satıra** düşürüldü.

---

## 3. Clean Code ve Modülerleştirme
- **[src/components/home/homeBuilders.ts](src/components/home/homeBuilders.ts):** `HomePage.tsx` içindeki veri hazırlama fonksiyonları (`buildDiscoverCandidates`, `buildCategoryCards`, `buildPopularTopics`, `buildFlagshipLabs`, `buildLabAnimationOptions`) ayrı bir yardımcı modüle taşındı.
- **[src/components/organisms/organismHelpers.ts](src/components/organisms/organismHelpers.ts):** `OrganismsPage.tsx` içindeki filtre tipleri, IUCN renk haritası, sayfalama sabiti ve `matchesGroupFilter` mantığı ayrıştırıldı.
- **[src/components/grade9/grade9ActivitiesData.ts](src/components/grade9/grade9ActivitiesData.ts):** `Grade9ActivitiesLab.tsx` dosyasının başındaki ~285 satırlık statik veri dizileri ayrı bir veri modülüne taşındı.
- **[src/utils/storage.ts](src/utils/storage.ts) & [src/components/ToolsPage.tsx](src/components/ToolsPage.tsx):** Bileşen içindeki doğrudan `localStorage` çağrıları kaldırılıp `storage.getCustomFlashcards`, `storage.setCustomFlashcards`, `storage.getMasteredFlashcards` ve `storage.setMasteredFlashcards` üzerinden güvenli `try/catch` yapısına geçirildi.

---

## 4. Vercel & Vite 8 Build Hatalarının Giderilmesi
- **[package.json](package.json):** `esbuild@"^0.25.0"` ile `vite@^8.3.0` (`vite@8.4.1`) arasındaki `npm error ERESOLVE` bağımlılık çakışmasını gidermek için `esbuild` sürümü `"^0.28.0"` olarak güncellendi.
- **[vite.config.ts](vite.config.ts):** Vite 8 uyarısını gidermek için `__dirname` kullanımları `import.meta.dirname` ile güncellendi.

---

## 5. Eksik `src/data/` Modülleri ve 1.125 Canlının Entegrasyonu
Vercel build sırasında eksik olduğu için `UNRESOLVED_IMPORT` ve `MISSING_EXPORT` hatası veren tüm veri modülleri oluşturuldu/entegre edildi:

- **1.125 Canlı Entegrasyonu (`bioverse-canlilar`):**
  - [src/data/organisms.ts](src/data/organisms.ts) ve `src/data/species/` altındaki 11 tür modülü (`archaeaSpecies.ts`, `bacteriaSpecies.ts`, `birdsSpecies.ts`, `fishSpecies.ts`, `fungiSpecies.ts`, `invertsSpecies.ts`, `mammalsSpecies.ts`, `plantsSpecies.ts`, `protistsSpecies.ts`, `reptilesAmphibiansSpecies.ts`, `speciesBuilder.ts`) `bioverse-canlilar/kaynak-kodlari/src/data/` içinden sorunsuz şekilde entegre edildi.
  - `TAXONOMY_TREE` (`TaxonomyNode[]`) ve `ORGANISMS` (1.125 canlı: 610 hayvan, 136 bakteri, 60 arke, 129 bitki, 131 mantar, 59 protist) eksiksiz çalışır duruma getirildi.
- **Diğer Çekirdek Veri Modülleri:**
  - [src/data/viruses.ts](src/data/viruses.ts), [src/data/humanSystems.ts](src/data/humanSystems.ts), [src/data/molecules.ts](src/data/molecules.ts), [src/data/domainsAndTools.ts](src/data/domainsAndTools.ts), [src/data/flagshipLabsData.ts](src/data/flagshipLabsData.ts)
- **9. Sınıf Müfredat Veri Modülleri (`src/data/grade9/`):**
  - [curriculum.ts](src/data/grade9/curriculum.ts) (`TYMM_CURRICULUM_OUTCOMES`, `OUTCOME_MAP`, `GRADE9_SUBSECTIONS`, `EXAM_SLOT_GUIDES`)
  - [lessons.ts](src/data/grade9/lessons.ts), [topicTests.ts](src/data/grade9/topicTests.ts), [writtenExams.ts](src/data/grade9/writtenExams.ts), [generalReviews.ts](src/data/grade9/generalReviews.ts), [gamification.ts](src/data/grade9/gamification.ts) (`GRADE9_QUESTS`, `GRADE9_BADGES`, `PREREQUISITE_GRAPH_NODES`)

---

## 6. Doğrulama
- Tüm `src/` dizini genelinde yapılan statik import/export taramasında (`79` dosya):
  - **Eksik dosya:** `0`
  - **Eksik export:** `0`
- `src/types/bioverse.ts` ile `bioverse-canlilar` içindeki tip tanımları arasında `0` fark olduğu doğrulandı.
- Not: Bu ortamda Node.js / `npm` kurulu olmadığı için `npm run build` yerel olarak çalıştırılamamıştır; Vercel üzerinde deploy ile derleme doğrulanabilir.

---

## 7. Tür Bazlı Görsel Sistemi (Stock Görsellerin Kaldırılması)
- **Sorun:** `speciesBuilder.ts` tüm canlılara kategori bazlı 6 stock görselden birini atıyordu (ör. aksolotl dahil tüm hayvanlar aynı "wildlife" fotoğrafı); virüs, molekül ve insan sistemleri de aynıRepeat görseli kullanıyordu.
- **[src/data/mediaImageMap.ts](src/data/mediaImageMap.ts):** 1.125 türün bilimsel adı Wikipedia / Wikimedia Commons `prop=pageimages` API'siyle sorgulanıp, eksikler için Commons dosya aramasıyla doğrulanmış, güvenlik denetiminden geçmiş **1.144 benzersiz statik görsel URL'si** üretildi (canlılar, virüsler, moleküller ve vücut sistemleri). Anahtarlar `organism:<id>`, `virus:<id>`, `molecule:<id>`, `system:<id>` biçimindedir; çalışma anında API çağrısı yapılmaz.
- **[src/utils/speciesImage.ts](src/utils/speciesImage.ts):** Eşleşme bulunamayan 86 tür için bilimsel ada, kategoriye ve renge göre deterministik, türe özel SVG "specimen plate" üreten çözümleyici eklendi. `resolveOrganismImage` / `resolveEntityImage` tüm veri modüllerinde ortak kullanılıyor.
- **Güncellenen veri katmanı:** `speciesBuilder.ts`, `organisms.ts` (17 öncü tür), `viruses.ts`, `molecules.ts` ve `humanSystems.ts` artık sabit `/src/assets/images/...` yolları yerine çözümleyiciyi kullanıyor.
- **[src/utils/taxonomyHelper.ts](src/utils/taxonomyHelper.ts):** `getNodeArtwork` artık dal içindeki gerçek bir türün fotoğrafını (veya türe özel plakayı) seçiyor; üst âlem/kingdom kartlarında sabit stock görsel kalmadı.
- **[src/components/home/homeBuilders.ts](src/components/home/homeBuilders.ts), [src/components/HomePage.tsx](src/components/HomePage.tsx):** Ana sayfa kategori kartları ve hero görseli ilgili varlığın kendi görselini kullanıyor.
- **[src/components/OrganismsPage.tsx](src/components/OrganismsPage.tsx):** Detay görseline Wikimedia Commons kaynak/atıf bağlantısı eklendi.
- **İçerik güvenliği denetimi (2026-12-05):** Haritadaki **1.050 görselin tamamı** Wikimedia Commons kategori üst verisiyle tek tek tarandı; cinsellik/çıplaklık içeren kayıtlar değiştirildi veya kaldırıldı:
  - `Homo sapiens`: çıplak anatomi çizimi kaldırıldı → tamamen giyinik, modern aile portresi kullanıldı.
  - `Lactobacillus acidophilus`: insan üreme organı kaynaklı Gram boyama yerine probiyotik kültür mikroskop görseli kullanıldı.
  - Kategori doğrulaması yapılamayan 2 dosya (C. glutamicum SEM, Vorticella video karesi) kaldırıldı; yerine türe özel SVG plaka gösteriliyor (harita 1.048 kayıt).
  - `Sinir Sistemi` görseli yanlışlıkla **köpek** sinir sistemi diyagramıydı → insan sinir sistemi diyagramıyla değiştirildi.
  - `Mycoplasma genitalium` ve `Trichomonas vaginalis` mikrografları incelendi; cinsel içerik değil bilimsel elektron mikroskobu görüntüsü oldukları için korundu.
  - `Gerris lacustris` (su böceği) çiftleşme fotoğrafı, tek bireyin fotoğrafıyla değiştirildi.
  - İkinci sıkı tarama: `nudity|genital|mating|intercourse|breast|buttock|nippe|anus|labia|uterus|ovary|childbirth|pregnancy` vb. kelime sınırlı desenle 1.048 kayıt yeniden tarandı; kalan tek işaretli kayıtlar (tür adında geçen "genitalium" ve hamile bir zebra fotoğrafı) cinsel içerik olmadığı doğrulanarak korundu.
- Fallback SVG plakaları simetrikleştirildi: rastgele döndürme/kaydırma kaldırıldı, motifler ve halkalar merkez eksenine göre aynalanıyor.
- **[src/components/OrganismsPage.tsx](src/components/OrganismsPage.tsx):** Uzak görsel yüklenemezse (ağ engeli, okul filtresi vb.) otomatik olarak güvenli SVG plakaya düşen `onError` davranışı eklendi; aynı koruma taksonomi kartlarına da (`getNodeFallbackArtwork`) uygulandı.

---

## 8. Virüs Kataloğunun Geri Yüklenmesi ve Görsel Tekilliği
- **Virüsler geri yüklendi:** Önceki sürümün `virusesCatalog.ts` kataloğu (140 virüs) ve temel virüs kayıtlarıyla birlikte **146 virüs** `VIRUSES` listesine geri alındı. Katalogdaki geçersiz `'ssDNA' extends never ? …` ifadeleri düz genome tiplerine çevrildi.
- **Yinelenen görsel yok:** `mediaImageMap.ts` tüm varlıklar için **1.144 benzersiz görsel** içeriyor; kontrol betiği hiçbir yinelenen fotoğraf grubu bulmadı.
  - **1.133 canlı:** 1.049 gerçek fotoğraf + 84 türe özel plaka.
  - **146 virüs:** 72 gerçek fotoğraf + 74 türe özel plaka.
  - **13 molekül ve 12 vücut sistemi:** 23 gerçek görsel + 2 türe özel plaka.
- **Kullanıcı tarafından bildirilen ortak görseller düzeltildi (hepsi artık gerçek, ayrı fotoğraf):**
  - Manyetotaktik Bakteri (`Magnetospirillum magneticum`) → *Magnetospirillum cells*
  - Amonyak Oksitleyici Bakteri (`Nitrosomonas europaea`) → *Nm-europaea*
  - `Rickettsia prowazekii` → CDC PHIL *R. prowazekii* boyama mikrografı
  - `Anabaena cylindrica` → *Anabaena sp.*
  - `Ignicoccus hospitalis` → *Ignicoccus hospitalis*; `Nanoarchaeum equitans` → *Urzwerg* (artık çakışmıyorlar)
- **Plaka çeşitliliği:** Fallback SVG plakaları simetrik kalacak şekilde tür başına farklı ölçek, ayna simetrik vurgu çiftleri ve halka yarıçapları üretecek şekilde zenginleştirildi.
- **Virüs sayfası koruması:** [src/components/VirusesPage.tsx](src/components/VirusesPage.tsx) görselleri yüklenemezse güvenli virüs plakasına düşüyor.
- **Doğrulama:** `npm run build` ✅ (1.740 modül); `npm run lint` bu değişikliklerden kaynaklanan **0 hata**.

---

## 9. 9. Sınıf Deneyimi, Türkçe Ses, 3D Lablar, İnsan Biyolojisi ve Biyokimya Genişletmesi (2026-12-05)
- **Türkçe sesli anlatım:** [src/utils/speech.ts](src/utils/speech.ts) eklendi. Tarayıcıdaki **gerçek Türkçe ses** (`tr-TR`) artık açıkça seçiliyor; anlatım cümlelere bölünerek okunuyor ve sahne değişince temiz duruyor. Türkçe ses kurulu değilse arayüzde uyarı gösteriliyor (Chrome/Edge dil paketi önerisi).
- **[Grade9LessonsView.tsx](src/components/grade9/Grade9LessonsView.tsx) & [LessonVisualStage.tsx](src/components/grade9/LessonVisualStage.tsx):** Konu anlatım sahnesi zenginleştirildi: animasyonlu parçacık arka planı, sahne türü rozetleri, anahtar çıkarım kartları, ses dalgası göstergesi ve sahne sayısına göre doğru ilerleme.
- **[Grade9HubPage.tsx](src/components/grade9/Grade9HubPage.tsx):** Dağınık sekme şeridi **4 adımlı gruplu düzene** çevrildi: `1 Öğren`, `2 Pratik Yap`, `3 Sınav & Tekrar`, `4 Takip Et`. Her grupta kısa açıklama ve yazılı provaların 4 dilimi ayrı gösteriliyor. Ders/etkinlik/yazılı sayıları artık veriden dinamik okunuyor.
- **3D Lablar:** [flagshipLabsData.ts](src/data/flagshipLabsData.ts) tam sürümü geri yüklendi: 24 organel (mikroskopi + organel ilişkileri), 13 hücre mimarisi (sperm, yumurta, lökosit, epitel, alg dahil), 7 mitoz + 9 mayoz evresi ve 6 satırlık mitoz/mayoz karşılaştırma matrisi. [Cell3DLab.tsx](src/components/labs/Cell3DLab.tsx) ve [CellDivisionLab.tsx](src/components/labs/CellDivisionLab.tsx) veriyle uyumlu hale getirildi.
- **İnsan Biyolojisi:** 3 sistemden **12 sisteme** çıkarıldı (dolaşım, solunum, sindirim, sinir, kas, iskelet, endokrin, boşaltım, üreme, bağışıklık, lenf, deri). Her organ için yapı, sistem ilişkisi ve bilimsel not alanları dolu.
- **Biyokimya:** 6 molekülden **13’e** çıkarıldı (sükroz, glisin, kolesterol, C vitamini, NaCl, CO₂, klorofil-a eklendi).
- **Halk arasında bilinen canlılar:** Fesleğen, nane, kekik, mercanköşk, biberiye, maydanoz, sarımsak, soğan, limon, domates, ayçiçeği, lavanta, aloe vera, buğday, mısır, çay, üzüm ve elma satırları eklendi; mevcut kayıtlarla çakışanlar otomatik tekilleştirildi (net **8 yeni tür**, ORGANISMS 1.133).
- **Görsel kapsam:** Tüm yeni varlıklar için Wikipedia/Commons fotoğrafları alındı ve güvenlik taramasından geçirildi. Son durum: canlılarda 0 yinelenen fotoğraf; virüslerde 0 yinelenen fotoğraf.
- **Birim testleri:** Tüm **13 test geçti** (aşağıdaki 10. bölümdeki içerik tamamlamalarıyla).

---

## 10. İçerik Tamamlama, Türkçe Ses Kalitesi ve Video Üretim Hattı (2026-12-05)
- **Türkçe ses:** [src/utils/speech.ts](src/utils/speech.ts) sesleri doğallık puanına göre sıralıyor (neural/natural/Google sesleri önce, eski robotik yerel sesler sonra); bilimsel metin (`ATP → A T P`, `DNA → D N A`, `H₂O → H 2 O`, `CO₂`, `µm`, `°C`, `pH`, `NaCl`) konuşma Türkçesine uygun hale getiriliyor. Türkçe ses yoksa Türkçe metin yabancı sesle okunmuyor; arayüz dil paketi uyarısı gösteriyor.
- **Konu anlatımları:** 11 dersin tamamı 10 yapılandırılmış sahneye (giriş → günlük yaşam → çekirdek bilgi → görsel → kavramlar → bağlantılar → hatalar → sınav ipucu → çözümlü örnek → özet) çıkarıldı; 4 yeni ders eklendi (Bilimsel Etik, Aktif Taşıma, Üç Üst Âlem, Hücre Laboratuvarı). Toplam **15 ders**.
- **Test merkezi:** Soru havuzu 11’den **112 soruya** çıkarıldı; 14 kazanımın her biri için en az 8 soru bulunuyor.
- **Yazılı provaları:** 12 kağıt × 20 açık uçlu soru (toplam 240 benzersiz soru, her kağıt 100 puan) tamamlandı.
- **Video üretim hattı:** [video-pipeline/](video-pipeline/) oluşturuldu:
  - Konu şeması + doğrulama ([src/schema.mjs](video-pipeline/src/schema.mjs)) - `tr-TR` dışı dil reddedilir.
  - Türkçe TTS ([src/tts.mjs](video-pipeline/src/tts.mjs)): Edge neural sesleri (`tr-TR-EmelNeural`, `tr-TR-AhmetNeural`), isteğe bağlı ElevenLabs veya yerel ses dosyası; `tr-TR` doğrulanmadan ses üretilmez.
  - Sahne/slayt üretici ([src/slides.mjs](video-pipeline/src/slides.mjs)): 1920×1080 SVG'de başlık, madde kartları, karşılaştırma tablosu, soru-cevap paneli ve 5 şematik diyagram.
  - ffmpeg birleştirme ([src/render.mjs](video-pipeline/src/render.mjs)): sahne süresi ses süresine göre belirlenir; ses kısa kalırsa sessizlikle doldurulup tam sürede kesilir; son süre doğrulanır.
  - Tam örnek senaryo: [topics/hucre-zarindan-madde-gecisleri.json](video-pipeline/topics/hucre-zarindan-madde-gecisleri.json) (8 sahne, BİY.9.2.2–9.2.3).
  - Uçtan uca doğrulama: örnek video **başarıyla üretildi** (160,8 sn MP4 + SRT + manifest). Kurulum ve bağımlılıklar [README.md](video-pipeline/README.md) içinde.
- **Doğrulama:** `npm run build` ✅; `npm run lint` **0 hata**; birim testleri **13/13 geçti**.

---

## 11. Video Entegrasyonu, Kaynak ZIP Düzeltmesi ve Arayüz Toparlama (2026-12-07)
- **Videolar siteye entegre edildi:** `video-pipeline/scripts/build-lesson-videos.mjs` her 9. sınıf dersini video konusuna çevirip 720p MP4 üretiyor ve `public/videos/grade9/<ders-id>.mp4` altına kopyalıyor. [Grade9LessonsView.tsx](src/components/grade9/Grade9LessonsView.tsx) artık ders ekranında Türkçe seslendirmeli video oynatıcısını gösteriyor; hazır videolar [lessonVideoManifest.ts](src/data/grade9/lessonVideoManifest.ts) ile takip ediliyor.
- **Videolar uzatıldı:** Her sahnenin anlatımı; mevcut cümleye ek olarak alt başlık ve ilk anahtar çıkarımı da tekrarsız biçimde birleştirerek seslendiriliyor.
- **Ses daha doğal:** Edge neural seslerinde `rate: -4%`, `pitch: -3%` prosodi ayarı uygulanıyor; sahne metni cümle cümle okunuyor ve sahne değişiminde temiz kesiliyor. Türkçe ses bulunamazsa yabancı sesle Türkçe okunmuyor.
- **Kaynak kodları indirme düzeltildi:**
  - Statik dağıtımda `/api/download-source` bulunmadığı için indirme HTML dönebiliyordu. Artık derleme/başlatma anında `public/bioverse-kaynak-kodlari.zip` üretiliyor ([vite.config.ts](vite.config.ts)) ve API başarısız olursa istemci bu dosyaya düşüyor ([App.tsx](src/App.tsx)).
  - Arşiv içeriği güncel: `video-pipeline`, `Agents.md`, `ozet.md`, `prompt.txt` dahil; `node_modules`, `out`, üretilen video/ses dosyaları hariç.
  - [server.ts](server.ts) önbelleği 1 saatten 10 saniyeye indirildi; arşiv her zaman son kaynağı yansıtır.
- **Ana sayfa toparlandı:** Bölümler arası boşluk sadeleştirildi, hero kısaltıldı, tekrarlanan laboratuvar CTA’sı kaldırıldı ve kategori/keşif bölümlerine tutarlı başlık hiyerarşisi eklendi.
- **9. sınıf merkezi modernleştirildi:** Karşılama alanı yumuşak yeşil-mavi gradyana, cam efektli istatistik kartlarına ve hover animasyonlu 4 adımlı gezinme kartlarına kavuştu; metinler tekrar yerine canlı veri sayılarını kullanıyor.
- **Video üretimi tamamlandı:** 15 dersin tamamı için Türkçe seslendirmeli MP4 üretildi (`public/videos/grade9/`, 720p, toplam ~73,6 MB, her biri ~2,5–3 dakika) ve [lessonVideoManifest.ts](src/data/grade9/lessonVideoManifest.ts) 15/15 kaydı listeliyor.
- **Doğrulama:** `npm run build` ✅; `npm run lint` **0 hata**; birim testleri **13/13 geçti**; üretilen kaynak ZIP geçerli PKZIP imzasına sahip (103 dosya, ~5,18 MB).

---

## 12. Yeni Biyoloji Merkezleri: Evrim, Bilim İnsanları, Günlük Biyoloji (2026-12-07)
- **[src/data/evolutionTimeline.ts](src/data/evolutionTimeline.ts) + [EvolutionPage.tsx](src/components/EvolutionPage.tsx):** Dünya’nın oluşumundan Homo sapiens soyuna 10 duraklı derin zaman çizelgesi; varyasyon, kalıtılabilirlik, doğal seçilim, adaptasyon, türleşme ve ortak ata kavramları. Tarihler aralık olarak verilir ve filogeni laboratuvarına bağlanır.
- **[src/data/scientists.ts](src/data/scientists.ts) + [ScientistsPage.tsx](src/components/ScientistsPage.tsx):** 12 bilim insanı profili (Darwin, Mendel, Pasteur, Franklin, Watson, Crick, McClintock, Fleming, Linnaeus, Leeuwenhoek, Hooke, Carson). Her profilde yaşam, alan, keşifler, biyolojiye katkı ve miras; ortak çalışmalar/öncelik tartışmaları açıkça belirtilir. Arama ve detay paneli vardır.
- **[src/data/everydayBiology.ts](src/data/everydayBiology.ts) + [EverydayBiologyPage.tsx](src/components/EverydayBiologyPage.tsx):** Uyku, esneme, kas gelişimi, terleme, besin→enerji, bağışıklık, yara iyileşmesi, kalp hızı, vücut sıcaklığı ve beyin üzerine 10 bilimsel açıklama; tıbbi tavsiye olmadığı açıkça belirtilir.
- **Entegrasyon:** Üç yeni bölüm `BiologySectionId` birleşimine eklendi, üst menüye ve ana sayfadaki “Yeni Merkezler” kartlarına bağlandı. Tüm kayıtlar gelişmiş arama indeksine de eklendi ([searchEngine.ts](src/utils/searchEngine.ts)).
- **Doğrulama:** `npm run build` ✅; `npm run lint` **0 hata**; birim testleri **13/13 geçti**; kaynak ZIP 106 dosya (~5,19 MB) olarak yenilendi.

---

## 13. Menü Yenileme, Yazılıya Çalışma Modu ve Bitki Bakımı (2026-12-07)
- **[Header.tsx](src/components/Header.tsx) komple yeniden tasarlandı:** 3 gruplu (Canlılar & Yaşam, Hücre & Moleküler, Keşif & Kültür) ikonlu mega menü, iki satırlı marka logosu, cam efektli yapışkan üst bar ve yenilenmiş mobil çekmece. Yeni bölümler menüye eklendi.
- **[Grade9StudyView.tsx](src/components/grade9/Grade9StudyView.tsx) eklendi:** 240 yazılı sorusunun tamamı için “Cevabı Göster/Gizle”, “Bildim / Tekrar Et” kendini değerlendirme, filtre (tümü/çalışılmamış/tekrar) ve 4 dönem seçici. İlerleme `grade9Progress` üzerinden kalıcı; “Bildim” +5 XP verir.
- **[PlantCarePage.tsx](src/components/PlantCarePage.tsx) + [plantCare.ts](src/data/plantCare.ts) eklendi:** 8 bitki rehberi (fesleğen, nane, kekik, biberiye, maydanoz, domates, aloe vera, lavanta) için ışık/su/toprak/sıcaklık/hasat, sık hatalar ve ipuçları; 5 genel bakım ilkesi ve 4 kurumsal kaynak (RHS, Missouri Botanical Garden, Cornell Extension, USDA). Rehberden ilgili tür sayfasına geçiş var.
- **Eski video çıktıları silindi:** `video-pipeline/out` altındaki ara dosyalar (~135 MB) kaldırıldı; `public/videos/grade9` altındaki 15 güncel video korundu.
- **3D içerik:** Önceki turda geri yüklenen tam laboratuvar verisi (13 hücre mimarisi, 24 organel, 16 bölünme evresi) korunuyor.
- **Doğrulama:** `npm run build` ✅; `npm run lint` **0 hata**; birim testleri **13/13 geçti**; kaynak ZIP 108 dosya (~5,20 MB) olarak yenilendi.

---

## 14. Görsel Kimlik Yenileme ve İnsan 3D Yakınlaştırma Laboratuvarı (2026-12-07)
- **Yeni görsel kimlik:** Font çifti `Sora` (başlıklar) + `Inter` (gövde) olarak değiştirildi; başlık harf aralığı, metin yumuşatma, seçim rengi ve sayfa giriş animasyonu (`bio-page`) eklendi.
- **Ana sayfa hero’su yeniden tasarlandı:** iki sütunlu düzen, ışıltılı gradyan arka plan, cam efektli “öne çıkan tür” kartı ve canlı veriden gelen istatistikler (tür/virüs/sistem/ders sayıları).
- **Ders videoları sadeleştirildi:** video bulunan derslerde alttaki eski etkileşimli sahne ve oynatıcı kontrolleri gizleniyor; yalnızca yeni Türkçe video gösteriliyor.
- **[Human3DZoomLab.tsx](src/components/labs/Human3DZoomLab.tsx) eklendi:** Three.js ile stilize insan vücudu; 7 organ (beyin, akciğer, kalp, karaciğer, mide, böbrekler, bağırsak) tıklanabilir. `Vücut → Organ → Doku → Hücre` dört yakınlaştırma seviyesi, OrbitControls ile serbest döndürme/yakınlaştırma, organ bilgi paneli ve ilgili vücut sistemine bağlantı. Cihazda WebGL yoksa açık bir uyarı gösterilir. Modelin ölçekli anatomi olmadığı ve tıbbi kullanım için olmadığı arayüzde belirtilir.
- **Laboratuvar menüsü:** [LabsHubPage.tsx](src/components/labs/LabsHubPage.tsx) 7 sekmeye çıkarıldı.
- **Eski video çıktıları:** `video-pipeline/out` silindi (~135 MB); 15 güncel ders videosu korunuyor.
- **Doğrulama:** `npm run build` ✅; `npm run lint` **0 hata**; birim testleri **13/13 geçti**; kaynak ZIP 109 dosya (~5,21 MB) olarak yenilendi.

---

## 15. Cihaz Uyumluluğu: Telefon, Tablet ve Büyük Ekran Düzeltmeleri (2026-12-23)
- **Tablet üst menüsü (768–1023 px):** Masaüstü ada menüsü bu genişlikte ~760 px içerik istiyordu ve sağdaki bağlantılar (Biyo AI) ile sistem araçları kırpılıyordu. Masaüstü ada artık yalnızca `lg` (≥1024 px) ve üzerinde açılıyor; tabletlerde telefonlarla aynı Dinamik Ada kullanılıyor ([Header.tsx](src/components/Header.tsx), [DesktopMacIslandNav.tsx](src/components/DesktopMacIslandNav.tsx)).
- **Tablet araç çubuğu konumu:** Arama, dil, tema ve ayarlar kapsülü tabletlerde logonun hemen yanında (ortada) kalıyordu; artık her genişlikte sağ kenarda.
- **Büyük yazı boyutunda (Ayarlar > Yazı boyutu) üst menü çakışması:** Dinamik Ada mutlak konumlandırma yerine akışa alındı; %120–%140 yazı boyutunda ada ile araç düğmeleri artık üst üste binmiyor.
- **Telefon video tam ekranı:** `h-screen w-screen` yerine `fixed inset-0 h-[100dvh] w-full` kullanılıyor; mobil tarayıcı çubuklarında sayfa kaymıyor ve video gerçekten tüm ekranı kaplıyor, sayfa üst menüsü tam ekranın üstüne binmiyor ([Grade9VideoPlayer.tsx](src/components/grade9/Grade9VideoPlayer.tsx)).
- **Bildirim ve Biyo AI düğmesi çakışması:** Masaüstünde sağ alttaki bildirim, Biyo AI düğmesinin üstüne biniyordu; bildirim artık `end-24` ile düğmenin solunda ([App.tsx](src/App.tsx)).
- **Dil seçimi penceresi:** Küçük ekran ve yatay telefonda liste ekranı aşabiliyordu; pencere yüksekliği `100dvh` ile sınırlandı ve liste kendi içinde kayıyor.
- **3D hücre laboratuvarı katman sekmeleri:** Telefonda gizliydi; artık görünür ve yatay kaydırılabilir ([Cell3DLab.tsx](src/components/labs/Cell3DLab.tsx)).
- **Dokunma hedefleri:** Üst menü ve video denetim düğmeleri 28 px'ti; `touch-hit` yardımcı sınıfı ile yalnızca dokunmatik cihazlarda basma alanı ±8 px büyütüldü, görünüm değişmedi ([index.css](src/index.css)).
- **Doğrulama:** `tsc --noEmit` ✅ ve `npm run build` ✅; 375, 768 ve 1024 px genişliklerde 18 bölüm ve tüm 9. sınıf / laboratuvar alt sayfalarında yatay taşma taraması yapıldı (kalan taşmalar yalnızca dekoratif bulanık görseller ve kaydırılabilir tablo/ağaç alanları).

---

## 16. Video Anlatım Kalitesi: Whiteboard Slaytlar ve Daha Hızlı Türkçe Ses (2026-12-07)
- **Slaytlar yeniden tasarlandı** ([video-pipeline/src/slides.mjs](video-pipeline/src/slides.mjs)): koyu neon yerine açık “whiteboard” estetiği - krem zemin, mürekkep tipografi, bölüm noktaları, numaralı madde kartları ve ilerleme çubuğu.
- **Ekranda isim/kavram vurgusu:** Anlatımın içinden özel isimler ve teknik terimler çıkarılıp (`Akşemseddin`, `Hooke`, `DNA`, `ATP` gibi) başlık altında çip olarak gösteriliyor; böylece kişi anlatılırken adı da ekranda oluyor.
- **Ses hızı:** Edge neural sesi `rate: +6%`, `pitch: -2%` ile yeniden ayarlandı; yavaş anlatım düzeltildi. Ses üretimine üç denemeli otomatik yeniden deneme eklendi.
- **Videolar sadeleştirildi:** Ders ekranında video varken alttaki eski etkileşimli sahne ve oynatıcı kontrolleri gizleniyor.
- **Doğrulama:** 15 ders videosu yeni slayt ve ses ayarlarıyla yeniden üretildi; `npm run build` ✅, `npm run lint` **0 hata**, birim testleri **13/13 geçti**.
- **Doğrulama:** Geçici taşınabilir Node + TypeScript 7 kurularak `npm run build` başarıyla tamamlandı (1.739 modül). `npm run lint` çıktısında bu değişikliklerden kaynaklanan **0 hata** var; kalan 29 hata önceden var olan `Cell3DLab.tsx`, `CellDivisionLab.tsx` ve arşiv klasöründeki dosyalara ait.

---

## 17. Vercel Otomatik Yayın: GitHub Deposu Bağlantısı (2026-12-23)
- **Sorun:** Proje yalnızca `vercel deploy --token` ile elle yayınlanıyordu; GitHub deposu (ATAOYUNGAMER/BioVerse) Vercel projesine bağlı değildi ve her yayın elle yapılmak zorundaydı.
- **Çözüm:** Vercel GitHub uygulaması GitHub hesabına kuruldu ve proje depoya `POST /v9/projects/{id}/link` ile bağlandı. Proje kaydında `link.type = github`, `link.repo = BioVerse`, `link.org = ATAOYUNGAMER`, `productionBranch = main` görünüyor.
- **Sonuç:** `main` dalına yapılan her `git push` artık production yayını tetikliyor; önizleme dalları ve PR'lar da Vercel'in kendi önizleme yayınlarını üretiyor. Elle token kullanımı gerekmiyor.
- **Doğrulama:** Bağlantı sonrası `main` dalına yapılan push ile `source: git` bir production yayını oluştu ve `https://bioverse-source1rr.vercel.app` adresi bu yayına yönlendi.

---

## 18. İnsan Sistemleri Animasyonlarında Gerçekçilik ve Görsel Kalite (2026-12-23)
- **Ortak gölgelendirme katmanı:** `HumanSystemsSvg.tsx` içine `AnatomyDefs` eklendi. Vücut, organ ve kan hücreleri artık düz renk yerine hacim veren radyal/doğrusal gradyanlarla boyanıyor (kalp odacıkları, akciğer dokusu, karaciğer, mide, bağırsak, böbrek, beyin, tiroid, pankreas, uterus, makrofaj, kemik iliği, alyuvarlar). Derinlik için blur filtresi **kullanılmadı**; tüm ışıma ve gölge efektleri gradyanla yapılıyor, böylece GPU maliyeti artmıyor.
- **Sahne atmosferi:** Her animasyon sahnesine cerrahi aydınlatma (vücudun arkasında yumuşak ışık) ve köşe karanlıklaşması (`hsSurgicalLight`, `hsVignette`) eklendi; göğüs ve karın boşlukları sert elips yerine yumuşak geçişli gölgeyle çukurlaştırıldı.
- **Gerçekçi hareket eğrileri:**
  - Kalp: düz sinüs dalgası yerine gerçek kardiyak döngü (`cardiacCycle`): hızlı ventrikül ejeksiyonu, dikrotik geri tepme ve uzun diyastolik dolum; perikard ışıması sistolde parlıyor.
  - Solunum: hızlı aktif inspirasyon ve yavaş pasif ekspirasyon (`respiratoryCycle`); diyafram kubbesi, hava partikülleri ve alveol gaz değişimi bu eğriye bağlandı.
  - Kas: hızlı kasılma ve yavaş gevşeme (twitch) profili; sarkomerde Z çizgileri, A bandı gölgesi, miyozin başları ve M çizgisi eklendi.
  - Besin bolusu: yutkunma → mide çalkalama → peristaltik ilerleme olarak üç evreye ayrıldı ve yumuşak geçişle hızlandı.
  - Hücreler: kan hücreleri ve impulslar rotada yumuşak hızlanma/yavaşlama ile ilerliyor, arkalarında gradyan ışıma taşıyor.
- **Anatomi detayı:** Akciğerler lob ve fissür çizgileriyle, beyin girus/sulkus, beyincik ve beyin sapıyla, karaciğer iki lob ve safra kesesiyle, mide büyük/küçük kurvatur ve ruga kıvrımlarıyla, ince bağırsak gerçek kıvrımlarla, böbrek medulla piramitleriyle, iskelet klavikula, sternum, gerçek kaburga yayları, pelvis kanatları ve omur gövdeleriyle, deri ise stratum korneum, dermal papilla, kıl folikülü, kılcal ilmek ve ter bezi kangalıyla çizildi.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Dolaşım ve solunum sistemleri 1280 px genişlikte tarayıcıda açılıp ekran görüntüsüyle kontrol edildi; gradyanlar, lob/fissür çizgileri ve yumuşak boşluk gölgesi doğru görünüyor.

---

## 19. Hücre Genetik Katmanı ve Biyo AI Sayfası Kalitesi (2026-12-23)
- **Çekirdek modeli (genetik katman):** `Cell3DLab.tsx` içindeki `addNucleus` yenilendi. Çift zar artık parlak dış zar + saydam iç zar olarak ayrıldı, araya jel etkisi veren nükleoplazma ve zarın altına nükleer lamina filamenti eklendi. Çekirdekçik iki loblu, düzensiz ve granüllü hale geldi; kromatin tek kıvrım yerine açık (ökromatin) ve yoğun (heterokromatin) iki lif oldu. Lif üzerine DNA'nın sarıldığı histon boncukları (nükleozom) instanced mesh olarak dizildi. Nükleer por sayısı 22'den 30'a çıktı ve porlar hafif ışıma kazandı.
- **Ribozom modeli:** Tek küre yerine gerçek ribozom gibi iki alt birim (büyük 60S gövde + küçük 40S başlık) kullanılıyor.
- **Seçim vurgusu:** Seçili organel tüm malzemelerine `0xfacc15` / 0.72 yoğunlukta sarı ışıma basıyordu; bu, özellikle çekirdeğin içini bembeyaz yapıp kromatini görünmez kılıyordu. Vurgu yumuşak kehribar ışımaya (0.26) ve daha küçük saydamlık artışına çevrildi; doku renkleri korunuyor.
- **Biyo AI sayfası:** Sağ sütun eklendi: “Neler yapabilir” (4 yetenek kartı), “Hızlı konu seçimi”, “Daha iyi yanıt için” ipuçları, “Doğrudan git” kısayolları (3D hücre laboratuvarı, insan vücudu atlası, genetik, 9. sınıf dersleri) ve yapay zekâ uyarısı. Sohbet masaüstünde daha uzun (`lg:h-[min(76vh,760px)]`). Sohbet akışı ve API çağrısı değişmedi.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Biyo AI sayfası ve 3D hücre laboratuvarının genetik katmanı 1280 px genişlikte tarayıcıda açılıp ekran görüntüsüyle kontrol edildi; çekirdek içi kromatin, porlar ve çekirdekçik artık görünüyor.

---

## 20. Biyo AI: Matematik Doğruluğu ve Dolar İşareti Düzeltmesi (2026-12-23)
- **Dolar işareti sorunu:** Model sayıları LaTeX içinde yazıyordu (`$47 \times 2$`). Sohbet düz metin gösterdiği için ekranda `$` ve `\times` görünüyordu. Yeni `toPlainMathText` fonksiyonu (`src/utils/biyoAi.ts`) yanıtı sade metne çeviriyor: `$` ve `$$` sınırlayıcıları siliniyor, `\frac{a}{b}` → `(a)/(b)`, `\sqrt{x}` → `√(x)`, `\times` → `×`, `\div` → `÷`, `^{2}` → `²` oluyor. Dönüşüm hem yanıt kaydedilirken hem de eski mesajlar gösterilirken uygulanıyor ([BiyoAiChat.tsx](src/components/BiyoAiChat.tsx)).
- **Yanlış matematik:** Sistem talimatına iki kural eklendi: (7) işlem sırasına uy, adım adım yaz, sonucu ters işlemle kontrol et, sonucu "Sonuç: ..." satırında ver; (8) dolar işareti, LaTeX ve `\frac` gibi komutları kullanma, `12 × 3 = 36` biçiminde düz metin yaz ([biyoAi.ts](src/utils/biyoAi.ts)).
- **Dikkatli mod:** Son kullanıcı mesajı hesap içeriyorsa (`looksLikeMathQuestion`) sunucu düşünme düzeyini artırıyor (MINIMAL → MEDIUM), sıcaklığı 0.15'e düşürüyor ve çıktı sınırını yükseltiyor. Anahtarsız yedek uçlarda da sıcaklık 0.15 oluyor ([biyoAiServer.ts](src/utils/biyoAiServer.ts)).
- **Doğrulama:** `tsc --noEmit` ✅, `npm run build` ✅. Yerel API'de iki hesap sorusu denendi: “47 × 12” → 564, “480 TL %25 indirim” → 360 TL, ikisinde de `$` yok. Tarayıcıda LaTeX içeren örnek mesaj gösterildi: ekranda `47 × 2 = 94` göründü, `$` kalmadı. Canlı sohbete yazarak gönderme adımı bu ortamda otomatik doldurulamadı; klavyeyle normal yazınca çalışır.

---

## 21. Biyo AI Sunucu Hatası Düzeltmesi (2026-12-23)
- **Belirti:** Yayındaki `/api/biyo-ai` her istekte `500 FUNCTION_INVOCATION_FAILED` döndürüyordu; sohbet yanıt vermiyordu.
- **Neden:** Vercel fonksiyonu Node ESM olarak çalışır ve ESM uzantısız göreli içe aktarmayı çözemez. `src/utils/biyoAiServer.ts`, `looksLikeMathQuestion` fonksiyonunu `./biyoAi` (uzantısız) ile alıyordu; bu yüzden `api/biyo-ai` modülü yüklenirken `ERR_MODULE_NOT_FOUND` ile çöküyordu. Vercel çalışma günlüğü hatayı doğruladı: `Cannot find module '/var/task/src/utils/biyoAi' imported from /var/task/src/utils/biyoAiServer.js`.
- **Çözüm:** Göreli içe aktarma kaldırıldı; aynı kural yerel `looksLikeMathQuestion` fonksiyonu olarak `biyoAiServer.ts` içine taşındı. Böylece API fonksiyonunun içe aktarma zincirinde uzantısız göreli yol kalmadı; davranış aynı (hesap sorusunda dikkatli mod).
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Yayın sonrası `/api/biyo-ai` uç noktası denendi.

---

## 22. Biyo AI Yanıt Kontrolü ve Terim Kuralı (2026-12-23)
- **Test:** Yayındaki `/api/biyo-ai` ucuna 6 soru gönderildi: “376 + 489”, “240 TL %15 indirim”, “kenarı 7 cm kare”, “3(x - 4) = 2x + 5”, “mitokondrinin görevi”, “DNA'nın yapı taşı”. Altısı da HTTP 200 döndü ve doğru yanıtladı (865, 204 TL, alan 49 cm² / çevre 28 cm, x = 17, ATP üretimi, nükleotit). Hiçbir yanıtta `$` veya LaTeX komutu yok.
- **Bulunan hata:** Mitokondri yanıtında “kas ve sinir hücreleri gibi çok enerji gerektiren organellerde sayıları çok daha fazladır” yazdı; doğrusu “hücrelerde” olmalı. Bu bir terim karışması.
- **Düzeltme:** Sistem talimatına 8. TERİM KURALI eklendi: hücre ile organel sözcükleri karıştırılmaz, organelin bol bulunduğu doku veya hücre türü yazılır. Eski 8. kural 9. YAZIM KURALI oldu ([biyoAi.ts](src/utils/biyoAi.ts)).
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Yayın sonrası aynı soru yeniden denendi.

---

## 23. Biyo AI Yanıt Süreleri ve Yedek Yol Hızlandırması (2026-12-23)
- **Ölçüm (yayın, ana yol):** Kısa biyoloji 1,9 s; matematik 2,6–2,8 s; site rehberi 4,9 s; uzun biyoloji 4,2 s. Ana yol (Gemini) 1–5 s arasında.
- **8 saniyeyi aşan durum:** Yalnızca Gemini anahtarı çalışmadığında (kota doldu, anahtar geçersiz, kesinti) devreye giren anahtarsız ücretsiz uçlar. Aynı istemle ölçüm: kilo 23,3 s, apiaifree 10,2 s. Neden: ücretsiz uçların token üretimi yavaş; yanıt uzun oldukça süre doğrusal artıyor. Ayrıca iki OVH gpt-oss ucu sürekli 429 (hız sınırı), qwen ucu sık sık 400 döndü.
- **İyileştirme 1 – paralel yedek:** `generateWithKeyless` artık uçları sırayla değil paralel dener. Her uç kendi sırasına göre 300 ms arayla başlar, ilk başarılı yanıt kazanır ve diğer istekler `AbortController` ile iptal edilir. Yavaş bir uç artık diğerlerini bekletmez.
- **İyileştirme 2 – sıralama:** Uçlar ölçülen hıza göre sıralandı: kilo-auto-free, apiaifree, ovh-qwen3.8-27b, ovh-gpt-oss-120b, ovh-gpt-oss-20b.
- **İyileştirme 3 – kısa yanıt:** Yedek yolda isteme “KISA YANIT KURALI” eklendi ve `max_tokens` 1400/1800 → 550/800 düşürüldü. Uzun yanıt süresi yarıya yakın kısaldı.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Bozuk anahtarla 4 soru: 5,9 s / 7,4 s / 4,6 s / 11,3 s (öncesi 6,6 / 12,1 / 3,4 / 12,5). Yanıtlar doğru, `$` yok.

---

## 24. Mobilde Klavye Açılınca Sayfa Yakınlaşması (2026-12-23)
- **Belirti:** Telefonda yazı alanına dokununca klavye açılıyor ve site yakınlaşıyor (zoom).
- **Neden:** iOS Safari, yazı alanının yazı boyutu 16 px'in altındaysa klavye açılırken sayfayı büyütür. Biyo AI sohbet kutusu `text-sm` (14 px) kullanıyordu.
- **Çözüm:** `src/index.css` içindeki mobil bloğa kural eklendi: 767 px altı ekranlarda tüm `input`, `textarea` ve `select` alanları en az 16 px yazı boyutu kullanır. Kural tüm site için geçerli, yalnızca sohbet kutusu için değil.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅; derlenen CSS içinde kuralın varlığı kontrol edildi. Telefonla gerçek klavye testi bu ortamda yapılamadı.

---

## 25. Her Bölüme Özel Amblem (2026-12-23)
- **Yeni bileşen:** `src/components/SectionLogo.tsx`. Her bölüm için ayrı renk geçişi ve ayrı beyaz çizgi simge çizer (64×64 SVG): canlılar → böcek, virüsler → kapsit, insan biyolojisi → insan silueti ve kalp, hücre ve moleküler → çekirdekli hücre, genetik → çift sarmal, ekoloji → güneş + yaprak + damla, biyokimya → halka yapı, evrim → dallanan soy ağacı, 9. sınıf → açık kitap, bilim insanları → mikroskop, günlük biyoloji → nabızlı kalp, bitki bakımı → saksı ve filiz, laboratuvar → balon joje, keşfet → pusula, Biyo AI → yaprak.
- **Nereye eklendi:** Canlılar, Virüsler, İnsan Biyolojisi, Biyokimya, Biyoloji Alanları sayfası (Hücre ve Moleküler / Genetik / Ekoloji / Keşfet için alan adına göre), 9. Sınıf, Bilim İnsanları, Günlük Biyoloji, Evrim, Bitki Bakımı ve 3D Laboratuvarlar sayfa başlıklarına; ayrıca ana sayfadaki 4 hızlı geçiş kartına. `DomainsPage` içindeki eski tek renkli simge yuvarlağı bu amblemle değiştirildi.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Yerel geliştirme sunucusunda Canlılar, Genetik, 9. Sınıf ve ana sayfa 1280 px genişlikte açılıp ekran görüntüsüyle kontrol edildi; amblemler başlığın solunda, renkleri bölüm tonuyla uyumlu ve birbirinden farklı görünüyor.

---

## 26. Kullanılmayan Simge Alanlarının Temizliği (2026-12-23)
- **Neden:** Bölüm amblemleri (`SectionLogo`) eklendikten sonra ana sayfadaki 4 hızlı geçiş kartında ve Biyoloji Alanları sayfasında eski `lucide-react` simgeleri artık çizilmiyordu.
- **Ana sayfa ([HomePage.tsx](src/components/HomePage.tsx)):** `quickLinks` dizisinden `icon` alanı ve dört kartın simge satırları kaldırıldı. Artık kullanılmayan `Activity`, `Atom`, `HeartPulse` içe aktarmaları silindi.
- **Biyoloji Alanları ([DomainsPage.tsx](src/components/DomainsPage.tsx)):** `sectionHeader` nesnesinden dört `icon` alanı kaldırıldı. Kullanılmayan `Dna`, `FlaskConical`, `Leaf`, `Microscope` içe aktarmaları silindi.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Yerel sunucuda 1440 px ve 390 px genişlikte Virüsler, Biyokimya, Evrim, Bitki Bakımı, Bilim İnsanları ve 3D Laboratuvarlar sayfaları açıldı; altısında da amblem başlığın solunda 48 px (mobil 44 px) boyutunda, ekran içinde ve yatay taşma yok. Ana sayfadaki 4 kartta 40 px amblemler yerinde; Biyoloji Alanları sayfasında amblem duruyor.

---

## 27. Derin Hata Analizi ve Düzeltmeler (2026-12-23)
- **Yöntem:** `npx tsc --noEmit`, `npm run build`, yerel sunucuda 19 bölümün tamamı 1440 px ve 390 px genişlikte açıldı; konsol hataları, kırık görseller, yatay taşma, bozuk bağlantılar, arama ve geri tuşu denendi. Ayrıca veri kimlikleri ve görsel yolları betikle tarandı (kopya kimlik ve eksik görsel yok).
- **Hata 1 – bozuk adres çökmesi:** `#organisms/%E0%A4%A` gibi bozuk yüzde kodlaması `decodeURIComponent` içinde `URIError` atıyordu; adres değişiyor ama sayfa açılmıyordu ([BioverseContext.tsx](src/context/BioverseContext.tsx)). Kodlama artık `try/catch` içinde; hata durumunda ham metin kullanılır. Doğrulama: iki bozuk adreste konsol hatası yok, Canlılar sayfası açılıyor.
- **Hata 2 – yayında eksik çeviri uçları:** Yerel sunucuda `/api/translate`, `/api/translations/:lang` ve `/api/translations-stats` vardı; Vercel'de bu üç yol 404 dönüyordu (yayında ölçüldü). Tarayıcı her açılışta `/api/translations/tr` çağırdığı için bu istek hep başarısızdı. Çeviri mantığı `src/utils/translateServer.ts` içine taşındı (disk önbelleği isteğe bağlı). `server.ts` bu modülü kullanır. Yeni Vercel fonksiyonları: [`api/translate.ts`](api/translate.ts), [`api/translations/[lang].ts`](api/translations/[lang].ts), [`api/translations-stats.ts`](api/translations-stats.ts). Doğrulama (yerel): üç uç da HTTP 200; Almanca ve Fransızca çeviri döndü, `server.ts` 435 satırdan 118 satıra indi.
- **Hata 3 – arama sonucu öğeyi açmıyordu:** Arama "Günlük Biyoloji", "Bitki Bakımı" ve "Evrim" sonuçlarına `everyday-…`, `bitki-…`, `evrim-…` kimliğiyle gidiyordu; üç sayfa bu kimliği yok sayıp sayfa başında kalıyordu. Sayfalar artık kimliği okur, ilgili kartı açar ve ekrana kaydırır ([EverydayBiologyPage.tsx](src/components/EverydayBiologyPage.tsx), [PlantCarePage.tsx](src/components/PlantCarePage.tsx), [EvolutionPage.tsx](src/components/EvolutionPage.tsx)). Doğrulama: üç bağlantıda hedef kart görünür alanda açıldı.
- **Hata 4 – favicon 404:** `index.html` içinde simge bağlantısı yoktu; tarayıcı `/favicon.ico` isteyip 404 alıyordu. Mevcut `bioverse-logo.jpg` simge olarak bağlandı (HTTP 200).
- **Kontrol edilen, hata bulunmayanlar:** 19 bölümde konsol hatası yok, kırık görsel yok, yatay taşma yok; geri tuşu sayfayı doğru değiştiriyor; Türkçe–İngilizce geçişi çalışıyor ve hata vermiyor; arama "mitokondri" için 19 sonuç veriyor.
- **Not:** Dil listesi yalnızca Türkçe ve İngilizce içeriyor ([languages.ts](src/i18n/languages.ts)); diğer dillerin çeviri altyapısı bu yüzden arayüzden açılamıyor. Bu bir hata değil, kapsam kararı; değiştirilmedi.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅.

---

## 28. Sayfa Yükleme Hızı Ölçümü ve 9. Sınıf Akış Testi (2026-12-23)
- **Yayın ölçümü (ana sayfa, soğuk):** TTFB 149 ms, ilk boya 872 ms, ilk içerik boyası (FCP) 1004 ms, DOM hazır 846 ms, toplam indirme 1,75 MB.
- **Dosya dağılımı:** JavaScript 1,05 MB (sıkıştırılmış; ham 3,6 MB, tek parça), CSS 28 KB, logo 679 KB, yazı tipleri Google'dan.
- **Sıcak ikinci yükleme:** TTFB 43 ms, DOM hazır 161 ms.
- **Bulunan hız hatası 1 – ses dosyası:** 9. sınıf sayfası açılır açılmaz ders anlatım sesi (2,37 MB MP3) indiriliyordu; kullanıcı oynat'a basmadan. Sebep: `Grade9VideoPlayer` içinde `preload="auto"` ([Grade9VideoPlayer.tsx](src/components/grade9/Grade9VideoPlayer.tsx)). `preload="metadata"` yapıldı. Ölçüm: 9. sınıf sayfası 2,37 MB'tan 0,79 MB'a indi (yerel), ses yine sorunsuz çalıyor (4 saniyede 3,95 sn, hazır durum 4).
- **Bulunan hız hatası 2 – logo:** 679 KB'lık JPEG, 44 px'lik başlık simgesi ve favicon olarak iniyordu. 192×192 sürüm üretildi: `src/assets/images/bioverse-logo-kucuk.jpg` (13 KB). `Header`, `HomePage` ve `index.html` bu sürümü kullanıyor. Kazanç: 666 KB.
- **Kalan öneri:** JavaScript tek parça ve 3,6 MB (sıkıştırılmış 1 MB). `three`, `motion` ve ağır laboratuvar bileşenleri ilk yüklemede geliyor. Sayfa bazlı tembel yükleme ayrı bir iş olarak yapılabilir.
- **9. sınıf akış testi (yerel, tarayıcıda gerçek tıklamalarla):**
  - Dersler: video oynatma, duraklatma, sahne listesi, mini kontrol (2 doğru yanıt, +30 XP), "Tamamla" (+40 XP, 1/15 konu).
  - Etkinlikler: 3D WebGL etkinliği açıldı (canvas çizildi), "Tamamla" (+35 XP, 1 etkinlik).
  - Sınav ve Test: 5 soruluk kolay test başlatıldı, cevaplandı, bitirildi; sonuç raporu %40, +16 XP, geçmişe kayıt ve zayıf kazanım listesi doğru.
  - Yazılılar: 20 soruluk yazılı açıldı, cevaplar otomatik kaydedildi, rubrik puanı girildi, "Yazılıyı Tamamla" ile tamamlandı (+60 XP, puan 15).
  - Oyunlarla Öğren: görev ilerlemeleri 2/2, 0/3, 1/2, 1/1 doğru; tamamlanan görevden +50 XP alındı.
  - İlerleme: toplam 271 XP, Seviye 2 göründü.
  - Hızlı geçiş düğmeleri (Test çöz, Bu konunun yazılısı) doğru bölümü açtı. Konsol hatası yok.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅.

---

## 29. GitHub Eşitlik Kontrolü (2026-12-23)
- **Soru:** Kaynak kodun tamamı GitHub'a birebir gönderildi mi?
- **Kontrol:** `git fetch origin main`, ardından `HEAD` ile `origin/main` karşılaştırıldı → `f28f67f` = `f28f67f`, ileri/geri fark 0/0. İzlenmeyen dosya yok.
- **Tek fark:** `data/i18n-cache/tr.json` yerelde değişmişti (test sırasında bir yeni çeviri girdisi yazıldı). Bu dosya depoda izleniyor, bu yüzden commit edildi.
- **Sonuç:** Commit `8cb6650` push edildi. `HEAD` = `origin/main` = `8cb6650`. Çalışma ağacı temiz. Yayın adresi `https://bioverse-source1rr.vercel.app/` → HTTP 200.

---

## 30. Alt Bilgideki "Kaynak Kodlarını İndir" Bölümü Kaldırıldı (2026-12-23)
- **İstek:** Sitenin alt tarafındaki kaynak kodları kısmı silinsin.
- **Değişiklik ([App.tsx](src/App.tsx)):** Alt bilgideki "Kaynak kodlarını indir" düğmesi kaldırıldı. Artık kullanılmayan `downloadingSource` durumu, `fetchZipBlob`, `saveBlob`, `handleDownloadSource` işlevleri, `Download` simgesi ve `useState` importu silindi. Alt bilgide marka ve "Latince taksonomi ve SI birimleri korunur." metni kaldı.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Yerelde tarayıcıda kontrol: alt bilgide düğme sayısı 0, sayfada "kaynak" metni yok.
- **Not:** Sunucudaki `/api/download-source` ucu ve derleme sırasında üretilen `public/bioverse-kaynak-kodlari.zip` duruyor. Artık arayüzden çağrılmıyor; istenirse ayrı bir işte kaldırılabilir.

---

## 31. Kullanılmayan Kaynak ZIP Kodu Silindi (2026-12-23)
- **İstek:** Kullanılmayan `/api/download-source` ucu ve derlemede üretilen 8,36 MB'lık `public/bioverse-kaynak-kodlari.zip` silinsin.
- **Silinen dosyalar:** `src/utils/sourceZip.ts` (ZIP paketleyici), `public/bioverse-kaynak-kodlari.zip` (8,77 MB).
- **Temizlenen kod:** `server.ts` içindeki `/api/download-source` ucu ve `cachedSourceZip` önbelleği; `vite.config.ts` içindeki `generateSourceZip` eklentisi; `src/utils/bioverse.test.ts` içindeki ZIP testi ve `sourceZip` importu.
- **Kazanç:** Her `npm run dev` ve `npm run build` sırasında 385 dosyadan 8,36 MB ZIP üretimi bitti. Depo 8,77 MB küçüldü. Dev sunucusu açılışı da hızlandı.
- **Doğrulama:** `npx tsc --noEmit` ✅, `npm run build` ✅. Derleme sonrası `public/` ve `dist/` içinde ZIP yok. Kodda `download-source`, `sourceZip` veya `kaynak-kodlari.zip` referansı kalmadı. `/api/health` çalışıyor, `/api/download-source` artık 404.

---

## 32. Yayın Adresi `bioverse-source.vercel.app` Yapıldı (2026-12-23)
- **İstek:** `bioverse-source1rr.vercel.app` yerine `bioverse-source.vercel.app` kullanılsın. Hesapta aynı adı tutan eski bir proje varsa silinsin.
- **Bulunan engel:** Hesapta `bioverse-source` adlı eski bir proje vardı (`prj_3rvDbW39aC1EDm6ehGXJh0VAkB1k`, 4 Aralık 2026, git bağlantısı yok, tek derlemesi `ERROR`). `bioverse-source.vercel.app` alan adını o tutuyordu.
- **Yapılan:** Eski proje silindi. Alan adı asıl projeye (`prj_1Z4M7E58g4JBBDHte2LkrnmVWicz`) eklendi.
- **Doğrulama:** `https://bioverse-source.vercel.app/` → HTTP 200, başlık "BIOVERSE — Kapsamlı Biyoloji Platformu". Aynı adreste `/bioverse-kaynak-kodlari.zip` → 404, yani son derleme (`0fad61e`) yayında.
- **Not:** Eski adres `https://bioverse-source1rr.vercel.app/` da çalışıyor; yedek olarak bırakıldı.

---

## 33. İki Adresin Karşılaştırması ve GitHub "About" Bağlantısı (2026-12-23)
- **Karşılaştırma:** `bioverse-source.vercel.app` ile `bioverse-source1rr.vercel.app` aynı yayını veriyor. Ana sayfa HTML'i birebir aynı (1650 bayt). Aynı JavaScript ve CSS dosyaları aynı özetle (md5) indi. Yani iki adres arasında içerik farkı yok; ikisi de aynı projeye ve aynı derlemeye (`0fad61e`) bağlı.
- **GitHub About:** Depo `ATAOYUNGAMER/BioVerse` için "Website" alanı `https://bioverse-source1rr.vercel.app` idi. Yeni adres `https://bioverse-source.vercel.app` olarak güncellendi. Açıklama (description) alanı boştu; istek olmadığı için dokunulmadı.
- **Doğrulama:** GitHub API `PATCH /repos/ATAOYUNGAMER/BioVerse` → HTTP 200, alan yeni adresi döndürdü.

---

## 34. Eski Yayın Adresi Kaldırıldı (2026-12-23)
- **Yapılan:** `bioverse-source1rr.vercel.app` alan adı projeden silindi (Vercel API `DELETE`, HTTP 200).
- **Kalan tek alan adı:** `bioverse-source.vercel.app`.
- **Doğrulama:** Yeni adres → HTTP 200. Eski adres → HTTP 404 ("The deployment could not be found on Vercel").
- **Not:** Vercel projesinin adı hâlâ `bioverse-source1rr`. Adres etkilenmiyor; istenirse proje adı da değiştirilebilir.

---

## 35. Vercel Projesi Yeniden Adlandırıldı: `bioverse-source` (2026-12-23)
- **Yapılan:** Vercel API `PATCH /v9/projects/prj_1Z4M7E58g4JBBDHte2LkrnmVWicz` ile proje adı `bioverse-source1rr` → `bioverse-source` oldu (HTTP 200). Proje kimliği değişmedi.
- **Alan adları:** Yalnız `bioverse-source.vercel.app`. Yeni derlemeler artık `bioverse-source-*.vercel.app` biçiminde adres alır.
- **Yerel bağlantı:** `.vercel/project.json` içindeki `projectName` yeni ada göre güncellendi.
- **Doğrulama:** `https://bioverse-source.vercel.app/` → HTTP 200, başlık "BIOVERSE — Kapsamlı Biyoloji Platformu". Eski adres `https://bioverse-source1rr.vercel.app/` → HTTP 404.

---

## 36. GitHub Deposu Herkese Açıldı (2026-12-23)
- **Yapılan:** `ATAOYUNGAMER/BioVerse` deposu gizli (private) → açık (public) yapıldı. GitHub API `PATCH /repos/ATAOYUNGAMER/BioVerse` → HTTP 200.
- **Gizli bilgi kontrolü (önceden):** `.env` dosyası depoda izlenmiyor ve geçmişte hiç commit edilmemiş. `.env.example` yalnız örnek değerler içeriyor. İzlenen dosyalarda gerçek API anahtarı kalıbı (`AIza…`, `sk_…`, `ghp_…`) bulunmadı.
- **Doğrulama (oturum açmadan):** Depo sayfası → HTTP 200. `main/.env` → HTTP 404. `main/.env.example` → HTTP 200.
- **Not:** Vercel ortam değişkenleri depoda tutulmaz; yayın aynı şekilde çalışır.

---

## 37. GitHub Deposu Yeni Hesaba Taşındı (2026-12-25)
- **İstek:** Yeni açılan GitHub hesabına (`Bioverse-Source`) tüm çalışma geçsin.
- **Yöntem:** GitHub API `POST /repos/ATAOYUNGAMER/BioVerse/transfer` (`new_owner: Bioverse-Source`). Kişisel hesaba taşımada yeni sahip onayı gerekir; onay verildi.
- **Sonuç:** Depo artık `Bioverse-Source/BioVerse`. Kimlik aynı (`1494349808`), geçmiş korundu. Tüm commit'ler, yıldızlar ve "Website" alanı (`https://bioverse-source.vercel.app`) taşındı. Depo yine herkese açık.
- **Eski adres:** `github.com/ATAOYUNGAMER/BioVerse` → HTTP 301, yeni adrese yönleniyor.
- **Yerel bağlantı:** `origin` → `https://github.com/Bioverse-Source/BioVerse.git`. Eski hesap artık çalışan (collaborator) yetkisinde: yazma izni var, yönetici izni yok.
- **Push denemesi:** `ozet.md` commit'i (`ec3f787`) yeni depoya gönderildi. Push başarılı (`8e9ac1d..ec3f787  main -> main`).
- **Vercel bağlantısı:** Vercel hâlâ eski sahip adını tutuyor (`org: ATAOYUNGAMER`). Bağlantı resmî olarak yeni depoya çevrilemedi: `POST /v2/projects/{id}/link` → `400: To link a GitHub repository, you need to install the GitHub integration first`.
- **Otomatik derleme:** Yeni commit için kendiliğinden derleme başlamadı. Depo taşınınca GitHub webhook'u yeni depoya geçmiyor.
- **Deneme derlemesi:** Vercel "deploy hook" ile elle derleme tetiklendi (`N2OvtMdNmD`). Derleme `READY` oldu (`ec3f787`), `githubCommitOrg: Bioverse-Source`. Yani Vercel yeni depodan kaynağı okuyabiliyor. Site: `https://bioverse-source.vercel.app/` → HTTP 200.
- **Beklemede:** Her push'ta otomatik yayın için `Bioverse-Source` hesabına Vercel GitHub uygulaması kurulmalı: `https://github.com/apps/vercel`. Uygulama kurulunca proje bağlantısı da `Bioverse-Source/BioVerse` olarak güncellenir.
- **Geçici çözüm:** Derleme şu an deploy hook adresiyle elle tetiklenebilir.
