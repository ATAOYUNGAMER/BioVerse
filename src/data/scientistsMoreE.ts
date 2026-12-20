import type { ScientistEntry } from './scientists';

/** Medicine and human biology profiles added to the Scientists center. */
export const MORE_SCIENTISTS_E: ScientistEntry[] = [
  {
    id: 'hippocrates',
    name: 'Hippocrates',
    years: 'MÖ ~460–370',
    fieldGroup: 'physiology',
    country: { tr: 'Antik Yunan (Kos)', en: 'Ancient Greece (Kos)' },
    field: { tr: 'Tıp · Fizyoloji', en: 'Medicine · Physiology' },
    bio: {
      tr: 'Kos adasında doğdu; tıbbı mistik açıklamalardan ayırıp gözleme ve doğaya dayandırdı.',
      en: 'Born on the island of Kos; separated medicine from mystical explanations and grounded it in observation.',
    },
    discoveries: [
      { tr: 'Hastalıkların doğal nedenlerle açıklanması.', en: 'Explaining disease through natural causes.' },
      { tr: 'Hipokrat andı ve tıp etiği ilkeleri.', en: 'The Hippocratic Oath and medical ethics.' },
      { tr: 'Klinik gözlem ve vaka kayıt geleneği.', en: 'Clinical observation and case-record tradition.' },
    ],
    contribution: {
      tr: 'Tıbbı bir bilim ve meslek etiği olarak yeniden tanımladı; “Hippokrates külliyatı” hekimlere kaynak oldu.',
      en: 'Redefined medicine as a science and professional ethic; the Hippocratic corpus guided physicians.',
    },
    legacy: {
      tr: 'Modern tıp etiği ve klinik yöntemin kökeni sayılır.',
      en: 'Regarded as the origin of modern medical ethics and clinical method.',
    },
  },
  {
    id: 'galen',
    name: 'Galen',
    years: '129–216',
    fieldGroup: 'physiology',
    country: { tr: 'Antik Yunan · Roma', en: 'Ancient Greece · Rome' },
    field: { tr: 'Anatomi · Fizyoloji · Tıp', en: 'Anatomy · Physiology · Medicine' },
    bio: {
      tr: 'Bergama’da doğdu; Roma’da gladyatörlerin hekimi ve imparatorların saray hekimi olarak çalıştı.',
      en: 'Born in Pergamon; worked as physician to gladiators and later to Roman emperors.',
    },
    discoveries: [
      { tr: 'Hayvan diseksiyonlarıyla anatomi ve sinir sistemi çalışmaları.', en: 'Anatomical and nervous system studies through animal dissection.' },
      { tr: 'Nabız ve kan dolaşımı üzerine yazılar.', en: 'Writings on pulse and blood circulation.' },
      { tr: 'Deneysel tıp yöntemleri.', en: 'Experimental medical methods.' },
    ],
    contribution: {
      tr: 'Tıp bilgisini sistematikleştirdi; yazıları yaklaşık bin yıl boyunca Avrupa ve İslam dünyasında temel kaynak oldu.',
      en: 'Systematized medical knowledge; his works were standard texts in Europe and the Islamic world for a millennium.',
    },
    legacy: {
      tr: 'Bazı anatomik hataları Vesalius tarafından düzeltildi; Galen tıp geleneğinin kurucusudur.',
      en: 'Some anatomical errors were corrected by Vesalius; Galen founded the medical tradition.',
    },
  },
  {
    id: 'ibn-sina',
    name: 'İbn Sina (Avicenna)',
    years: '980–1037',
    fieldGroup: 'physiology',
    country: { tr: 'İran (Buhara)', en: 'Iran (Bukhara)' },
    field: { tr: 'Tıp · Fizyoloji · Doğa bilimi', en: 'Medicine · Physiology · Natural science' },
    bio: {
      tr: 'Buhara’da doğdu; genç yaşta hekim oldu ve İsfahan ile Hamedan’da çalıştı.',
      en: 'Born in Bukhara; became a physician young and worked in Isfahan and Hamadan.',
    },
    discoveries: [
      { tr: '“El-Kanun fi’t-Tıb” tıp ansiklopedisi.', en: '“The Canon of Medicine” medical encyclopedia.' },
      { tr: 'Bulaşıcı hastalıkların yayılımına dair gözlemler.', en: 'Observations on the spread of contagious disease.' },
      { tr: 'İlaç bilgisi ve klinik denemelerin erken ilkeleri.', en: 'Materia medica and early principles of clinical trials.' },
    ],
    contribution: {
      tr: 'İslam altın çağının en etkili hekimiydi; eserleri Orta Çağ Avrupa üniversitelerinde ders kitabı olarak okutuldu.',
      en: 'The most influential physician of the Islamic Golden Age; his works were university textbooks in medieval Europe.',
    },
    legacy: {
      tr: '“Hekimlerin prensi” olarak anılır; tıbbın felsefe ve doğa bilimiyle bağını kurdu.',
      en: 'Known as the “prince of physicians”; linked medicine to philosophy and natural science.',
    },
  },
  {
    id: 'florence-nightingale',
    name: 'Florence Nightingale',
    years: '1820–1910',
    fieldGroup: 'physiology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Hemşirelik · Sağlık istatistiği', en: 'Nursing · Health statistics' },
    bio: {
      tr: 'Varlıklı bir ailede doğdu; hemşirelik eğitimi aldı ve Kırım Savaşı’nda askeri hastanelerde çalıştı.',
      en: 'Born into a wealthy family; trained as a nurse and served in military hospitals in the Crimean War.',
    },
    discoveries: [
      { tr: 'Hastane hijyeninin ölüm oranlarını düşürdüğünün gösterilmesi.', en: 'Showing hospital hygiene lowers death rates.' },
      { tr: 'Sağlık verilerinin istatistiksel grafiklerle sunulması.', en: 'Presenting health data with statistical diagrams.' },
    ],
    contribution: {
      tr: 'Kırım’da ölümlerin çoğunun bulaşıcı hastalıktan olduğunu verilerle kanıtladı; modern hemşireliği kurdu.',
      en: 'Used data to prove most Crimean deaths were from infection; founded modern nursing.',
    },
    legacy: {
      tr: 'Sağlık hizmetlerinde hijyen, kayıt ve istatistiğin önemini kanıtladı.',
      en: 'Proved the value of hygiene, records, and statistics in health care.',
    },
  },
  {
    id: 'joseph-lister',
    name: 'Joseph Lister',
    years: '1827–1912',
    fieldGroup: 'physiology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Cerrahi · Antisepsi', en: 'Surgery · Antisepsis' },
    bio: {
      tr: 'Londra Üniversitesi’nde tıp okudu; Glasgow ve Edinburgh’da cerrahi dersleri verdi.',
      en: 'Studied medicine at London University; lectured in surgery in Glasgow and Edinburgh.',
    },
    discoveries: [
      { tr: 'Karbolik asitle yara antisepsisi (1867).', en: 'Wound antisepsis with carbolic acid (1867).' },
      { tr: 'Cerrahi alet ve pansuman sterilizasyonu.', en: 'Sterilization of surgical tools and dressings.' },
    ],
    contribution: {
      tr: 'Pasteur’ün mikrop kuramını cerrahiye uygulayarak ameliyat sonrası enfeksiyon ölümlerini büyük ölçüde azalttı.',
      en: 'Applied Pasteur’s germ theory to surgery and greatly reduced postoperative infection deaths.',
    },
    legacy: {
      tr: 'Modern aseptik cerrahinin ve hastane sterilizasyonunun kurucusu sayılır.',
      en: 'Regarded as the founder of modern antiseptic surgery and hospital sterilization.',
    },
  },
  {
    id: 'howard-florey',
    name: 'Howard Florey',
    years: '1898–1968',
    fieldGroup: 'physiology',
    country: { tr: 'Avustralya · İngiltere', en: 'Australia · England' },
    field: { tr: 'Farmakoloji · Antibiyotikler', en: 'Pharmacology · Antibiotics' },
    bio: {
      tr: 'Avustralya’da doğdu; Oxford’da patoloji profesörü olarak penisilinin ilaç olarak üretimini yönetti.',
      en: 'Born in Australia; as an Oxford pathology professor he led the development of penicillin as a drug.',
    },
    discoveries: [
      { tr: 'Penisilinin saflaştırılması ve seri üretimi.', en: 'Purification and mass production of penicillin.' },
      { tr: 'Antibiyotiklerin klinik kullanımı.', en: 'Clinical use of antibiotics.' },
    ],
    contribution: {
      tr: 'Fleming’in gözlemini tıbbi bir tedaviye dönüştürdü; Chain ile birlikte 1945 Nobel Tıp Ödülü’nü paylaştı.',
      en: 'Turned Fleming’s observation into a medical treatment; shared the 1945 Nobel Prize in Medicine with Chain.',
    },
    legacy: {
      tr: 'Penisilinin milyonlarca hayat kurtaran ilaca dönüşmesini sağladı.',
      en: 'Enabled penicillin to become a medicine that saved millions of lives.',
    },
  },
  {
    id: 'elizabeth-blackwell',
    name: 'Elizabeth Blackwell',
    years: '1821–1910',
    fieldGroup: 'physiology',
    country: { tr: 'İngiltere · ABD', en: 'England · United States' },
    field: { tr: 'Tıp · Kadın sağlığı', en: 'Medicine · Women’s health' },
    bio: {
      tr: 'İngiltere’de doğdu, ABD’ye göç etti; tıp fakültesine kabul edilen ilk kadın oldu.',
      en: 'Born in England and emigrated to the US; became the first woman admitted to medical school.',
    },
    discoveries: [
      { tr: 'New York’ta kadın ve çocuk kliniği açılması.', en: 'Opening a women’s and children’s clinic in New York.' },
      { tr: 'Kadınların tıp eğitimine kabulü için mücadele.', en: 'Campaigning for women’s admission to medical education.' },
    ],
    contribution: {
      tr: '1849’da ABD’de tıp diploması alan ilk kadın oldu; hemşirelik ve kadın sağlığı eğitimine öncülük etti.',
      en: 'In 1849 she became the first woman to earn a US medical degree and pioneered health education for women.',
    },
    legacy: {
      tr: 'Kadın hekimlerin önündeki engellerin kaldırılmasında simge isimdir.',
      en: 'A symbol in removing barriers for women physicians.',
    },
  },
  {
    id: 'christiaan-barnard',
    name: 'Christiaan Barnard',
    years: '1922–2001',
    fieldGroup: 'physiology',
    country: { tr: 'Güney Afrika', en: 'South Africa' },
    field: { tr: 'Kalp cerrahisi · Organ nakli', en: 'Cardiac surgery · Organ transplant' },
    bio: {
      tr: 'Güney Afrika’da doğdu; Cape Town’da kalp cerrahisi bölümünü kurdu.',
      en: 'Born in South Africa; established the cardiac surgery unit in Cape Town.',
    },
    discoveries: [
      { tr: 'İlk insan kalbi nakli (3 Aralık 1967).', en: 'First human heart transplant (December 3, 1967).' },
      { tr: 'Organ bağışı ve nakil cerrahisinin geliştirilmesi.', en: 'Advancing organ donation and transplant surgery.' },
    ],
    contribution: {
      tr: 'Ekibi, Denise Darvall’ın kalbini Louis Washkansky’ye nakletti; hasta 18 gün yaşadı, ancak nakil cerrahisinin önünü açtı.',
      en: 'His team transplanted Denise Darvall’s heart into Louis Washkansky; the patient lived 18 days, but it opened transplant surgery.',
    },
    legacy: {
      tr: 'Organ nakli bugün kalp yetmezliğinde standart tedavi seçeneklerinden biridir.',
      en: 'Transplantation is now a standard option for heart failure.',
    },
  },
  {
    id: 'gertrude-elion',
    name: 'Gertrude Elion',
    years: '1918–1999',
    fieldGroup: 'physiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Farmakoloji · İlaç kimyası', en: 'Pharmacology · Medicinal chemistry' },
    bio: {
      tr: 'New York’ta doğdu; kadınlara araştırma kadrosu verilmediği için yıllarca öğretmenlik ve laboratuvar asistanlığı yaptı.',
      en: 'Born in New York; denied research posts as a woman, she worked as a teacher and lab assistant for years.',
    },
    discoveries: [
      { tr: 'Akut lösemi tedavisinde 6-merkaptopürin.', en: '6-mercaptopurine for acute leukemia.' },
      { tr: 'Bağışıklık baskılayıcı azatioprin.', en: 'Immunosuppressant azathioprine.' },
      { tr: 'AIDS tedavisinde AZT’nin geliştirilmesi.', en: 'Development of AZT for AIDS treatment.' },
    ],
    contribution: {
      tr: '1988 Nobel Tıp Ödülü’nü George Hitchings ve James Black ile paylaştı; rasyonel ilaç tasarımının öncüsü oldu.',
      en: 'Shared the 1988 Nobel Prize in Medicine with Hitchings and Black and pioneered rational drug design.',
    },
    legacy: {
      tr: 'Nakil hastalarında organ reddini önleyen ilaçlar ve antiviral tedaviler onun çalışmalarından doğdu.',
      en: 'Drugs preventing transplant rejection and antiviral therapies grew from her work.',
    },
  },
];
