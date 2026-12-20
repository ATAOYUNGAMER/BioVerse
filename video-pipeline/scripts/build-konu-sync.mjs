#!/usr/bin/env node
/**
 * Yeni ElevenLabs ses kayıtlarını (konuAudioTimeline.json + sesler/konuN_*.mp3)
 * siteye senkronize eder:
 *  - sesler/konuN_<ses>.mp3 → public/audio/<lessonId>-<ses>.mp3
 *  - src/data/grade9/lessonAudioManifest.json (sahne zamanları sesle birebir)
 *  - src/data/grade9/lessonVideoScripts.json (paragraf = sahne, her sahnede farklı görsel)
 * Yalnızca iki sesi de (erkek + kadın) hazır olan konuları günceller.
 *
 *   node scripts/build-konu-sync.mjs
 *   node scripts/build-konu-sync.mjs --lessons lesson-milestones --force
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');

const SES_DIR = path.join(PROJECT_ROOT, 'sesler');
const AUDIO_DIR = path.join(PROJECT_ROOT, 'public', 'audio');
const TIMELINE_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'konuAudioTimeline.json');
const SCRIPTS_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonVideoScripts.json');
const MANIFEST_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonAudioManifest.json');

const args = process.argv.slice(2);
const force = args.includes('--force');
const lessonIdx = args.indexOf('--lesson');
const lessonFilter = lessonIdx >= 0 ? args[lessonIdx + 1].split(',').map((v) => v.trim()) : null;

/** topic → ders + sahne üst verisi. Sıra paragraflarla aynıdır. */
const TOPICS = [
  {
    n: 1, lessonId: 'lesson-milestones', title: 'Biyoloji Biliminin Dönüm Noktaları',
    subtitle: 'Mikroskoptan CRISPR’a uzanan keşif yolculuğu', accent: 'aqua',
    visuals: ['timeline', 'cell', 'dna', 'method', 'comparison'],
    scenes: [
      ['Bilime Açılan Kapı', 'Yeni bir araç, yeni bir bilim doğurur.', ['Mikroskop', 'Mercek', 'Hücre']],
      ['Akşemseddin ve Hooke', 'Mikrop fikri ve hücre adı çok eskiye dayanır.', ['Akşemseddin', 'Robert Hooke', 'Hücre']],
      ['Keşif Zinciri', 'Leeuwenhoek’ten CRISPR’a uzanan bayrak yarışı.', ['Pasteur', 'Mendel', 'Franklin', 'CRISPR']],
      ['Hücre Teorisinin Üç İlkesi', 'Canlılar hücreden oluşur, hücre bölünerek çoğalır.', ['Hücre Teorisi', 'Virchow', 'Bölünme']],
      ['Bilimlerin Ortak Mirası', 'Biyoloji fizik, kimya ve matematikle ilerler.', ['Fizik', 'Kimya', 'Matematik', 'DNA Analizi']],
    ],
  },
  {
    n: 2, lessonId: 'lesson-scientific-method', title: 'Bilimsel Araştırma Süreci ve Etik',
    subtitle: 'Gözlemden kontrollü deneye, veriden güvenilir sonuca', accent: 'cyan',
    visuals: ['method', 'molecule', 'comparison', 'taxonomy', 'ethics', 'dna', 'cell'],
    scenes: [
      ['Araştırma Başlıyor', 'Her şey gözlemle başlar.', ['Gözlem', 'Problem', 'Hipotez']],
      ['Bilimsel Yöntem Basamakları', 'Gözlemden sonuca giden basamaklar.', ['Hipotez', 'Tahmin', 'Kontrollü Deney', 'Veri']],
      ['Değişkenleri Tanıyalım', 'Neden bağımsız, sonuç bağımlı değişkendir.', ['Bağımsız Değişken', 'Bağımlı Değişken', 'Kontrol Değişkeni']],
      ['Kontrol Grubu ve Tekrar', 'Kontrol grubu ve tekrar güvenilirliği artırır.', ['Kontrol Grubu', 'Deney Grubu', 'Tekrar']],
      ['Bilimde Dürüstlük', 'İntihal ve veri değiştirme ciddi ihlaldir.', ['İntihal', 'Dürüstlük', 'Atıf']],
      ['Bilimin Denetimi', 'Hakem değerlendirmesi ve açık veri bilimi denetler.', ['Hakem Değerlendirmesi', 'Açık Veri']],
      ['Sınav Anahtarları', 'Kanıtlanabilirlik, gönüllülük, atıf ve şeffaflık.', ['Şeffaflık', 'Gönüllülük', 'Atıf']],
    ],
  },
  {
    n: 3, lessonId: 'lesson-living-traits', title: 'Canlıların Ortak Özellikleri ve Virüsler',
    subtitle: 'Hücresel yapı, homeostazi ve canlılık sınırı', accent: 'lime',
    visuals: ['virus', 'cell', 'comparison', 'biodiversity', 'dna', 'water'],
    scenes: [
      ['Canlılığın Ortak Özellikleri', 'Tek bir ölçüt canlılığı tanımlamaz.', ['Hücresel Yapı', 'Metabolizma', 'Homeostazi']],
      ['Virüsün Yapısı', 'Kapsit ve genetik materyal; ribozom yok.', ['Virüs', 'Kapsit', 'Genetik Materyal']],
      ['Bakteri, Ökaryot ve Virüs', 'Antibiyotik virüslere etki etmez.', ['Bakteri', 'Ökaryot', 'Antibiyotik']],
      ['Mutasyon ve Aşı', 'Aşı bağışıklığı virüslere hazırlar.', ['Mutasyon', 'Aşı', 'Bağışıklık']],
      ['Sınav Anahtarları', 'Konak içinde çoğalır, tek tip nükleik asit taşır.', ['Zorunlu Parazit', 'Nükleik Asit', 'Ribozom']],
      ['Bir Sonraki Durak', 'Su, mineraller ve pH dengesine geçiyoruz.', ['Su', 'Mineral', 'pH']],
    ],
  },
  {
    n: 4, lessonId: 'lesson-inorganic', title: 'İnorganik Bileşikler: Su, Mineraller ve pH',
    subtitle: 'Yaşamın çözücüsü su, düzenleyici mineraller', accent: 'cyan',
    visuals: ['water', 'molecule', 'cell', 'membrane', 'enzyme', 'comparison'],
    scenes: [
      ['İnorganik Bileşikler', 'Enerji vermez, düzenler ve yapı kurar.', ['Su', 'Mineral', 'İnorganik']],
      ['Suyun Üç Özelliği', 'Kohezyon, yüksek öz ısı ve çözücülük.', ['Polarite', 'Kohezyon', 'Öz Isı', 'Çözücü']],
      ['Mineraller', 'Demir hemoglobin, magnezyum klorofil yapısına girer.', ['Demir', 'Magnezyum', 'İyot', 'Kalsiyum']],
      ['Asit, Baz ve Tuz', 'Kan pH’sı yaklaşık yedi virgül kırk.', ['pH', 'Asit', 'Baz', 'Tuz']],
      ['Sınav Anahtarları', 'Öz ısı sıcaklık, kohezyon taşınım demektir.', ['Tampon', 'Öz Isı', 'Ksilem']],
    ],
  },
  {
    n: 5, lessonId: 'lesson-carbs-lipids', title: 'Karbonhidratlar ve Lipitler',
    subtitle: 'Hızlı enerji, yoğun depo ve zarın yapı taşları', accent: 'amber',
    visuals: ['molecule', 'water', 'membrane', 'cell', 'enzyme', 'dna', 'comparison', 'taxonomy'],
    scenes: [
      ['İki Organik Grup', 'Karbonhidrat hızlı enerji, lipit yoğun depo.', ['Karbonhidrat', 'Lipit', 'Karbon İskeleti']],
      ['Sakkarit Çeşitleri', 'Tek, iki ve çok şeker birimli gruplar.', ['Monosakkarit', 'Disakkarit', 'Polisakkarit']],
      ['Bağ Kurma ve Yıkma', 'Dehidrasyon su açığa çıkarır, hidroliz su harcar.', ['Glikozidik Bağ', 'Dehidrasyon', 'Hidroliz']],
      ['Polisakkaritlerin Görevi', 'Nişasta, glikojen, selüloz ve kitin.', ['Nişasta', 'Glikojen', 'Selüloz', 'Kitin']],
      ['Lipitler ve Yağ Asitleri', 'Lipitler polimer değildir, iki kat enerji verir.', ['Trigliserit', 'Ester Bağı', 'Doymamış Yağ Asidi']],
      ['Fosfolipitler', 'Amfipatik yapı hücre zarını oluşturur.', ['Fosfolipit', 'Hidrofilik', 'Hidrofobik']],
      ['Ayıraç Testleri', 'Benedikt şekeri, iyot nişastayı gösterir.', ['Benedikt', 'İyot', 'Sudan Üç', 'Biüret']],
      ['Bir Sonraki Durak', 'Proteinler, nükleik asitler ve ATP yolda.', ['Protein', 'Nükleik Asit', 'ATP']],
    ],
  },
  {
    n: 6, lessonId: 'lesson-proteins-nucleic', title: 'Proteinler, Nükleik Asitler, Vitaminler ve ATP',
    subtitle: 'Bilgi, yapı ve enerji üçgeni', accent: 'violet',
    visuals: ['dna', 'enzyme', 'cell', 'molecule', 'comparison', 'water', 'virus'],
    scenes: [
      ['Üç Önemli Molekül', 'Protein, nükleik asit ve ATP’ye giriş.', ['Protein', 'Nükleik Asit', 'ATP', 'Vitamin']],
      ['Proteinler ve Denatürasyon', 'Peptit bağları kopmaz, şekil bozulur.', ['Amino Asit', 'Peptit Bağı', 'Denatürasyon']],
      ['Nükleik Asitler', 'DNA çift, RNA tek zincirlidir.', ['Nükleotit', 'DNA', 'RNA', 'Merkezi Dogma']],
      ['Vitaminler', 'Yağda çözünenler depolanır, suda çözünenler atılır.', ['Koenzim', 'Yağda Çözünen', 'Suda Çözünen']],
      ['ATP', 'Hücre içinde üretilir, depolanamaz.', ['ATP', 'Fosfat Bağı', 'Hidroliz']],
      ['Sınav Eşleştirmeleri', 'Urasil RNA’da, yüksek enerjili bağ ATP’de.', ['Urasil', 'Timin', 'A, D, E, K']],
    ],
  },
  {
    n: 7, lessonId: 'lesson-enzymes', title: 'Enzimlerin Yapısı ve Kinetiği',
    subtitle: 'Aktivasyon enerjisi, aktif bölge ve optimum koşullar', accent: 'aqua',
    visuals: ['enzyme', 'cell', 'molecule', 'water', 'membrane', 'comparison', 'dna'],
    scenes: [
      ['Biyolojik Katalizörler', 'Aktivasyon enerjisini düşürür, tükenmez.', ['Enzim', 'Katalizör', 'Aktivasyon Enerjisi']],
      ['Aktivasyon Enerjisi', 'Enzim toplam enerjiyi değiştirmez, tükenmez.', ['Aktivasyon Enerjisi', 'Katalizör', 'Toplam Enerji']],
      ['Özgüllük ve Aktif Bölge', 'Her enzim belirli substrata uyar.', ['Özgüllük', 'Aktif Bölge', 'Enzim-Substrat Kompleksi']],
      ['Sıcaklık ve pH', 'Optimumda en hızlı, sonra denatürasyon.', ['Optimum', 'Denatürasyon', 'pH']],
      ['Substrat ve Yüzey Alanı', 'Aktif bölgeler dolunca hız sabitlenir.', ['Substrat Yoğunluğu', 'Yüzey Alanı', 'Doygunluk']],
      ['Apoenzim ve Kofaktör', 'İkisi birleşince holoenzim oluşur.', ['Apoenzim', 'Kofaktör', 'Koenzim', 'Holoenzim']],
      ['Sınav ve Geçiş', 'Tepe optimumu, düşüş denatürasyonu gösterir.', ['Optimum', 'Denatürasyon', 'Hücre']],
    ],
  },
  {
    n: 8, lessonId: 'lesson-cells', title: 'Prokaryot ve Ökaryot Hücreler',
    subtitle: 'Organeller, hücre zarları ve iş bölümü', accent: 'lime',
    visuals: ['cell', 'comparison', 'cell', 'enzyme', 'comparison', 'dna', 'taxonomy'],
    scenes: [
      ['Hücreye Giriş', 'İki temel hücre planı var.', ['Hücre', 'Prokaryot', 'Ökaryot']],
      ['Prokaryot ve Ökaryot', 'Çekirdek zarı temel farktır.', ['Prokaryot', 'Ökaryot', 'Nükleoid']],
      ['Organeller ve Görevleri', 'Her organel bir işi yapar.', ['Çekirdek', 'Ribozom', 'Mitokondri', 'Golgi']],
      ['Organeller İş Birliğinde', 'Bol ER ve Golgi protein salgılayan hücredir.', ['Endoplazmik Retikulum', 'Golgi', 'Pankreas']],
      ['Bitki ve Hayvan Hücresi', 'Bitki hücresinde mitokondri de vardır.', ['Hücre Duvarı', 'Kloroplast', 'Koful', 'Sentrozom']],
      ['Ortak Yapılar', 'Zar, sitoplazma, ribozom ve nükleik asit ortaktır.', ['Hücre Zarı', 'Sitoplazma', 'Ribozom', 'Seçici Geçirgen']],
      ['Hücreden Organizmaya', 'Hücre, doku, organ, sistem, organizma.', ['Doku', 'Organ', 'Sistem', 'Organizma']],
    ],
  },
  {
    n: 9, lessonId: 'lesson-membrane', title: 'Hücre Zarı ve Madde Taşınımı',
    subtitle: 'Akıcı mozaik model, difüzyon, ozmoz ve aktif taşıma', accent: 'cyan',
    visuals: ['membrane', 'molecule', 'water', 'cell', 'comparison', 'biodiversity', 'membrane'],
    scenes: [
      ['Hücre Zarı ve Taşınım', 'Zardan geçişin iki yolu var.', ['Hücre Zarı', 'Taşınım', 'Homeostazi']],
      ['Akıcı Mozaik Model', 'Fosfolipit çift tabaka, protein ve kolesterol.', ['Akıcı Mozaik', 'Fosfolipit', 'Kolesterol']],
      ['Pasif Taşıma', 'ATP harcanmaz; difüzyon ve ozmoz.', ['Basit Difüzyon', 'Kolaylaştırılmış Difüzyon', 'Ozmoz']],
      ['Aktif Taşıma', 'ATP harcar, gradyana ters taşır.', ['Aktif Taşıma', 'ATP', 'Taşıyıcı Protein']],
      ['Ortam Çeşitleri', 'Hipotonikte su alır, hipertonikte kaybeder.', ['İzotonik', 'Hipotonik', 'Hipertonik', 'Plazmoliz']],
      ['Günlük Hayatta Ozmoz', 'Salatalık tuzda büzülür, böbrek ozmozla çalışır.', ['Ozmoz', 'Turgor', 'Böbrek']],
      ['Sınav ve Geçiş', 'Ozmozda geçen madde sudur.', ['ATP', 'Ozmoz', 'Sınıflandırma']],
    ],
  },
  {
    n: 10, lessonId: 'lesson-taxonomy', title: 'Sınıflandırma ve Üç Üst Âlem',
    subtitle: 'Taksonomi basamakları ve ikili adlandırma', accent: 'violet',
    visuals: ['taxonomy', 'biodiversity', 'dna', 'comparison', 'taxonomy', 'virus', 'cell', 'ethics'],
    scenes: [
      ['Sınıflandırmaya Giriş', 'Üç üst âlemi öğreniyoruz.', ['Sınıflandırma', 'Üst Âlem']],
      ['Neden Sınıflandırırız?', 'Ortak ad ve ortak ata esastır.', ['Ortak At', 'Evrim', 'Taksonomi']],
      ['Sınıflandırma Basamakları', 'Yukarı çıktıkça çeşitlilik artar, ortak özellik azalır.', ['Tür', 'Cins', 'Familya', 'Âlem']],
      ['İkili Adlandırma', 'Cins adı büyük, tür adı küçük yazılır.', ['Linnaeus', 'Canis lupus', 'Cins']],
      ['Homolog ve Analog Organlar', 'Analog organ akrabalık kanıtı değildir.', ['Homolog', 'Analog', 'Tür']],
      ['Üç Üst Âlem', 'Bacteria, Archaea ve Eukarya.', ['Bacteria', 'Archaea', 'Eukarya', 'Peptidoglikan']],
      ['Önemli Ayrıntılar', 'Virüsler üç üst âlemin dışındadır.', ['Prokaryot', 'Archaea', 'Virüs']],
      ['Sınav ve Geçiş', 'Peptidoglikan Bacteria, eter lipit Archaea.', ['Peptidoglikan', 'Eter Lipit', 'Endemik']],
    ],
  },
  {
    n: 11, lessonId: 'lesson-biodiversity', title: 'Türkiye Biyoçeşitliliği ve Endemik Türler',
    subtitle: 'Endemik türler ve koruma stratejileri', accent: 'lime',
    visuals: ['biodiversity', 'comparison', 'taxonomy', 'biodiversity', 'cell', 'ethics', 'molecule', 'water'],
    scenes: [
      ['Doğa Zenginliğine Giriş', 'Türleri ve korumayı öğreneceğiz.', ['Biyoçeşitlilik', 'Endemik Tür']],
      ['Üç Çeşitlilik Düzeyi', 'Tür, genetik ve ekosistem birlikte korunur.', ['Tür Çeşitliliği', 'Genetik Çeşitlilik', 'Ekosistem']],
      ['Türkiye’nin Zenginliği', 'Üç bitki coğrafyasının köprüsüyüz.', ['Akdeniz', 'İran-Turan', 'Avrupa-Sibirya', 'Endemik']],
      ['Endemik Örnekler', 'Kazdağı göknarı, Ankara çiğdemi, Van kedisi.', ['Kazdağı Göknarı', 'Ankara Çiğdemi', 'Kelaynak']],
      ['Koruma Yolları', 'Milli park in situ, tohum bankası ex situ.', ['In Situ', 'Ex Situ', 'Tohum Gen Bankası']],
      ['Tehditler', 'Habitat kaybı ve biyokaçakçılık tehlikede.', ['Habitat Kaybı', 'Biyokaçakçılık', 'Kirlilik']],
      ['Biyoçeşitliliğin Önemi', 'Ekosistem hizmeti ve gen kaynağı sağlar.', ['Ekosistem Hizmeti', 'Tozlaşma', 'Gen Kaynağı']],
      ['Sınav ve Geçiş', 'Kırmızı liste risk artışına göre okunur.', ['Kırmızı Liste', 'In Situ', 'Etik']],
    ],
  },
  {
    n: 12, lessonId: 'lesson-scientific-ethics', title: 'Bilimsel Etik, Veri Güvenilirliği ve Biyoetik',
    subtitle: 'Dürüstlük, atıf, onam ve şeffaflık', accent: 'rose',
    visuals: ['ethics', 'comparison', 'ethics', 'dna', 'molecule', 'comparison', 'cell', 'taxonomy'],
    scenes: [
      ['Etik ve Biyoetiğe Giriş', 'Bilimin güvenilirliği etik ilkelere dayanır.', ['Etik', 'Biyoetik', 'Güvenilirlik']],
      ['Neden Güven Temel?', 'Sahtecilikle üretilen sonuç bilgi olmaz.', ['Güven', 'Kanıt', 'Dürüstlük']],
      ['Temel Etik İlkeler', 'Onam, hayvan refahı ve çıkar çatışması beyanı.', ['Bilgilendirilmiş Onam', 'Hayvan Refahı', 'Çıkar Çatışması']],
      ['İntihal ve Veri Değiştirme', 'Kaynak göstermek zorunludur.', ['İntihal', 'Atıf', 'Veri Uydurma']],
      ['Yanıltıcı Grafik', 'Eksen kesmek etik ihlaldir.', ['Yanıltıcı Sunum', 'Grafik', 'Şeffaflık']],
      ['Hata ve İhlal Farkı', 'Hata düzeltilebilir, ihlal kasıtlıdır.', ['Bilimsel Hata', 'Etik İhlal', 'Hakem Değerlendirmesi']],
      ['Biyoetik ve 3R', 'Yerine koy, azalt, iyileştir.', ['Biyoetik', '3R', 'Gen Düzenleme']],
      ['Sınav ve Geçiş', 'Şeffaflık, gönüllülük, atıf, hayvan refahı.', ['Şeffaflık', 'Gönüllülük', 'Atıf']],
    ],
  },
  {
    n: 13, lessonId: 'lesson-active-transport', title: 'Aktif Taşıma, Endositoz ve Ekzositoz',
    subtitle: 'ATP harcayan zar geçiş yolları', accent: 'cyan',
    visuals: ['membrane', 'comparison', 'cell', 'molecule', 'membrane', 'dna', 'taxonomy', 'water'],
    scenes: [
      ['Enerji Harcayan Taşıma', 'ATP harcayan geçişleri öğreneceğiz.', ['Aktif Taşıma', 'ATP', 'Enerji']],
      ['Neden Enerji Gerekir?', 'Gradyanın tersine taşımak enerji ister.', ['Pasif Taşıma', 'Yoğunluk Gradyanı', 'Enerji']],
      ['Sodyum-Potasyum Pompası', 'Üç sodyum dışarı, iki potasyum içeri.', ['Sodyum-Potasyum Pompası', 'Taşıyıcı Protein', 'Elektrokimyasal Gradyan']],
      ['Vezikülle Taşıma', 'Büyük moleküller kese ile taşınır.', ['Vezikül', 'Endositoz', 'Ekzositoz']],
      ['Endositoz', 'Fagositoz katı, pinositoz sıvı alır.', ['Fagositoz', 'Pinositoz', 'Reseptör Aracılı Endositoz']],
      ['Ekzositoz', 'Hormon ve enzimler kese ile salınır.', ['Ekzositoz', 'Hormon', 'Sindirim Enzimi']],
      ['ATP Ortak Noktası', 'ATP üretimi durursa aktif taşıma durur.', ['ATP', 'Basit Difüzyon', 'Yüzey Alanı']],
      ['Sınav ve Geçiş', 'Endo içeri, ekzo dışarı demektir.', ['İyon Pompası', 'Bağışıklık', 'Üç Üst Âlem']],
    ],
  },
  {
    n: 14, lessonId: 'lesson-three-domains', title: 'Üç Üst Âlem: Bacteria, Archaea, Eukarya',
    subtitle: 'Peptidoglikan, eter lipit ve zarlı organeller', accent: 'violet',
    visuals: ['comparison', 'virus', 'comparison', 'cell', 'dna', 'taxonomy', 'comparison', 'molecule'],
    scenes: [
      ['Üç Üst Âlem', 'Ayrım hücre planı ve moleküler imzaya dayanır.', ['Bacteria', 'Archaea', 'Eukarya', 'Üst Âlem']],
      ['En Geniş Basamak', 'Üst âlem sınıflandırmanın en üst basamağıdır.', ['Üst Âlem', 'Hücre Planı', 'Moleküler İmza']],
      ['Bacteria', 'Peptidoglikan duvar ve ester lipit.', ['Bacteria', 'Peptidoglikan', 'Ester Lipit', '70S']],
      ['Archaea', 'Peptidoglikansız, eter bağlı dallı lipit.', ['Archaea', 'Eter Lipit', 'Dallı Zincir', 'Ekstremofil']],
      ['Eukarya', 'Çekirdek, zarlı organel ve 80S ribozom.', ['Eukarya', 'Çekirdek', 'Zarlı Organel', '80S']],
      ['Karşılaştırma Tablosu', 'Peptidoglikan Bacteria, eter lipit Archaea.', ['Karşılaştırma', 'Peptidoglikan', 'Eter Bağ']],
      ['Sık Yapılan Hatalar', 'Archaea da prokaryottur, virüs şema dışıdır.', ['Prokaryot', 'Archaea', 'Virüs']],
      ['Sınav ve Geçiş', '70S prokaryotta, 80S ökaryotta.', ['70S', '80S', 'Hücre Laboratuvarı']],
    ],
  },
  {
    n: 15, lessonId: 'lesson-cell-lab', title: 'Hücre İnceleme Laboratuvarı: Organel-Görev Haritası',
    subtitle: 'Mikroskoptan organel haritasına', accent: 'amber',
    visuals: ['cell', 'comparison', 'cell', 'enzyme', 'taxonomy', 'comparison', 'dna'],
    scenes: [
      ['Hücre Laboratuvarı', 'Organelleri görevleriyle eşleştireceğiz.', ['Hücre', 'Organel', 'Mikroskop']],
      ['Üç Hücre Planı', 'Soğan zarı, yoğurt bakterisi ve alyuvar.', ['Soğan Zarı', 'Bakteri', 'Alyuvar']],
      ['Organel-Görev Haritası', 'Ribozom zarsız, mitokondri ATP üretir.', ['Çekirdek', 'Ribozom', 'Mitokondri', 'Golgi']],
      ['Organel Bolluğu', 'Bol ER ve Golgi protein salgılar.', ['Granüllü ER', 'Golgi', 'Kas Hücresi']],
      ['Sık Yapılan Hatalar', 'Duvar ile zarı, prokaryotla ökaryotu karıştırma.', ['Hücre Duvarı', 'Hücre Zarı', 'Lizozom']],
      ['Ortak ve Özgü Yapılar', 'Ribozom, zar ve DNA tüm hücrelerde ortaktır.', ['Ribozom', 'Selüloz Çeper', 'Kloroplast']],
      ['Büyük Resim', 'Biyoloji birbirine bağlı fikirlerden doğar.', ['Hücre Haritası', 'Biyoloji', 'Tekrar']],
    ],
  },
];

const KINDS = ['hook', 'core', 'visual', 'daily', 'fact', 'core', 'visual', 'summary'];

/** TTS için yazılmış okunuşları ekranda düzgün yazıma çevirir. */
function cleanDisplay(text) {
  return String(text)
    .replace(/\bd n a\b/gi, 'DNA')
    .replace(/\br n a\b/gi, 'RNA')
    .replace(/\bm r n a\b/gi, 'mRNA')
    .replace(/\bt r n a\b/gi, 'tRNA')
    .replace(/\ba te pe\b/gi, 'ATP')
    .replace(/\ba de pe\b/gi, 'ADP')
    .replace(/\bpe ha\b/gi, 'pH')
    .replace(/\be re\b/gi, 'ER')
    .replace(/\bkrispir kaz dokuz\b/gi, 'CRISPR-Cas9')
    .replace(/\belli bir numaralı\b/gi, '51 numaralı')
    .replace(/\büç er kuralı\b/gi, '3R kuralı')
    .replace(/\beks situ\b/gi, 'ex situ')
    .replace(/\bin situ\b/gi, 'in situ')
    .replace(/\ba, de, e ve ke\b/gi, 'A, D, E ve K')
    .replace(/\bce ve be\b/gi, 'C ve B');
}

function readTopic(number) {
  const raw = fs.readFileSync(path.join(SES_DIR, `konu${number}_metin.txt`), 'utf8').replace(/\r\n/g, '\n');
  const lines = raw.split('\n');
  lines.shift();
  return lines.join('\n').trim().split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

function makeCaption(paragraph) {
  return cleanDisplay(paragraph).replace(/\s+/g, ' ').trim();
}

const timeline = JSON.parse(fs.readFileSync(TIMELINE_FILE, 'utf8'));
const scriptsFile = JSON.parse(fs.readFileSync(SCRIPTS_FILE, 'utf8'));
const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
fs.mkdirSync(AUDIO_DIR, { recursive: true });

const updatedLessons = [];
const skipped = [];

for (const topic of TOPICS) {
  if (lessonFilter && !lessonFilter.includes(topic.lessonId)) continue;
  const t = timeline.topics?.[String(topic.n)];
  const paragraphs = readTopic(topic.n);
  if (paragraphs.length !== topic.scenes.length) {
    console.warn(`! konu${topic.n}: ${paragraphs.length} paragraf ama ${topic.scenes.length} sahne tanımlı — atlanıyor`);
    skipped.push(`${topic.lessonId} (paragraf/sahne uyuşmazlığı)`);
    continue;
  }
  const tracks = t?.voices;
  const ready =
    tracks?.erkek?.scenes?.length === paragraphs.length &&
    tracks?.kadin?.scenes?.length === paragraphs.length &&
    ['erkek', 'kadin'].every((v) => fs.existsSync(path.join(SES_DIR, `konu${topic.n}_${v}.mp3`)));
  if (!ready) {
    console.log(`↺ ${topic.lessonId}: iki ses de henüz hazır değil, eski kayıt korunuyor`);
    skipped.push(topic.lessonId);
    continue;
  }

  const sceneIds = topic.scenes.map((_, i) => `${topic.lessonId}-s${i + 1}`);
  const scenes = topic.scenes.map(([title, takeaway, terms], i) => ({
    id: sceneIds[i],
    kind: i === 0 ? 'hook' : i === topic.scenes.length - 1 ? 'summary' : KINDS[Math.min(KINDS.length - 2, Math.max(1, i))],
    title,
    narration: cleanDisplay(paragraphs[i]),
    caption: makeCaption(paragraphs[i]),
    visual: topic.visuals[i % topic.visuals.length],
    terms,
    takeaway,
  }));

  const lessonScript = {
    lessonId: topic.lessonId,
    title: topic.title,
    subtitle: topic.subtitle,
    accent: topic.accent,
    scenes,
  };
  const idx = scriptsFile.lessons.findIndex((l) => l.lessonId === topic.lessonId);
  if (idx >= 0) scriptsFile.lessons[idx] = lessonScript;
  else scriptsFile.lessons.push(lessonScript);

  const entry = {};
  for (const voiceKey of ['erkek', 'kadin']) {
    const srcName = `${topic.lessonId}-${voiceKey}.mp3`;
    fs.copyFileSync(path.join(SES_DIR, `konu${topic.n}_${voiceKey}.mp3`), path.join(AUDIO_DIR, srcName));
    const track = tracks[voiceKey];
    entry[voiceKey] = {
      src: `/audio/${srcName}`,
      duration: track.duration,
      provider: 'elevenlabs',
      voiceName: track.voiceName,
      scenes: track.scenes.map((cue, i) => ({ id: sceneIds[i], start: cue.start, duration: cue.duration })),
    };
  }
  manifest.lessons[topic.lessonId] = entry;
  updatedLessons.push(topic.lessonId);
}

scriptsFile.version = 3;
scriptsFile.language = 'tr-TR';
manifest.generatedAt = new Date().toISOString();
manifest.provider = 'elevenlabs';

fs.writeFileSync(SCRIPTS_FILE, JSON.stringify(scriptsFile, null, 2) + '\n');
fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2) + '\n');

console.log(`\nGüncellenen dersler (${updatedLessons.length}): ${updatedLessons.join(', ') || '-'}`);
console.log(`Atlananlar (${skipped.length}): ${skipped.join(', ') || '-'}`);
