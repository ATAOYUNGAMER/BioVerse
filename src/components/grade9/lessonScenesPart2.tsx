import React from 'react';
import { motion } from 'motion/react';
import type { SceneRenderer } from './lessonScenesPart1';

const seg = (progress: number, count: number) =>
  Math.min(count - 1, Math.max(0, Math.floor(progress * count)));

/**
 * Ders 6–10 için sesle senkronize (progress 0 → 1) özel animasyon sahneleri.
 */
export const LESSON_SCENES_PART2: Record<string, SceneRenderer> = {
  /* ============ DERS 6: PROTEİNLER, NÜKLEİK ASİTLER, VİTAMİNLER VE ATP ============ */
  'lesson-proteins-nucleic-s1': ({ progress }) => {
    const active = seg(progress, 4);
    const items = [
      { t: 'Proteinler', s: 'Yapı, enzim & taşıma', c: '#38bdf8' },
      { t: 'Nükleik Asitler', s: 'DNA & RNA kalıtımı', c: '#a78bfa' },
      { t: 'ATP', s: 'Doğrudan enerji birimi', c: '#fbbf24' },
      { t: 'Vitaminler', s: 'Koenzim düzenleyici', c: '#34d399' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {items.map((it, i) => {
          const x = 44 + i * 144;
          const isCur = i === active;
          return (
            <g key={it.t} opacity={i <= active ? 1 : 0.42}>
              <rect x={x} y="60" width="128" height="140" rx="14" fill="#0f172a" stroke={it.c} strokeWidth={isCur ? 3 : 1.5} />
              <text x={x + 64} y="114" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={it.c}>{it.t}</text>
              <text x={x + 64} y="144" textAnchor="middle" fontSize="10" fill="#e2e8f0">{it.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-proteins-nucleic-s2': ({ progress }) => {
    const isDenat = progress >= 0.55;
    const colors = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#f472b6'];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Amino asit polipeptit zinciri -> 3B katlı protein -> Denatürasyon */}
        <g opacity={isDenat ? 0.5 : 1}>
          <rect x="44" y="48" width="250" height="164" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="169" y="78" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#7dd3fc">Peptit Bağı &amp; 3B Katlanma</text>
          {colors.map((c, i) => (
            <g key={i}>
              <circle cx={88 + i * 40} cy={126 + Math.sin(i * 1.4) * 14} r="12" fill={c} />
              {i < colors.length - 1 && (
                <line x1={100 + i * 40} y1={126 + Math.sin(i * 1.4) * 14} x2={116 + i * 40} y2={126 + Math.sin((i + 1) * 1.4) * 14} stroke="#cbd5e1" strokeWidth="3" />
              )}
            </g>
          ))}
          <text x="169" y="184" textAnchor="middle" fontSize="10.5" fill="#bae6fd">Amino asitler → Polipeptit → İşlevsel 3B</text>
        </g>

        <g opacity={isDenat ? 1 : 0.45}>
          <rect x="336" y="48" width="260" height="164" rx="16" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="466" y="78" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fda4af">Denatürasyon (Yüksek Isı / pH)</text>
          <path d="M 372 132 Q 405 114 438 132 T 504 132 T 562 132" fill="none" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
          <text x="466" y="166" textAnchor="middle" fontSize="10.5" fill="#fecdd3">3B şekil bozulur, görev durur</text>
          <text x="466" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fde68a">Peptit bağları KOPMAZ!</text>
        </g>
      </svg>
    );
  },

  'lesson-proteins-nucleic-s3': ({ progress }) => {
    const active = seg(progress, 3);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Nükleotit 3 Parça */}
        <g opacity={active === 0 ? 1 : 0.55} transform="translate(150, 125)">
          <circle cx="-62" cy="-22" r="18" fill="#f59e0b" fillOpacity="0.35" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="-62" y="-17" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde68a">Fosfat</text>
          <line x1="-44" y1="-15" x2="-18" y2="-4" stroke="#cbd5e1" strokeWidth="3" />
          <polygon points="0,-24 22,-8 14,18 -14,18 -22,-8" fill="#38bdf8" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="3" textAnchor="middle" fontSize="10" fontWeight="800" fill="#bae6fd">5C Şeker</text>
          <line x1="20" y1="0" x2="46" y2="0" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="46" y="-16" width="52" height="32" rx="8" fill="#a78bfa" fillOpacity="0.35" stroke="#c084fc" strokeWidth="2.5" />
          <text x="72" y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#e9d5ff">Azotlu Baz</text>
          <text x="6" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#cbd5e1">1 Nükleotit = Fosfat + Şeker + Baz</text>
        </g>

        {/* DNA vs RNA */}
        <g opacity={active >= 1 ? 1 : 0.45}>
          <rect x="345" y="44" width="250" height="78" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="470" y="70" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7dd3fc">DNA · Çift Zincir</text>
          <text x="470" y="96" textAnchor="middle" fontSize="10.5" fill="#e2e8f0">Deoksiriboz · A, T, G, C</text>

          <rect x="345" y="138" width="250" height="78" rx="12" fill="#0f172a" stroke="#c084fc" strokeWidth="2" />
          <text x="470" y="164" textAnchor="middle" fontSize="13" fontWeight="800" fill="#d8b4fe">RNA · Tek Zincir</text>
          <text x="470" y="190" textAnchor="middle" fontSize="10.5" fill="#e2e8f0">Riboz · A, U (Urasil), G, C</text>
        </g>
      </svg>
    );
  },

  'lesson-proteins-nucleic-s4': ({ progress }) => {
    const isWater = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isWater ? 0.45 : 1}>
          <rect x="54" y="54" width="248" height="152" rx="16" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="178" y="88" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">Yağda Çözünenler</text>
          <text x="178" y="124" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fbbf24">A · D · E · K</text>
          <text x="178" y="158" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Karaciğerde depolanabilir</text>
          <text x="178" y="178" textAnchor="middle" fontSize="10" fill="#94a3b8">Eksikliği geç belirti verir</text>
        </g>
        <g opacity={isWater ? 1 : 0.45}>
          <rect x="338" y="54" width="248" height="152" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="462" y="88" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7dd3fc">Suda Çözünenler</text>
          <text x="462" y="124" textAnchor="middle" fontSize="20" fontWeight="800" fill="#38bdf8">B · C</text>
          <text x="462" y="158" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Depolanmaz, fazlası idrarla atılır</text>
          <text x="462" y="178" textAnchor="middle" fontSize="10" fill="#94a3b8">Günlük düzenli alınmalıdır</text>
        </g>
      </svg>
    );
  },

  'lesson-proteins-nucleic-s5': ({ progress }) => {
    const breakBond = progress >= 0.45;
    const p3Offset = breakBond ? (progress - 0.45) * 85 : 0;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Adenin + Riboz + 3 Fosfat */}
        <g transform="translate(86, 122)">
          <rect x="0" y="-22" width="84" height="44" rx="10" fill="#8b5cf6" fillOpacity="0.35" stroke="#a78bfa" strokeWidth="2" />
          <text x="42" y="5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ddd6fe">Adenin</text>
          <line x1="84" y1="0" x2="108" y2="0" stroke="#cbd5e1" strokeWidth="3" />
          <polygon points="136,-22 162,-6 152,20 120,20 110,-6" fill="#14b8a6" fillOpacity="0.35" stroke="#2dd4bf" strokeWidth="2" />
          <text x="136" y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#99f6e4">Riboz</text>
          <line x1="162" y1="0" x2="196" y2="0" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="218" cy="0" r="20" fill="#f59e0b" fillOpacity="0.35" stroke="#fbbf24" strokeWidth="2" />
          <text x="218" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">P</text>
          <path d="M 238 0 Q 252 -12 266 0" fill="none" stroke="#fde047" strokeWidth="3.5" />
          <circle cx="286" cy="0" r="20" fill="#f59e0b" fillOpacity="0.35" stroke="#fbbf24" strokeWidth="2" />
          <text x="286" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">P</text>
          {/* Yüksek enerjili son fosfat bağı kopuyor */}
          {!breakBond && <path d="M 306 0 Q 322 -14 338 0" fill="none" stroke="#ef4444" strokeWidth="4" />}
          <circle cx={358 + p3Offset} cy={-p3Offset * 0.4} r="20" fill="#ef4444" fillOpacity="0.4" stroke="#fca5a5" strokeWidth="2.5" />
          <text x={358 + p3Offset} y={5 - p3Offset * 0.4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">Pᵢ</text>
          {breakBond && (
            <text x="358" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fde047">⚡ Enerji Açığa Çıkar (ADP + Pᵢ)</text>
          )}
        </g>
        <text x="320" y="226" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#cbd5e1">
          ATP hücre içinde üretilir ve tüketilir · Depolanamaz
        </text>
      </svg>
    );
  },

  'lesson-proteins-nucleic-s6': ({ progress }) => {
    const keys = [
      { k: 'Urasil (U)', v: 'Yalnızca RNA’da bulunur', c: '#c084fc' },
      { k: 'Yüksek Enerjili Fosfat Bağı', v: 'ATP molekülünde bulunur', c: '#fbbf24' },
      { k: 'A, D, E, K Vitaminleri', v: 'Yağda çözünür & depolanır', c: '#34d399' },
    ];
    const active = seg(progress, keys.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {keys.map((item, i) => {
          const y = 44 + i * 66;
          const isCur = i === active;
          return (
            <g key={item.k} opacity={i <= active ? 1 : 0.42}>
              <rect x="64" y={y} width="512" height="50" rx="12" fill={isCur ? '#1e293b' : '#0f172a'} stroke={item.c} strokeWidth={isCur ? 2.5 : 1.5} />
              <text x="190" y={y + 30} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={item.c}>{item.k}</text>
              <text x="325" y={y + 30} textAnchor="middle" fontSize="16" fontWeight="800" fill="#94a3b8">→</text>
              <text x="455" y={y + 30} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">{item.v}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  /* ============ DERS 7: ENZİMLERİN YAPISI VE KİNETİĞİ ============ */
  'lesson-enzymes-s1': ({ progress, playing }) => {
    const speed = 1 + progress * 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <rect x="65" y="54" width="220" height="152" rx="16" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <text x="175" y="88" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#cbd5e1">Enzimsiz Tepkime</text>
        <circle cx={105 + progress * 110} cy="136" r="10" fill="#94a3b8" />
        <text x="175" y="182" textAnchor="middle" fontSize="11" fill="#94a3b8">Yavaş (Yüksek Engel)</text>

        <rect x="355" y="54" width="220" height="152" rx="16" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
        <text x="465" y="88" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#6ee7b7">Enzimli Tepkime (Kataliz)</text>
        <motion.circle
          cx={395 + ((progress * speed) % 1) * 135}
          cy="136"
          r="11"
          fill="#34d399"
          animate={playing ? { scale: [1, 1.15, 1] } : undefined}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
        <text x="465" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#a7f3d0">Çok Hızlı · Enzim Tükenmez</text>
      </svg>
    );
  },

  'lesson-enzymes-s2': ({ progress }) => {
    const ballX = 110 + progress * 410;
    const t = progress;
    const ballY = 190 - Math.sin(t * Math.PI) * 58;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Enzimsiz yüksek tepe (kesikli) vs Enzimli alçak tepe */}
        <path d="M 90 194 Q 310 18 540 194" fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="6 5" />
        <text x="315" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fda4af">Enzimsiz Aktivasyon Enerjisi (Yüksek)</text>
        <path d="M 90 194 Q 310 92 540 194" fill="none" stroke="#2dd4bf" strokeWidth="4" />
        <text x="315" y="156" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#5eead4">Enzimle Düşürülen Engel</text>
        <circle cx={ballX} cy={ballY} r="9" fill="#fde047" />
        <text x="320" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="#cbd5e1">
          Enzim toplam tepkime enerjisini (ΔH) değiştirmez; yalnızca engeli düşürür
        </text>
      </svg>
    );
  },

  'lesson-enzymes-s3': ({ progress }) => {
    const bind = Math.sin(progress * Math.PI);
    const subY = 72 + bind * 58;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* Anahtar-Kilit / Aktif Bölge */}
        <path
          d="M 190 120 L 270 120 L 290 156 L 350 156 L 370 120 L 450 120 A 130 92 0 1 1 190 120 Z"
          fill="#0f766e"
          fillOpacity="0.45"
          stroke="#2dd4bf"
          strokeWidth="3"
        />
        <polygon points="274,-22 366,-22 346,16 294,16" transform={`translate(0, ${subY})`} fill="#fbbf24" fillOpacity="0.85" stroke="#fde68a" strokeWidth="2" />
        <text x="320" y={subY + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">Substrat</text>
        <text x="320" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill="#99f6e4">Aktif Bölge (Özgül Uyum)</text>
        <text x="320" y="238" textAnchor="middle" fontSize="11" fontWeight="700" fill="#cbd5e1">
          {bind > 0.7 ? 'Enzim–Substrat Kompleksi Kuruldu → Ürün' : 'Her enzim yalnızca özgül substratına bağlanır'}
        </text>
      </svg>
    );
  },

  'lesson-enzymes-s4': ({ progress }) => {
    const markerX = 110 + progress * 410;
    const isDenat = progress > 0.68;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <line x1="90" y1="200" x2="550" y2="200" stroke="#64748b" strokeWidth="2" />
        <line x1="90" y1="45" x2="90" y2="200" stroke="#64748b" strokeWidth="2" />
        <path d="M 105 194 Q 245 180 325 64 Q 395 64 460 194" fill="none" stroke="#38bdf8" strokeWidth="4" />
        <circle cx="340" cy="64" r="7" fill="#34d399" />
        <text x="340" y="46" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6ee7b7">Optimum (~37 °C)</text>
        <circle cx={Math.min(markerX, 460)} cy={isDenat ? 168 : 110} r="8" fill={isDenat ? '#f43f5e' : '#fbbf24'} />
        <text x="485" y="138" fontSize="11" fontWeight="800" fill="#fda4af">Denatürasyon (&gt;55 °C)</text>
        <text x="150" y="138" fontSize="11" fontWeight="700" fill="#7dd3fc">0 °C: Yapı sağlam (yavaş)</text>
      </svg>
    );
  },

  'lesson-enzymes-s5': ({ progress }) => {
    const active = seg(progress, 3);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {/* pH, Substrat Doygunluğu, Yüzey Alanı */}
        <g opacity={active === 0 ? 1 : 0.45}>
          <rect x="40" y="54" width="175" height="152" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="127" y="84" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7dd3fc">pH Çan Eğrisi</text>
          <path d="M 66 168 Q 127 88 188 168" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="127" y="190" textAnchor="middle" fontSize="10" fill="#cbd5e1">Pepsin ~2 · Katalaz ~7,4</text>
        </g>
        <g opacity={active === 1 ? 1 : 0.45}>
          <rect x="232" y="54" width="175" height="152" rx="14" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
          <text x="319" y="84" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fde68a">Substrat Doygunluğu</text>
          <path d="M 256 168 Q 295 106 382 106" fill="none" stroke="#fbbf24" strokeWidth="3.5" />
          <text x="319" y="190" textAnchor="middle" fontSize="10" fill="#cbd5e1">Aktif bölgeler dolunca sabit</text>
        </g>
        <g opacity={active === 2 ? 1 : 0.45}>
          <rect x="424" y="54" width="175" height="152" rx="14" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
          <text x="511" y="84" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6ee7b7">Yüzey Alanı</text>
          <rect x="458" y="114" width="38" height="38" rx="6" fill="#34d399" fillOpacity="0.3" stroke="#34d399" strokeWidth="2" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={522 + (k % 2) * 20} y={114 + Math.floor(k / 2) * 20} width="16" height="16" rx="3" fill="#34d399" fillOpacity="0.65" />
          ))}
          <text x="511" y="190" textAnchor="middle" fontSize="10" fill="#cbd5e1">Kıyılmış doku daha hızlı</text>
        </g>
      </svg>
    );
  },

  'lesson-enzymes-s6': ({ progress }) => {
    const joined = progress >= 0.48;
    const gap = joined ? 0 : (1 - progress * 2) * 40;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g transform={`translate(${240 - gap}, 125)`}>
          <rect x="-80" y="-44" width="150" height="88" rx="18" fill="#0284c7" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="-5" y="0" textAnchor="middle" fontSize="13" fontWeight="800" fill="#bae6fd">Apoenzim</text>
          <text x="-5" y="18" textAnchor="middle" fontSize="10" fill="#cbd5e1">(Protein Kısım)</text>
        </g>
        <g transform={`translate(${370 + gap}, 125)`}>
          <rect x="-46" y="-32" width="120" height="64" rx="14" fill="#f59e0b" fillOpacity="0.35" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="14" y="-2" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fde68a">Kofaktör / Koenzim</text>
          <text x="14" y="16" textAnchor="middle" fontSize="10" fill="#fef3c7">Mineral veya Vitamin</text>
        </g>
        <text x="320" y="216" textAnchor="middle" fontSize="13" fontWeight="800" fill={joined ? '#6ee7b7' : '#cbd5e1'}>
          {joined ? '✓ Apoenzim + Yardımcı Kısım = Aktif Holoenzim' : 'Bileşik Enzim (Holoenzim) Oluşumu'}
        </text>
      </svg>
    );
  },

  'lesson-enzymes-s7': ({ progress }) => {
    const active = seg(progress, 3);
    const items = [
      { t: 'Grafik Tepe Noktası', v: 'Optimum koşul (En yüksek hız)', c: '#34d399' },
      { t: 'Tepe Sonrası Düşüş', v: 'Denatürasyon (3B yapı bozulur)', c: '#f43f5e' },
      { t: 'Tepkime Sonrası Enzim', v: 'Değişmeden çıkar, tekrar kullanılır', c: '#38bdf8' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {items.map((it, i) => {
          const y = 44 + i * 66;
          return (
            <g key={it.t} opacity={i <= active ? 1 : 0.42}>
              <rect x="74" y={y} width="492" height="50" rx="12" fill="#0f172a" stroke={it.c} strokeWidth={i === active ? 2.5 : 1.5} />
              <text x="320" y={y + 21} textAnchor="middle" fontSize="12" fontWeight="800" fill={it.c}>{it.t}</text>
              <text x="320" y={y + 39} textAnchor="middle" fontSize="10.5" fill="#e2e8f0">{it.v}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  /* ============ DERS 8: PROKARYOT VE ÖKARYOT HÜCRELER ============ */
  'lesson-cells-s1': ({ progress }) => {
    const isEuk = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isEuk ? 0.5 : 1}>
          <rect x="65" y="74" width="210" height="112" rx="56" fill="#064e3b" fillOpacity="0.45" stroke="#34d399" strokeWidth="3" />
          <path d="M 130 130 Q 155 110 175 130 T 215 130" fill="none" stroke="#fde047" strokeWidth="3.5" />
          <text x="170" y="216" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6ee7b7">Prokaryot Hücre</text>
        </g>
        <g opacity={isEuk ? 1 : 0.45}>
          <circle cx="465" cy="130" r="68" fill="#172554" fillOpacity="0.5" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="465" cy="130" r="24" fill="#4f46e5" fillOpacity="0.6" stroke="#a5b4fc" strokeWidth="2" />
          <ellipse cx="422" cy="112" rx="14" ry="7" fill="#ef4444" />
          <text x="465" y="216" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7dd3fc">Ökaryot Hücre</text>
        </g>
      </svg>
    );
  },

  'lesson-cells-s2': ({ progress }) => {
    const active = seg(progress, 3);
    const pts = [
      { t: 'Çekirdek Zarı Yok', s: 'DNA nükleoid bölgesinde serbesttir', c: '#fbbf24' },
      { t: 'Zarlı Organel Yok', s: 'Mitokondri, ER, Golgi bulunmaz', c: '#f43f5e' },
      { t: '70S Ribozom Var', s: 'Protein sentezi tüm hücrelerde ortaktır', c: '#34d399' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {pts.map((p, i) => {
          const x = 44 + i * 194;
          return (
            <g key={p.t} opacity={i <= active ? 1 : 0.42}>
              <rect x={x} y="58" width="174" height="144" rx="14" fill="#0f172a" stroke={p.c} strokeWidth={i === active ? 3 : 1.5} />
              <text x={x + 87} y="108" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.c}>{p.t}</text>
              <text x={x + 87} y="142" textAnchor="middle" fontSize="10.5" fill="#e2e8f0">{p.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-cells-s3': ({ progress }) => {
    const orgs = [
      { t: 'Çekirdek', s: 'DNA & yönetim (porlu zar)', c: '#818cf8' },
      { t: 'Ribozom', s: 'Zarsız · Protein sentezi', c: '#ec4899' },
      { t: 'Mitokondri', s: 'ATP enerji santrali', c: '#f97316' },
      { t: 'Golgi & Lizozom', s: 'Paketleme & sindirim', c: '#2dd4bf' },
    ];
    const active = seg(progress, orgs.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {orgs.map((o, i) => {
          const x = 44 + i * 144;
          return (
            <g key={o.t} opacity={i <= active ? 1 : 0.4}>
              <rect x={x} y="56" width="128" height="148" rx="14" fill="#0f172a" stroke={o.c} strokeWidth={i === active ? 3 : 1.5} />
              <circle cx={x + 64} cy="102" r="22" fill={o.c} fillOpacity="0.28" stroke={o.c} strokeWidth="2" />
              <text x={x + 64} y="150" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">{o.t}</text>
              <text x={x + 64} y="172" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">{o.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-cells-s4': ({ progress }) => {
    const pkgX = 135 + progress * 365;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {[
          { x: 115, t: '1. Ribozom', s: 'Protein Sentezi', c: '#ec4899' },
          { x: 320, t: '2. Granüllü ER', s: 'Taşıma & Katlanma', c: '#38bdf8' },
          { x: 525, t: '3. Golgi → Salgı', s: 'Paketleme & Ekzositoz', c: '#fbbf24' },
        ].map((n) => (
          <g key={n.t}>
            <rect x={n.x - 76} y="66" width="152" height="86" rx="14" fill="#0f172a" stroke={n.c} strokeWidth="2.5" />
            <text x={n.x} y="104" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={n.c}>{n.t}</text>
            <text x={n.x} y="126" textAnchor="middle" fontSize="10.5" fill="#e2e8f0">{n.s}</text>
          </g>
        ))}
        <line x1="192" y1="109" x2="244" y2="109" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 4" />
        <line x1="396" y1="109" x2="449" y2="109" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 4" />
        <circle cx={pkgX} cy="196" r="10" fill="#fde047" />
        <text x="320" y="226" textAnchor="middle" fontSize="11" fontWeight="700" fill="#cbd5e1">
          Pankreas gibi salgı hücrelerinde ER ve Golgi ağı çok gelişmiştir
        </text>
      </svg>
    );
  },

  'lesson-cells-s5': ({ progress }) => {
    const active = seg(progress, 2);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={active === 0 ? 1 : 0.5}>
          <rect x="52" y="48" width="248" height="164" rx="14" fill="#052e16" fillOpacity="0.55" stroke="#22c55e" strokeWidth="2.5" />
          <text x="176" y="80" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#86efac">Bitki Hücresi</text>
          <text x="176" y="112" textAnchor="middle" fontSize="11" fill="#e2e8f0">✓ Selüloz hücre duvarı</text>
          <text x="176" y="136" textAnchor="middle" fontSize="11" fill="#e2e8f0">✓ Kloroplast &amp; büyük koful</text>
          <text x="176" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fde68a">✓ Mitokondri DE vardır!</text>
        </g>
        <g opacity={active === 1 ? 1 : 0.5}>
          <rect x="340" y="48" width="248" height="164" rx="14" fill="#172554" fillOpacity="0.55" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="464" y="80" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#7dd3fc">Hayvan Hücresi</text>
          <text x="464" y="112" textAnchor="middle" fontSize="11" fill="#e2e8f0">✕ Hücre duvarı &amp; kloroplast yok</text>
          <text x="464" y="136" textAnchor="middle" fontSize="11" fill="#e2e8f0">✓ Sentrozom (sentriyoller)</text>
          <text x="464" y="160" textAnchor="middle" fontSize="11" fill="#e2e8f0">✓ Küçük çoklu kofullar</text>
        </g>
      </svg>
    );
  },

  'lesson-cells-s6': ({ progress }) => {
    const commons = ['Hücre Zarı', 'Sitoplazma', 'Ribozom', 'DNA & RNA'];
    const active = seg(progress, commons.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <text x="320" y="48" textAnchor="middle" fontSize="13" fontWeight="800" fill="#bae6fd">
          Prokaryot + Ökaryot Tüm Hücrelerde Ortak 4 Yapı
        </text>
        {commons.map((c, i) => {
          const x = 44 + i * 144;
          return (
            <g key={c} opacity={i <= active ? 1 : 0.45}>
              <rect x={x} y="82" width="128" height="106" rx="14" fill="#0f172a" stroke="#34d399" strokeWidth={i === active ? 3 : 1.5} />
              <text x={x + 64} y="140" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6ee7b7">{c}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-cells-s7': ({ progress }) => {
    const levels = ['Hücre', 'Doku', 'Organ', 'Sistem', 'Organizma'];
    const active = seg(progress, levels.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {levels.map((lv, i) => {
          const x = 44 + i * 116;
          const isCur = i === active;
          return (
            <g key={lv} opacity={i <= active ? 1 : 0.4}>
              <rect x={x} y={130 - (18 + i * 5)} width="96" height={36 + i * 10} rx="10" fill={isCur ? '#0284c7' : '#0f172a'} fillOpacity={isCur ? 0.45 : 0.9} stroke="#38bdf8" strokeWidth={isCur ? 2.5 : 1.5} />
              <text x={x + 48} y="135" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{lv}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  /* ============ DERS 9: HÜCRE ZARI VE MADDE TAŞINIMI ============ */
  'lesson-membrane-s1': ({ progress }) => {
    const isActive = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <rect x="75" y="114" width="490" height="32" rx="10" fill="#0f766e" fillOpacity="0.45" stroke="#2dd4bf" strokeWidth="2.5" />
        <text x="320" y="134" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#99f6e4">Seçici Geçirgen Hücre Zarı</text>
        <g opacity={isActive ? 0.45 : 1}>
          <circle cx="195" cy={64 + progress * 120} r="10" fill="#38bdf8" />
          <text x="195" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7dd3fc">Pasif Taşıma (ATP Yok)</text>
        </g>
        <g opacity={isActive ? 1 : 0.45}>
          <circle cx="445" cy={196 - progress * 120} r="10" fill="#fbbf24" />
          <text x="445" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fde68a">Aktif Taşıma (ATP Harcanır)</text>
        </g>
      </svg>
    );
  },

  'lesson-membrane-s2': ({ progress }) => {
    const active = seg(progress, 3);
    const wave = Math.sin(progress * Math.PI * 4) * 3;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 86 + i * 42;
          if (i === 5) return null;
          return (
            <g key={i}>
              <circle cx={x} cy={92 + wave} r="10" fill="#38bdf8" />
              <line x1={x} y1={102 + wave} x2={x} y2="128" stroke="#fbbf24" strokeWidth="2.5" />
              <circle cx={x} cy={170 - wave} r="10" fill="#38bdf8" />
              <line x1={x} y1={160 - wave} x2={x} y2="134" stroke="#fbbf24" strokeWidth="2.5" />
            </g>
          );
        })}
        {/* Gömülü Taşıyıcı Protein */}
        <rect x="280" y="78" width="32" height="106" rx="12" fill="#8b5cf6" stroke="#ddd6fe" strokeWidth={active === 1 ? 3 : 1.5} />
        <text x="320" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e2e8f0">
          Akıcı Mozaik Model: Fosfolipit Çift Tabaka + Proteinler + Kolesterol
        </text>
      </svg>
    );
  },

  'lesson-membrane-s3': ({ progress }) => {
    const dropY = 66 + progress * 124;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <rect x="65" y="114" width="510" height="32" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
        {/* Basit Difüzyon */}
        <circle cx="155" cy={dropY} r="9" fill="#38bdf8" />
        <text x="155" y="48" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#7dd3fc">Basit Difüzyon</text>
        {/* Kolaylaştırılmış Difüzyon */}
        <rect x="304" y="106" width="32" height="48" rx="10" fill="#0d9488" stroke="#5eead4" strokeWidth="2" />
        <circle cx="320" cy={dropY} r="9" fill="#5eead4" />
        <text x="320" y="48" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#99f6e4">Kanal Proteini</text>
        {/* Ozmoz (Su) */}
        <circle cx="485" cy={dropY} r="10" fill="#60a5fa" />
        <text x="485" y="48" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#bae6fd">Ozmoz (Su Geçişi)</text>
        <text x="320" y="226" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#cbd5e1">
          Pasif Taşıma: Çok Yoğun → Az Yoğun · ATP Harcanmaz
        </text>
      </svg>
    );
  },

  'lesson-membrane-s4': ({ progress }) => {
    const ionY = 186 - progress * 116;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <rect x="90" y="114" width="460" height="32" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
        <rect x="292" y="102" width="56" height="56" rx="14" fill="#7c2d12" stroke="#fbbf24" strokeWidth="2.5" />
        <circle cx="320" cy={ionY} r="10" fill="#fde047" />
        <text x="320" y="50" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fde68a">Çok Yoğun Ortam ↑</text>
        <text x="320" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fed7aa">
          Az Yoğun → Çok Yoğun · Taşıyıcı Protein + ATP Şarttır
        </text>
      </svg>
    );
  },

  'lesson-membrane-s5': ({ progress }) => {
    const active = seg(progress, 3);
    const envs = [
      { t: 'İzotonik', s: 'Su girişi = çıkışı (Denge)', r: 28, c: '#38bdf8' },
      { t: 'Hipotonik', s: 'Hücre su alır, şişer (Turgor)', r: 38, c: '#34d399' },
      { t: 'Hipertonik', s: 'Hücre su kaybeder (Plazmoliz)', r: 19, c: '#f43f5e' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {envs.map((e, i) => {
          const x = 44 + i * 194;
          return (
            <g key={e.t} opacity={i <= active ? 1 : 0.45}>
              <rect x={x} y="48" width="174" height="164" rx="14" fill="#0f172a" stroke={e.c} strokeWidth={i === active ? 3 : 1.5} />
              <circle cx={x + 87} cy="116" r={e.r} fill={e.c} fillOpacity="0.35" stroke={e.c} strokeWidth="2.5" />
              <text x={x + 87} y="176" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">{e.t}</text>
              <text x={x + 87} y="196" textAnchor="middle" fontSize="9.8" fill="#cbd5e1">{e.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-membrane-s6': ({ progress }) => {
    const active = seg(progress, 2);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={active === 0 ? 1 : 0.5}>
          <rect x="65" y="56" width="235" height="148" rx="14" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
          <text x="182" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6ee7b7">Salatalık &amp; Tuzlu Su</text>
          <text x="182" y="128" textAnchor="middle" fontSize="11" fill="#e2e8f0">Saf suda şişer (Hipotonik)</text>
          <text x="182" y="152" textAnchor="middle" fontSize="11" fill="#fda4af">Tuzlu suda büzülür (Hipertonik)</text>
        </g>
        <g opacity={active === 1 ? 1 : 0.5}>
          <rect x="340" y="56" width="235" height="148" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="457" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7dd3fc">Böbrek &amp; Susama</text>
          <text x="457" y="128" textAnchor="middle" fontSize="11" fill="#e2e8f0">Tuzlu su kanı hipertonik yapar</text>
          <text x="457" y="152" textAnchor="middle" fontSize="11" fill="#bae6fd">Böbrek ozmozla su geri emer</text>
        </g>
      </svg>
    );
  },

  'lesson-membrane-s7': ({ progress }) => {
    const keys = [
      'Kolaylaştırılmış difüzyonda ATP harcanmaz',
      'Ozmozda zardan yalnızca SU geçer',
      'Hipotonik → Su alır · Hipertonik → Su verir',
    ];
    const active = seg(progress, keys.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {keys.map((k, i) => {
          const y = 46 + i * 64;
          return (
            <g key={k} opacity={i <= active ? 1 : 0.42}>
              <rect x="74" y={y} width="492" height="48" rx="12" fill={i === active ? '#0284c7' : '#0f172a'} fillOpacity={i === active ? 0.4 : 0.9} stroke="#38bdf8" strokeWidth="2" />
              <text x="320" y={y + 29} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">✓ {k}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  /* ============ DERS 10: SINIFLANDIRMA VE ÜÇ ÜST ÂLEM ============ */
  'lesson-taxonomy-s1': ({ progress }) => {
    const active = seg(progress, 3);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <circle cx="145" cy="130" r="34" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
        <text x="145" y="135" textAnchor="middle" fontSize="13" fontWeight="800" fill="#f8fafc">LUCA</text>
        {[
          { y: 66, name: 'Bacteria', c: '#2dd4bf' },
          { y: 130, name: 'Archaea', c: '#fbbf24' },
          { y: 194, name: 'Eukarya', c: '#a78bfa' },
        ].map((d, i) => (
          <g key={d.name} opacity={i <= active ? 1 : 0.45}>
            <line x1="179" y1="130" x2="310" y2={d.y} stroke={d.c} strokeWidth="3" />
            <rect x="312" y={d.y - 22} width="220" height="44" rx="12" fill="#0f172a" stroke={d.c} strokeWidth={i === active ? 3 : 1.5} />
            <text x="422" y={d.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={d.c}>{d.name}</text>
          </g>
        ))}
      </svg>
    );
  },

  'lesson-taxonomy-s2': ({ progress }) => {
    const isCommon = progress < 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isCommon ? 1 : 0.5}>
          <rect x="65" y="56" width="235" height="148" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="182" y="96" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7dd3fc">Evrensel Bilimsel Ad</text>
          <text x="182" y="132" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="700" fill="#ffffff">Canis lupus</text>
          <text x="182" y="164" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Tüm dünyada aynı türü ifade eder</text>
        </g>
        <g opacity={isCommon ? 0.5 : 1}>
          <rect x="340" y="56" width="235" height="148" rx="14" fill="#0f172a" stroke="#a78bfa" strokeWidth="2.5" />
          <text x="457" y="96" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ddd6fe">Doğal Sınıflandırma</text>
          <text x="457" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">Ortak Ata &amp; Evrimsel Akrabalık</text>
          <text x="457" y="164" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">DNA ve anatomi benzerliği</text>
        </g>
      </svg>
    );
  },

  'lesson-taxonomy-s3': ({ progress }) => {
    const ranks = ['Tür', 'Cins', 'Familya', 'Takım', 'Sınıf', 'Şube', 'Âlem', 'Üst Âlem'];
    const active = seg(progress, ranks.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {ranks.map((r, i) => {
          const x = 36 + i * 72;
          const isCur = i === active;
          return (
            <g key={r} opacity={i <= active ? 1 : 0.4}>
              <rect x={x} y={180 - i * 16} width="64" height={34 + i * 16} rx="8" fill={isCur ? '#6d28d9' : '#0f172a'} fillOpacity={isCur ? 0.5 : 0.9} stroke="#a78bfa" strokeWidth={isCur ? 2.5 : 1.3} />
              <text x={x + 32} y="202" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">{r}</text>
            </g>
          );
        })}
        <text x="320" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ddd6fe">
          Yukarı çıktıkça: Çeşitlilik ↑ · Ortak Özellik ↓
        </text>
      </svg>
    );
  },

  'lesson-taxonomy-s4': ({ progress }) => {
    const isSecond = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <text x="320" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#99f6e4">1758 · Carl Linnaeus İkili Adlandırma</text>
        <g opacity={isSecond ? 0.5 : 1}>
          <rect x="82" y="84" width="215" height="106" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="189" y="128" textAnchor="middle" fontSize="22" fontStyle="italic" fontWeight="800" fill="#7dd3fc">Canis</text>
          <text x="189" y="160" textAnchor="middle" fontSize="11" fill="#e2e8f0">1. Cins Adı (Büyük Harf)</text>
        </g>
        <g opacity={isSecond ? 1 : 0.5}>
          <rect x="342" y="84" width="215" height="106" rx="14" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="449" y="128" textAnchor="middle" fontSize="22" fontStyle="italic" fontWeight="800" fill="#fde68a">lupus</text>
          <text x="449" y="160" textAnchor="middle" fontSize="11" fill="#e2e8f0">2. Tanımlayıcı Epitet (Küçük)</text>
        </g>
        <text x="320" y="226" textAnchor="middle" fontSize="11" fontWeight="700" fill="#cbd5e1">
          Aynı cins adına sahip canlılar yakın akrabadır
        </text>
      </svg>
    );
  },

  'lesson-taxonomy-s5': ({ progress }) => {
    const isAnalog = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isAnalog ? 0.45 : 1}>
          <rect x="52" y="54" width="248" height="152" rx="14" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
          <text x="176" y="90" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#6ee7b7">Homolog Organ</text>
          <text x="176" y="126" textAnchor="middle" fontSize="11" fill="#ffffff">Ortak köken · Benzer yapı</text>
          <text x="176" y="152" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">İnsan kolu ↔ Yarasa kanadı</text>
          <text x="176" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#a7f3d0">✓ Akrabalık kanıtıdır</text>
        </g>
        <g opacity={isAnalog ? 1 : 0.45}>
          <rect x="340" y="54" width="248" height="152" rx="14" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="464" y="90" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#fda4af">Analog Organ</text>
          <text x="464" y="126" textAnchor="middle" fontSize="11" fill="#ffffff">Farklı köken · Benzer görev</text>
          <text x="464" y="152" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">Kuş kanadı ↔ Arı kanadı</text>
          <text x="464" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fecdd3">✕ Akrabalık kanıtı DEĞİL</text>
        </g>
      </svg>
    );
  },

  'lesson-taxonomy-s6': ({ progress }) => {
    const active = seg(progress, 3);
    const domains = [
      { t: 'Bacteria', s: 'Peptidoglikan duvar · Prokaryot', c: '#2dd4bf' },
      { t: 'Archaea', s: 'Eter bağlı lipit · Ekstremofil', c: '#fbbf24' },
      { t: 'Eukarya', s: 'Çekirdek & zarlı organel', c: '#a78bfa' },
    ];
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {domains.map((d, i) => {
          const x = 44 + i * 194;
          return (
            <g key={d.t} opacity={i <= active ? 1 : 0.42}>
              <rect x={x} y="58" width="174" height="144" rx="14" fill="#0f172a" stroke={d.c} strokeWidth={i === active ? 3 : 1.5} />
              <text x={x + 87} y="114" textAnchor="middle" fontSize="15" fontWeight="800" fill={d.c}>{d.t}</text>
              <text x={x + 87} y="148" textAnchor="middle" fontSize="10.5" fill="#e2e8f0">{d.s}</text>
            </g>
          );
        })}
      </svg>
    );
  },

  'lesson-taxonomy-s7': ({ progress }) => {
    const isVirus = progress >= 0.5;
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        <g opacity={isVirus ? 0.5 : 1}>
          <rect x="65" y="58" width="235" height="144" rx="14" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="182" y="102" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">Archaea ≠ Bacteria</text>
          <text x="182" y="138" textAnchor="middle" fontSize="11" fill="#e2e8f0">Her iki âlem de prokaryottur</text>
        </g>
        <g opacity={isVirus ? 1 : 0.5}>
          <rect x="340" y="58" width="235" height="144" rx="14" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="457" y="102" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fda4af">Virüsler Şema Dışıdır</text>
          <text x="457" y="138" textAnchor="middle" fontSize="11" fill="#e2e8f0">Hücresel yapıları yoktur</text>
        </g>
      </svg>
    );
  },

  'lesson-taxonomy-s8': ({ progress }) => {
    const keys = [
      { k: 'Bacteria', v: 'Peptidoglikan hücre duvarı', c: '#2dd4bf' },
      { k: 'Archaea', v: 'Eter bağlı dallı lipit zarı', c: '#fbbf24' },
      { k: 'Eukarya', v: 'Zarlı çekirdek ve organeller', c: '#a78bfa' },
    ];
    const active = seg(progress, keys.length);
    return (
      <svg viewBox="0 0 640 260" className="h-full w-full">
        {keys.map((item, i) => {
          const y = 44 + i * 66;
          return (
            <g key={item.k} opacity={i <= active ? 1 : 0.42}>
              <rect x="74" y={y} width="492" height="50" rx="12" fill="#0f172a" stroke={item.c} strokeWidth={i === active ? 2.5 : 1.5} />
              <text x="175" y={y + 30} textAnchor="middle" fontSize="13" fontWeight="800" fill={item.c}>{item.k}</text>
              <text x="270" y={y + 30} textAnchor="middle" fontSize="16" fontWeight="800" fill="#94a3b8">→</text>
              <text x="415" y={y + 30} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">{item.v}</text>
            </g>
          );
        })}
      </svg>
    );
  },
};
