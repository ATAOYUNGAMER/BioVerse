import React from 'react';
import { motion } from 'motion/react';

export type SceneRenderer = React.FC<{ progress: number; playing: boolean }>;

const seg = (progress: number, count: number) =>
  Math.min(count - 1, Math.max(0, Math.floor(progress * count)));

/**
 * Ders 1–5 için sesle senkronize (progress 0 → 1) özel animasyon sahneleri.
 * Her sahne, anlatıcının o an okuduğu paragraftaki kavramları adım adım canlandırır.
 */
export const LESSON_SCENES_PART1: Record<string, SceneRenderer> = {
  /* ============ DERS 1: BİYOLOJİ BİLİMİNİN DÖNÜM NOKTALARI ============ */
  'lesson-milestones-s1': ({ progress, playing }) => {
    const step = seg(progress, 3);
    const zoom = 1 + progress * 0.45;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Çıplak göz -> Mercek -> Hücre dünyası */}
        <g opacity={step === 0 ? 1 : 0.45}>
          <ellipse cx="115" cy="130" rx="56" ry="30" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="115" cy="130" r="16" fill="#0284c7" />
          <circle cx="115" cy="130" r="7" fill="#020617" />
          <text x="115" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#bae6fd">Çıplak Göz</text>
        </g>
        <path d="M 185 130 L 250 130" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 4" />
        {/* Mercek */}
        <g transform={`translate(320, 130) scale(${0.92 + step * 0.08})`}>
          <circle r="44" fill="#0d9488" fillOpacity="0.18" stroke="#2dd4bf" strokeWidth="3.5" />
          <path d="M -18 -20 Q 0 -32 18 -20" fill="none" stroke="#99f6e4" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="30" y1="30" x2="54" y2="54" stroke="#2dd4bf" strokeWidth="7" strokeLinecap="round" />
          <text x="0" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#99f6e4">Mercek &amp; Mikroskop</text>
        </g>
        <path d="M 385 130 L 445 130" stroke="#34d399" strokeWidth="2.5" strokeDasharray="5 4" />
        {/* Açılan Mikro Dünya */}
        <g transform={`translate(525, 130) scale(${zoom > 1.2 ? 1.06 : 0.94})`} opacity={step >= 1 ? 1 : 0.35}>
          <circle r="54" fill="#064e3b" fillOpacity="0.55" stroke="#34d399" strokeWidth="2.5" />
          <motion.circle
            cx="-16"
            cy="-10"
            r="14"
            fill="#10b981"
            fillOpacity="0.45"
            stroke="#6ee7b7"
            strokeWidth="1.5"
            animate={playing ? { scale: [1, 1.12, 1] } : undefined}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <circle cx="18" cy="14" r="11" fill="#38bdf8" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="1.5" />
          <circle cx="14" cy="-22" r="7" fill="#fbbf24" fillOpacity="0.7" />
          <text x="0" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6ee7b7">Görünmeyen Dünya</text>
        </g>
      </svg>
    );
  },

  'lesson-milestones-s2': ({ progress }) => {
    const isHooke = progress >= 0.45;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Akşemseddin 15. yy */}
        <g opacity={isHooke ? 0.5 : 1}>
          <rect x="48" y="48" width="235" height="164" rx="16" fill="#0f172a" stroke="#14b8a6" strokeWidth={isHooke ? 1.5 : 3} />
          <text x="165" y="78" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5eead4">15. yy · Akşemseddin</text>
          <text x="165" y="98" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">“Hastalıklar canlı tohumlarla bulaşır”</text>
          {[-42, 0, 42].map((dx, i) => (
            <circle
              key={i}
              cx={165 + dx}
              cy={146 + Math.sin(progress * Math.PI * 4 + i) * 7}
              r="11"
              fill="#14b8a6"
              fillOpacity="0.35"
              stroke="#5eead4"
              strokeWidth="2"
            />
          ))}
          <text x="165" y="192" textAnchor="middle" fontSize="10" fill="#99f6e4">Mikrop fikrinin öncüsü</text>
        </g>

        {/* Robert Hooke 1665 mantar kesiti */}
        <g opacity={isHooke ? 1 : 0.42}>
          <rect x="335" y="48" width="255" height="164" rx="16" fill="#0f172a" stroke="#fbbf24" strokeWidth={isHooke ? 3 : 1.5} />
          <text x="462" y="78" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">1665 · Robert Hooke</text>
          <text x="462" y="98" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Mantar kesitindeki “Cellula” boşlukları</text>
          {/* Bal peteği ölü duvar hücreleri */}
          <g transform="translate(392, 114)">
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => (
                <rect
                  key={`${col}-${row}`}
                  x={col * 36}
                  y={row * 28}
                  width="32"
                  height="24"
                  rx="4"
                  fill="#78350f"
                  fillOpacity={isHooke && col === 1 && row === 0 ? 0.8 : 0.45}
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                />
              )),
            )}
          </g>
          <text x="462" y="192" textAnchor="middle" fontSize="10" fill="#fde68a">Ölü hücre duvarı → “Hücre” adı</text>
        </g>
      </svg>
    );
  },

  'lesson-milestones-s3': ({ progress }) => {
    const items = [
      { label: 'Leeuwenhoek', sub: 'Tek mercekli mikroskop', color: '#38bdf8' },
      { label: 'Pasteur', sub: 'Kuğu boyunlu balon', color: '#34d399' },
      { label: 'Mendel', sub: 'Bezelye kalıtım oranı', color: '#a3e635' },
      { label: 'Franklin', sub: 'Foto 51 (DNA sarmalı)', color: '#c084fc' },
      { label: 'CRISPR-Cas9', sub: 'Hedefli DNA kesimi', color: '#fbbf24' },
    ];
    const active = seg(progress, items.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <line x1="56" y1="128" x2="584" y2="128" stroke="#334155" strokeWidth="4" />
        <line x1="56" y1="128" x2={56 + progress * 528} y2="128" stroke="#2dd4bf" strokeWidth="4.5" strokeLinecap="round" />
        {items.map((it, idx) => {
          const x = 80 + idx * 120;
          const isCur = idx === active;
          const passed = idx <= active;
          const top = idx % 2 === 0;
          return (
            <g key={it.label}>
              <circle cx={x} cy="128" r={isCur ? 15 : 9} fill={passed ? it.color : '#0f172a'} stroke={it.color} strokeWidth="2.5" />
              <text x={x} y={top ? 82 : 172} textAnchor="middle" fontSize="12" fontWeight="800" fill={isCur ? '#ffffff' : it.color}>
                {it.label}
              </text>
              <text x={x} y={top ? 98 : 188} textAnchor="middle" fontSize="9.5" fill="#cbd5e1" opacity={isCur ? 1 : 0.7}>
                {it.sub}
              </text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-milestones-s4': ({ progress }) => {
    const active = seg(progress, 3);
    const cards = [
      { n: '1', title: 'Bütün canlılar hücreden oluşur', sub: 'Tek veya çok hücreli organizasyon' },
      { n: '2', title: 'Hücre yaşamın temel birimidir', sub: 'Yapı ve işlev birimi' },
      { n: '3', title: 'Hücreler bölünerek çoğalır', sub: 'Rudolf Virchow ilkesi' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {cards.map((c, i) => {
          const y = 38 + i * 66;
          const isCur = i === active;
          return (
            <g key={c.n} opacity={i <= active ? 1 : 0.38}>
              <rect
                x="68"
                y={y}
                width="504"
                height="54"
                rx="12"
                fill={isCur ? '#0f766e' : '#0f172a'}
                fillOpacity={isCur ? 0.38 : 0.85}
                stroke={isCur ? '#2dd4bf' : '#334155'}
                strokeWidth={isCur ? 2.5 : 1.5}
              />
              <circle cx="102" cy={y + 27} r="15" fill={isCur ? '#2dd4bf' : '#1e293b'} />
              <text x="102" y={y + 32} textAnchor="middle" fontSize="13" fontWeight="800" fill={isCur ? '#020617' : '#cbd5e1'}>
                {c.n}
              </text>
              <text x="132" y={y + 23} fontSize="12.5" fontWeight="700" fill="#ffffff">{c.title}</text>
              <text x="132" y={y + 40} fontSize="10.5" fill="#99f6e4">{c.sub}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-milestones-s5': ({ progress }) => {
    const active = seg(progress, 4);
    const leftNodes = [
      { y: 65, title: 'Fizik', sub: 'Mercek & Optik', color: '#38bdf8' },
      { y: 130, title: 'Matematik', sub: 'Kalıtım Oranları', color: '#a3e635' },
      { y: 195, title: 'Kimya', sub: 'Molekül & Bağlar', color: '#c084fc' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {leftNodes.map((n, i) => (
          <g key={n.title} opacity={active >= i || active === 3 ? 1 : 0.45}>
            <rect x="44" y={n.y - 22} width="150" height="44" rx="10" fill="#0f172a" stroke={n.color} strokeWidth="2" />
            <text x="119" y={n.y - 2} textAnchor="middle" fontSize="12" fontWeight="800" fill={n.color}>{n.title}</text>
            <text x="119" y={n.y + 13} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">{n.sub}</text>
            <line x1="194" y1={n.y} x2="275" y2="130" stroke={n.color} strokeWidth="2" strokeDasharray="4 4" />
          </g>
        ))}
        <circle cx="320" cy="130" r="46" fill="#0f766e" fillOpacity="0.32" stroke="#2dd4bf" strokeWidth="3" />
        <text x="320" y="126" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">BİYOLOJİ</text>
        <text x="320" y="143" textAnchor="middle" fontSize="10" fill="#99f6e4">Ortak Miras</text>
        <g opacity={progress > 0.48 ? 1 : 0.4}>
          <line x1="366" y1="130" x2="432" y2="85" stroke="#fbbf24" strokeWidth="2" />
          <line x1="366" y1="130" x2="432" y2="130" stroke="#fbbf24" strokeWidth="2" />
          <line x1="366" y1="130" x2="432" y2="175" stroke="#fbbf24" strokeWidth="2" />
          {['Hastane Kan Testi', 'Gıda Tazelik Testi', 'Adli DNA Analizi'].map((label, idx) => (
            <g key={label}>
              <rect x="434" y={65 + idx * 45} width="164" height="36" rx="9" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
              <text x="516" y={87 + idx * 45} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fde68a">{label}</text>
            </g>
          ))}
        </g>
      </svg>
    );
  },

  /* ============ DERS 2: BİLİMSEL ARAŞTIRMA SÜRECİ VE ETİK ============ */
  'lesson-scientific-method-s1': ({ progress }) => {
    const isEthics = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isEthics ? 0.55 : 1}>
          <rect x="65" y="64" width="215" height="132" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="172" y="106" textAnchor="middle" fontSize="14" fontWeight="800" fill="#bae6fd">Bilimsel Araştırma</text>
          <text x="172" y="132" textAnchor="middle" fontSize="11" fill="#cbd5e1">Gözlem → Hipotez → Deney</text>
          <text x="172" y="156" textAnchor="middle" fontSize="11" fill="#7dd3fc">Ölçülebilir Kanıt</text>
        </g>
        <text x="320" y="136" textAnchor="middle" fontSize="22" fontWeight="800" fill="#94a3b8">+</text>
        <g opacity={isEthics ? 1 : 0.45}>
          <rect x="360" y="64" width="215" height="132" rx="16" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2.5" />
          <text x="467" y="106" textAnchor="middle" fontSize="14" fontWeight="800" fill="#99f6e4">Bilimsel Etik</text>
          <text x="467" y="132" textAnchor="middle" fontSize="11" fill="#cbd5e1">Dürüstlük · Şeffaflık · Atıf</text>
          <text x="467" y="156" textAnchor="middle" fontSize="11" fill="#5eead4">Güvenilir Bilim</text>
        </g>
      </svg>
    );
  },

  'lesson-scientific-method-s2': ({ progress }) => {
    const steps = ['Gözlem', 'Problem', 'Hipotez', 'Tahmin', 'Kontrollü Deney', 'Veri & Sonuç'];
    const active = seg(progress, steps.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {steps.map((s, idx) => {
          const x = 68 + (idx % 3) * 190;
          const y = idx < 3 ? 66 : 162;
          const isCur = idx === active;
          const passed = idx <= active;
          return (
            <g key={s}>
              <rect
                x={x}
                y={y}
                width="156"
                height="52"
                rx="12"
                fill={isCur ? '#0284c7' : '#0f172a'}
                fillOpacity={isCur ? 0.45 : 0.85}
                stroke={passed ? '#38bdf8' : '#334155'}
                strokeWidth={isCur ? 2.5 : 1.5}
              />
              <text x={x + 78} y={y + 22} textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                ADIM {idx + 1}
              </text>
              <text x={x + 78} y={y + 39} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                {s}
              </text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-scientific-method-s3': ({ progress }) => {
    const active = seg(progress, 3);
    const vars = [
      { title: 'Bağımsız Değişken', role: 'NEDEN (Araştırmacı değiştirir)', ex: 'Örn: Işık / Gübre miktarı', color: '#38bdf8' },
      { title: 'Bağımlı Değişken', role: 'SONUÇ (Ölçülen tepki)', ex: 'Örn: Bitki boyu / Büyüme hızı', color: '#34d399' },
      { title: 'Kontrol Değişkeni', role: 'SABİT (Eşit tutulan koşullar)', ex: 'Örn: Toprak, sıcaklık, su', color: '#fbbf24' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {vars.map((v, i) => {
          const x = 40 + i * 195;
          const isCur = i === active;
          return (
            <g key={v.title} opacity={i <= active ? 1 : 0.45}>
              <rect
                x={x}
                y="55"
                width="175"
                height="150"
                rx="14"
                fill="#0f172a"
                stroke={v.color}
                strokeWidth={isCur ? 3 : 1.5}
              />
              <text x={x + 87} y="90" textAnchor="middle" fontSize="12" fontWeight="800" fill={v.color}>{v.title}</text>
              <text x={x + 87} y="120" textAnchor="middle" fontSize="10" fill="#ffffff">{v.role}</text>
              <rect x={x + 14} y="142" width="147" height="38" rx="8" fill="#1e293b" />
              <text x={x + 87} y="165" textAnchor="middle" fontSize="10" fill="#cbd5e1">{v.ex}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-scientific-method-s4': ({ progress }) => {
    const grow = 22 + progress * 44;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Kontrol Grubu */}
        <rect x="65" y="45" width="225" height="175" rx="16" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
        <text x="177" y="75" textAnchor="middle" fontSize="13" fontWeight="800" fill="#e2e8f0">Kontrol Grubu (Kıyas)</text>
        <rect x="145" y="165" width="64" height="24" rx="5" fill="#78350f" />
        <line x1="177" y1="165" x2="177" y2="128" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
        <circle cx="177" cy="122" r="12" fill="#22c55e" fillOpacity="0.7" />
        <text x="177" y="205" textAnchor="middle" fontSize="10" fill="#cbd5e1">Standart koşul · Tekrarlı ölçüm</text>

        {/* Deney Grubu */}
        <rect x="350" y="45" width="225" height="175" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="462" y="75" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7dd3fc">Deney Grubu (Etki)</text>
        <rect x="430" y="165" width="64" height="24" rx="5" fill="#78350f" />
        <line x1="462" y1="165" x2="462" y2={165 - grow} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="462" cy={165 - grow - 8} r="15" fill="#34d399" fillOpacity="0.85" />
        <text x="462" y="205" textAnchor="middle" fontSize="10" fill="#bae6fd">Değişken uygulandı · Kıyaslandı</text>
      </svg>
    );
  },

  'lesson-scientific-method-s5': ({ progress }) => {
    const active = seg(progress, 2);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={active === 0 ? 1 : 0.45}>
          <rect x="65" y="55" width="235" height="150" rx="16" fill="#450a0a" fillOpacity="0.5" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="182" y="92" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#fda4af">Etik İhlaller</text>
          <text x="182" y="124" textAnchor="middle" fontSize="11" fill="#fecdd3">✕ İntihal (Kaynak göstermeme)</text>
          <text x="182" y="148" textAnchor="middle" fontSize="11" fill="#fecdd3">✕ Veri uydurma / değiştirme</text>
          <text x="182" y="172" textAnchor="middle" fontSize="11" fill="#fecdd3">✕ Yanıltıcı eksen kesme</text>
        </g>
        <g opacity={active === 1 ? 1 : 0.45}>
          <rect x="340" y="55" width="235" height="150" rx="16" fill="#052e16" fillOpacity="0.5" stroke="#34d399" strokeWidth="2.5" />
          <text x="457" y="92" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#6ee7b7">Bilimsel Dürüstlük</text>
          <text x="457" y="124" textAnchor="middle" fontSize="11" fill="#d1fae5">✓ Doğru atıf ve kaynakça</text>
          <text x="457" y="148" textAnchor="middle" fontSize="11" fill="#d1fae5">✓ Ham veriyi koruma</text>
          <text x="457" y="172" textAnchor="middle" fontSize="11" fill="#d1fae5">✓ Negatif sonucu da paylaşma</text>
        </g>
      </svg>
    );
  },

  'lesson-scientific-method-s6': ({ progress }) => {
    const active = seg(progress, 3);
    const nodes = [
      { x: 115, title: 'Araştırmacı', sub: 'Makale & Veri', color: '#38bdf8' },
      { x: 320, title: 'Hakem Değerlendirmesi', sub: 'Bağımsız Denetim', color: '#a78bfa' },
      { x: 525, title: 'Açık Veri & Yayın', sub: 'Tekrarlanabilirlik', color: '#34d399' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <line x1="160" y1="130" x2="480" y2="130" stroke="#475569" strokeWidth="3" strokeDasharray="6 4" />
        {nodes.map((n, i) => (
          <g key={n.title} opacity={i <= active ? 1 : 0.45}>
            <rect x={n.x - 82} y="82" width="164" height="96" rx="14" fill="#0f172a" stroke={n.color} strokeWidth={i === active ? 3 : 1.5} />
            <text x={n.x} y="122" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={n.color}>{n.title}</text>
            <text x={n.x} y="144" textAnchor="middle" fontSize="10" fill="#cbd5e1">{n.sub}</text>
          </g>
        ))}
      </svg>
    );
  },

  'lesson-scientific-method-s7': ({ progress }) => {
    const keys = ['Kanıtlanabilirlik', 'Gönüllü Onam', 'Doğru Atıf', 'Şeffaflık'];
    const active = seg(progress, keys.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {keys.map((k, i) => {
          const x = 68 + (i % 2) * 268;
          const y = i < 2 ? 56 : 148;
          const isCur = i === active;
          return (
            <g key={k} opacity={i <= active ? 1 : 0.42}>
              <rect x={x} y={y} width="236" height="64" rx="14" fill={isCur ? '#0369a1' : '#0f172a'} fillOpacity={isCur ? 0.45 : 0.9} stroke={isCur ? '#7dd3fc' : '#334155'} strokeWidth="2" />
              <text x={x + 118} y={y + 37} textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
                ✓ {k}
              </text>
            </g>
          );
        })}
      </svg>
    );
  },

  /* ============ DERS 3: CANLILARIN ORTAK ÖZELLİKLERİ VE VİRÜSLER ============ */
  'lesson-living-traits-s1': ({ progress }) => {
    const isVirus = progress >= 0.48;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isVirus ? 0.5 : 1}>
          <circle cx="185" cy="130" r="66" fill="#064e3b" fillOpacity="0.45" stroke="#34d399" strokeWidth="3" />
          <circle cx="185" cy="130" r="22" fill="#10b981" fillOpacity="0.5" />
          <text x="185" y="218" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6ee7b7">Canlı Hücre</text>
        </g>
        <line x1="320" y1="45" x2="320" y2="215" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 5" />
        <text x="320" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fde68a">Canlılık Sınırı</text>
        <g opacity={isVirus ? 1 : 0.45} transform="translate(455, 120)">
          <polygon points="0,-38 33,-19 33,19 0,38 -33,19 -33,-19" fill="#4c1d95" stroke="#c084fc" strokeWidth="2.5" />
          <circle r="13" fill="none" stroke="#fde047" strokeWidth="2.5" />
          <text x="0" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#d8b4fe">Virüs (Hücresel Değil)</text>
        </g>
      </svg>
    );
  },

  'lesson-living-traits-s2': ({ progress }) => {
    const traits = [
      'Hücresel Yapı', 'Beslenme', 'Solunum', 'Boşaltım',
      'Hareket', 'Tepki Verme', 'Metabolizma', 'Homeostazi',
      'Uyum', 'Üreme', 'Büyüme',
    ];
    const active = seg(progress, traits.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {traits.map((t, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 44 + col * 142;
          const y = 38 + row * 68;
          const isCur = i === active;
          return (
            <g key={t} opacity={i <= active ? 1 : 0.35}>
              <rect x={x} y={y} width="128" height="48" rx="10" fill={isCur ? '#059669' : '#0f172a'} fillOpacity={isCur ? 0.5 : 0.9} stroke={isCur ? '#6ee7b7' : '#334155'} strokeWidth={isCur ? 2.5 : 1.5} />
              <text x={x + 64} y={y + 28} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">{t}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-living-traits-s3': ({ progress }) => {
    const active = seg(progress, 3);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Virüs ikosahedral kapsit + iç nükleik asit */}
        <g transform="translate(215, 130)">
          <polygon points="0,-64 56,-32 56,32 0,64 -56,32 -56,-32" fill="#3b0764" fillOpacity="0.6" stroke="#c084fc" strokeWidth={active === 0 ? 4 : 2.5} />
          <path d="M -22 -14 Q 0 -30 22 -14 Q 0 0 -22 14 Q 0 30 22 14" fill="none" stroke="#fde047" strokeWidth={active === 1 ? 4.5 : 3} />
          <text x="0" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e9d5ff">Kapsit + Tek Tip Nükleik Asit</text>
        </g>
        {/* Sağda: Neler YOK */}
        <g opacity={active >= 1 ? 1 : 0.45}>
          <rect x="355" y="54" width="235" height="152" rx="14" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
          <text x="472" y="84" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fda4af">Virüste Bulunmayanlar</text>
          <text x="472" y="116" textAnchor="middle" fontSize="11" fill="#cbd5e1">✕ Ribozom yoktur</text>
          <text x="472" y="140" textAnchor="middle" fontSize="11" fill="#cbd5e1">✕ Sitoplazma &amp; organel yoktur</text>
          <text x="472" y="164" textAnchor="middle" fontSize="11" fill="#cbd5e1">✕ Kendi ATP’sini üretemez</text>
        </g>
      </svg>
    );
  },

  'lesson-living-traits-s4': ({ progress }) => {
    const active = seg(progress, 3);
    const cols = [
      { title: 'Bakteri (Prokaryot)', items: ['✓ Hücre duvarı & zar', '✓ 70S Ribozom', '✓ Antibiyotikten etkilenir'], color: '#38bdf8' },
      { title: 'Ökaryot Hücre', items: ['✓ Zarlı çekirdek', '✓ 80S Ribozom & organel', '✓ Kendi ATP’sini üretir'], color: '#34d399' },
      { title: 'Virüs (Aselüler)', items: ['✕ Hücre & ribozom yok', '✕ Metabolizma yok', '✕ Antibiyotik etki etmez!'], color: '#f43f5e' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {cols.map((c, i) => {
          const x = 35 + i * 196;
          const isCur = i === active;
          return (
            <g key={c.title} opacity={i <= active ? 1 : 0.45}>
              <rect x={x} y="48" width="178" height="164" rx="14" fill="#0f172a" stroke={c.color} strokeWidth={isCur ? 3 : 1.5} />
              <text x={x + 89} y="80" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={c.color}>{c.title}</text>
              {c.items.map((it, k) => (
                <text key={it} x={x + 89} y={114 + k * 28} textAnchor="middle" fontSize="10.2" fill="#e2e8f0">{it}</text>
              ))}
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-living-traits-s5': ({ progress }) => {
    const active = seg(progress, 2);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={active === 0 ? 1 : 0.5}>
          <rect x="52" y="58" width="235" height="144" rx="14" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="169" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">Viral Mutasyon</text>
          <path d="M 95 134 Q 130 112 169 134 T 242 134" fill="none" stroke="#fde047" strokeWidth="3.5" />
          <circle cx={125 + progress * 80} cy="134" r="6" fill="#f43f5e" />
          <text x="169" y="174" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Genetik dizide hızlı değişim</text>
        </g>
        <path d="M 298 130 L 342 130" stroke="#34d399" strokeWidth="3" strokeDasharray="5 4" />
        <g opacity={active === 1 ? 1 : 0.5}>
          <rect x="352" y="58" width="235" height="144" rx="14" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
          <text x="469" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6ee7b7">Aşı &amp; Bağışıklık</text>
          <circle cx="469" cy="136" r="24" fill="#10b981" fillOpacity="0.25" stroke="#34d399" strokeWidth="2.5" />
          <text x="469" y="141" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6ee7b7">Antikor</text>
          <text x="469" y="178" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Hafıza hücreleri önceden hazırlanır</text>
        </g>
      </svg>
    );
  },

  'lesson-living-traits-s6': ({ progress }) => {
    const keys = [
      { t: 'Yalnızca Konak İçinde Çoğalma', s: 'Zorunlu hücre içi parazit' },
      { t: 'Tek Tip Nükleik Asit', s: 'Ya DNA ya da RNA taşır' },
      { t: 'Ribozom Yokluğu', s: 'Kendi proteinini sentezleyemez' },
    ];
    const active = seg(progress, keys.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {keys.map((k, i) => {
          const y = 42 + i * 66;
          const isCur = i === active;
          return (
            <g key={k.t} opacity={i <= active ? 1 : 0.4}>
              <rect x="78" y={y} width="484" height="52" rx="12" fill={isCur ? '#6d28d9' : '#0f172a'} fillOpacity={isCur ? 0.4 : 0.9} stroke={isCur ? '#c084fc' : '#334155'} strokeWidth="2" />
              <text x="320" y={y + 23} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">{k.t}</text>
              <text x="320" y={y + 41} textAnchor="middle" fontSize="10.5" fill="#ddd6fe">{k.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  /* ============ DERS 4: İNORGANİK BİLEŞİKLER ============ */
  'lesson-inorganic-s1': ({ progress }) => {
    const active = seg(progress, 3);
    const groups = [
      { t: 'Su (H₂O)', s: 'Evrensel çözücü & ısı dengesi', c: '#38bdf8' },
      { t: 'Mineraller', s: 'Düzenleyici & kofaktör', c: '#fbbf24' },
      { t: 'Asit, Baz, Tuz', s: 'pH ve ozmotik denge', c: '#34d399' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <rect x="170" y="32" width="300" height="44" rx="12" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
        <text x="320" y="59" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#f8fafc">
          İnorganikler: Enerji Vermez · Hazır Alınır
        </text>
        {groups.map((g, i) => {
          const x = 44 + i * 194;
          const isCur = i === active;
          return (
            <g key={g.t} opacity={i <= active ? 1 : 0.45}>
              <rect x={x} y="106" width="174" height="106" rx="14" fill="#0f172a" stroke={g.c} strokeWidth={isCur ? 3 : 1.5} />
              <text x={x + 87} y="148" textAnchor="middle" fontSize="14" fontWeight="800" fill={g.c}>{g.t}</text>
              <text x={x + 87} y="175" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">{g.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-inorganic-s2': ({ progress }) => {
    const active = seg(progress, 3);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Polar Su Molekülü */}
        <g transform="translate(175, 130)">
          <circle cx="0" cy="-14" r="32" fill="#dc2626" stroke="#fca5a5" strokeWidth="2.5" />
          <text x="0" y="-10" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">O (δ⁻)</text>
          <circle cx="-36" cy="24" r="18" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="2" />
          <text x="-36" y="29" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a">H⁺</text>
          <circle cx="36" cy="24" r="18" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="2" />
          <text x="36" y="29" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a">H⁺</text>
          <text x="0" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7dd3fc">Polar Yapı (Hidrojen Bağları)</text>
        </g>
        {/* 3 Özellik */}
        {[
          { t: '1. Kohezyon & Adezyon', s: 'Bitkilerde suyun ksilemle taşınması' },
          { t: '2. Yüksek Öz Isı', s: 'Vücut ve iklim sıcaklığını dengeler' },
          { t: '3. Evrensel Çözücü', s: 'Hücre içi tepkimelerin ortamı' },
        ].map((item, idx) => (
          <g key={item.t} opacity={idx === active ? 1 : 0.45}>
            <rect x="315" y={42 + idx * 64} width="280" height="52" rx="12" fill="#0f172a" stroke={idx === active ? '#38bdf8' : '#334155'} strokeWidth={idx === active ? 2.5 : 1.5} />
            <text x="455" y={64 + idx * 64} textAnchor="middle" fontSize="12" fontWeight="800" fill="#7dd3fc">{item.t}</text>
            <text x="455" y={82 + idx * 64} textAnchor="middle" fontSize="10.5" fill="#cbd5e1">{item.s}</text>
          </g>
        ))}
      </svg>
    );
  },

  'lesson-inorganic-s3': ({ progress }) => {
    const minerals = [
      { sym: 'Fe', name: 'Demir', role: 'Hemoglobin (O₂ taşıma)', color: '#ef4444' },
      { sym: 'Mg', name: 'Magnezyum', role: 'Klorofil merkez atomu', color: '#22c55e' },
      { sym: 'I', name: 'İyot', role: 'Tiroksin hormonu', color: '#a855f7' },
      { sym: 'Ca', name: 'Kalsiyum', role: 'Kemik, diş & kas kasılması', color: '#f8fafc' },
    ];
    const active = seg(progress, minerals.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {minerals.map((m, i) => {
          const x = 44 + i * 144;
          const isCur = i === active;
          return (
            <g key={m.sym} opacity={i <= active ? 1 : 0.45}>
              <rect x={x} y="54" width="128" height="152" rx="14" fill="#0f172a" stroke={m.color} strokeWidth={isCur ? 3 : 1.5} />
              <circle cx={x + 64} cy="100" r="24" fill={m.color} fillOpacity="0.22" stroke={m.color} strokeWidth="2" />
              <text x={x + 64} y="106" textAnchor="middle" fontSize="16" fontWeight="800" fill={m.color}>{m.sym}</text>
              <text x={x + 64} y="144" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">{m.name}</text>
              <text x={x + 64} y="166" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">{m.role}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-inorganic-s4': ({ progress }) => {
    const markerX = 80 + progress * 480;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <defs>
          <linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <rect x="70" y="106" width="500" height="24" rx="12" fill="url(#phGrad)" />
        <text x="85" y="92" fontSize="12" fontWeight="800" fill="#fca5a5">0 · ASİT (H⁺ ↑)</text>
        <text x="320" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#86efac">7 · NÖTR (Kan ≈ 7,4)</text>
        <text x="555" y="92" textAnchor="end" fontSize="12" fontWeight="800" fill="#93c5fd">14 · BAZ (OH⁻ ↑)</text>
        {/* Hareketli pH ibresi */}
        <polygon points={`${markerX},134 ${markerX - 10},152 ${markerX + 10},152`} fill="#fde047" />
        <rect x="155" y="176" width="330" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="320" y="203" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e0f2fe">
          Tampon sistemler kan pH’sını ~7,4 civarında sabit tutar
        </text>
      </svg>
    );
  },

  'lesson-inorganic-s5': ({ progress }) => {
    const pairs = [
      { k: 'Yüksek Öz Isı', v: 'Sıcaklık Dengesi', c: '#38bdf8' },
      { k: 'Kohezyon', v: 'Ksilemde Taşınma', c: '#34d399' },
      { k: 'Evrensel Çözücü', v: 'Tepkime Ortamı', c: '#fbbf24' },
    ];
    const active = seg(progress, pairs.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {pairs.map((p, i) => {
          const y = 44 + i * 66;
          const isCur = i === active;
          return (
            <g key={p.k} opacity={i <= active ? 1 : 0.42}>
              <rect x="76" y={y} width="210" height="48" rx="10" fill="#0f172a" stroke={p.c} strokeWidth={isCur ? 2.5 : 1.5} />
              <text x="181" y={y + 29} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={p.c}>{p.k}</text>
              <text x="320" y={y + 29} textAnchor="middle" fontSize="18" fontWeight="800" fill="#94a3b8">→</text>
              <rect x="354" y={y} width="210" height="48" rx="10" fill="#0f172a" stroke={p.c} strokeWidth={isCur ? 2.5 : 1.5} />
              <text x="459" y={y + 29} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">{p.v}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  /* ============ DERS 5: KARBONHİDRATLAR VE LİPİTLER ============ */
  'lesson-carbs-lipids-s1': ({ progress }) => {
    const isLipid = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isLipid ? 0.45 : 1}>
          <rect x="56" y="54" width="240" height="152" rx="16" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="176" y="92" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fde68a">Karbonhidratlar</text>
          <text x="176" y="122" textAnchor="middle" fontSize="11.5" fill="#ffffff">1. Sırada Hızlı Enerji</text>
          <text x="176" y="148" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Glikoz · Nişasta · Selüloz</text>
        </g>
        <g opacity={isLipid ? 1 : 0.45}>
          <rect x="344" y="54" width="240" height="152" rx="16" fill="#0f172a" stroke="#fb923c" strokeWidth="2.5" />
          <text x="464" y="92" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fed7aa">Lipitler</text>
          <text x="464" y="122" textAnchor="middle" fontSize="11.5" fill="#ffffff">Yoğun Enerji &amp; Hücre Zarı</text>
          <text x="464" y="148" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Trigliserit · Fosfolipit · Steroit</text>
        </g>
      </svg>
    );
  },

  'lesson-carbs-lipids-s2': ({ progress }) => {
    const active = seg(progress, 3);
    const groups = [
      { t: 'Monosakkarit', s: 'Tek şeker (Glikoz)', count: 1, c: '#fbbf24' },
      { t: 'Disakkarit', s: 'İki şeker (Maltoz, Sükroz)', count: 2, c: '#fb923c' },
      { t: 'Polisakkarit', s: 'Çok şeker (Nişasta, Glikojen)', count: 4, c: '#f59e0b' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {groups.map((g, i) => {
          const x = 44 + i * 194;
          const isCur = i === active;
          return (
            <g key={g.t} opacity={i <= active ? 1 : 0.4}>
              <rect x={x} y="48" width="174" height="164" rx="14" fill="#0f172a" stroke={g.c} strokeWidth={isCur ? 3 : 1.5} />
              <g transform={`translate(${x + 87 - (g.count - 1) * 14}, 105)`}>
                {Array.from({ length: g.count }).map((_, k) => (
                  <polygon key={k} points="0,-13 11,-6 11,6 0,13 -11,6 -11,-6" transform={`translate(${k * 28}, 0)`} fill={g.c} fillOpacity="0.3" stroke={g.c} strokeWidth="2" />
                ))}
              </g>
              <text x={x + 87} y="154" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">{g.t}</text>
              <text x={x + 87} y="176" textAnchor="middle" fontSize="10" fill="#cbd5e1">{g.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-carbs-lipids-s3': ({ progress }) => {
    const gap = Math.max(0, (1 - Math.min(1, progress * 1.4)) * 46);
    const h2oY = 128 + progress * 62;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* İki şeker birleşip Glikozidik bağ kuruyor */}
        <polygon points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12" transform={`translate(${265 - gap}, 115)`} fill="#fbbf24" fillOpacity="0.3" stroke="#fbbf24" strokeWidth="2.5" />
        <polygon points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12" transform={`translate(${375 + gap}, 115)`} fill="#fbbf24" fillOpacity="0.3" stroke="#fbbf24" strokeWidth="2.5" />
        {gap < 18 && (
          <g>
            <line x1="286" y1="115" x2="354" y2="115" stroke="#fde047" strokeWidth="5" />
            <text x="320" y="96" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">Glikozidik Bağ</text>
          </g>
        )}
        <circle cx="320" cy={h2oY} r="16" fill="#0284c7" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2" />
        <text x="320" y={h2oY + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#bae6fd">+ H₂O</text>
        <text x="320" y="232" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#cbd5e1">
          Dehidrasyon: Su çıkar, bağ kurulur · Hidroliz: Su girer, bağ kırılır
        </text>
      </svg>
    );
  },

  'lesson-carbs-lipids-s4': ({ progress }) => {
    const items = [
      { t: 'Nişasta', s: 'Bitkilerde depo', c: '#fbbf24' },
      { t: 'Glikojen', s: 'Hayvan ve mantarda depo', c: '#f97316' },
      { t: 'Selüloz', s: 'Bitki hücre duvarı', c: '#22c55e' },
      { t: 'Kitin', s: 'Mantar çeperi & dış iskelet', c: '#a78bfa' },
    ];
    const active = seg(progress, items.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {items.map((it, i) => {
          const x = 44 + i * 144;
          const isCur = i === active;
          return (
            <g key={it.t} opacity={i <= active ? 1 : 0.42}>
              <rect x={x} y="60" width="128" height="140" rx="14" fill="#0f172a" stroke={it.c} strokeWidth={isCur ? 3 : 1.5} />
              <text x={x + 64} y="114" textAnchor="middle" fontSize="14" fontWeight="800" fill={it.c}>{it.t}</text>
              <text x={x + 64} y="144" textAnchor="middle" fontSize="10.5" fill="#e2e8f0">{it.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-carbs-lipids-s5': ({ progress }) => {
    const active = seg(progress, 2);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Trigliserit: 1 Gliserol + 3 Yağ Asidi */}
        <g transform="translate(80, 56)">
          <rect x="0" y="16" width="44" height="118" rx="10" fill="#fb923c" fillOpacity="0.35" stroke="#fb923c" strokeWidth="2.5" />
          <text x="22" y="80" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fed7aa" transform="rotate(-90 22 80)">Gliserol</text>
          {[32, 75, 118].map((y, idx) => (
            <g key={idx}>
              <line x1="44" y1={y} x2="86" y2={y} stroke="#fde047" strokeWidth="3" />
              <path d={`M 86 ${y} Q 120 ${y - 8} 155 ${y} T 220 ${y}`} fill="none" stroke="#fbbf24" strokeWidth="4" />
            </g>
          ))}
          <text x="125" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fde68a">
            3 Ester Bağı · Lipitler polimer değildir
          </text>
        </g>
        <g opacity={active === 1 ? 1 : 0.45}>
          <rect x="355" y="64" width="230" height="132" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="470" y="100" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#7dd3fc">Doymuş vs Doymamış</text>
          <text x="470" y="130" textAnchor="middle" fontSize="10.5" fill="#e2e8f0">Doymuş: Tek bağ · Oda sıcaklığında katı</text>
          <text x="470" y="156" textAnchor="middle" fontSize="10.5" fill="#bae6fd">Doymamış: Çift bağ · Sıvı yağlar</text>
        </g>
      </svg>
    );
  },

  'lesson-carbs-lipids-s6': ({ progress }) => {
    const wave = Math.sin(progress * Math.PI * 4) * 3;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <text x="320" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#bae6fd">Su Ortamı (Hidrofilik Başlar)</text>
        {Array.from({ length: 11 }).map((_, idx) => {
          const x = 95 + idx * 45;
          return (
            <g key={idx}>
              <circle cx={x} cy={82 + wave} r="12" fill="#38bdf8" />
              <line x1={x - 4} y1={94 + wave} x2={x - 4} y2="128" stroke="#fbbf24" strokeWidth="2.5" />
              <line x1={x + 4} y1={94 + wave} x2={x + 4} y2="128" stroke="#fbbf24" strokeWidth="2.5" />
              <circle cx={x} cy={184 - wave} r="12" fill="#38bdf8" />
              <line x1={x - 4} y1={172 - wave} x2={x - 4} y2="138" stroke="#fbbf24" strokeWidth="2.5" />
              <line x1={x + 4} y1={172 - wave} x2={x + 4} y2="138" stroke="#fbbf24" strokeWidth="2.5" />
            </g>
          );
        })}
        <text x="320" y="232" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fde68a">
          İç Bölge: Hidrofobik Kuyruklar (Sudan Kaçan Çift Tabaka)
        </text>
      </svg>
    );
  },

  'lesson-carbs-lipids-s7': ({ progress }) => {
    const tests = [
      { reagent: 'Benedikt', target: 'İndirgen Şeker', color: '#f97316' },
      { reagent: 'İyot (Lugol)', target: 'Nişasta', color: '#6366f1' },
      { reagent: 'Sudan III', target: 'Lipitler', color: '#ef4444' },
      { reagent: 'Biüret', target: 'Proteinler', color: '#a855f7' },
    ];
    const active = seg(progress, tests.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {tests.map((t, i) => {
          const x = 66 + i * 136;
          const isCur = i === active;
          return (
            <g key={t.reagent} opacity={i <= active ? 1 : 0.45}>
              <rect x={x} y="56" width="56" height="114" rx="22" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
              <rect x={x + 5} y={isCur ? 94 : 112} width="46" height={isCur ? 70 : 52} rx="18" fill={t.color} fillOpacity="0.82" />
              <text x={x + 28} y="196" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{t.reagent}</text>
              <text x={x + 28} y="214" textAnchor="middle" fontSize="10" fill="#cbd5e1">{t.target}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-carbs-lipids-s8': ({ progress }) => {
    const nextTopics = ['Proteinler', 'Nükleik Asitler', 'Vitaminler', 'ATP'];
    const active = seg(progress, nextTopics.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <text x="320" y="64" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ddd6fe">Sıradaki Konu</text>
        {nextTopics.map((t, i) => {
          const x = 44 + i * 144;
          const isCur = i === active;
          return (
            <g key={t} opacity={i <= active ? 1 : 0.45}>
              <rect x={x} y="96" width="128" height="84" rx="14" fill={isCur ? '#6d28d9' : '#0f172a'} fillOpacity={isCur ? 0.45 : 0.9} stroke="#a78bfa" strokeWidth={isCur ? 3 : 1.5} />
              <text x={x + 64} y="144" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">{t}</text>
            </g>
          );
        })}
      </svg>
    );
  },
};
