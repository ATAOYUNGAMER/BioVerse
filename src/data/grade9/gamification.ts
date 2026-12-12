import type { Grade9Badge, Grade9OutcomeId, Grade9Quest } from '../../types/grade9';

export interface PrerequisiteGraphNode {
  outcomeId: Grade9OutcomeId;
  shortLabel: string;
  lessonId: string;
  activityId: string;
}

export const PREREQUISITE_GRAPH_NODES: PrerequisiteGraphNode[] = [
  { outcomeId: 'BIY.9.1.1', shortLabel: 'Dönüm Noktaları', lessonId: 'lesson-milestones', activityId: 'act-milestones' },
  { outcomeId: 'BIY.9.1.2', shortLabel: 'Bilimsel Yöntem', lessonId: 'lesson-scientific-method', activityId: 'act-scientific-method' },
  { outcomeId: 'BIY.9.1.4', shortLabel: 'Canlılık & Virüsler', lessonId: 'lesson-living-traits', activityId: 'act-living-virus' },
  { outcomeId: 'BIY.9.1.5', shortLabel: 'İnorganik Bileşikler', lessonId: 'lesson-inorganic', activityId: 'act-molecules-foodtest' },
  { outcomeId: 'BIY.9.1.6', shortLabel: 'Karbonhidrat & Lipit', lessonId: 'lesson-carbs-lipids', activityId: 'act-molecules-foodtest' },
  { outcomeId: 'BIY.9.1.7', shortLabel: 'Protein, DNA & ATP', lessonId: 'lesson-proteins-nucleic', activityId: 'act-molecules-foodtest' },
  { outcomeId: 'BIY.9.1.8', shortLabel: 'Enzim Kinetiği', lessonId: 'lesson-enzymes', activityId: 'act-enzyme-lab' },
  { outcomeId: 'BIY.9.2.1', shortLabel: 'Hücre Organizasyonu', lessonId: 'lesson-cells', activityId: 'act-cells-3d' },
  { outcomeId: 'BIY.9.2.2', shortLabel: 'Zar & Taşınım', lessonId: 'lesson-membrane', activityId: 'act-membrane-3d' },
  { outcomeId: 'BIY.9.2.4', shortLabel: 'Sınıflandırma & 3 Âlem', lessonId: 'lesson-taxonomy', activityId: 'act-taxonomy-domains' },
  { outcomeId: 'BIY.9.2.6', shortLabel: 'Türkiye Biyoçeşitliliği', lessonId: 'lesson-biodiversity', activityId: 'act-turkey-biodiversity' },
];

export const GRADE9_QUESTS: Grade9Quest[] = [
  {
    id: 'quest-first-lesson',
    title: 'İlk Konu Adımı',
    description: 'En az 2 konu anlatımını tamamla.',
    xpReward: 50,
    targetSubSection: 'lessons',
    conditionType: 'lesson-count',
    targetValue: 2,
  },
  {
    id: 'quest-lab-explorer',
    title: '3D Laboratuvar Kâşifi',
    description: 'En az 3 adet 9. sınıf laboratuvar etkinliğini tamamla.',
    xpReward: 75,
    targetSubSection: 'activities-3d',
    conditionType: 'activity-count',
    targetValue: 3,
  },
  {
    id: 'quest-test-starter',
    title: 'Kazanım Testi Ustası',
    description: 'En az 2 çoktan seçmeli test oturumu tamamla.',
    xpReward: 60,
    targetSubSection: 'test',
    conditionType: 'test-count',
    targetValue: 2,
  },
  {
    id: 'quest-written-practice',
    title: 'Yazılı Provası Hazırlığı',
    description: 'En az 1 açık uçlu yazılı sınavını değerlendir.',
    xpReward: 90,
    targetSubSection: 'exam-1-1',
    conditionType: 'written-count',
    targetValue: 1,
  },
];

export const GRADE9_BADGES: Grade9Badge[] = [
  {
    id: 'badge-detective',
    title: 'Bilimsel Yöntem Dedektifi',
    description: 'Dönüm noktaları ve bilimsel süreç etkinliklerini tamamladın.',
    criteriaText: 'Etkinlik 1 ve 2’yi tamamla',
    category: 'detective',
    requiredActivityIds: ['act-milestones', 'act-scientific-method'],
  },
  {
    id: 'badge-molecule',
    title: 'Biyokimya Analisti',
    description: 'Besin ayıraçları ve enzim kinetiği laboratuvarını başarıyla bitirdin.',
    criteriaText: 'Etkinlik 4 ve 5’i tamamla',
    category: 'molecule',
    requiredActivityIds: ['act-molecules-foodtest', 'act-enzyme-lab'],
  },
  {
    id: 'badge-enzyme-master',
    title: 'Enzim Ustası',
    description: 'Enzim kinetiği laboratuvarını başarıyla tamamladın.',
    criteriaText: 'Enzim laboratuvarı etkinliğini tamamla',
    category: 'molecule',
    requiredActivityIds: ['act-enzyme-lab'],
  },
  {
    id: 'badge-cell',
    title: '3D Hücre Mimarı',
    description: '3D hücre ve zar taşınımı laboratuvarlarını tamamladın.',
    criteriaText: 'Etkinlik 6 ve 7’yi tamamla',
    category: 'cell',
    requiredActivityIds: ['act-cells-3d', 'act-membrane-3d'],
  },
  {
    id: 'badge-biodiversity',
    title: 'Anadolu Biyoçeşitlilik Koruyucusu',
    description: 'Sınıflandırma ve Türkiye endemik haritası etkinliklerini tamamladın.',
    criteriaText: 'Etkinlik 8 ve 9’u tamamla',
    category: 'biodiversity',
    requiredActivityIds: ['act-taxonomy-domains', 'act-turkey-biodiversity'],
  },
];
