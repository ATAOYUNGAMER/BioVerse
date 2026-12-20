import type { ScientistEntry } from './scientists';

/** Biology profiles (physiology and biochemistry) added to the Scientists center. */
export const MORE_SCIENTISTS_H: ScientistEntry[] = [
  {
    id: 'walter-cannon',
    name: 'Walter B. Cannon',
    years: '1871–1945',
    fieldGroup: 'physiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Fizyoloji · Homeostaz', en: 'Physiology · Homeostasis' },
    bio: {
      tr: 'Wisconsin’de doğdu; Harvard Tıp Fakültesi’nde fizyoloji dersleri verdi.',
      en: 'Born in Wisconsin; taught physiology at Harvard Medical School.',
    },
    discoveries: [
      { tr: '“Homeostaz” kavramı (1926).', en: 'The concept of “homeostasis” (1926).' },
      { tr: '“Savaş ya da kaç” yanıtının açıklanması.', en: 'Explaining the “fight or flight” response.' },
      { tr: 'Vücut sıvılarının sabitliği üzerine deneysel çalışmalar.', en: 'Experiments on constancy of body fluids.' },
    ],
    contribution: {
      tr: '“Body Changes in Pain, Hunger, Fear and Rage” (1915) ile stresin fizyolojik temellerini attı.',
      en: '“Bodily Changes in Pain, Hunger, Fear and Rage” (1915) laid the physiological basis of stress.',
    },
    legacy: {
      tr: 'Homeostaz kavramı bugünkü fizyolojinin merkezinde yer alır.',
      en: 'Homeostasis sits at the center of modern physiology.',
    },
  },
  {
    id: 'hans-selye',
    name: 'Hans Selye',
    years: '1907–1982',
    fieldGroup: 'physiology',
    country: { tr: 'Macaristan · Kanada', en: 'Hungary · Canada' },
    field: { tr: 'Endokrinoloji · Stres fizyolojisi', en: 'Endocrinology · Stress physiology' },
    bio: {
      tr: 'Viyana’da doğdu; Montreal’de McGill ve McGill sonrası üniversitelerde endokrinoloji çalıştı.',
      en: 'Born in Vienna; studied endocrinology in Montreal at McGill and its successor universities.',
    },
    discoveries: [
      { tr: 'Genel uyum sendromu ve stres kavramı.', en: 'General adaptation syndrome and the concept of stress.' },
      { tr: 'Böbrek üstü bezi hormonlarının strese yanıtı.', en: 'Adrenal hormone response to stress.' },
      { tr: '“X sendromu” (metabolik sendrom) öncüsü.', en: 'Early description of “syndrome X” (metabolic syndrome).' },
    ],
    contribution: {
      tr: '“Stres” terimini tıp alanına kazandırdı ve organizmanın sürekli zorlanmaya verdiği yanıtı tanımladı.',
      en: 'Introduced the term “stress” to medicine and described how the body responds to constant demand.',
    },
    legacy: {
      tr: 'Stres ve bağışıklık çalışmaları onun kuramı üzerine kuruludur.',
      en: 'Stress and immunity research builds on his theory.',
    },
  },
  {
    id: 'willem-einthoven',
    name: 'Willem Einthoven',
    years: '1860–1927',
    fieldGroup: 'physiology',
    country: { tr: 'Hollanda', en: 'Netherlands' },
    field: { tr: 'Fizyoloji · Kalp elektrofizyolojisi', en: 'Physiology · Cardiac electrophysiology' },
    bio: {
      tr: 'Java’da doğdu; Leiden Üniversitesi’nde fizyoloji profesörü olarak kalp elektriksel etkinliğini ölçtü.',
      en: 'Born in Java; as a Leiden physiology professor he measured the heart’s electrical activity.',
    },
    discoveries: [
      { tr: 'Elektrokardiyogram (EKG) kaydı (1901–1903).', en: 'Electrocardiogram (ECG) recording (1901–1903).' },
      { tr: 'Einthoven üçgeni ve EKG dalgalarının adlandırılması.', en: 'Einthoven’s triangle and naming ECG waves.' },
    ],
    contribution: {
      tr: '1924 Nobel Tıp Ödülü’nü aldı; kalbin elektriksel sinyallerini okunur hâle getirdi.',
      en: 'Received the 1924 Nobel Prize in Medicine for making heart electrical signals readable.',
    },
    legacy: {
      tr: 'EKG kalp hastalıklarının tanısında en yaygın araçlardan biridir.',
      en: 'The ECG is one of the most common diagnostic tools in heart disease.',
    },
  },
  {
    id: 'alexis-carrel',
    name: 'Alexis Carrel',
    years: '1873–1944',
    fieldGroup: 'physiology',
    country: { tr: 'Fransa · ABD', en: 'France · United States' },
    field: { tr: 'Deneysel cerrahi · Doku kültürü', en: 'Experimental surgery · Tissue culture' },
    bio: {
      tr: 'Fransa’da doğdu; Lyon ve Chicago’da çalıştı, Rockefeller Enstitüsü’nde doku kültürü geliştirdi.',
      en: 'Born in France; worked in Lyon and Chicago and developed tissue culture at the Rockefeller Institute.',
    },
    discoveries: [
      { tr: 'Kan damarlarının dikişi (vasküler anastomoz) yöntemi.', en: 'Vascular anastomosis suturing method.' },
      { tr: 'Doku kültürü ve hücrelerin laboratuvarda yaşatılması.', en: 'Tissue culture and keeping cells alive in the lab.' },
      { tr: 'Perfüzyon pompalarının geliştirilmesi.', en: 'Development of perfusion pumps.' },
    ],
    contribution: {
      tr: '1912 Nobel Tıp Ödülü’nü aldı; damar ve organ nakli cerrahisinin teknik temelini attı.',
      en: 'Received the 1912 Nobel Prize in Medicine for laying the technical base of vascular and organ transplant surgery.',
    },
    legacy: {
      tr: 'Doku kültürü ve organ koruma yöntemleri onun araştırmalarıyla başladı.',
      en: 'Tissue culture and organ preservation methods began with his research.',
    },
  },
  {
    id: 'otto-warburg',
    name: 'Otto Warburg',
    years: '1883–1970',
    fieldGroup: 'biochemistry',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Biyokimya · Hücresel solunum', en: 'Biochemistry · Cellular respiration' },
    bio: {
      tr: 'Freiburg’da doğdu; Berlin’de Kaiser Wilhelm Enstitüsü’nde hücre metabolizmasını inceledi.',
      en: 'Born in Freiburg; studied cell metabolism at the Kaiser Wilhelm Institute in Berlin.',
    },
    discoveries: [
      { tr: 'Demir içeren solunum enzimlerinin (sitokromlar) rolü.', en: 'Role of iron-containing respiratory enzymes (cytochromes).' },
      { tr: 'Kanser hücrelerinin oksijen kullanımına dair “Warburg etkisi”.', en: 'The “Warburg effect” of oxygen use in cancer cells.' },
      { tr: 'Fotosentezde kuantum veriminin ölçülmesi.', en: 'Measuring quantum yield in photosynthesis.' },
    ],
    contribution: {
      tr: '1931 Nobel Tıp Ödülü’nü aldı; hücre solunumunun enzimatik temelini gösterdi.',
      en: 'Received the 1931 Nobel Prize in Medicine and showed the enzymatic basis of cell respiration.',
    },
    legacy: {
      tr: 'Kanser metabolizması araştırmaları Warburg etkisi üzerinden yürür.',
      en: 'Cancer metabolism research runs through the Warburg effect.',
    },
  },
  {
    id: 'gerty-cori',
    name: 'Gerty Cori',
    years: '1896–1957',
    fieldGroup: 'biochemistry',
    country: { tr: 'Çekoslovakya · ABD', en: 'Czechoslovakia · United States' },
    field: { tr: 'Biyokimya · Karbonhidrat metabolizması', en: 'Biochemistry · Carbohydrate metabolism' },
    bio: {
      tr: 'Prag’da doğdu; eşi Carl Cori ile Washington Üniversitesi’nde glikoz metabolizmasını çözdü.',
      en: 'Born in Prague; with her husband Carl Cori she solved glucose metabolism at Washington University.',
    },
    discoveries: [
      { tr: 'Glikojenin kaslarda glikoza yıkılma döngüsü (Cori döngüsü).', en: 'The Cori cycle of glycogen breakdown to glucose.' },
      { tr: 'Glikoz-1-fosfat ve fosforilaz enziminin keşfi.', en: 'Discovery of glucose-1-phosphate and phosphorylase.' },
    ],
    contribution: {
      tr: '1947 Nobel Tıp Ödülü’nü eşiyle paylaşan ilk Amerikalı kadın oldu; karbonhidratların hücredeki yolunu aydınlattı.',
      en: 'Became the first American woman to share a Nobel Prize in Medicine (1947) and clarified carbohydrate pathways in cells.',
    },
    legacy: {
      tr: 'Cori hastalığı ve glikojen depo hastalıkları onun çalışmalarıyla tanımlandı.',
      en: 'Glycogen storage diseases, including Cori disease, were defined by her work.',
    },
  },
  {
    id: 'konrad-bloch',
    name: 'Konrad Bloch',
    years: '1912–2000',
    fieldGroup: 'biochemistry',
    country: { tr: 'Almanya · ABD', en: 'Germany · United States' },
    field: { tr: 'Biyokimya · Kolesterol metabolizması', en: 'Biochemistry · Cholesterol metabolism' },
    bio: {
      tr: 'Almanya’da doğdu, ABD’ye göç etti; Harvard’da biyokimya profesörü olarak çalıştı.',
      en: 'Born in Germany and emigrated to the US; worked as a biochemistry professor at Harvard.',
    },
    discoveries: [
      { tr: 'Kolesterol ve safra asitlerinin biyosentez yolu (1940’lar).', en: 'Biosynthetic pathway of cholesterol and bile acids (1940s).' },
      { tr: 'Asetatın kolesterol yapısına katılması.', en: 'Incorporation of acetate into cholesterol.' },
    ],
    contribution: {
      tr: '1964 Nobel Tıp Ödülü’nü Feodor Lynen ile paylaştı; kolesterol biyosentezinin adımlarını çözdü.',
      en: 'Shared the 1964 Nobel Prize in Medicine with Feodor Lynen and unraveled the steps of cholesterol synthesis.',
    },
    legacy: {
      tr: 'Kolesterol ve yağ metabolizması ilaçları (statinler) bu yol üzerine kuruludur.',
      en: 'Cholesterol and lipid drugs (statins) build on this pathway.',
    },
  },
];
