import React from 'react';
import { motion } from 'motion/react';
import type { LessonVideoScene as LessonVideoSceneData } from '../../types/grade9';
import { LESSON_SCENES_PART1 } from './lessonScenesPart1';
import { LESSON_SCENES_PART2 } from './lessonScenesPart2';
import { LESSON_SCENES_PART3 } from './lessonScenesPart3';

interface LessonVideoSceneProps {
  scene: LessonVideoSceneData;
  accent: string;
  playing: boolean;
  /** 0 → 1 arası sahne içi ilerleme; animasyonları sahneyle senkronize eder. */
  progress: number;
  /** Destedeki sahne sırası (0 tabanlı) ve toplam sahne sayısı. */
  index?: number;
  total?: number;
}

const accentPalette: Record<string, { from: string; to: string; soft: string }> = {
  aqua: { from: '#0d9488', to: '#34d399', soft: '#99f6e4' },
  cyan: { from: '#0284c7', to: '#38bdf8', soft: '#bae6fd' },
  violet: { from: '#6d28d9', to: '#a78bfa', soft: '#ddd6fe' },
  lime: { from: '#4d7c0f', to: '#a3e635', soft: '#ecfccb' },
  amber: { from: '#b45309', to: '#fbbf24', soft: '#fef3c7' },
  rose: { from: '#be123c', to: '#fb7185', soft: '#ffe4e6' },
};

export function accentFor(accent: string) {
  return accentPalette[accent] ?? accentPalette.aqua;
}

/** Sahne türüne göre yumuşak renkli, animasyonlu SVG diyagram. */
const Timelines: React.FC<{ progress: number }> = ({ progress }) => {
  const nodes = [
    { x: 72, year: '15. yy', label: 'Akşemseddin' },
    { x: 172, year: '1665', label: 'Hooke' },
    { x: 272, year: '1674', label: 'Leeuwenhoek' },
    { x: 372, year: '1864', label: 'Pasteur' },
    { x: 472, year: '1953', label: 'Franklin' },
    { x: 572, year: '2012', label: 'CRISPR' },
  ];
  const active = Math.min(nodes.length - 1, Math.floor(progress * nodes.length));
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      <line x1="48" y1="150" x2="596" y2="150" stroke="currentColor" strokeOpacity="0.22" strokeWidth="4" />
      <line
        x1="48"
        y1="150"
        x2={48 + (548 * Math.min(1, progress + 0.08))}
        y2="150"
        stroke="url(#timelineGradient)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="timelineGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#a3e635" />
        </linearGradient>
      </defs>
      {nodes.map((node, index) => {
        const isActive = index === active;
        const isPassed = index <= active;
        return (
          <g key={node.year}>
            {isActive && (
              <motion.circle
                cx={node.x}
                cy="150"
                r="24"
                fill="#34d399"
                fillOpacity="0.18"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
            )}
            <circle
              cx={node.x}
              cy="150"
              r={isActive ? 13 : 8}
              fill={isPassed ? '#10b981' : '#0f172a'}
              stroke={isPassed ? '#6ee7b7' : '#475569'}
              strokeWidth="2.5"
            />
            <text x={node.x} y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
              {node.year}
            </text>
            <text x={node.x} y="184" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.78">
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const MethodFlow: React.FC<{ progress: number }> = ({ progress }) => {
  const steps = ['Gözlem', 'Problem', 'Hipotez', 'Tahmin', 'Deney', 'Veri', 'Analiz', 'Sonuç'];
  const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      {steps.map((step, index) => {
        const col = index % 4;
        const row = Math.floor(index / 4);
        const x = 66 + col * 148;
        const y = 74 + row * 96;
        const isActive = index === active;
        return (
          <g key={step}>
            <rect
              x={x}
              y={y}
              width="112"
              height="52"
              rx="12"
              fill={isActive ? '#3b82f6' : '#0f172a'}
              fillOpacity={isActive ? 0.26 : 0.6}
              stroke={isActive ? '#60a5fa' : '#334155'}
              strokeWidth="2"
            />
            <text x={x + 56} y={y + 31} textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
              {index + 1}. {step}
            </text>
            {col < 3 && (
              <path
                d={`M${x + 116} ${y + 26} L${x + 140} ${y + 26}`}
                stroke={index <= active ? '#60a5fa' : '#334155'}
                strokeWidth="2.5"
              />
            )}
          </g>
        );
      })}
      <motion.circle
        cx={520}
        cy="212"
        r="7"
        fill="#facc15"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <text x="500" y="240" textAnchor="end" fontSize="10.5" fill="currentColor" opacity="0.7">
        Sonuç yeni soru doğurursa döngü yeniden başlar
      </text>
    </svg>
  );
};

const VirusModel: React.FC<{ progress: number }> = ({ progress }) => {
  const spikes = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    return { x1: 300 + Math.cos(angle) * 78, y1: 126 + Math.sin(angle) * 78, x2: 300 + Math.cos(angle) * 108, y2: 126 + Math.sin(angle) * 108 };
  });
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      <ellipse cx="470" cy="126" rx="122" ry="96" fill="#059669" fillOpacity="0.08" stroke="#10b981" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="7 6" />
      <text x="470" y="242" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.75">
        Konak hücre (ribozom sağlar)
      </text>
      {spikes.map((spike, i) => (
        <motion.line
          key={i}
          x1={spike.x1}
          y1={spike.y1}
          x2={spike.x2}
          y2={spike.y2}
          stroke="#f472b6"
          strokeWidth="5"
          strokeLinecap="round"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <polygon
          points="300,50 366,76 366,176 300,202 234,176 234,76"
          fill="#7c3aed"
          fillOpacity="0.24"
          stroke="#a78bfa"
          strokeWidth="2.5"
        />
        <path
          d="M262 96 C 288 118, 276 148, 304 168 M304 92 C 330 116, 318 148, 344 166"
          stroke="#e9d5ff"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <text x="300" y="222" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">
          Kapsit + genetik materyal
        </text>
      </motion.g>
      <text x="96" y="60" fontSize="12" fontWeight="700" fill="#f472b6">
        Virüs
      </text>
      <text x="96" y="82" fontSize="11" fill="currentColor" opacity="0.78">
        Hücresel yapı yok
      </text>
      <text x="96" y="100" fontSize="11" fill="currentColor" opacity="0.78">
        Ribozom yok
      </text>
      <text x="96" y="118" fontSize="11" fill="currentColor" opacity="0.78">
        Zorunlu parazit
      </text>
      <motion.path
        d="M212 150 C 240 150, 258 150, 282 150"
        stroke="#facc15"
        strokeWidth="3"
        strokeDasharray="5 5"
        fill="none"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <text x="205" y="182" textAnchor="middle" fontSize="10" fill="#facc15">
        {progress > 0.5 ? 'çoğalma' : 'tutunma'}
      </text>
    </svg>
  );
};

const WaterModel: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 640 260" className="h-full w-full">
    <g transform="translate(190,128)">
      <circle cx="0" cy="0" r="30" fill="#ef4444" fillOpacity="0.9" />
      <text x="0" y="6" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
        O δ−
      </text>
      <line x1="-22" y1="18" x2="-54" y2="48" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
      <line x1="22" y1="18" x2="54" y2="48" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
      <circle cx="-58" cy="52" r="16" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <circle cx="58" cy="52" r="16" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <text x="-58" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        H δ+
      </text>
      <text x="58" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        H δ+
      </text>
      <text x="0" y="-46" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
        Polar molekül · 104,5°
      </text>
    </g>
    <motion.line
      x1="262"
      y1="150"
      x2="340"
      y2="150"
      stroke="#38bdf8"
      strokeWidth="3.5"
      strokeDasharray="7 6"
      animate={{ strokeDashoffset: [0, -26] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
    />
    <text x="300" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#38bdf8">
      Hidrojen bağı
    </text>
    <g transform="translate(430,92)">
      <rect x="0" y="0" width="168" height="112" rx="12" fill="#0284c7" fillOpacity="0.14" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.8" />
      <text x="84" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
        Mineraller
      </text>
      <text x="84" y="50" textAnchor="middle" fontSize="11" fill="currentColor">
        Fe → Hemoglobin
      </text>
      <text x="84" y="70" textAnchor="middle" fontSize="11" fill="currentColor">
        Mg → Klorofil
      </text>
      <text x="84" y="90" textAnchor="middle" fontSize="11" fill="currentColor">
        Ca → Kemik · I → Tiroksin
      </text>
    </g>
    <circle cx="300" cy="228" r="4" fill="#38bdf8">
      <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
    </circle>
    <text x="300" y="250" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.7">
      {progress > 0.5 ? 'Kohezyon ve yüzey gerilimi' : 'Yüksek öz ısı ve çözücülük'}
    </text>
  </svg>
);

const MoleculeModel: React.FC<{ progress: number }> = ({ progress }) => {
  const ring = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return { x: 150 + Math.cos(angle) * 52, y: 120 + Math.sin(angle) * 52 };
  });
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      <polygon
        points={ring.map((p) => `${p.x},${p.y}`).join(' ')}
        fill="#f59e0b"
        fillOpacity="0.16"
        stroke="#fbbf24"
        strokeWidth="3"
      />
      {ring.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="7" fill="#fbbf24" />
      ))}
      <text x="150" y="212" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
        Monosakkarit (glikoz)
      </text>
      <path d="M232 120 L286 120" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2.5" />
      <text x="259" y="106" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.7">
        glikozidik
      </text>
      <g transform="translate(320,120)">
        <circle cx="0" cy="0" r="24" fill="#fb923c" fillOpacity="0.9" />
        <circle cx="58" cy="0" r="24" fill="#fb923c" fillOpacity="0.9" />
        <text x="29" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
          Disakkarit
        </text>
      </g>
      <g transform="translate(438,54)">
        <rect x="0" y="0" width="158" height="128" rx="12" fill="#ea580c" fillOpacity="0.1" stroke="#fb923c" strokeOpacity="0.55" strokeWidth="1.8" />
        <text x="79" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">
          Trigliserit
        </text>
        <circle cx="28" cy="52" r="10" fill="#22d3ee" />
        <path d="M38 52 L120 44 M38 56 L120 64 M38 60 L120 84" stroke="#fdba74" strokeWidth="5" strokeLinecap="round" />
        <text x="79" y="112" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.8">
          gliserol + 3 yağ asidi
        </text>
      </g>
      <text x="438" y="212" fontSize="10.5" fill="currentColor" opacity="0.7">
        {progress > 0.5 ? 'Ester bağı · yoğun enerji deposu' : 'Fosfolipit: amfipatik zar taşı'}
      </text>
    </svg>
  );
};

const DnaModel: React.FC<{ progress: number }> = ({ progress }) => {
  const rungs = Array.from({ length: 12 }, (_, i) => 40 + i * 22);
  const phase = progress * Math.PI * 2;
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      <motion.g animate={{ x: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <path
          d={`M60 130 ${rungs.map((x) => `Q ${x} ${70 + Math.sin((x / 264) * Math.PI * 2 + phase) * 46} ${x + 11} 130`).join(' ')}`}
          fill="none"
          stroke="#60a5fa"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={`M60 130 ${rungs.map((x) => `Q ${x} ${190 - Math.sin((x / 264) * Math.PI * 2 + phase) * 46} ${x + 11} 130`).join(' ')}`}
          fill="none"
          stroke="#a78bfa"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {rungs.map((x, i) => {
          const y1 = 130 + Math.sin((x / 264) * Math.PI * 2 + phase) * 46;
          const y2 = 130 - Math.sin((x / 264) * Math.PI * 2 + phase) * 46;
          return (
            <line
              key={x}
              x1={x}
              y1={y1}
              x2={x}
              y2={y2}
              stroke={i % 2 === 0 ? '#f472b6' : '#facc15'}
              strokeWidth="3"
              strokeOpacity="0.85"
            />
          );
        })}
      </motion.g>
      <g transform="translate(416,46)">
        <rect x="0" y="0" width="190" height="84" rx="12" fill="#2563eb" fillOpacity="0.12" stroke="#60a5fa" strokeOpacity="0.6" strokeWidth="1.8" />
        <text x="95" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">
          Nükleotit
        </text>
        <text x="95" y="46" textAnchor="middle" fontSize="10.5" fill="currentColor">
          şeker + baz + fosfat
        </text>
        <text x="95" y="68" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.8">
          DNA: deoksiriboz · timin
        </text>
      </g>
      <g transform="translate(416,150)">
        <rect x="0" y="0" width="190" height="78" rx="12" fill="#7c3aed" fillOpacity="0.12" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="1.8" />
        <text x="95" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">
          RNA
        </text>
        <text x="95" y="46" textAnchor="middle" fontSize="10.5" fill="currentColor">
          riboz + urasil
        </text>
        <text x="95" y="64" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.8">
          tek zincir · protein sentezi
        </text>
      </g>
      <text x="112" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="#facc15">
        ATP → ADP + Pi + enerji
      </text>
    </svg>
  );
};

const EnzymeModel: React.FC<{ progress: number }> = ({ progress }) => {
  const dock = Math.min(1, progress * 1.6);
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      <path
        d="M64 186 C 78 96, 156 58, 210 92 C 236 110, 216 140, 196 152 C 216 164, 238 196, 210 214 C 148 240, 80 232, 64 186 Z"
        fill="#14b8a6"
        fillOpacity="0.22"
        stroke="#2dd4bf"
        strokeWidth="2.5"
      />
      <text x="138" y="246" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
        Enzim
      </text>
      <motion.rect
        x={330 - dock * 96}
        y="126"
        width="40"
        height="40"
        rx="12"
        fill="#facc15"
        fillOpacity="0.85"
        stroke="#fde68a"
        strokeWidth="2"
        animate={{ y: [126, 120, 126] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <text x={372 - dock * 96} y="112" textAnchor="middle" fontSize="10.5" fill="#facc15">
        Substrat
      </text>
      <path d="M214 146 C 236 146, 244 146, 262 146" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="5 5" />
      <g transform="translate(360,52)">
        <line x1="0" y1="128" x2="220" y2="128" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
        <line x1="0" y1="128" x2="0" y2="20" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
        <path d="M0 118 Q 54 18 108 78 T 208 128" fill="none" stroke="#94a3b8" strokeDasharray="6 5" strokeWidth="2.5" />
        <path d="M0 118 Q 54 62 108 78 T 208 128" fill="none" stroke="#10b981" strokeWidth="3" />
        <text x="108" y="18" textAnchor="middle" fontSize="10" fill="#94a3b8">
          enzimsiz
        </text>
        <text x="96" y="58" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="700">
          enzimli
        </text>
      </g>
      <text x="470" y="226" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.72">
        Aktif bölge → enzim-substrat kompleksi → ürün
      </text>
    </svg>
  );
};

const CellModel: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 640 260" className="h-full w-full">
    <ellipse cx="320" cy="128" rx="242" ry="102" fill="#10b981" fillOpacity="0.08" stroke="#34d399" strokeWidth="2.5" />
    <circle cx="252" cy="122" r="46" fill="#6366f1" fillOpacity="0.24" stroke="#818cf8" strokeWidth="2" />
    <circle cx="252" cy="122" r="16" fill="#818cf8" fillOpacity="0.5" />
    <text x="252" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">
      Çekirdek
    </text>
    <motion.ellipse
      cx="404"
      cy="96"
      rx="40"
      ry="18"
      fill="#f97316"
      fillOpacity="0.35"
      stroke="#fb923c"
      strokeWidth="1.8"
      animate={{ scaleX: [1, 1.08, 1] }}
      transition={{ duration: 3, repeat: Infinity }}
    />
    <text x="404" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
      Mitokondri
    </text>
    <ellipse cx="418" cy="162" rx="46" ry="20" fill="#16a34a" fillOpacity="0.32" stroke="#4ade80" strokeWidth="1.8" />
    <text x="418" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
      Kloroplast
    </text>
    <rect x="318" y="118" width="52" height="28" rx="6" fill="#0ea5e9" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="1.5" />
    <text x="344" y="137" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
      Golgi
    </text>
    <motion.circle
      cx="164"
      cy="136"
      r="15"
      fill="#ec4899"
      fillOpacity="0.4"
      stroke="#f472b6"
      strokeWidth="1.5"
      animate={{ opacity: [0.55, 1, 0.55] }}
      transition={{ duration: 2.2, repeat: Infinity }}
    />
    <text x="164" y="168" textAnchor="middle" fontSize="9.5" fill="currentColor">
      Lizozom
    </text>
    <path
      d="M330 38 C 356 70, 386 46, 412 72"
      fill="none"
      stroke="#22d3ee"
      strokeWidth="2.5"
      strokeDasharray="6 5"
      opacity={progress > 0.35 ? 0.9 : 0.35}
    />
    <text x="452" y="42" textAnchor="middle" fontSize="10" fill="#22d3ee">
      Ribozom → protein
    </text>
    <text x="320" y="246" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.72">
      Yapı işlevi belirler: organel bolluğu hücrenin işini ele verir
    </text>
  </svg>
);

const MembraneModel: React.FC<{ progress: number }> = ({ progress }) => {
  const heads = Array.from({ length: 13 }, (_, i) => 62 + i * 40);
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      {heads.map((x, i) => (
        <g key={x} opacity={i === 6 ? 0.25 : 1}>
          <circle cx={x} cy="104" r="10" fill="#38bdf8" />
          <line x1={x - 4} y1="114" x2={x - 4} y2="136" stroke="#94a3b8" strokeWidth="2.4" />
          <line x1={x + 4} y1="114" x2={x + 4} y2="136" stroke="#94a3b8" strokeWidth="2.4" />
          <circle cx={x} cy="156" r="10" fill="#38bdf8" />
          <line x1={x - 4} y1="146" x2={x - 4} y2="124" stroke="#94a3b8" strokeWidth="2.4" />
          <line x1={x + 4} y1="146" x2={x + 4} y2="124" stroke="#94a3b8" strokeWidth="2.4" />
        </g>
      ))}
      <rect x="296" y="86" width="74" height="88" rx="16" fill="#10b981" fillOpacity="0.3" stroke="#34d399" strokeWidth="2" />
      <text x="333" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
        Taşıyıcı
      </text>
      <motion.circle
        cx="333"
        cy={40 + Math.min(1, progress) * 40}
        r="11"
        fill="#facc15"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <text x="333" y="28" textAnchor="middle" fontSize="10" fill="#facc15">
        {progress > 0.5 ? 'ATP ile gradyan tersine' : 'az → çok yönünde taşınma'}
      </text>
      <motion.circle
        cx="150"
        cy={70 + Math.min(0.6, progress) * 60}
        r="8"
        fill="#a3e635"
        opacity="0.9"
        animate={{ x: [0, 6, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <text x="150" y="52" textAnchor="middle" fontSize="10" fill="#a3e635">
        O₂ / CO₂
      </text>
      <text x="500" y="66" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.75">
        Fosfolipit çift tabaka
      </text>
      <text x="500" y="188" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.75">
        Kolesterol akışkanlığı dengeler
      </text>
      <text x="320" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#facc15">
        {progress > 0.55 ? 'Aktif taşıma: ATP harcanır' : 'Pasif taşıma: ATP harcanmaz'}
      </text>
    </svg>
  );
};

const TaxonomyModel: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 640 260" className="h-full w-full">
    {[
      { x: 122, label: 'Bacteria', sub: 'peptidoglikan', color: '#38bdf8' },
      { x: 320, label: 'Archaea', sub: 'eter lipit', color: '#fbbf24' },
      { x: 518, label: 'Eukarya', sub: 'zarlı organel', color: '#4ade80' },
    ].map((domain, index) => (
      <g key={domain.label}>
        <line x1="320" y1="204" x2={domain.x} y2="112" stroke={domain.color} strokeWidth="3" strokeOpacity="0.7" />
        <rect
          x={domain.x - 92}
          y="58"
          width="184"
          height="54"
          rx="12"
          fill={domain.color}
          fillOpacity={progress * 0.28 + 0.08}
          stroke={domain.color}
          strokeWidth="2"
        />
        <text x={domain.x} y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
          {domain.label}
        </text>
        <text x={domain.x} y="99" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity="0.78">
          {index === 0 ? 'peptidoglikan duvar' : domain.sub}
        </text>
      </g>
    ))}
    <circle cx="320" cy="206" r="9" fill="#94a3b8" />
    <text x="320" y="234" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.75">
      Ortak ata · rRNA kanıtı
    </text>
    <text x="66" y="60" fontSize="11" fontWeight="700" fill="currentColor">
      Tür → Cins → Familya
    </text>
    <text x="66" y="78" fontSize="10" fill="currentColor" opacity="0.72">
      → Takım → Sınıf → Şube → Âlem
    </text>
  </svg>
);

const BiodiversityModel: React.FC<{ progress: number }> = ({ progress }) => {
  const pins = [
    { x: 128, y: 116, label: 'Kazdağı göknarı' },
    { x: 178, y: 168, label: 'Ankara çiğdemi' },
    { x: 286, y: 128, label: 'Anadolu sığlası' },
    { x: 430, y: 170, label: 'Kelaynak' },
    { x: 522, y: 132, label: 'Van kedisi' },
  ];
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      <path
        d="M86 118 L176 88 L282 80 L414 86 L536 96 L566 140 L528 190 L388 198 L242 202 L128 188 L78 152 Z"
        fill="#16a34a"
        fillOpacity="0.16"
        stroke="#4ade80"
        strokeWidth="2.5"
      />
      <text x="96" y="70" fontSize="11" fontWeight="700" fill="currentColor">
        3 flora bölgesi · yüksek endemizm
      </text>
      {pins.map((pin, index) => {
        const visible = progress * pins.length > index - 0.15;
        return (
          <g key={pin.label} opacity={visible ? 1 : 0.2}>
            <motion.circle
              cx={pin.x}
              cy={pin.y}
              r="7"
              fill="#a3e635"
              animate={visible ? { r: [6, 9, 6] } : { r: 5 }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.15 }}
            />
            <text x={pin.x} y={pin.y - 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
              {pin.label}
            </text>
          </g>
        );
      })}
      <text x="320" y="232" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.75">
        In situ (yerinde) · Ex situ (tohum bankası)
      </text>
    </svg>
  );
};

const EthicsModel: React.FC<{ progress: number }> = ({ progress }) => {
  const principles = ['Dürüstlük', 'Atıf', 'Veri bütünlüğü', 'Onam', 'Hayvan refahı', 'Çıkar beyanı'];
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full">
      <path
        d="M188 52 L272 82 V148 C 272 190, 230 218, 188 232 C 146 218, 104 190, 104 148 V82 Z"
        fill="#4f46e5"
        fillOpacity="0.15"
        stroke="#818cf8"
        strokeWidth="2.5"
      />
      <path d="M152 138 L180 166 L232 112" fill="none" stroke="#a5b4fc" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <text x="188" y="252" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.78">
        Bilimsel güven
      </text>
      {principles.map((label, index) => {
        const y = 48 + index * 32;
        const active = progress * principles.length > index;
        return (
          <g key={label}>
            <rect
              x="330"
              y={y}
              width="248"
              height="26"
              rx="8"
              fill={active ? '#4f46e5' : '#0f172a'}
              fillOpacity={active ? 0.24 : 0.45}
              stroke={active ? '#818cf8' : '#334155'}
              strokeWidth="1.6"
            />
            <text x="346" y={y + 18} fontSize="10.5" fontWeight="600" fill="currentColor">
              {label}
            </text>
            <text x="560" y={y + 18} textAnchor="end" fontSize="10" fill={active ? '#a5b4fc' : '#64748b'}>
              {active ? '✓' : '•'}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const ComparisonModel: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 640 260" className="h-full w-full">
    {[
      { x: 74, name: 'Bacteria', color: '#38bdf8', lines: ['Peptidoglikan', 'Ester lipit', 'Zarlı organel yok'] },
      { x: 252, name: 'Archaea', color: '#fbbf24', lines: ['S-tabaka', 'Eter lipit', 'Zarlı organel yok'] },
      { x: 430, name: 'Eukarya', color: '#4ade80', lines: ['Çekirdek', 'Zarlı organel', '80S ribozom'] },
    ].map((column, index) => (
      <g key={column.name} opacity={0.55 + Math.min(0.45, progress * 3 - index * 0.1)}>
        <rect x={column.x} y="56" width="142" height="150" rx="14" fill={column.color} fillOpacity="0.12" stroke={column.color} strokeWidth="2" />
        <text x={column.x + 71} y="82" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="currentColor">
          {column.name}
        </text>
        {column.lines.map((line, lineIndex) => (
          <text key={line} x={column.x + 71} y={112 + lineIndex * 26} textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.85">
            {line}
          </text>
        ))}
      </g>
    ))}
    <text x="320" y="238" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.72">
      Üç üst âlem: hücre planı ve moleküler imzalar
    </text>
  </svg>
);

const SceneGraphic: React.FC<{ scene: LessonVideoSceneData; progress: number; playing: boolean }> = ({
  scene,
  progress,
  playing,
}) => {
  const CustomRenderer = LESSON_SCENES_PART1[scene.id] ?? LESSON_SCENES_PART2[scene.id] ?? LESSON_SCENES_PART3[scene.id];
  if (CustomRenderer) {
    return <CustomRenderer progress={progress} playing={playing} />;
  }
  switch (scene.visual) {
    case 'timeline':
      return <Timelines progress={progress} />;
    case 'method':
      return <MethodFlow progress={progress} />;
    case 'virus':
      return <VirusModel progress={progress} />;
    case 'water':
      return <WaterModel progress={progress} />;
    case 'molecule':
      return <MoleculeModel progress={progress} />;
    case 'dna':
      return <DnaModel progress={progress} />;
    case 'enzyme':
      return <EnzymeModel progress={progress} />;
    case 'cell':
      return <CellModel progress={progress} />;
    case 'membrane':
      return <MembraneModel progress={progress} />;
    case 'taxonomy':
      return <TaxonomyModel progress={progress} />;
    case 'biodiversity':
      return <BiodiversityModel progress={progress} />;
    case 'ethics':
      return <EthicsModel progress={progress} />;
    case 'comparison':
      return <ComparisonModel progress={progress} />;
    default:
      return <Timelines progress={progress} />;
  }
};

const KIND_LABEL: Record<string, string> = {
  hook: 'GİRİŞ',
  daily: 'GÜNLÜK YAŞAM',
  core: 'ÇEKİRDEK BİLGİ',
  visual: 'GÖRSEL ANLATIM',
  quiz: 'MİNİ SORU',
  fact: 'BİLİYOR MUYDUN?',
  summary: 'ÖZET',
};

export const LessonVideoSceneStage: React.FC<LessonVideoSceneProps> = ({
  scene,
  accent,
  playing,
  progress,
  index = 0,
  total = 0,
}) => {
  const palette = accentFor(accent);
  const particles = Array.from({ length: 22 }, (_, i) => ({
    left: 5 + ((i * 41) % 90),
    top: 8 + ((i * 57) % 78),
    size: 2 + (i % 3) * 2,
    delay: (i % 6) * 0.6,
  }));
  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-slate-950 text-slate-100"
      style={{
        backgroundImage: `radial-gradient(circle at 20% 10%, ${palette.from}26, transparent 44%), radial-gradient(circle at 84% 90%, ${palette.to}1f, transparent 48%), linear-gradient(165deg, #061019 0%, #0b1622 58%, #060f18 100%)`,
      }}
    >
      {/* Hareketli aurora ışıkları */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: palette.from, opacity: 0.3 }}
        animate={playing ? { x: [0, 36, 0], y: [0, 22, 0], scale: [1, 1.18, 1] } : { opacity: 0.22 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: palette.to, opacity: 0.22 }}
        animate={playing ? { x: [0, -30, 0], y: [0, -18, 0], scale: [1, 1.14, 1] } : { opacity: 0.16 }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* İnce bilimsel ızgara */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Yukarıdan aşağıya gezinen ışık taraması */}
      {playing && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-24"
          style={{ background: `linear-gradient(180deg, transparent, ${palette.to}18, transparent)` }}
          animate={{ top: ['-15%', '115%'] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Köşe çerçeve vurguları */}
      <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-5 w-5 rounded-tl-md border-l-2 border-t-2" style={{ borderColor: `${palette.to}88` }} />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 rounded-br-md border-b-2 border-r-2" style={{ borderColor: `${palette.to}88` }} />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {particles.map((particle, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: particle.size,
              height: particle.size,
              backgroundColor: palette.to,
            }}
            animate={playing ? { y: [0, -10, 0], opacity: [0.15, 0.5, 0.15] } : { opacity: 0.25 }}
            transition={{ duration: 5 + (index % 4), repeat: Infinity, delay: particle.delay }}
          />
        ))}
      </div>

      {/* İçerik: başlık → diyagram → kavramlar → ilerleme */}
      <div className="relative flex h-full flex-col px-4 pb-2.5 pt-3 sm:px-6">
        <div className="flex items-center justify-between gap-2">
          <motion.span
            key={`${scene.id}-kind`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.18em]"
            style={{ borderColor: `${palette.to}66`, color: palette.soft, backgroundColor: `${palette.from}22` }}
          >
            {KIND_LABEL[scene.kind] ?? 'DERS'}
          </motion.span>
          <div className="flex items-center gap-2">
            {total > 0 && (
              <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
                {Array.from({ length: total }, (_, dotIndex) => (
                  <motion.span
                    key={dotIndex}
                    className="h-1.5 rounded-full"
                    animate={{
                      width: dotIndex === index ? 16 : 6,
                      opacity: dotIndex === index ? 1 : dotIndex < index ? 0.7 : 0.3,
                    }}
                    transition={{ duration: 0.3 }}
                    style={{ backgroundColor: palette.to }}
                  />
                ))}
              </div>
            )}
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">TYMM · 9. Sınıf Biyoloji</span>
          </div>
        </div>

        <motion.h3
          key={`${scene.id}-title`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mt-1.5 text-lg font-bold leading-tight tracking-tight text-white sm:text-xl"
        >
          {scene.title}
        </motion.h3>
        <motion.p
          key={`${scene.id}-sub`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="mt-1 text-[11px] leading-snug text-white/60 sm:text-xs"
        >
          {scene.takeaway}
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-1.5 h-[2px] w-14 origin-left rounded-full"
          style={{ background: `linear-gradient(90deg, ${palette.from}, ${palette.to})` }}
        />

        <div className="relative mt-1 min-h-0 flex-1">
          <SceneGraphic scene={scene} progress={clamped} playing={playing} />
        </div>

        {!scene.quiz && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {scene.terms.slice(0, 4).map((term, index) => (
              <motion.span
                key={term}
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.25 + index * 0.12 }}
                className="rounded-md border border-white/12 bg-white/[0.06] px-2 py-0.5 text-[9.5px] font-medium text-white/75"
              >
                {term}
              </motion.span>
            ))}
          </div>
        )}

        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full w-full origin-left rounded-full will-change-transform"
            style={{
              transform: `scaleX(${clamped})`,
              background: `linear-gradient(90deg, ${palette.from}, ${palette.to})`,
            }}
          />
        </div>
      </div>

      {scene.quiz && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-x-3 bottom-5 rounded-xl border border-white/15 bg-slate-900/85 p-3 backdrop-blur sm:inset-x-6"
        >
          <div className="text-[11px] font-bold uppercase tracking-wide text-amber-300">
            {scene.title}
          </div>
          <p className="mt-1 text-xs font-semibold text-white sm:text-sm">{scene.quiz.question}</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {scene.quiz.options.map((option, optionIndex) => {
              const revealed = clamped > 0.62;
              const correct = revealed && optionIndex === scene.quiz?.correctIndex;
              return (
                <motion.div
                  key={option}
                  className={`rounded-md border px-2 py-1 text-[10.5px] sm:text-[11px] ${
                    correct
                      ? 'border-emerald-400 bg-emerald-500/20 font-semibold text-emerald-200'
                      : 'border-white/10 bg-white/5 text-slate-200'
                  }`}
                  animate={correct ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                  transition={correct ? { duration: 0.6, repeat: Infinity, repeatDelay: 1.2 } : { duration: 0.2 }}
                >
                  {String.fromCharCode(65 + optionIndex)}) {option}
                </motion.div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="text-[10px] font-medium text-slate-300">
              {clamped > 0.62
                ? `Doğru cevap: ${String.fromCharCode(65 + (scene.quiz.correctIndex ?? 0))}) ${scene.quiz.options[scene.quiz.correctIndex ?? 0] ?? ''}`
                : 'Cevabı düşün…'}
            </span>
            <div className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full w-full origin-left rounded-full bg-amber-400 will-change-transform"
                style={{
                  transform: `scaleX(${Math.min(1, clamped / 0.62)})`,
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

