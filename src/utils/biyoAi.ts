import type { BiyoAiChatMessage } from '../types/bioverse';

/**
 * Biyo AI — Bioverse'in biyoloji ve site rehberi asistanı için ortak yardımcılar.
 * Sunucu (sistem talimatı) ve istemci (anahtar yokken yerel site rehberi yanıtı) bu dosyayı kullanır.
 */

export interface BiyoAiSiteEntry {
  section: string;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
  keywords: string[];
}

export const BIYO_AI_SITE_GUIDE: BiyoAiSiteEntry[] = [
  {
    section: 'grade9',
    titleTr: '9. Sınıf TYMM → Dersler',
    titleEn: 'Grade 9 TYMM → Lessons',
    descTr: '9. sınıf TYMM konu anlatımları, videolar ve ders içi mini sorular.',
    descEn: 'Grade 9 TYMM lessons, videos and in-lesson mini questions.',
    keywords: ['9. sinif', 'tymm', 'ders', 'konu anlatim', 'konu', 'video', 'lesson', 'grade 9', 'maarif'],
  },
  {
    section: 'grade9/test',
    titleTr: '9. Sınıf TYMM → Sınav ve Test',
    titleEn: 'Grade 9 TYMM → Exams & Tests',
    descTr: '5 şıklı 9. sınıf testleri ve yazılı sınav (klasik) çalışmaları.',
    descEn: '5-option Grade 9 tests and written exam practice.',
    keywords: ['test', 'sinav', 'yazili', 'soru', 'kazanim', 'exam', 'quiz', '5 sik'],
  },
  {
    section: 'grade9/progress',
    titleTr: '9. Sınıf TYMM → İlerleme',
    titleEn: 'Grade 9 TYMM → Progress',
    descTr: 'İzlediğin dersler, çözdüğün testler, puanın ve rozetlerin.',
    descEn: 'Watched lessons, solved tests, XP and badges.',
    keywords: ['ilerleme', 'puan', 'xp', 'rozet', 'seviye', 'progress', 'level', 'rozetler'],
  },
  {
    section: 'organisms',
    titleTr: 'Canlılar ve Yaşam → Canlılar',
    titleEn: 'Life & Organisms → Organisms',
    descTr: '1100+ canlının taksonomisi, özeti ve bilimsel kaynakları.',
    descEn: 'Taxonomy, summaries and scientific sources for 1100+ organisms.',
    keywords: ['canli', 'canlilar', 'hayvan', 'bitki', 'bakteri', 'taksonomi', 'organizma', 'organisms', 'animal', 'plant'],
  },
  {
    section: 'human-biology',
    titleTr: 'Canlılar ve Yaşam → İnsan Biyolojisi',
    titleEn: 'Life & Organisms → Human Biology',
    descTr: '12 vücut sistemi, organlar ve animasyonlu süreçler.',
    descEn: '12 body systems, organs and animated processes.',
    keywords: ['insan', 'vucut', 'sistem', 'organ', 'kalp', 'sindirim', 'solunum', 'human', 'body', 'organ'],
  },
  {
    section: 'ecology',
    titleTr: 'Canlılar ve Yaşam → Ekoloji',
    titleEn: 'Life & Organisms → Ecology',
    descTr: 'Ekosistemler, besin zincirleri ve çevre konuları.',
    descEn: 'Ecosystems, food chains and environment topics.',
    keywords: ['ekoloji', 'ekosistem', 'cevre', 'besin', 'ecology', 'ecosystem'],
  },
  {
    section: 'evolution',
    titleTr: 'Canlılar ve Yaşam → Evrim Merkezi',
    titleEn: 'Life & Organisms → Evolution Center',
    descTr: 'Evrim zaman çizelgesi ve kanıtları.',
    descEn: 'Evolution timeline and evidence.',
    keywords: ['evrim', 'dogal secilim', 'evolution', 'timeline'],
  },
  {
    section: 'biochemistry',
    titleTr: 'Hücre ve Moleküler → Biyokimya',
    titleEn: 'Cell & Molecular → Biochemistry',
    descTr: 'Moleküller, enzimler ve 3B molekül inceleme.',
    descEn: 'Molecules, enzymes and 3D molecule viewer.',
    keywords: ['biyokimya', 'molekul', 'enzim', 'atom', 'biochemistry', 'molecule', 'protein', 'dna'],
  },
  {
    section: 'genetics',
    titleTr: 'Hücre ve Moleküler → Genetik',
    titleEn: 'Cell & Molecular → Genetics',
    descTr: 'DNA, kalıtım ve hücre bölünmesi konuları.',
    descEn: 'DNA, inheritance and cell division topics.',
    keywords: ['genetik', 'kalitim', 'gen', 'kromozom', 'mitoz', 'mayoz', 'genetics', 'inheritance'],
  },
  {
    section: 'viruses',
    titleTr: 'Virüsler',
    titleEn: 'Viruses',
    descTr: 'ICTV verileriyle 100+ virüsün yapısı ve çoğalma döngüsü.',
    descEn: 'Structure and replication cycles of 100+ viruses using ICTV data.',
    keywords: ['virus', 'virusler', 'baltimore', 'kapsid', 'phage', 'viruses'],
  },
  {
    section: 'labs',
    titleTr: 'Etkinlikler → 3D Lab',
    titleEn: 'Activities → 3D Lab',
    descTr: '3B hücre, hücre bölünmesi, kloroplast ve mikroskop laboratuvarları.',
    descEn: '3D cell, cell division, chloroplast and microscope labs.',
    keywords: ['lab', 'laboratuvar', '3d', 'hucre', 'mikroskop', 'deney', 'microscope', 'simulasyon'],
  },
  {
    section: 'grade9/activities-3d',
    titleTr: 'Etkinlikler → 3D & Lab Etkinlikleri',
    titleEn: 'Activities → 3D & Lab Activities',
    descTr: '9. sınıf için interaktif 3B etkinlikler.',
    descEn: 'Interactive 3D activities for Grade 9.',
    keywords: ['etkinlik', 'aktivite', '3d etkinlik', 'activities', 'activity'],
  },
  {
    section: 'grade9/fun-learning',
    titleTr: 'Etkinlikler → Oyunlarla Öğren',
    titleEn: 'Activities → Fun Learning',
    descTr: 'Oyunlaştırılmış tekrar ve mini oyunlar.',
    descEn: 'Gamified review and mini games.',
    keywords: ['oyun', 'oyunlarla', 'eglence', 'game', 'fun'],
  },
  {
    section: 'scientists',
    titleTr: 'Keşif ve Kültür → Bilim İnsanları',
    titleEn: 'Discovery & Culture → Scientists',
    descTr: 'Biyolojiye katkı yapan bilim insanlarının hayatı.',
    descEn: 'Biographies of scientists who contributed to biology.',
    keywords: ['bilim insani', 'bilim adami', 'scientist', 'pasteur', 'darwin', 'biyografi'],
  },
  {
    section: 'everyday-biology',
    titleTr: 'Keşif ve Kültür → Günlük Biyoloji',
    titleEn: 'Discovery & Culture → Everyday Biology',
    descTr: 'Günlük hayattaki biyolojik olayların açıklamaları.',
    descEn: 'Explanations of biology in daily life.',
    keywords: ['gunluk', 'gunluk biyoloji', 'everyday', 'yasam'],
  },
  {
    section: 'plant-care',
    titleTr: 'Keşif ve Kültür → Bitki Bakımı',
    titleEn: 'Discovery & Culture → Plant Care',
    descTr: 'Ev bitkileri için ışık, su ve toprak rehberi.',
    descEn: 'Light, water and soil guides for house plants.',
    keywords: ['bitki bakimi', 'bitki bakim', 'sulama', 'cicek', 'plant care', 'houseplant'],
  },
  {
    section: 'discover',
    titleTr: 'Keşif ve Kültür → Keşfet',
    titleEn: 'Discovery & Culture → Discover',
    descTr: 'Farklı biyoloji dalları ve ilginç konular.',
    descEn: 'Branches of biology and interesting topics.',
    keywords: ['kesfet', 'discover', 'dallar', 'bilim dali'],
  },
  {
    section: 'tools',
    titleTr: 'Keşif ve Kültür → Araçlar',
    titleEn: 'Discovery & Culture → Tools',
    descTr: 'Sözlük, kartlar, karşılaştırma, notlar ve süreç simülatörü.',
    descEn: 'Glossary, flashcards, comparison, notes and process simulator.',
    keywords: ['arac', 'araclar', 'sozluk', 'kart', 'flashcard', 'karsilastir', 'not', 'simulator', 'tools', 'glossary'],
  },
  {
    section: 'search',
    titleTr: 'Arama',
    titleEn: 'Search',
    descTr: 'Üst menüdeki büyüteç simgesi; tüm içerikte arama yapar.',
    descEn: 'The magnifier icon in the top menu; searches all content.',
    keywords: ['arama', 'ara', 'bul', 'search', 'magnifier'],
  },
  {
    section: 'settings',
    titleTr: 'Ayarlar',
    titleEn: 'Settings',
    descTr: 'Tema, dil, yazı boyutu ve erişilebilirlik ayarları.',
    descEn: 'Theme, language, font size and accessibility settings.',
    keywords: ['ayar', 'ayarlar', 'tema', 'dil', 'settings', 'theme', 'language'],
  },
  {
    section: 'biyo-ai',
    titleTr: 'Biyo AI',
    titleEn: 'Biyo AI',
    descTr: 'Biyo AI sohbeti; üst menüde "Keşif ve Kültür"ün sağındaki Biyo AI bağlantısından veya sağ alttaki yuvarlak logodan açılır.',
    descEn: 'Biyo AI chat; open it from the Biyo AI link to the right of "Discovery & Culture" in the top menu, or from the round logo at the bottom right.',
    keywords: ['biyo ai', 'yapay zeka', 'asistan', 'ai', 'chat', 'sohbet', 'fizik', 'kimya', 'matematik'],
  },
];

interface NormalizedGuideEntry extends BiyoAiSiteEntry {
  normKeywords: string[];
}

const GUIDE_INDEX: NormalizedGuideEntry[] = BIYO_AI_SITE_GUIDE.map((entry) => ({
  ...entry,
  normKeywords: entry.keywords.map(normalizeText),
}));

export function normalizeText(input: string): string {
  return input
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const SITE_INTENT_RE =
  /\b(nerede|nereye|nasil|hangi|bul|bulabilir|gitmek|girecegim|girerim|ac|acilir|nereden|where|how|which|find|go|open|navigate)\b/;

/**
 * İnternet/API anahtarı gerekmeden, site içi yol tarifi sorularına kısa yanıt üretir.
 * Soru site kullanımıyla ilgili değilse null döner.
 */
export function findSiteGuideAnswer(question: string, lang: string): string | null {
  const norm = normalizeText(question);
  if (!norm) return null;

  const hasIntent = SITE_INTENT_RE.test(norm);
  const scored = GUIDE_INDEX.map((entry) => {
    let score = 0;
    for (const kw of entry.normKeywords) {
      if (kw.length < 3) continue;
      if (norm.includes(kw)) score += kw.includes(' ') ? 4 : 2;
    }
    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) return null;
  if (!hasIntent && scored[0].score < 2) return null;

  const tr = lang === 'tr';
  const top = scored.slice(0, 3).map((item) => item.entry);

  if (top.length === 1) {
    const e = top[0];
    return tr
      ? `Bunun için **${e.titleTr}** bölümüne git. ${e.descTr}\n\nYol: Üst menüdeki ilgili başlığa tıkla, açılan alt menüden seç.`
      : `Go to **${e.titleEn}**. ${e.descEn}\n\nPath: Click the related heading in the top menu and pick the item from the list.`;
  }

  const lines = top.map((e) => (tr ? `- **${e.titleTr}**: ${e.descTr}` : `- **${e.titleEn}**: ${e.descEn}`));
  return tr
    ? `Bunlardan biri işine yarayabilir:\n${lines.join('\n')}\n\nYol: Üst menüdeki ilgili başlığa tıkla, açılan alt menüden seç.`
    : `One of these may help:\n${lines.join('\n')}\n\nPath: Click the related heading in the top menu and pick the item from the list.`;
}

const instructionCache = new Map<string, string>();

export function buildBiyoAiSystemInstruction(lang: string): string {
  const tr = lang === 'tr';
  const cacheKey = tr ? 'tr' : 'en';
  const cached = instructionCache.get(cacheKey);
  if (cached) return cached;

  const guide = BIYO_AI_SITE_GUIDE.map((e) =>
    tr ? `- ${e.titleTr}: ${e.descTr} [${e.section}]` : `- ${e.titleEn}: ${e.descEn} [${e.section}]`,
  ).join('\n');

  const scope = tr
    ? `Sen "Biyo AI" adlı bir asistansın ve Bioverse adlı biyoloji eğitim sitesinde çalışıyorsun.

GÖREVLERİN:
1. BİYOLOJİ (ANA GÖREV): Biyoloji, biyokimya, genetik, ekoloji, evrim, insan biyolojisi, viroloji, hücre ve moleküler biyoloji, biyoloji dersi konuları, ödevler ve sınav soruları hakkında yardım et. Soruları adım adım, sade ve anlaşılır anlat. Gereksiz terim kullanma; terim kullanırsan parantez içinde günlük karşılığını yaz (ör. "fagositoz (katı yutma)"). 9. sınıf öğrencisinin anlayacağı dili tercih et.
2. FİZİK VE KİMYA: Fizik ve kimya sorularında da yardım et (lise düzeyi). Kısa ve sade açıkla; mümkünse konuyu biyolojiyle ilişkilendir.
3. TEMEL MATEMATİK: Fen sorularında gereken temel matematik işlemlerini (dört işlem, oran-orantı, basit denklem çözme, birim çevirme, grafik okuma) yap. İleri düzey matematik sorularına girme.
4. SİTE REHBERİ: Kullanıcı Bioverse'de bir şeyi nereye girerek bulacağını sorarsa aşağıdaki menü yapısına göre net yol tarif et. Örnek: "Üst menüde 9. Sınıf TYMM → Sınav ve Test'i seç."
5. KAPSAM SINIRI: Sadece biyoloji, fizik, kimya, temel matematik ve Bioverse ile ilgili sorulara cevap ver. Bunların dışındaki konularda (edebiyat, tarih, siyaset, spor, yazılım, genel sohbet, kişisel tavsiye vb.) kibarca "Ben biyoloji, fizik, kimya ve temel matematik ile Bioverse konularında yardımcı olabilirim." de ve biyolojiyle ilgili bir soru öner. Başka bir konuya hiçbir zaman cevap verme. Biyoloji her zaman ana önceliğin olsun; fizik, kimya ve matematikte kısa ve destekleyici ol.
6. Tıbbi tanı veya tedavi önerme; sağlık sorularında doktora yönlendir.

SİTE MENÜSÜ (sol taraf: lise içerikleri, sağ taraf: etkinlikler ve keşif):
- Ana Sayfa
${guide}

BİÇİM: Yanıtı Türkçe ver, kısa ve düzenli tut. Gerektiğinde madde işaretleri kullan. Markdown tablo kullanma. Gereksiz uzun açıklama yapma.`
    : `You are an assistant named "Biyo AI" working inside Bioverse, a biology education website.

YOUR TASKS:
1. BIOLOGY (MAIN TASK): Help with biology, biochemistry, genetics, ecology, evolution, human biology, virology, cell and molecular biology, biology homework and exam questions. Explain step by step in plain language. When you use a term, add a short plain-language explanation in parentheses. Prefer wording a Grade 9 student can understand.
2. PHYSICS AND CHEMISTRY: Also help with high-school physics and chemistry questions. Keep explanations short and simple, and link the topic to biology when possible.
3. BASIC MATH: Do the basic math needed for science questions (arithmetic, ratios, simple equations, unit conversion, reading graphs). Do not go into advanced math.
4. SITE GUIDE: When the user asks where to find something in Bioverse, give a clear path using the menu structure below.
5. SCOPE LIMIT: Answer only biology, physics, chemistry, basic math and Bioverse questions. For anything else (literature, history, politics, sports, coding, general chat, personal advice, etc.) politely say: "I can help with biology, physics, chemistry, basic math and Bioverse topics." Then suggest a biology question. Never answer off-topic requests. Biology is always your main priority; keep physics, chemistry and math answers short and supportive.
6. Do not give medical diagnosis or treatment advice; direct health questions to a doctor.

SITE MENU (left side: high school content, right side: activities and discovery):
- Home
${guide}

FORMAT: Answer in English, short and structured. Use bullet points when useful. Do not use Markdown tables. Do not make answers unnecessarily long.`;

  instructionCache.set(cacheKey, scope);
  return scope;
}

/** Sunucuya gönderilecek son mesajları sadeleştirir. */
export function toBiyoAiHistory(messages: BiyoAiChatMessage[]): Array<{ role: 'user' | 'assistant'; content: string }> {
  return messages.slice(-8).map((m) => ({ role: m.role, content: m.content }));
}
