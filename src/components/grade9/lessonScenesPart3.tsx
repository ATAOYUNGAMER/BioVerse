import React from 'react';
import { motion } from 'motion/react';
import type { SceneRenderer } from './lessonScenesPart1';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const StageSvg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 640 240" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
    {children}
  </svg>
);

/* -------------------------------------------------------------------------- */
/*  DERS 11: BİYOÇEŞİTLİLİK VE ENDEMİZM (8 SAHNE)                             */
/* -------------------------------------------------------------------------- */

const BioHook: SceneRenderer = ({ progress, playing }) => {
  const p = clamp01(progress);
  const items = [
    { x: 145, y: 120, label: 'Ekosistem', color: '#84cc16', r: 44 },
    { x: 320, y: 112, label: 'Endemik Tür', color: '#22d3ee', r: 50 },
    { x: 495, y: 120, label: 'Koruma', color: '#34d399', r: 44 },
  ];
  return (
    <StageSvg>
      <path d="M 145 120 Q 232 64 320 112 Q 408 160 495 120" fill="none" stroke="rgba(163,230,53,0.3)" strokeWidth="2.5" strokeDasharray="5 4" />
      {items.map((item, i) => {
        const active = p >= i * 0.25;
        return (
          <g key={item.label} opacity={active ? 1 : 0.25}>
            <motion.circle
              cx={item.x}
              cy={item.y}
              r={item.r}
              fill={`${item.color}1e`}
              stroke={item.color}
              strokeWidth="2.2"
              animate={playing && active ? { scale: [1, 1.05, 1] } : undefined}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.4 }}
            />
            <text x={item.x} y={item.y + 4} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">
              {item.label}
            </text>
          </g>
        );
      })}
      <text x="320" y="212" textAnchor="middle" fill="#bef264" fontSize="11.5" fontWeight="600">
        Türkiye’nin doğa zenginliği · endemik türler · koruma yaklaşımları
      </text>
    </StageSvg>
  );
};

const BioThreeLevels: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const levels = [
    { title: 'Tür Çeşitliliği', sub: 'Farklı türlerin sayısı ve bolluğu', color: '#84cc16', x: 36 },
    { title: 'Genetik Çeşitlilik', sub: 'Tür içi allel ve gen varyasyonu', color: '#22d3ee', x: 228 },
    { title: 'Ekosistem Çeşitliliği', sub: 'Orman, bozkır, sulak alan, deniz', color: '#34d399', x: 420 },
  ];
  return (
    <StageSvg>
      {levels.map((lv, i) => {
        const lit = p >= i * 0.28;
        return (
          <g key={lv.title} opacity={lit ? 1 : 0.25}>
            <rect x={lv.x} y="36" width="184" height="148" rx="14" fill={`${lv.color}18`} stroke={lv.color} strokeWidth={lit ? '2.2' : '1.2'} />
            <circle cx={lv.x + 92} cy="78" r="20" fill={`${lv.color}30`} stroke={lv.color} strokeWidth="1.8" />
            <text x={lv.x + 92} y="83" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
              {i + 1}
            </text>
            <text x={lv.x + 92} y="122" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="700">
              {lv.title}
            </text>
            <text x={lv.x + 92} y="144" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
              {lv.sub}
            </text>
          </g>
        );
      })}
      <text x="320" y="214" textAnchor="middle" fill="#bef264" fontSize="11" fontWeight="600">
        Koruma planları bu üç düzeyi birlikte ele almalıdır
      </text>
    </StageSvg>
  );
};

const BioTurkeyBridge: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const regions = [
    { name: 'Avrupa-Sibirya', x: 112, y: 54, color: '#34d399' },
    { name: 'Akdeniz', x: 112, y: 162, color: '#f59e0b' },
    { name: 'İran-Turan', x: 528, y: 108, color: '#38bdf8' },
  ];
  return (
    <StageSvg>
      {/* Anadolu köprüsü */}
      <rect x="210" y="72" width="220" height="76" rx="22" fill="rgba(132,204,22,0.16)" stroke="#84cc16" strokeWidth="2.4" />
      <text x="320" y="103" textAnchor="middle" fill="#ecfccb" fontSize="14" fontWeight="800">
        TÜRKİYE KÖPRÜSÜ
      </text>
      <text x="320" y="124" textAnchor="middle" fill="#bef264" fontSize="11" fontWeight="600">
        Bitki türlerinin ~1/3’ü ENDEMİK
      </text>
      {regions.map((r, i) => {
        const active = p >= i * 0.22;
        return (
          <g key={r.name} opacity={active ? 1 : 0.25}>
            <line x1={r.x + (r.x < 320 ? 58 : -58)} y1={r.y} x2={r.x < 320 ? 210 : 430} y2={110} stroke={r.color} strokeWidth="2.2" strokeDasharray="4 3" />
            <rect x={r.x - 68} y={r.y - 20} width="136" height="40" rx="10" fill={`${r.color}20`} stroke={r.color} strokeWidth="1.8" />
            <text x={r.x} y={r.y + 4} textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700">
              {r.name}
            </text>
          </g>
        );
      })}
      <g opacity={p > 0.6 ? 1 : 0.25}>
        <rect x="130" y="182" width="380" height="36" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(163,230,53,0.4)" />
        <text x="320" y="204" textAnchor="middle" fill="#e2e8f0" fontSize="11">
          İklim + yükselti + üç tarafı deniz → dar yayılışlı endemik türler
        </text>
      </g>
    </StageSvg>
  );
};

const BioEndemicExamples: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const species = [
    { name: 'Kazdağı Göknarı', tag: 'Endemik Bitki', color: '#34d399', x: 42, y: 34 },
    { name: 'Anadolu Sığla Ağacı', tag: 'Endemik Ağaç', color: '#84cc16', x: 332, y: 34 },
    { name: 'Ankara Çiğdemi', tag: 'Endemik Çiçek', color: '#a78bfa', x: 42, y: 120 },
    { name: 'Van Kedisi · Kelaynak', tag: 'Endemik / Kritik', color: '#fbbf24', x: 332, y: 120 },
  ];
  return (
    <StageSvg>
      {species.map((sp, i) => {
        const show = p >= i * 0.22;
        return (
          <g key={sp.name} opacity={show ? 1 : 0.22}>
            <rect x={sp.x} y={sp.y} width="266" height="68" rx="12" fill={`${sp.color}18`} stroke={sp.color} strokeWidth={show ? '2' : '1.2'} />
            <circle cx={sp.x + 28} cy={sp.y + 34} r="12" fill={`${sp.color}35`} stroke={sp.color} strokeWidth="1.6" />
            <text x={sp.x + 52} y={sp.y + 29} fill="#f8fafc" fontSize="12.5" fontWeight="700">
              {sp.name}
            </text>
            <text x={sp.x + 52} y={sp.y + 49} fill="#cbd5e1" fontSize="10.5">
              {sp.tag}
            </text>
          </g>
        );
      })}
      <text x="320" y="216" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">
        Dar yayılışlı oldukları için habitat kaybına karşı çok duyarlıdırlar
      </text>
    </StageSvg>
  );
};

const BioConservation: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const inSituLit = p >= 0.1;
  const exSituLit = p >= 0.48;
  return (
    <StageSvg>
      <g opacity={inSituLit ? 1 : 0.25}>
        <rect x="34" y="34" width="272" height="156" rx="14" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="2.2" />
        <text x="170" y="64" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="800">
          IN SITU (Yerinde Koruma)
        </text>
        <text x="170" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
          Kendi doğal yaşam alanında koruma
        </text>
        <text x="170" y="124" textAnchor="middle" fill="#a7f3d0" fontSize="11">
          • Milli parklar · Tabiat parkları
        </text>
        <text x="170" y="148" textAnchor="middle" fill="#a7f3d0" fontSize="11">
          • Doğal sit alanları
        </text>
        <text x="170" y="174" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="700">
          Uzun vadede kalıcı çözüm
        </text>
      </g>
      <g opacity={exSituLit ? 1 : 0.25}>
        <rect x="334" y="34" width="272" height="156" rx="14" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="2.2" />
        <text x="470" y="64" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">
          EX SITU (Alan Dışı Koruma)
        </text>
        <text x="470" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
          Doğal yaşam alanı dışında koruma
        </text>
        <text x="470" y="124" textAnchor="middle" fill="#bae6fd" fontSize="11">
          • Tohum gen bankaları
        </text>
        <text x="470" y="148" textAnchor="middle" fill="#bae6fd" fontSize="11">
          • Hayvanat bahçeleri · Üreme merkezleri
        </text>
        <text x="470" y="174" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="700">
          Örnek: Kelaynak üreme merkezi
        </text>
      </g>
    </StageSvg>
  );
};

const BioThreats: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const threats = [
    { label: 'Habitat Kaybı', x: 112, y: 66 },
    { label: 'Kirlilik', x: 320, y: 66 },
    { label: 'İklim Değişikliği', x: 528, y: 66 },
    { label: 'Aşırı Avlanma', x: 210, y: 150 },
    { label: 'Biyokaçakçılık', x: 430, y: 150 },
  ];
  return (
    <StageSvg>
      {threats.map((t, i) => {
        const show = p >= i * 0.17;
        return (
          <g key={t.label} opacity={show ? 1 : 0.22}>
            <rect x={t.x - 86} y={t.y - 26} width="172" height="52" rx="12" fill="rgba(244,63,94,0.16)" stroke="#fb7185" strokeWidth={show ? '2.1' : '1.2'} />
            <text x={t.x} y={t.y + 4} textAnchor="middle" fill="#ffe4e6" fontSize="12" fontWeight="700">
              {t.label}
            </text>
          </g>
        );
      })}
      <text x="320" y="212" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="600">
        Biyokaçakçılık: endemik türlerin izinsiz yurt dışına çıkarılmasıdır
      </text>
    </StageSvg>
  );
};

const BioImportance: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const pillars = [
    { title: 'Ekosistem Hizmetleri', sub: 'Tozlaşma · Su filtrasyonu · Karbon tutma', color: '#34d399', x: 36 },
    { title: 'Dayanıklılık', sub: 'Çevresel şoklara karşı denge', color: '#22d3ee', x: 228 },
    { title: 'Gen Kaynağı', sub: 'Tıp · Tarım · Ekonomi', color: '#a3e635', x: 420 },
  ];
  return (
    <StageSvg>
      {pillars.map((pl, i) => {
        const active = p >= i * 0.28;
        return (
          <g key={pl.title} opacity={active ? 1 : 0.24}>
            <rect x={pl.x} y="44" width="184" height="132" rx="14" fill={`${pl.color}18`} stroke={pl.color} strokeWidth="2.1" />
            <text x={pl.x + 92} y="92" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="800">
              {pl.title}
            </text>
            <text x={pl.x + 92} y="124" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              {pl.sub}
            </text>
          </g>
        );
      })}
      <text x="320" y="210" textAnchor="middle" fill="#bef264" fontSize="11" fontWeight="600">
        Biyoçeşitlilik insan sağlığı ve gıda güvenliğinin teminatıdır
      </text>
    </StageSvg>
  );
};

const BioSummary: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const iucn = ['LC', 'NT', 'VU', 'EN', 'CR', 'EW', 'EX'];
  return (
    <StageSvg>
      <rect x="44" y="30" width="260" height="62" rx="12" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="2" />
      <text x="174" y="57" textAnchor="middle" fill="#6ee7b7" fontSize="12.5" fontWeight="800">
        Milli Park → IN SITU
      </text>
      <text x="174" y="77" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">
        Doğal yaşam alanında yerinde koruma
      </text>

      <rect x="336" y="30" width="260" height="62" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="2" />
      <text x="466" y="57" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="800">
        Tohum Bankası → EX SITU
      </text>
      <text x="466" y="77" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">
        Doğal yaşam alanı dışında koruma
      </text>

      <text x="320" y="122" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">
        IUCN Kırmızı Liste — Risk Artış Sırası →
      </text>
      {iucn.map((code, i) => {
        const lit = p >= i * 0.12;
        const x = 66 + i * 74;
        const hue = i < 2 ? '#34d399' : i < 4 ? '#f59e0b' : '#ef4444';
        return (
          <g key={code} opacity={lit ? 1 : 0.25}>
            <rect x={x} y="138" width="58" height="44" rx="10" fill={`${hue}24`} stroke={hue} strokeWidth="2" />
            <text x={x + 29} y="165" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">
              {code}
            </text>
          </g>
        );
      })}
    </StageSvg>
  );
};

/* -------------------------------------------------------------------------- */
/*  DERS 12: BİLİMSEL ETİK VE BİYOETİK (8 SAHNE)                              */
/* -------------------------------------------------------------------------- */

const EthicsHook: SceneRenderer = ({ progress, playing }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <motion.circle
        cx="320"
        cy="108"
        r="58"
        fill="rgba(244,63,94,0.14)"
        stroke="#fb7185"
        strokeWidth="2.4"
        animate={playing ? { scale: [1, 1.05, 1] } : undefined}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <text x="320" y="104" textAnchor="middle" fill="#fff" fontSize="14.5" fontWeight="800">
        BİLİMSEL ETİK
      </text>
      <text x="320" y="124" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="600">
        & BİYOETİK
      </text>
      <g opacity={p > 0.25 ? 1 : 0.25}>
        <rect x="48" y="84" width="160" height="48" rx="10" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" />
        <text x="128" y="113" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700">
          Güven & Dürüstlük
        </text>
      </g>
      <g opacity={p > 0.5 ? 1 : 0.25}>
        <rect x="432" y="84" width="160" height="48" rx="10" fill="rgba(52,211,153,0.15)" stroke="#34d399" />
        <text x="512" y="113" textAnchor="middle" fill="#d1fae5" fontSize="12" fontWeight="700">
          İnsan & Hayvan Refahı
        </text>
      </g>
    </StageSvg>
  );
};

const EthicsTrust: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="52" y="54" width="210" height="96" rx="14" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" strokeWidth="2.2" />
      <text x="157" y="94" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">
        KANIT
      </text>
      <text x="157" y="118" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
        Gözlem ve deney verisi
      </text>

      <rect x="378" y="54" width="210" height="96" rx="14" fill="rgba(52,211,153,0.15)" stroke="#34d399" strokeWidth="2.2" opacity={p > 0.3 ? 1 : 0.25} />
      <text x="483" y="94" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="800" opacity={p > 0.3 ? 1 : 0.25}>
        DÜRÜSTLÜK
      </text>
      <text x="483" y="118" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" opacity={p > 0.3 ? 1 : 0.25}>
        Sahtecilik varsa bilgi geçersizdir
      </text>

      <text x="320" y="108" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">
        +
      </text>
      <rect x="140" y="172" width="360" height="40" rx="10" fill="rgba(244,63,94,0.16)" stroke="#fb7185" opacity={p > 0.65 ? 1 : 0.25} />
      <text x="320" y="196" textAnchor="middle" fill="#ffe4e6" fontSize="12" fontWeight="700" opacity={p > 0.65 ? 1 : 0.25}>
        Güvenilir Bilimsel Bilgi = Kanıt + Etik Sorumluluk
      </text>
    </StageSvg>
  );
};

const EthicsPrinciples: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const list = [
    'Dürüstlük',
    'Kaynak Gösterme',
    'Veri Bütünlüğü',
    'Bilgilendirilmiş Onam',
    'Hayvan Refahı',
    'Çıkar Çatışması Beyanı',
  ];
  return (
    <StageSvg>
      {list.map((item, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 44 + col * 190;
        const y = 34 + row * 78;
        const lit = p >= i * 0.14;
        return (
          <g key={item} opacity={lit ? 1 : 0.22}>
            <rect x={x} y={y} width="172" height="58" rx="12" fill="rgba(244,63,94,0.15)" stroke="#fb7185" strokeWidth={lit ? '2' : '1.2'} />
            <text x={x + 86} y={y + 33} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">
              {item}
            </text>
          </g>
        );
      })}
      <text x="320" y="210" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="600">
        Gönüllü rıza + çıkar çatışmasının açıklanması zorunludur
      </text>
    </StageSvg>
  );
};

const EthicsPlagiarism: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <g opacity={p >= 0.05 ? 1 : 0.25}>
        <rect x="34" y="38" width="272" height="148" rx="14" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth="2.2" />
        <text x="170" y="68" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800">
          İNTİHAL (Plagiarism)
        </text>
        <text x="170" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11">
          Kaynak göstermeden sunmak
        </text>
        <text x="170" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
          • Birkaç kelime değiştirmek de intihaldir
        </text>
        <text x="170" y="146" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
          • Yazar + erişim tarihi + bağlantı gerekir
        </text>
      </g>
      <g opacity={p >= 0.45 ? 1 : 0.25}>
        <rect x="334" y="38" width="272" height="148" rx="14" fill="rgba(239,68,68,0.16)" stroke="#ef4444" strokeWidth="2.2" />
        <text x="470" y="68" textAnchor="middle" fill="#fca5a5" fontSize="14" fontWeight="800">
          VERİ UYDURMA / DEĞİŞTİRME
        </text>
        <text x="470" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11">
          Sahte veya çarpıtılmış veri üretimi
        </text>
        <text x="470" y="124" textAnchor="middle" fill="#fecaca" fontSize="10.5">
          • Bilimsel kaydı bozar
        </text>
        <text x="470" y="148" textAnchor="middle" fill="#fecaca" fontSize="10.5" fontWeight="700">
          • Makalenin geri çekilmesine yol açar
        </text>
      </g>
    </StageSvg>
  );
};

const EthicsMisleadingGraph: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      {/* Yanıltıcı kesik eksen */}
      <g opacity={p >= 0.1 ? 1 : 0.25}>
        <rect x="38" y="28" width="260" height="162" rx="12" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="2" />
        <text x="168" y="50" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="800">
          YANILTICI (Eksen 98’den Başlar)
        </text>
        <line x1="78" y1="168" x2="268" y2="168" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="78" y1="68" x2="78" y2="168" stroke="#94a3b8" strokeWidth="1.5" />
        <rect x="116" y="138" width="36" height="30" fill="#fb7185" />
        <rect x="192" y="76" width="36" height="92" fill="#f43f5e" />
        <text x="134" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          99
        </text>
        <text x="210" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          101 (Devasa fark!)
        </text>
      </g>

      {/* Şeffaf eksen */}
      <g opacity={p >= 0.5 ? 1 : 0.25}>
        <rect x="342" y="28" width="260" height="162" rx="12" fill="rgba(52,211,153,0.12)" stroke="#34d399" strokeWidth="2" />
        <text x="472" y="50" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="800">
          ŞEFFAF (Eksen 0’dan Başlar)
        </text>
        <line x1="382" y1="168" x2="572" y2="168" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="382" y1="68" x2="382" y2="168" stroke="#94a3b8" strokeWidth="1.5" />
        <rect x="420" y="80" width="36" height="88" fill="#34d399" />
        <rect x="496" y="78" width="36" height="90" fill="#10b981" />
        <text x="438" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          99
        </text>
        <text x="514" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          101 (Gerçek oran)
        </text>
      </g>
    </StageSvg>
  );
};

const EthicsErrorVsMisconduct: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <g opacity={p >= 0.1 ? 1 : 0.25}>
        <rect x="38" y="34" width="264" height="122" rx="14" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="2.2" />
        <text x="170" y="66" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">
          BİLİMSEL HATA
        </text>
        <text x="170" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
          Kasıtsız · Dürüstçe yapılan yanlış
        </text>
        <text x="170" y="122" textAnchor="middle" fill="#bae6fd" fontSize="11">
          Düzeltilebilir ve şeffafça paylaşılır
        </text>
      </g>
      <g opacity={p >= 0.4 ? 1 : 0.25}>
        <rect x="338" y="34" width="264" height="122" rx="14" fill="rgba(244,63,94,0.16)" stroke="#fb7185" strokeWidth="2.2" />
        <text x="470" y="66" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="800">
          ETİK İHLAL
        </text>
        <text x="470" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
          Kasıtlı çarpıtma veya hırsızlık
        </text>
        <text x="470" y="122" textAnchor="middle" fill="#fecdd3" fontSize="11">
          Bilimsel güveni zedeler, yaptırım doğurur
        </text>
      </g>
      <rect x="92" y="174" width="456" height="40" rx="10" fill="rgba(52,211,153,0.14)" stroke="#34d399" opacity={p > 0.68 ? 1 : 0.25} />
      <text x="320" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700" opacity={p > 0.68 ? 1 : 0.25}>
        Öz Denetim: Hakem Değerlendirmesi + Açık Veri
      </text>
    </StageSvg>
  );
};

const EthicsBioethics3R: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const threeR = [
    { title: 'Yerine Koy', sub: 'Replace: alternatif yöntem', color: '#34d399', x: 42 },
    { title: 'Azalt', sub: 'Reduce: en az hayvan sayısı', color: '#38bdf8', x: 232 },
    { title: 'İyileştir', sub: 'Refine: yaşam ve refah koşulu', color: '#fb7185', x: 422 },
  ];
  return (
    <StageSvg>
      <text x="320" y="34" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="800">
        BİYOETİK · HAYVAN DENEYLERİNDE 3R KURALI
      </text>
      {threeR.map((r, i) => {
        const lit = p >= i * 0.25;
        return (
          <g key={r.title} opacity={lit ? 1 : 0.24}>
            <rect x={r.x} y="54" width="176" height="110" rx="14" fill={`${r.color}18`} stroke={r.color} strokeWidth="2.2" />
            <text x={r.x + 88} y="96" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
              {r.title}
            </text>
            <text x={r.x + 88} y="126" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
              {r.sub}
            </text>
          </g>
        );
      })}
      <text x="320" y="200" textAnchor="middle" fill="#e2e8f0" fontSize="11">
        Gen düzenleme · klonlama · klinik ilaç denemeleri biyoetiğin alanındadır
      </text>
    </StageSvg>
  );
};

const EthicsSummary: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const keys = ['Şeffaflık', 'Gönüllülük', 'Doğru Atıf', 'Hayvan Refahı'];
  return (
    <StageSvg>
      {keys.map((k, i) => {
        const x = 44 + i * 142;
        const lit = p >= i * 0.2;
        return (
          <g key={k} opacity={lit ? 1 : 0.25}>
            <rect x={x} y="58" width="126" height="84" rx="14" fill="rgba(244,63,94,0.16)" stroke="#fb7185" strokeWidth="2.2" />
            <text x={x + 63} y="105" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="800">
              {k}
            </text>
          </g>
        );
      })}
      <text x="320" y="184" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700">
        Sınav ipucu: bu 4 anahtar kavram etik sorularda doğrudan yol gösterir
      </text>
    </StageSvg>
  );
};

/* -------------------------------------------------------------------------- */
/*  DERS 13: AKTİF TAŞIMA, ENDOSİTOZ VE EKZOSİTOZ (8 SAHNE)                   */
/* -------------------------------------------------------------------------- */

const ActiveHook: SceneRenderer = ({ progress, playing }) => {
  const p = clamp01(progress);
  const y = 165 - p * 105;
  return (
    <StageSvg>
      <rect x="60" y="96" width="520" height="30" rx="10" fill="rgba(167,139,250,0.22)" stroke="#a78bfa" strokeWidth="2" />
      <text x="145" y="115" textAnchor="middle" fill="#ddd6fe" fontSize="11.5" fontWeight="700">
        HÜCRE ZARI
      </text>
      <rect x="292" y="76" width="56" height="70" rx="12" fill="rgba(34,211,238,0.24)" stroke="#22d3ee" strokeWidth="2.2" />
      <motion.circle
        cx="320"
        cy={y}
        r="11"
        fill="#fbbf24"
        animate={playing ? { scale: [1, 1.15, 1] } : undefined}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <text x="480" y="64" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">
        ATP HARCANIR
      </text>
      <text x="320" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="600">
        Az yoğun → Çok yoğun taşıma ve büyük molekül geçişleri
      </text>
    </StageSvg>
  );
};

const ActiveWhyEnergy: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="38" y="38" width="264" height="148" rx="14" fill="rgba(52,211,153,0.12)" stroke="#34d399" strokeWidth="2" />
      <text x="170" y="66" textAnchor="middle" fill="#6ee7b7" fontSize="13.5" fontWeight="800">
        PASİF TAŞIMA
      </text>
      <text x="170" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
        Çok yoğun → Az yoğun
      </text>
      <text x="170" y="128" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">
        ATP HARCANMAZ
      </text>
      <text x="170" y="156" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
        Kendiliğinden gerçekleşir
      </text>

      <g opacity={p > 0.35 ? 1 : 0.25}>
        <rect x="338" y="38" width="264" height="148" rx="14" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="2.2" />
        <text x="470" y="66" textAnchor="middle" fill="#ddd6fe" fontSize="13.5" fontWeight="800">
          AKTİF TAŞIMA
        </text>
        <text x="470" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
          Az yoğun → Çok yoğun (tersine)
        </text>
        <text x="470" y="128" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">
          ATP HARCANIR
        </text>
        <text x="470" y="156" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
          Taşıyıcı protein gerekir
        </text>
      </g>
    </StageSvg>
  );
};

const ActiveNaKPump: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const naOut = p > 0.35;
  const kIn = p > 0.65;
  return (
    <StageSvg>
      <text x="320" y="28" textAnchor="middle" fill="#ddd6fe" fontSize="12" fontWeight="700">
        HÜCRE DIŞI (3 Na⁺ dışarı)
      </text>
      <rect x="52" y="98" width="536" height="32" rx="10" fill="rgba(148,163,184,0.22)" stroke="#64748b" />
      <rect x="274" y="66" width="92" height="96" rx="18" fill="rgba(167,139,250,0.28)" stroke="#a78bfa" strokeWidth="2.4" />
      <text x="320" y="118" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">
        Na⁺/K⁺ Pompası
      </text>

      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={286 + i * 34} cy={naOut ? 50 : 178} r="11" fill="#f59e0b" />
          <text x={286 + i * 34} y={naOut ? 54 : 182} textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800">
            Na⁺
          </text>
        </g>
      ))}
      {[0, 1].map((i) => (
        <g key={i}>
          <circle cx={430 + i * 38} cy={kIn ? 178 : 50} r="11" fill="#22d3ee" />
          <text x={430 + i * 38} y={kIn ? 182 : 54} textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800">
            K⁺
          </text>
        </g>
      ))}
      <rect x="104" y="148" width="128" height="34" rx="10" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" />
      <text x="168" y="169" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="800">
        ATP → ADP + Pᵢ
      </text>
      <text x="320" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
        Elektrokimyasal gradyan · sinir iletimi · böbrekte glikoz geri emilimi
      </text>
    </StageSvg>
  );
};

const ActiveVesicleIntro: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="70" y="54" width="210" height="118" rx="14" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="2.2" />
      <text x="175" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">
        ENDOSİTOZ
      </text>
      <text x="175" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
        Dışarıdan → İçeriye
      </text>
      <text x="175" y="144" textAnchor="middle" fill="#bae6fd" fontSize="10.5">
        Vezikül keseciği içeri kopar
      </text>

      <g opacity={p > 0.45 ? 1 : 0.25}>
        <rect x="360" y="54" width="210" height="118" rx="14" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="2.2" />
        <text x="465" y="92" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800">
          EKZOSİTOZ
        </text>
        <text x="465" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
          İçeriden → Dışarıya
        </text>
        <text x="465" y="144" textAnchor="middle" fill="#fef08a" fontSize="10.5">
          Vezikül zarla kaynaşır
        </text>
      </g>
      <text x="320" y="206" textAnchor="middle" fill="#ddd6fe" fontSize="11.5" fontWeight="600">
        Büyük moleküller zardan geçemez → vezikülle taşınır
      </text>
    </StageSvg>
  );
};

const ActiveEndocytosis: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const types = [
    { title: 'Fagositoz', sub: 'Katı partikül · yalancı ayak', color: '#a78bfa', x: 36 },
    { title: 'Pinositoz', sub: 'Sıvı damlacıkları içe alınır', color: '#22d3ee', x: 228 },
    { title: 'Reseptör Aracılı', sub: 'Seçici reseptör bağlanması', color: '#34d399', x: 420 },
  ];
  return (
    <StageSvg>
      {types.map((t, i) => {
        const show = p >= i * 0.26;
        return (
          <g key={t.title} opacity={show ? 1 : 0.24}>
            <rect x={t.x} y="36" width="184" height="122" rx="14" fill={`${t.color}18`} stroke={t.color} strokeWidth="2.1" />
            <circle cx={t.x + 92} cy="78" r="18" fill={`${t.color}30`} stroke={t.color} strokeWidth="2" />
            <text x={t.x + 92} y="118" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="800">
              {t.title}
            </text>
            <text x={t.x + 92} y="140" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              {t.sub}
            </text>
          </g>
        );
      })}
      <text x="320" y="196" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">
        Endositozda: Hücre zarı yüzeyi KÜÇÜLÜR · ATP harcanır
      </text>
    </StageSvg>
  );
};

const ActiveExocytosis: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const vy = 152 - p * 86;
  return (
    <StageSvg>
      <rect x="64" y="88" width="512" height="24" rx="10" fill="rgba(52,211,153,0.22)" stroke="#34d399" strokeWidth="2" />
      <circle cx="240" cy={vy} r="22" fill="rgba(251,191,36,0.25)" stroke="#fbbf24" strokeWidth="2.2" />
      <circle cx="234" cy={vy - 4} r="4" fill="#fde68a" />
      <circle cx="246" cy={vy + 4} r="4" fill="#fde68a" />
      <rect x="340" y="42" width="228" height="122" rx="12" fill="rgba(255,255,255,0.05)" stroke="rgba(52,211,153,0.4)" />
      <text x="454" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="12.5" fontWeight="800">
        EKZOSİTOZ ÖRNEKLERİ
      </text>
      <text x="454" y="100" textAnchor="middle" fill="#e2e8f0" fontSize="11">
        • Hormonların kana salınması
      </text>
      <text x="454" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="11">
        • Sindirim enzimlerinin salgılanması
      </text>
      <text x="454" y="150" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700">
        Zar yüzeyi BÜYÜR · ATP harcanır
      </text>
    </StageSvg>
  );
};

const ActiveAtpExperiment: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="52" y="28" width="536" height="44" rx="12" fill="rgba(239,68,68,0.18)" stroke="#ef4444" strokeWidth="2" />
      <text x="320" y="55" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="800">
        DENEY: ATP Üretimi Engellenirse Ne Olur?
      </text>
      <g opacity={p > 0.25 ? 1 : 0.25}>
        <rect x="52" y="92" width="252" height="96" rx="14" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="2" />
        <text x="178" y="124" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="800">
          Basit Difüzyon
        </text>
        <text x="178" y="152" textAnchor="middle" fill="#d1fae5" fontSize="12" fontWeight="700">
          ✓ DEVAM EDER
        </text>
      </g>
      <g opacity={p > 0.55 ? 1 : 0.25}>
        <rect x="336" y="92" width="252" height="96" rx="14" fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth="2" />
        <text x="462" y="120" textAnchor="middle" fill="#fda4af" fontSize="12.5" fontWeight="800">
          Aktif Taşıma · Endo · Ekzo
        </text>
        <text x="462" y="152" textAnchor="middle" fill="#fecdd3" fontSize="12" fontWeight="700">
          ✕ DURUR (ATP Gerekir)
        </text>
      </g>
    </StageSvg>
  );
};

const ActiveSummary: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="44" y="42" width="260" height="84" rx="14" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="2" />
      <text x="174" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="13.5" fontWeight="800">
        ENDO = İÇERİ
      </text>
      <text x="174" y="102" textAnchor="middle" fill="#cbd5e1" fontSize="11">
        Zar yüzeyi küçülür · Patojen & besin
      </text>

      <rect x="336" y="42" width="260" height="84" rx="14" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="2" opacity={p > 0.3 ? 1 : 0.3} />
      <text x="466" y="76" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800" opacity={p > 0.3 ? 1 : 0.3}>
        EKZO = DIŞARI
      </text>
      <text x="466" y="102" textAnchor="middle" fill="#cbd5e1" fontSize="11" opacity={p > 0.3 ? 1 : 0.3}>
        Zar yüzeyi büyür · Salgı & hormon
      </text>

      <rect x="92" y="148" width="456" height="44" rx="12" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" opacity={p > 0.6 ? 1 : 0.3} />
      <text x="320" y="175" textAnchor="middle" fill="#ede9fe" fontSize="12" fontWeight="700">
        İyon pompaları da (Na⁺/K⁺) aktif taşımadır — hepsi ATP harcar!
      </text>
    </StageSvg>
  );
};

/* -------------------------------------------------------------------------- */
/*  DERS 14: ÜÇ ÜST ÂLEM (8 SAHNE)                                            */
/* -------------------------------------------------------------------------- */

const DomainsHook: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const cols = [
    { name: 'Bacteria', sub: 'Peptidoglikan', color: '#38bdf8', x: 44 },
    { name: 'Archaea', sub: 'Eter Lipit', color: '#f59e0b', x: 232 },
    { name: 'Eukarya', sub: 'Zarlı Organel', color: '#34d399', x: 420 },
  ];
  return (
    <StageSvg>
      {cols.map((c, i) => {
        const lit = p >= i * 0.25;
        return (
          <g key={c.name} opacity={lit ? 1 : 0.25}>
            <rect x={c.x} y="44" width="176" height="126" rx="14" fill={`${c.color}1a`} stroke={c.color} strokeWidth="2.2" />
            <text x={c.x + 88} y="92" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">
              {c.name}
            </text>
            <text x={c.x + 88} y="122" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
              {c.sub}
            </text>
          </g>
        );
      })}
      <text x="320" y="204" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="600">
        Canlıların en üst sınıflandırması: Üç Üst Âlem (Domain)
      </text>
    </StageSvg>
  );
};

const DomainsWidestRank: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <circle cx="320" cy="116" r="88" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" strokeWidth="2.4" />
      <text x="320" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="800">
        ÜST ÂLEM (En Geniş Basamak)
      </text>
      <circle cx="320" cy="126" r="54" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" strokeWidth="2" opacity={p > 0.3 ? 1 : 0.3} />
      <text x="320" y="96" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700" opacity={p > 0.3 ? 1 : 0.3}>
        Âlem → Şube → Sınıf...
      </text>
      <circle cx="320" cy="142" r="22" fill="rgba(52,211,153,0.22)" stroke="#34d399" strokeWidth="2" opacity={p > 0.6 ? 1 : 0.3} />
      <text x="320" y="146" textAnchor="middle" fill="#d1fae5" fontSize="10" fontWeight="800" opacity={p > 0.6 ? 1 : 0.3}>
        Tür
      </text>
    </StageSvg>
  );
};

const DomainsBacteria: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="64" y="44" width="216" height="132" rx="64" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="4" />
      <text x="172" y="102" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">
        BACTERIA
      </text>
      <text x="172" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="11">
        Prokaryot · 70S Ribozom
      </text>

      <g opacity={p > 0.25 ? 1 : 0.25}>
        <rect x="314" y="40" width="282" height="140" rx="14" fill="rgba(255,255,255,0.05)" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="455" y="70" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="800">
          Ayırt Edici Özellikler
        </text>
        <text x="455" y="98" textAnchor="middle" fill="#bae6fd" fontSize="11.5">
          • Hücre duvarında PEPTİDOGLİKAN
        </text>
        <text x="455" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="11">
          • Ester bağlı düz zincirli lipitler
        </text>
        <text x="455" y="146" textAnchor="middle" fill="#cbd5e1" fontSize="11">
          • Çekirdek zarı ve zarlı organel YOK
        </text>
      </g>
    </StageSvg>
  );
};

const DomainsArchaea: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const ex = [
    { name: 'Halofil', sub: 'Aşırı tuzlu göller', color: '#38bdf8' },
    { name: 'Termofil', sub: 'Kaplıca & sıcak kaynak', color: '#ef4444' },
    { name: 'Metanojen', sub: 'Oksijensiz · metan üretir', color: '#34d399' },
  ];
  return (
    <StageSvg>
      <rect x="44" y="28" width="552" height="58" rx="12" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" strokeWidth="2.2" />
      <text x="320" y="52" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800">
        ARCHAEA: Prokaryot · Peptidoglikan YOK · Eter Bağlı İzoprenoit Lipit
      </text>
      <text x="320" y="72" textAnchor="middle" fill="#fef08a" fontSize="10.5">
        rRNA dizileri → Ökaryotlara bakterilerden daha yakındır!
      </text>
      {ex.map((e, i) => {
        const show = p >= i * 0.25;
        const x = 44 + i * 190;
        return (
          <g key={e.name} opacity={show ? 1 : 0.25}>
            <rect x={x} y="106" width="172" height="84" rx="12" fill={`${e.color}1a`} stroke={e.color} strokeWidth="2" />
            <text x={x + 86} y="140" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">
              {e.name}
            </text>
            <text x={x + 86} y="164" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
              {e.sub}
            </text>
          </g>
        );
      })}
    </StageSvg>
  );
};

const DomainsEukarya: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const groups = ['Bitkiler', 'Hayvanlar', 'Mantarlar', 'Protistler'];
  return (
    <StageSvg>
      {groups.map((g, i) => {
        const x = 44 + i * 142;
        const lit = p >= i * 0.18;
        return (
          <g key={g} opacity={lit ? 1 : 0.25}>
            <rect x={x} y="38" width="126" height="68" rx="12" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="2" />
            <text x={x + 63} y="77" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">
              {g}
            </text>
          </g>
        );
      })}
      <rect x="64" y="130" width="512" height="64" rx="14" fill="rgba(255,255,255,0.05)" stroke="#34d399" strokeWidth="1.8" opacity={p > 0.55 ? 1 : 0.3} />
      <text x="320" y="157" textAnchor="middle" fill="#6ee7b7" fontSize="12.5" fontWeight="800">
        Çekirdek + Zarlı Organeller + 80S Ribozom
      </text>
      <text x="320" y="179" textAnchor="middle" fill="#cbd5e1" fontSize="11">
        Mitoz ve mayoz bölünme görülebilir
      </text>
    </StageSvg>
  );
};

const DomainsComparisonTable: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const rows = [
    { feat: 'Çekirdek Zarı', b: 'Yok', a: 'Yok', e: 'Var' },
    { feat: 'Peptidoglikan', b: 'Var', a: 'Yok', e: 'Yok' },
    { feat: 'Zar Lipiti', b: 'Ester', a: 'Eter', e: 'Ester' },
    { feat: 'Zarlı Organel', b: 'Yok', a: 'Yok', e: 'Var' },
  ];
  return (
    <StageSvg>
      <text x="278" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800">
        BACTERIA
      </text>
      <text x="404" y="34" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">
        ARCHAEA
      </text>
      <text x="530" y="34" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="800">
        EUKARYA
      </text>
      {rows.map((r, i) => {
        const y = 50 + i * 40;
        const lit = p >= i * 0.2;
        return (
          <g key={r.feat} opacity={lit ? 1 : 0.25}>
            <rect x="40" y={y} width="560" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(148,163,184,0.25)" />
            <text x="58" y={y + 20} fill="#e2e8f0" fontSize="11.5" fontWeight="700">
              {r.feat}
            </text>
            <text x="278" y={y + 20} textAnchor="middle" fill="#bae6fd" fontSize="11.5" fontWeight="700">
              {r.b}
            </text>
            <text x="404" y={y + 20} textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700">
              {r.a}
            </text>
            <text x="530" y={y + 20} textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="700">
              {r.e}
            </text>
          </g>
        );
      })}
    </StageSvg>
  );
};

const DomainsPitfalls: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="38" y="40" width="264" height="136" rx="14" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth="2.2" />
      <text x="170" y="72" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">
        HATA 1: Prokaryot = Sadece Bakteri?
      </text>
      <text x="170" y="106" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">
        YANLIŞ!
      </text>
      <text x="170" y="134" textAnchor="middle" fill="#cbd5e1" fontSize="11">
        Arkea da prokaryot hücre planına sahiptir
      </text>

      <g opacity={p > 0.45 ? 1 : 0.25}>
        <rect x="338" y="40" width="264" height="136" rx="14" fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth="2.2" />
        <text x="470" y="72" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="800">
          HATA 2: Virüsler Hangi Âlemde?
        </text>
        <text x="470" y="106" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">
          HİÇBİRİNDE DEĞİL!
        </text>
        <text x="470" y="134" textAnchor="middle" fill="#cbd5e1" fontSize="11">
          Hücresel olmadıkları için ayrı sınıflandırılır
        </text>
      </g>
    </StageSvg>
  );
};

const DomainsSummary: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const cards = [
    { title: 'Peptidoglikan', sub: 'Bacteria', color: '#38bdf8' },
    { title: 'Eter Lipit', sub: 'Archaea', color: '#f59e0b' },
    { title: 'Zarlı Organel', sub: 'Eukarya', color: '#34d399' },
  ];
  return (
    <StageSvg>
      {cards.map((c, i) => {
        const x = 44 + i * 190;
        const lit = p >= i * 0.22;
        return (
          <g key={c.title} opacity={lit ? 1 : 0.25}>
            <rect x={x} y="42" width="172" height="90" rx="14" fill={`${c.color}1a`} stroke={c.color} strokeWidth="2.2" />
            <text x={x + 86} y="82" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">
              {c.title}
            </text>
            <text x={x + 86} y="108" textAnchor="middle" fill={c.color} fontSize="12" fontWeight="700">
              → {c.sub}
            </text>
          </g>
        );
      })}
      <rect x="92" y="156" width="456" height="42" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(148,163,184,0.35)" opacity={p > 0.65 ? 1 : 0.3} />
      <text x="320" y="182" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">
        70S Ribozom: Prokaryotlarda · 80S Ribozom: Ökaryot sitoplazmasında
      </text>
    </StageSvg>
  );
};

/* -------------------------------------------------------------------------- */
/*  DERS 15: HÜCRE İNCELEME LABORATUVARI (7 SAHNE)                             */
/* -------------------------------------------------------------------------- */

const LabHook: SceneRenderer = ({ progress, playing }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <motion.circle
        cx="320"
        cy="108"
        r="58"
        fill="rgba(245,158,11,0.16)"
        stroke="#f59e0b"
        strokeWidth="2.4"
        animate={playing ? { scale: [1, 1.05, 1] } : undefined}
        transition={{ duration: 2.6, repeat: Infinity }}
      />
      <text x="320" y="104" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800">
        HÜCRE LABORATUVARI
      </text>
      <text x="320" y="124" textAnchor="middle" fill="#fef08a" fontSize="10.5">
        Organel ↔ Görev
      </text>
      <g opacity={p > 0.3 ? 1 : 0.25}>
        <text x="120" y="112" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">
          Mikroskop Gözlemi
        </text>
        <text x="520" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">
          Yapı–İşlev Uyumu
        </text>
      </g>
    </StageSvg>
  );
};

const LabThreePlans: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const plans = [
    { title: 'Soğan Zarı (Bitki)', sub: 'Hücre duvarı + büyük koful', color: '#34d399', x: 36 },
    { title: 'Yoğurt (Prokaryot)', sub: 'Çekirdek ve zarlı organel yok', color: '#38bdf8', x: 228 },
    { title: 'Kan Yayması (Alyuvar)', sub: 'Olgun alyuvarda çekirdek yok', color: '#fb7185', x: 420 },
  ];
  return (
    <StageSvg>
      {plans.map((pl, i) => {
        const show = p >= i * 0.25;
        return (
          <g key={pl.title} opacity={show ? 1 : 0.25}>
            <rect x={pl.x} y="38" width="184" height="132" rx="14" fill={`${pl.color}18`} stroke={pl.color} strokeWidth="2.1" />
            <text x={pl.x + 92} y="82" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">
              {pl.title}
            </text>
            <text x={pl.x + 92} y="116" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
              {pl.sub}
            </text>
          </g>
        );
      })}
      <text x="320" y="206" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">
        Hücrenin şekli ve organelleri işlevini ele verir
      </text>
    </StageSvg>
  );
};

const LabOrganelleMap: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const pairs = [
    ['Çekirdek', 'DNA · yönetim'],
    ['Ribozom', 'Protein (zarsız)'],
    ['Granüllü / Düz ER', 'Protein / yağ'],
    ['Golgi', 'Paketleme · salgı'],
    ['Mitokondri', 'ATP üretimi'],
    ['Kloroplast', 'Fotosentez (bitki)'],
    ['Lizozom · Koful', 'Sindirim · depo'],
    ['Sentrozom', 'Hayvan hücresi'],
  ];
  return (
    <StageSvg>
      {pairs.map(([org, job], i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 38 + col * 290;
        const y = 26 + row * 48;
        const lit = p >= i * 0.11;
        return (
          <g key={org} opacity={lit ? 1 : 0.24}>
            <rect x={x} y={y} width="274" height="38" rx="9" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth={lit ? '1.8' : '1'} />
            <text x={x + 14} y={y + 23} fill="#fde68a" fontSize="11" fontWeight="800">
              {org}
            </text>
            <text x={x + 260} y={y + 23} textAnchor="end" fill="#e2e8f0" fontSize="10.5">
              {job}
            </text>
          </g>
        );
      })}
    </StageSvg>
  );
};

const LabOrganelleAbundance: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="40" y="42" width="262" height="128" rx="14" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="2.2" />
      <text x="171" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="13.5" fontWeight="800">
        Pankreas / Plazma Hücresi
      </text>
      <text x="171" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
        Bol Granüllü ER + Golgi
      </text>
      <text x="171" y="134" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700">
        → Yoğun protein salgısı
      </text>

      <g opacity={p > 0.45 ? 1 : 0.25}>
        <rect x="338" y="42" width="262" height="128" rx="14" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth="2.2" />
        <text x="469" y="76" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800">
          Kas Hücresi
        </text>
        <text x="469" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">
          Yüksek sayıda Mitokondri
        </text>
        <text x="469" y="134" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700">
          → Yüksek ATP ihtiyacı
        </text>
      </g>
      <text x="320" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="600">
        Yapı ile işlev arasındaki uyum biyolojinin temel ilkesidir
      </text>
    </StageSvg>
  );
};

const LabMistakes: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  const items = [
    'Duvar ≠ Zar (Bitkide selüloz, mantarda kitin)',
    'Bitki hücresinde sentrozom aranmaz',
    'Prokaryotta lizozom ve mitokondri YOKTUR',
  ];
  return (
    <StageSvg>
      {items.map((item, i) => {
        const y = 38 + i * 56;
        const lit = p >= i * 0.25;
        return (
          <g key={item} opacity={lit ? 1 : 0.25}>
            <rect x="58" y={y} width="524" height="42" rx="11" fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth="2" />
            <text x="320" y={y + 25} textAnchor="middle" fill="#ffe4e6" fontSize="12" fontWeight="700">
              ✕ {item}
            </text>
          </g>
        );
      })}
    </StageSvg>
  );
};

const LabSharedVsUnique: SceneRenderer = ({ progress }) => {
  const p = clamp01(progress);
  return (
    <StageSvg>
      <rect x="38" y="34" width="264" height="128" rx="14" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="2.2" />
      <text x="170" y="66" textAnchor="middle" fill="#6ee7b7" fontSize="13.5" fontWeight="800">
        TÜM HÜCRELERDE ORTAK
      </text>
      <text x="170" y="98" textAnchor="middle" fill="#e2e8f0" fontSize="12">
        • Ribozom
      </text>
      <text x="170" y="122" textAnchor="middle" fill="#e2e8f0" fontSize="12">
        • Hücre Zarı + DNA
      </text>

      <g opacity={p > 0.35 ? 1 : 0.25}>
        <rect x="338" y="34" width="264" height="128" rx="14" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth="2.2" />
        <text x="470" y="66" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800">
          YALNIZCA BİTKİDE
        </text>
        <text x="470" y="98" textAnchor="middle" fill="#e2e8f0" fontSize="12">
          • Kloroplast
        </text>
        <text x="470" y="122" textAnchor="middle" fill="#e2e8f0" fontSize="12">
          • Büyük Koful + Selüloz Çeper
        </text>
      </g>
      <text x="320" y="198" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" opacity={p > 0.65 ? 1 : 0.3}>
        Unutma: Mitokondri hem bitki hem hayvan hücresinde vardır!
      </text>
    </StageSvg>
  );
};

const LabBigPicture: SceneRenderer = ({ progress, playing }) => {
  const p = clamp01(progress);
  const nodes = ['Molekül', 'Zar', 'Organel', 'Hücre', 'Yaşam'];
  return (
    <StageSvg>
      <line x1="88" y1="108" x2="552" y2="108" stroke="rgba(245,158,11,0.35)" strokeWidth="3" />
      {nodes.map((n, i) => {
        const x = 88 + i * 116;
        const lit = p >= i * 0.18;
        return (
          <g key={n} opacity={lit ? 1 : 0.25}>
            <motion.circle
              cx={x}
              cy="108"
              r="34"
              fill="rgba(245,158,11,0.22)"
              stroke="#f59e0b"
              strokeWidth="2.2"
              animate={playing && lit ? { scale: [1, 1.07, 1] } : undefined}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}
            />
            <text x={x} y="112" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">
              {n}
            </text>
          </g>
        );
      })}
      <text x="320" y="186" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">
        9. Sınıf Biyoloji Haritası Tamamlandı — Başarılar!
      </text>
    </StageSvg>
  );
};

export const LESSON_SCENES_PART3: Record<string, SceneRenderer> = {
  // Ders 11: Biyoçeşitlilik
  'lesson-biodiversity-s1': BioHook,
  'lesson-biodiversity-s2': BioThreeLevels,
  'lesson-biodiversity-s3': BioTurkeyBridge,
  'lesson-biodiversity-s4': BioEndemicExamples,
  'lesson-biodiversity-s5': BioConservation,
  'lesson-biodiversity-s6': BioThreats,
  'lesson-biodiversity-s7': BioImportance,
  'lesson-biodiversity-s8': BioSummary,

  // Ders 12: Bilimsel Etik
  'lesson-scientific-ethics-s1': EthicsHook,
  'lesson-scientific-ethics-s2': EthicsTrust,
  'lesson-scientific-ethics-s3': EthicsPrinciples,
  'lesson-scientific-ethics-s4': EthicsPlagiarism,
  'lesson-scientific-ethics-s5': EthicsMisleadingGraph,
  'lesson-scientific-ethics-s6': EthicsErrorVsMisconduct,
  'lesson-scientific-ethics-s7': EthicsBioethics3R,
  'lesson-scientific-ethics-s8': EthicsSummary,

  // Ders 13: Aktif Taşıma
  'lesson-active-transport-s1': ActiveHook,
  'lesson-active-transport-s2': ActiveWhyEnergy,
  'lesson-active-transport-s3': ActiveNaKPump,
  'lesson-active-transport-s4': ActiveVesicleIntro,
  'lesson-active-transport-s5': ActiveEndocytosis,
  'lesson-active-transport-s6': ActiveExocytosis,
  'lesson-active-transport-s7': ActiveAtpExperiment,
  'lesson-active-transport-s8': ActiveSummary,

  // Ders 14: Üç Üst Âlem
  'lesson-three-domains-s1': DomainsHook,
  'lesson-three-domains-s2': DomainsWidestRank,
  'lesson-three-domains-s3': DomainsBacteria,
  'lesson-three-domains-s4': DomainsArchaea,
  'lesson-three-domains-s5': DomainsEukarya,
  'lesson-three-domains-s6': DomainsComparisonTable,
  'lesson-three-domains-s7': DomainsPitfalls,
  'lesson-three-domains-s8': DomainsSummary,

  // Ders 15: Hücre Laboratuvarı
  'lesson-cell-lab-s1': LabHook,
  'lesson-cell-lab-s2': LabThreePlans,
  'lesson-cell-lab-s3': LabOrganelleMap,
  'lesson-cell-lab-s4': LabOrganelleAbundance,
  'lesson-cell-lab-s5': LabMistakes,
  'lesson-cell-lab-s6': LabSharedVsUnique,
  'lesson-cell-lab-s7': LabBigPicture,
};
