import type { ScientistEntry } from './scientists';

/** Lesser-known biologists: cancer research, plant physiology, biochemistry, developmental genetics, microbiology, behavior. */
export const MORE_SCIENTISTS_FAMOUS_D: ScientistEntry[] = [
  {
    id: 'katsusaburo-yamagiwa',
    name: 'Katsusaburo Yamagiwa',
    years: '1863–1930',
    fieldGroup: 'physiology',
    country: { tr: 'Japonya', en: 'Japan' },
    field: { tr: 'Patoloji · Deneysel onkoloji', en: 'Pathology · Experimental oncology' },
    bio: {
      tr: 'Tokyo Üniversitesi’nde patoloji profesörüydü; kömür katranının deriye etkilerini tavşanlarda sistemli biçimde inceledi.',
      en: 'A professor of pathology at Tokyo University who systematically studied the effects of coal tar on rabbit skin.',
    },
    discoveries: [
      { tr: 'Kömür katranının tavşanlarda deneysel olarak deri kanserine yol açtığının gösterilmesi (1915, Kōichi Ichikawa ile).', en: 'Showing that coal tar experimentally causes skin cancer in rabbits (1915, with Kōichi Ichikawa).' },
      { tr: 'Kimyasal maddelerin kronik etkiyle kanser oluşturabileceğinin ilk deneysel kanıtı.', en: 'First experimental proof that chemicals can cause cancer through chronic exposure.' },
    ],
    contribution: {
      tr: 'Kanserojen kimyasalların varlığını hayvan deneyleriyle gösterdi; bu çalışma kimyasal karsinojenez araştırmalarının başlangıcı sayılır.',
      en: 'Showed with animal experiments that chemical carcinogens exist; this work is regarded as the start of chemical carcinogenesis research.',
    },
    legacy: {
      tr: 'Kimyasal maddelerin kanser oluşturabildiğini kanıtlayan ilk deneysel çalışmadır; modern toksikoloji ve kanser araştırmalarına temel oldu.',
      en: 'The first experimental work proving that chemicals can cause cancer; it laid a basis for modern toxicology and cancer research.',
    },
  },
  {
    id: 'eunice-newton-foote',
    name: 'Eunice Newton Foote',
    years: '1819–1888',
    fieldGroup: 'ecology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'İklim bilimi · Bilim gazeteciliği', en: 'Climate science · Science communication' },
    bio: {
      tr: 'ABD’de doğdu; bilimsel konulara ilgili bir mucit ve kadın hakları savunucusuydu, kendi yaptığı deney düzeneğiyle yaptığı çalışmalarla tanınır.',
      en: 'Born in the US; an inventor and women’s rights advocate interested in science who conducted her own experiments.',
    },
    discoveries: [
      { tr: 'Karbondioksitin ısıyı havadan daha fazla tuttuğunun deneysel gösterilmesi (1856).', en: 'Experimental demonstration that carbon dioxide holds more heat than ambient air (1856).' },
      { tr: 'Su buharının ısınma etkisi ve yükseklerde ısı tutma üzerine açıklamalar.', en: 'Notes on the warming effect of water vapor and heat retention at higher temperatures.' },
    ],
    contribution: {
      tr: '1856’da yayımlanan kısa makalesinde, karbondioksit oranı arttıkça sıcaklığın yükseldiğini ölçtü ve atmosferdeki CO₂ artışının iklimi değiştirebileceğini öngördü. Çalışması döneminde erkek meslektaşlarının gölgesinde kaldı; sonraki araştırmalar sera etkisinin temelini bu deneylere dayandırır.',
      en: 'In a short 1856 paper she measured that temperature rises as carbon dioxide levels increase and predicted that CO₂ in the atmosphere could change climate. Her work was overshadowed by male colleagues at the time; later research credits these experiments as a basis of the greenhouse effect.',
    },
    legacy: {
      tr: 'Sera etkisini deneysel olarak inceleyen ilk bilim insanlarından biri olarak, iklim biliminin öncüleri arasındadır.',
      en: 'One of the first scientists to study the greenhouse effect experimentally, she is counted among the pioneers of climate science.',
    },
  },
  {
    id: 'martha-coston',
    name: 'Martha Coston',
    years: '1826–1904',
    fieldGroup: 'biochemistry',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Kimyasal sinyal araçları · Uygulamalı kimya', en: 'Chemical signaling · Applied chemistry' },
    bio: {
      tr: 'ABD’de doğdu; genç yaşta dul kaldı ve denizcilikte işaret fişekleri üzerine kendi kendini eğiterek çalışmalar yaptı.',
      en: 'Born in the US; widowed young, she taught herself the chemistry of maritime signal flares.',
    },
    discoveries: [
      { tr: 'Gece ve gündüz kullanılabilen çok renkli işaret fişeği ve sinyal sisteminin geliştirilmesi (1859).', en: 'Development of a multicolored pyrotechnic flare and signaling system for day and night use (1859).' },
      { tr: 'Gemiler arasında kodlu renk sinyalleriyle iletişim yöntemi.', en: 'A method for ships to communicate with coded color signals.' },
    ],
    contribution: {
      tr: 'Farklı kimyasal karışımlarla renk veren fişekler geliştirerek denizde kurtarma ve iletişimde kullanılan sinyal sistemini kurdu; ABD Donanması bu sistemi benimsedi.',
      en: 'Developed flares with different chemical mixtures and built a signaling system used in maritime rescue and communication; the US Navy adopted it.',
    },
    legacy: {
      tr: 'Kimyasal sinyal fişekleri uzun yıllar denizcilikte kullanıldı; uygulamalı kimya alanında kadın mucitlerin erken örneğidir.',
      en: 'Chemical flares stayed in maritime use for many years; she is an early example of a woman inventor in applied chemistry.',
    },
  },
  {
    id: 'alice-ball',
    name: 'Alice Ball',
    years: '1892–1916',
    fieldGroup: 'biochemistry',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Biyokimya · Tıbbi kimya', en: 'Biochemistry · Medicinal chemistry' },
    bio: {
      tr: 'Hawaii’de doğdu; Hawaii Üniversitesi’nden kimya yüksek lisansıyla mezun olan ilk siyah kadın ve üniversitede kimya dersi veren ilk kadındı.',
      en: 'Born in Hawaii; the first Black woman to graduate with a chemistry master’s degree from the University of Hawaii and the first woman to teach chemistry there.',
    },
    discoveries: [
      { tr: 'Lepra (cüzzam) tedavisinde kullanılan yağın enjeksiyonla verilebilen biçime dönüştürülmesi (1915).', en: 'Turning the oil used in leprosy treatment into an injectable form (1915).' },
      { tr: 'Esterleştirme yöntemiyle etkili, enjeksiyonla uygulanabilen lepra ilacı.', en: 'An effective injectable leprosy drug made with an esterification method.' },
    ],
    contribution: {
      tr: 'Chaumulogra yağını kimyasal olarak işleyerek enjeksiyonla verilebilen hâle getirdi; bu yöntem “Ball yöntemi” olarak anıldı ve yıllarca lepra tedavisinde kullanıldı. Çalışması ölümünden sonra bir başka araştırmacı tarafından sahiplenildi; katkısı sonradan yeniden tanındı.',
      en: 'Chemically treated chaulmoogra oil to make it injectable; the process was called the “Ball method” and used in leprosy treatment for years. After her death another researcher claimed the work, and her contribution was later restored.',
    },
    legacy: {
      tr: 'Lepra tedavisindeki buluşu 1940’lara kadar kullanıldı; biyokimyada erken dönem kadın araştırmacıların öncülerindendir.',
      en: 'Her leprosy treatment stayed in use until the 1940s; she is an early pioneer among women researchers in biochemistry.',
    },
  },
  {
    id: 'yellapragada-subbarow',
    name: 'Yellapragada Subbarow',
    years: '1895–1948',
    fieldGroup: 'biochemistry',
    country: { tr: 'Hindistan · ABD', en: 'India · United States' },
    field: { tr: 'Biyokimya · Farmakoloji', en: 'Biochemistry · Pharmacology' },
    bio: {
      tr: 'Hindistan’da doğdu; tıp okuduktan sonra ABD’ye gitti ve Harvard ile Lederle laboratuvarlarında biyokimya araştırmaları yaptı.',
      en: 'Born in India; after medical school he moved to the US and did biochemistry research at Harvard and Lederle Laboratories.',
    },
    discoveries: [
      { tr: 'ATP’nin yapısında bulunan fosfat bileşiklerinin ve enerji aktarımının anlaşılmasına katkı (Fiske ile, 1927–1929).', en: 'Contributions to understanding the phosphate compounds in ATP and energy transfer (with Fiske, 1927–1929).' },
      { tr: 'Folik asidin ve metotreksatın geliştirilmesinde öncü rol.', en: 'Lead role in developing folic acid and methotrexate.' },
      { tr: 'TetraSiklin antibiyotiğinin keşfi (ekibiyle).', en: 'Discovery of the antibiotic tetracycline (with his team).' },
    ],
    contribution: {
      tr: 'Fosfat metabolizması, folik asit ve metotreksat çalışmalarıyla kemoterapinin önünü açtı; lösemi tedavisinde kullanılan ilk ilaçlardan birinin geliştirilmesine katkıda bulundu.',
      en: 'His work on phosphate metabolism, folic acid, and methotrexate opened the way for chemotherapy and helped develop one of the first drugs used in leukemia treatment.',
    },
    legacy: {
      tr: 'Biyokimya ve ilaç araştırmalarında iz bırakan, ancak döneminde yeterince tanınmayan bilim insanlarındandır.',
      en: 'He left a strong mark on biochemistry and drug research, though he was less recognized in his time.',
    },
  },
  {
    id: 'hilde-mangold',
    name: 'Hilde Mangold',
    years: '1898–1924',
    fieldGroup: 'genetics',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Deneysel embriyoloji · Gelişim biyolojisi', en: 'Experimental embryology · Developmental biology' },
    bio: {
      tr: 'Almanya’da doğdu; Frankfurt’ta doktora öğrencisi olarak Hans Spemann’ın laboratuvarında semender embriyoları üzerinde çalıştı.',
      en: 'Born in Germany; as a doctoral student in Frankfurt she worked on salamander embryos in Hans Spemann’s laboratory.',
    },
    discoveries: [
      { tr: 'Embriyonik “organizatör” bölgesinin keşfi (1924, Spemann ile): bir embriyonun dokusunun ikinci bir embriyo gelişimini başlatması.', en: 'Discovery of the embryonic “organizer” region (1924, with Spemann): tissue from one embryo inducing a second embryo to develop.' },
      { tr: 'Embriyolarda hücre kaderinin komşu dokular tarafından yönlendirildiğinin gösterilmesi.', en: 'Showing that cell fate in embryos is directed by neighboring tissues.' },
    ],
    contribution: {
      tr: 'Spemann–Mangold nakil deneyini tasarlayıp yürüterek gelişim biyolojisinde temel bir kavramı ortaya koydu. Aynı yıl trajik biçimde hayatını kaybetti; 1935 Nobel Ödülü yalnızca Spemann’a verildi, ancak deney çoğu kaynakta onun adıyla anılır.',
      en: 'Designed and carried out the Spemann–Mangold transplant experiment that established a core concept in developmental biology. She died tragically the same year; the 1935 Nobel Prize went only to Spemann, but the experiment is widely named after her too.',
    },
    legacy: {
      tr: 'Organizatör kavramı kök hücre ve doku yenilenmesi araştırmalarının temelidir; ölümünden sonra katkısı yeniden görünür oldu.',
      en: 'The organizer concept is a basis of stem-cell and tissue-regeneration research; her role became visible again after her death.',
    },
  },
  {
    id: 'esther-lederberg',
    name: 'Esther Lederberg',
    years: '1922–2006',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Mikrobiyal genetik · Bakteriyofaj genetiği', en: 'Microbial genetics · Bacteriophage genetics' },
    bio: {
      tr: 'ABD’de doğdu; Stanford Üniversitesi’nde bakteriyel genetik ve faj laboratuvarını yönetti, Escherichia coli ve fajlar üzerine çalıştı.',
      en: 'Born in the US; she directed the bacterial genetics and phage laboratory at Stanford University and worked on Escherichia coli and phages.',
    },
    discoveries: [
      { tr: 'Faj lambda’nın (bakteriyofaj) lizogeni ve transdüksiyon mekanizmasının açıklanması (1951–1953).', en: 'Elucidation of lysogeny and transduction in phage lambda (1951–1953).' },
      { tr: 'Bakterilerde F (fertilite) faktörü ve konjugasyonun anlaşılmasına katkı.', en: 'Contributions to understanding the F (fertility) factor and conjugation in bacteria.' },
      { tr: '“Faj damgalama” (phage typing) yönteminin geliştirilmesi.', en: 'Development of phage typing.' },
    ],
    contribution: {
      tr: 'Kocası Joshua Lederberg’in 1958 Nobel Ödülü’nü almasında büyük pay sahibi olan deneysel çalışmaları yürüttü; birçok laboratuvar tekniğini geliştirdi ve Stanford’daki faj koleksiyonunu kurdu.',
      en: 'Carried out experimental work that was central to her husband Joshua Lederberg’s 1958 Nobel Prize; she developed many lab techniques and built the Stanford phage collection.',
    },
    legacy: {
      tr: 'Mikrobiyal genetiğin temel isimlerindendir; Nobel Ödülü’ndeki emeği çoğu zaman yeterince anılmaz, ancak alana katkısı bugün daha çok kabul edilir.',
      en: 'A key figure in microbial genetics; her role in the Nobel-winning work is often under-recognized, though it is now more widely acknowledged.',
    },
  },
  {
    id: 'charles-henry-turner',
    name: 'Charles Henry Turner',
    years: '1867–1923',
    fieldGroup: 'neuroscience',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Karşılaştırmalı psikoloji · Böcek davranışı', en: 'Comparative psychology · Insect behavior' },
    bio: {
      tr: 'ABD’de doğdu; Chicago Üniversitesi’nde zooloji alanında doktora yapan ilk siyah bilim insanlarından biriydi ve Sumner Lisesi’nde öğretmenlik yaptı.',
      en: 'Born in the US; one of the first Black scientists to earn a zoology doctorate at the University of Chicago, and a teacher at Sumner High School.',
    },
    discoveries: [
      { tr: 'Arıların renk görme ve öğrenme yeteneğinin deneylerle gösterilmesi (yeni bir bulmaca kutusu / maze tasarımıyla).', en: 'Experimental demonstration of color vision and learning in bees (with a new maze-box design).' },
      { tr: 'Böceklerin yön bulma ve karmaşık davranışlarının ilk nicel çalışmaları.', en: 'Early quantitative studies of insect orientation and complex behavior.' },
    ],
    contribution: {
      tr: 'Böcek davranışını kontrollü deneylerle inceleyen ilk araştırmacılardan biriydi; “Turner’ın bulmaca kutusu” (Turner’s maze box) gibi araçlarla davranışsal öğrenmeyi ölçtü. Döneminde ırk ayrımcılığı nedeniyle araştırma olanakları kısıtlıydı.',
      en: 'One of the first researchers to study insect behavior with controlled experiments; he measured behavioral learning with devices such as “Turner’s maze box”. Racism limited his research opportunities in his time.',
    },
    legacy: {
      tr: 'Etoloji ve karşılaştırmalı psikolojide öncü kabul edilir; böcek davranışı üzerine çalışmaları hâlâ alıntılanır.',
      en: 'Regarded as a pioneer in ethology and comparative psychology; his insect behavior work is still cited.',
    },
  },
  {
    id: 'martha-chase',
    name: 'Martha Chase',
    years: '1927–2003',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler biyoloji · Bakteriyofaj genetiği', en: 'Molecular biology · Bacteriophage genetics' },
    bio: {
      tr: 'ABD’de doğdu; Cold Spring Harbor Laboratuvarı’nda Alfred Hershey ile birlikte bakteriyofajlarla çalıştı.',
      en: 'Born in the US; she worked with Alfred Hershey on bacteriophages at Cold Spring Harbor Laboratory.',
    },
    discoveries: [
      { tr: 'Hershey–Chase deneyi (1952): fajların bakteriye DNA’sını aktardığının, protein kılıfının dışarıda kaldığının gösterilmesi.', en: 'The Hershey–Chase experiment (1952): showing that phages inject DNA into bacteria while the protein coat stays outside.' },
      { tr: 'DNA’nın genetik madde olduğuna dair güçlü kanıt.', en: 'Strong evidence that DNA is the genetic material.' },
    ],
    contribution: {
      tr: 'Hershey–Chase deneyini birlikte yürüttüler; Blender Deneyi (Waring blender) ile faj proteinlerini bakteriden ayırarak DNA’nın kalıtımı taşıdığını gösterdiler. Hershey 1969 Nobel Ödülü’nü alırken Chase kapsam dışında kaldı; ancak deney onun adıyla da anılır.',
      en: 'They carried out the Hershey–Chase experiment together; using a Waring blender to separate phage proteins from bacteria, they showed that DNA carries heredity. Hershey received the 1969 Nobel Prize while Chase was left out, but the experiment is named after her too.',
    },
    legacy: {
      tr: 'DNA’nın kalıtsal madde olduğunu kesinleştiren deneyin ortak yazarıdır; moleküler biyolojinin dönüm noktalarından biridir.',
      en: 'Co-author of the experiment that confirmed DNA as the hereditary material; a turning point of molecular biology.',
    },
  },
];
