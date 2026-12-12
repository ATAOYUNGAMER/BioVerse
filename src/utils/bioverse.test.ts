import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeEnzymePhActivity,
  computeEnzymeTempActivity,
  computeLogisticPopulation,
  computePhotosynthesisRate,
} from '../components/labs/ProcessSimulatorLab.tsx';
import { FLASHCARDS, GLOSSARY_TERMS, LEARNING_PATHS } from '../data/domainsAndTools.ts';
import {
  CELL_ARCHITECTURES,
  CHLOROPLAST_PARTS,
  DIVISION_COMPARISON_MATRIX,
  DIVISION_PHASES,
  PHOTOSYNTHESIS_STEPS,
} from '../data/flagshipLabsData.ts';
import { TYMM_CURRICULUM_OUTCOMES } from '../data/grade9/curriculum.ts';
import { GRADE9_BADGES, GRADE9_QUESTS } from '../data/grade9/gamification.ts';
import { GENERAL_REVIEW_PACKAGES } from '../data/grade9/generalReviews.ts';
import { GRADE9_LESSONS } from '../data/grade9/lessons.ts';
import { GRADE9_TEST_POOL } from '../data/grade9/topicTests.ts';
import { ALL_WRITTEN_EXAMS, WRITTEN_EXAMS_BY_SLOT } from '../data/grade9/writtenExams.ts';
import { HUMAN_BODY_SYSTEMS } from '../data/humanSystems.ts';
import { MOLECULES } from '../data/molecules.ts';
import { ORGANISMS, TAXONOMY_TREE } from '../data/organisms.ts';
import { VIRUSES } from '../data/viruses.ts';
import { auditTranslationCoverage } from '../i18n/audit.ts';
import { isSupportedLanguage, WORLD_LANGUAGES } from '../i18n/languages.ts';
import { ALL_UI_KEYS, translateUI, UI_TRANSLATIONS } from '../i18n/translations.ts';
import { contentHashKey, isNonTranslatable } from '../i18n/translationStore.ts';
import {
  computeLevelFromXp,
  computeWrittenExamScore,
  evaluateEarnedBadges,
  evaluateGrade9Test,
  filterGrade9TestPool,
  getQuestProgress,
  selectGrade9TestQuestions,
  validateWrittenExamPaper,
} from './grade9Engine.ts';
import { buildSearchIndex, findTaxonomyPath, normalizeSearchText, searchBioverse } from './searchEngine.ts';
import { buildSourceZipBuffer, crc32 } from './sourceZip.ts';
import { DEFAULT_GRADE9_PROGRESS, DEFAULT_USER_SETTINGS } from './storage.ts';
import {
  collectSpeciesUnderNode,
  countSpeciesInNode,
  findNodeByPathIds,
  getLocalizedHabitatLabel,
  getLocalizedNutritionLabel,
  getLocalizedRankLabel,
  stripParentheticalLatin,
} from './taxonomyHelper.ts';

test('Taxonomy tree resolves full lineage path for Homo sapiens and Halobacterium salinarum', () => {
  const humanTrail = findTaxonomyPath(TAXONOMY_TREE, 'homo-sapiens');
  assert.ok(humanTrail.length >= 4, 'Expected multi-level taxonomic trail for Homo sapiens');
  assert.equal(humanTrail[0].scientificName, 'Eukarya');
  assert.equal(humanTrail[humanTrail.length - 1].organismId, 'homo-sapiens');

  const archaeaTrail = findTaxonomyPath(TAXONOMY_TREE, 'halobacterium-salinarum');
  assert.ok(archaeaTrail.length >= 2);
  assert.equal(archaeaTrail[0].scientificName, 'Archaea');
});

test('Taxonomy helper strips duplicate Latin parentheticals, counts species, and resolves drill-down paths', () => {
  assert.equal(stripParentheticalLatin('Bakteriler (Bacteria)', 'Bacteria'), 'Bakteriler');
  assert.equal(stripParentheticalLatin('İnsan (Homo sapiens)', 'Homo sapiens'), 'İnsan');
  assert.equal(stripParentheticalLatin('Balıklar (Işınsal Yüzgeçliler)', 'Actinopterygii'), 'Balıklar (Işınsal Yüzgeçliler)');

  const totalTreeSpecies = TAXONOMY_TREE.reduce((acc, n) => acc + countSpeciesInNode(n), 0);
  assert.equal(totalTreeSpecies, ORGANISMS.length);

  const mammalia = findNodeByPathIds(TAXONOMY_TREE, [
    'domain-eukarya',
    'kingdom-animalia',
    'phylum-chordata',
    'class-mammalia',
  ]);
  assert.ok(mammalia, 'Should find Mammalia via hierarchical drill-down IDs');
  const mammalSpecies = collectSpeciesUnderNode(mammalia!, ORGANISMS);
  assert.ok(mammalSpecies.some((o) => o.id === 'homo-sapiens'));
  assert.ok(mammalSpecies.some((o) => o.id === 'pan-troglodytes'));

  assert.equal(getLocalizedRankLabel('domain', 'tr'), 'Üst Âlem');
  assert.equal(getLocalizedHabitatLabel('aquatic', 'tr'), 'Sucul');
  assert.equal(getLocalizedNutritionLabel('autotroph', 'tr'), 'Ototrof');
});

test('Verified species and ICTV virus catalog quotas and uniqueness hold across all taxa', () => {
  assert.ok(ORGANISMS.length >= 1100, `Expected >= 1100 organisms, got ${ORGANISMS.length}`);

  const uniqueOrgIds = new Set(ORGANISMS.map((o) => o.id));
  const uniqueOrgSci = new Set(ORGANISMS.map((o) => o.scientificName.toLowerCase()));
  assert.equal(uniqueOrgIds.size, ORGANISMS.length, 'Organism IDs must be unique');
  assert.equal(uniqueOrgSci.size, ORGANISMS.length, 'Organism scientific names must be unique');

  const countBy = (fn: (o: (typeof ORGANISMS)[number]) => boolean) => ORGANISMS.filter(fn).length;
  const bacteria = countBy((o) => o.category === 'bacteria');
  const archaea = countBy((o) => o.category === 'archaea');
  const mammals = countBy((o) => o.taxonomy.class === 'Mammalia');
  const birds = countBy((o) => o.taxonomy.class === 'Aves');
  const reptiles = countBy((o) => o.taxonomy.class === 'Reptilia');
  const amphibians = countBy((o) => o.taxonomy.class === 'Amphibia');
  const fish = countBy((o) => o.taxonomy.class === 'Actinopterygii' || o.taxonomy.class === 'Chondrichthyes');
  const arthropods = countBy((o) => o.taxonomy.phylum === 'Arthropoda');
  const plants = countBy((o) => o.category === 'plant');
  const fungi = countBy((o) => o.category === 'fungus');
  const protists = countBy((o) => o.category === 'protist');

  assert.ok(bacteria >= 100, `Bacteria ${bacteria} < 100`);
  assert.ok(archaea >= 50 && archaea <= 100, `Archaea ${archaea} out of 50..100`);
  assert.ok(mammals >= 100, `Mammals ${mammals} < 100`);
  assert.ok(birds >= 100, `Birds ${birds} < 100`);
  assert.ok(reptiles >= 50 && reptiles <= 100, `Reptiles ${reptiles} out of 50..100`);
  assert.ok(amphibians >= 50, `Amphibians ${amphibians} < 50`);
  assert.ok(fish >= 100, `Fish ${fish} < 100`);
  assert.ok(arthropods >= 100, `Arthropods ${arthropods} < 100`);
  assert.ok(plants >= 100, `Plants ${plants} < 100`);
  assert.ok(fungi >= 100, `Fungi ${fungi} < 100`);
  assert.ok(protists >= 50 && protists <= 100, `Protists ${protists} out of 50..100`);

  assert.ok(VIRUSES.length >= 100, `Expected >= 100 ICTV viruses, got ${VIRUSES.length}`);
  const uniqueVirusIds = new Set(VIRUSES.map((v) => v.id));
  assert.equal(uniqueVirusIds.size, VIRUSES.length, 'Virus IDs must be unique');
  const genomeTypes = new Set(VIRUSES.map((v) => v.genomeType));
  for (const gt of ['dsDNA', 'ssDNA', 'dsRNA', '+ssRNA', '-ssRNA', 'ssRNA-RT', 'dsDNA-RT'] as const) {
    assert.ok(genomeTypes.has(gt), `Missing Baltimore genome group ${gt}`);
  }
});

test('Flagship 3D Laboratories datasets validate prokaryote accuracy, photosynthesis stages, and mitosis/meiosis phases', () => {
  assert.equal(CELL_ARCHITECTURES.length, 13, 'Expected 13 interactive 3D cell architectures');

  const bacteriaCell = CELL_ARCHITECTURES.find((c) => c.id === 'bacteria');
  const archaeaCell = CELL_ARCHITECTURES.find((c) => c.id === 'archaea');
  const animalCell = CELL_ARCHITECTURES.find((c) => c.id === 'animal');
  const plantCell = CELL_ARCHITECTURES.find((c) => c.id === 'plant');

  assert.ok(bacteriaCell && archaeaCell && animalCell && plantCell);
  assert.equal(bacteriaCell.isProkaryote, true);
  assert.equal(bacteriaCell.hasNucleus, false);
  assert.equal(bacteriaCell.organelleIds.includes('nucleus'), false);
  assert.equal(bacteriaCell.organelleIds.includes('nucleoid'), true);

  assert.equal(archaeaCell.isProkaryote, true);
  assert.equal(archaeaCell.hasNucleus, false);
  assert.equal(archaeaCell.organelleIds.includes('nucleus'), false);
  assert.equal(archaeaCell.organelleIds.includes('nucleoid'), true);

  assert.equal(animalCell.hasNucleus, true);
  assert.equal(animalCell.organelleIds.includes('nucleus'), true);
  assert.equal(plantCell.hasNucleus, true);
  assert.equal(plantCell.organelleIds.includes('chloroplast'), true);

  assert.ok(CHLOROPLAST_PARTS.length >= 6);
  assert.ok(PHOTOSYNTHESIS_STEPS.some((s) => s.phaseGroup === 'light'));
  assert.ok(PHOTOSYNTHESIS_STEPS.some((s) => s.phaseGroup === 'calvin'));

  const mitosisCount = DIVISION_PHASES.filter((p) => p.mode === 'mitosis').length;
  const meiosisCount = DIVISION_PHASES.filter((p) => p.mode === 'meiosis1' || p.mode === 'meiosis2').length;
  assert.equal(mitosisCount, 7);
  assert.equal(meiosisCount, 9);
  assert.ok(DIVISION_PHASES.some((p) => p.id === 'mei1-prophase1'));
  assert.ok(DIVISION_COMPARISON_MATRIX.length >= 6);
});

test('Quantitative biological process simulator functions produce accurate curves', () => {
  const optTemp = computeEnzymeTempActivity(37, 37);
  const coldTemp = computeEnzymeTempActivity(10, 37);
  const denaturedTemp = computeEnzymeTempActivity(65, 37);
  assert.equal(optTemp, 100);
  assert.ok(coldTemp > 0 && coldTemp < 50);
  assert.equal(denaturedTemp, 0);

  assert.equal(computeEnzymePhActivity(7.0, 7.0), 100);
  assert.ok(computeEnzymePhActivity(2.0, 7.0) < 10);

  const lowLightPs = computePhotosynthesisRate(50, 420, 25);
  const highLightPs = computePhotosynthesisRate(1200, 420, 25);
  assert.ok(highLightPs > lowLightPs);

  const nEarly = computeLogisticPopulation(0, 20, 0.3, 500);
  const nLate = computeLogisticPopulation(50, 20, 0.3, 500);
  assert.ok(Math.abs(nEarly - 20) < 0.01);
  assert.ok(nLate > 495 && nLate <= 500);
});

test('All 12 human body systems have enriched anatomical organ metadata and valid default settings', () => {
  assert.ok(['light', 'dark', 'system'].includes(DEFAULT_USER_SETTINGS.themeMode));
  assert.equal(DEFAULT_USER_SETTINGS.density, 'comfortable');
  assert.equal(DEFAULT_USER_SETTINGS.fontSize, 'normal');

  for (const sys of HUMAN_BODY_SYSTEMS) {
    assert.ok(sys.organs.length >= 2, `Expected at least 2 organs for ${sys.id}`);
    for (const organ of sys.organs) {
      assert.ok(organ.latinName && organ.latinName.length > 0, `Missing latinName for ${organ.id}`);
      assert.ok(organ.location?.tr, `Missing Turkish location for ${organ.id}`);
      assert.ok(organ.structure?.tr, `Missing Turkish structure for ${organ.id}`);
      assert.ok(organ.systemRelation?.tr, `Missing Turkish systemRelation for ${organ.id}`);
      assert.ok(organ.scientificNote?.tr, `Missing Turkish scientificNote for ${organ.id}`);
    }
  }
});

test('Glossary, learning paths, flashcards, molecules, and Grade 9 TYMM scope meet targets', () => {
  assert.equal(HUMAN_BODY_SYSTEMS.length, 12);
  assert.ok(MOLECULES.length >= 10);
  assert.ok(GLOSSARY_TERMS.length >= 25, `Expected >= 25 glossary terms, got ${GLOSSARY_TERMS.length}`);
  assert.equal(LEARNING_PATHS.length, 5, 'Expected all 5 learning tiers');
  assert.ok(FLASHCARDS.length >= 10);

  assert.equal(TYMM_CURRICULUM_OUTCOMES.length, 14, 'Expected 14 TYMM Grade 9 outcomes (BIY.9.1.1-9.2.6)');
  assert.equal(GRADE9_LESSONS.length, 15, 'Expected 15 interactive Grade 9 lessons');
  assert.equal(GENERAL_REVIEW_PACKAGES.length, 4, 'Expected 4 term exam review packages');
});

test('Search engine normalizes Turkish diacritics and matches fuzzy typos like Halobacterum', () => {
  assert.equal(normalizeSearchText('BiyosferİN Şırları'), 'biyoserin sirlari'.replace('biyoserin', 'biyosferin'));
  const index = buildSearchIndex('tr');

  const fuzzyResults = searchBioverse('Halobacterum', index);
  assert.ok(fuzzyResults.length > 0, 'Should return results for Halobacterum typo');
  assert.equal(fuzzyResults[0].id, 'halobacterium-salinarum');

  const turkishAsciiFold = searchBioverse('dolasim', index);
  assert.ok(
    turkishAsciiFold.some((r) => r.id === 'circulatory'),
    'ASCII folding should match Dolaşım Sistemi'
  );
});

test('Grade 9 TYMM lessons have 10 structured scenes each and zero out-of-curriculum simport/antiport leaks', () => {
  const expectedSceneKinds = [
    'hook',
    'daily-life',
    'core',
    'visual',
    'keywords',
    'connections',
    'mistakes',
    'exam-tips',
    'worked-example',
    'summary',
  ];

  const uniqueLessonIds = new Set(GRADE9_LESSONS.map((l) => l.id));
  assert.equal(uniqueLessonIds.size, 15);

  for (const lesson of GRADE9_LESSONS) {
    assert.equal(lesson.scenes.length, 10, `Lesson ${lesson.id} must have 10 scenes`);
    assert.deepEqual(
      lesson.scenes.map((s) => s.kind),
      expectedSceneKinds,
      `Lesson ${lesson.id} scene order mismatch`,
    );
    assert.ok(lesson.miniChecks.length >= 2, `Lesson ${lesson.id} must have >= 2 mini checks`);

    const blob = JSON.stringify(lesson).toLowerCase();
    assert.equal(blob.includes('simport'), false, `Lesson ${lesson.id} leaked forbidden term simport`);
    assert.equal(blob.includes('antiport'), false, `Lesson ${lesson.id} leaked forbidden term antiport`);
    assert.equal(blob.includes('ikincil aktif'), false, `Lesson ${lesson.id} leaked ikincil aktif tasima`);
  }
});

test('All 12 Grade 9 written exam papers have 20 unique open-ended questions totaling 100 points and zero MCQs', () => {
  assert.equal(ALL_WRITTEN_EXAMS.length, 12);
  for (const slot of ['exam-1-1', 'exam-1-2', 'exam-2-1', 'exam-2-2'] as const) {
    assert.equal(WRITTEN_EXAMS_BY_SLOT[slot].length, 3, `Slot ${slot} must have 3 papers`);
  }

  const allPrompts = new Set<string>();
  const allQuestionIds = new Set<string>();

  for (const paper of ALL_WRITTEN_EXAMS) {
    const check = validateWrittenExamPaper(paper);
    assert.equal(check.questionCount, 20, `${paper.id} must have 20 questions`);
    assert.equal(check.sumPoints, 100, `${paper.id} must sum to 100 points`);
    assert.equal(check.uniquePromptCount, 20, `${paper.id} must have 20 unique prompts`);
    assert.equal(check.hasMultipleChoiceLeak, false, `${paper.id} must not leak multiple-choice items`);

    for (const q of paper.questions) {
      allQuestionIds.add(q.id);
      allPrompts.add(q.prompt.trim().toLowerCase());
      assert.ok(q.modelAnswer.length >= 15);
      assert.ok(q.keyPoints.length >= 2);
      const blob = `${q.prompt} ${q.modelAnswer}`.toLowerCase();
      assert.equal(blob.includes('simport'), false, `Written question ${q.id} leaked simport`);
      assert.equal(blob.includes('antiport'), false, `Written question ${q.id} leaked antiport`);
    }

    const zeroScore = computeWrittenExamScore(paper, {});
    assert.equal(zeroScore.totalScore, 0);
    assert.equal(zeroScore.maxScore, 100);

    const clampedScores: Record<string, number> = {
      [paper.questions[0].id]: 999,
      [paper.questions[1].id]: -5,
    };
    const clamped = computeWrittenExamScore(paper, clampedScores);
    assert.equal(clamped.totalScore, paper.questions[0].points);
    assert.equal(clamped.gradedCount, 2);
  }

  assert.equal(allQuestionIds.size, 240, 'All 240 written exam question IDs must be globally unique');
  assert.equal(allPrompts.size, 240, 'All 240 written exam prompts across all 12 papers must be unique');
});

test('Grade 9 practice test engine enforces unseen-first selection, weak-outcome analysis, and gamification', () => {
  assert.ok(GRADE9_TEST_POOL.length >= 112, `Expected >= 112 test questions, got ${GRADE9_TEST_POOL.length}`);
  const uniqueTestIds = new Set(GRADE9_TEST_POOL.map((q) => q.id));
  assert.equal(uniqueTestIds.size, GRADE9_TEST_POOL.length);

  for (const outcome of TYMM_CURRICULUM_OUTCOMES) {
    const count = filterGrade9TestPool(GRADE9_TEST_POOL, outcome.id, 'mixed').length;
    assert.ok(count >= 8, `Outcome ${outcome.id} has only ${count} test questions (< 8)`);
  }

  const testBlob = JSON.stringify(GRADE9_TEST_POOL).toLowerCase();
  assert.equal(testBlob.includes('simport'), false);
  assert.equal(testBlob.includes('antiport'), false);

  let solvedIds: string[] = [];
  const round1 = selectGrade9TestQuestions({
    pool: GRADE9_TEST_POOL,
    outcomeFilter: 'BIY.9.1.1',
    difficultyFilter: 'mixed',
    requestedSize: 5,
    solvedIds,
    randomFn: () => 0.4,
  });
  assert.equal(round1.questions.length, 5);
  assert.equal(round1.poolExhaustedReset, false);
  solvedIds = round1.questions.map((q) => q.id);

  const round2 = selectGrade9TestQuestions({
    pool: GRADE9_TEST_POOL,
    outcomeFilter: 'BIY.9.1.1',
    difficultyFilter: 'mixed',
    requestedSize: 3,
    solvedIds,
    randomFn: () => 0.4,
  });
  assert.equal(round2.questions.length, 3);
  for (const q of round2.questions) {
    assert.equal(solvedIds.includes(q.id), false, `Question ${q.id} repeated prematurely`);
  }

  const sample = GRADE9_TEST_POOL.slice(0, 4);
  const evalRes = evaluateGrade9Test({
    questions: sample,
    answers: {
      [sample[0].id]: sample[0].correctIndex,
      [sample[1].id]: (sample[1].correctIndex + 1) % 4,
      [sample[2].id]: sample[2].correctIndex,
    },
    outcomeFilter: 'all',
    difficultyFilter: 'mixed',
    durationSeconds: 30,
  });
  assert.equal(evalRes.attempt.correctCount, 2);
  assert.equal(evalRes.attempt.wrongCount, 1);
  assert.equal(evalRes.attempt.blankCount, 1);
  assert.equal(evalRes.attempt.percentage, 50);
  assert.ok(evalRes.attempt.weakOutcomes.includes(sample[1].outcomeId));

  const lvl = computeLevelFromXp(400);
  assert.equal(lvl.level, 3);
  const prog = {
    ...DEFAULT_GRADE9_PROGRESS,
    watchedLessonIds: ['lesson-9-1-1', 'lesson-9-1-2', 'lesson-9-1-3'],
    completedActivityIds: ['act-enzyme-lab'],
  };
  const q0 = getQuestProgress(GRADE9_QUESTS[0], prog);
  assert.equal(q0.completed, true);
  const badges = evaluateEarnedBadges(GRADE9_BADGES, prog);
  assert.equal(badges.find((b) => b.id === 'badge-enzyme-master')?.earned, true);
});

test('Multi-language i18n audit verifies 100% UI key coverage, zero half-translated languages, RTL flags, and localized taxonomy labels', () => {
  const report = auditTranslationCoverage({ de: 120, fr: 95 });
  assert.equal(report.totalLanguages, WORLD_LANGUAGES.length);
  assert.ok(report.totalLanguages >= 14, `Expected >= 14 supported languages, got ${report.totalLanguages}`);
  assert.equal(report.allLanguagesComplete, true, 'Every listed language must have 100% UI key coverage');

  for (const lang of WORLD_LANGUAGES) {
    assert.equal(lang.coverage, 'full', `Half-translated language must not be exposed: ${lang.code}`);
    assert.equal(isSupportedLanguage(lang.code), true);
  }
  assert.equal(isSupportedLanguage('xx'), false);

  const ar = WORLD_LANGUAGES.find((l) => l.code === 'ar');
  const fa = WORLD_LANGUAGES.find((l) => l.code === 'fa');
  const de = WORLD_LANGUAGES.find((l) => l.code === 'de');
  assert.equal(ar?.rtl, true);
  assert.equal(fa?.rtl, true);
  assert.equal(Boolean(de?.rtl), false);

  // Check zero missing UI keys and verify core non-international UI keys are genuinely translated (not English copies)
  const mustBeTranslatedKeys = ['nav.home', 'nav.organisms', 'nav.humanBiology', 'settings.title', 'nav.grade9', 'search.title'] as const;
  for (const entry of report.languages) {
    assert.equal(entry.missingUiKeys.length, 0, `${entry.code} missing UI keys: ${entry.missingUiKeys.join(', ')}`);
    assert.equal(entry.uiCompletionPct, 100, `${entry.code} UI coverage is ${entry.uiCompletionPct}%`);
    assert.equal(entry.translatedUiKeys, ALL_UI_KEYS.length);

    if (entry.code !== 'en') {
      for (const key of mustBeTranslatedKeys) {
        const val = translateUI(entry.code, key);
        const enVal = UI_TRANSLATIONS.en?.[key];
        assert.notEqual(val, enVal, `Key ${key} in ${entry.code} leaked English text "${enVal}"`);
      }
    }

    // Verify native taxonomy helper translations exist across all 14 languages
    const domainLabel = getLocalizedRankLabel('domain', entry.code);
    const habitatLabel = getLocalizedHabitatLabel('aquatic', entry.code);
    const nutritionLabel = getLocalizedNutritionLabel('autotroph', entry.code);
    assert.ok(domainLabel.length > 0);
    assert.ok(habitatLabel.length > 0);
    assert.ok(nutritionLabel.length > 0);
  }

  // Deterministic content hash and non-translatable guard
  assert.equal(contentHashKey('Photosynthesis'), contentHashKey('  Photosynthesis  '));
  assert.notEqual(contentHashKey('Photosynthesis'), contentHashKey('Mitosis'));
  assert.equal(isNonTranslatable('123.45 %'), true);
  assert.equal(isNonTranslatable('→ 2n'), false);
  assert.equal(isNonTranslatable('Escherichia coli'), false);
});

test('Source code ZIP packager builds a valid PKZIP archive excluding secrets and build artifacts', () => {
  assert.equal(crc32(Buffer.from('123456789', 'utf-8')), 0xcbf43926);

  const { buffer, fileCount } = buildSourceZipBuffer(process.cwd());
  assert.ok(fileCount >= 30, `Expected >= 30 project files in source ZIP, got ${fileCount}`);
  assert.equal(buffer.subarray(0, 4).readUInt32LE(0), 0x04034b50, 'ZIP must start with local file header PK\\x03\\x04');
  assert.equal(buffer.subarray(buffer.length - 22, buffer.length - 18).readUInt32LE(0), 0x06054b50, 'ZIP must end with EOCD signature');

  const textView = buffer.toString('latin1');
  assert.ok(textView.includes('bioverse-source/package.json'), 'package.json must be included');
  assert.ok(textView.includes('bioverse-source/src/App.tsx'), 'src/App.tsx must be included');
  assert.ok(textView.includes('bioverse-source/server.ts'), 'server.ts must be included');
  assert.equal(textView.includes('bioverse-source/.env\0'), false);
  assert.equal(textView.includes('node_modules/'), false);
  assert.equal(textView.includes('dist/'), false);
});

