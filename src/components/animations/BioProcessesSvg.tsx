import React from 'react';
import type { AnimationType } from '../../types/bioverse';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';

interface BioSvgProps {
  type: AnimationType;
  phase: number;
  showAnnotations: boolean;
  lang: string;
}

export const BioProcessesSvg: React.FC<BioSvgProps> = ({ type, phase, showAnnotations, lang }) => {
  useTranslationStoreSnapshot();
  const wave = Math.sin(phase * Math.PI * 2);

  switch (type) {
    case 'bacteriophage-cycle': {
      // 0..0.33 attachment + injection, 0.33..0.66 DNA replication, 0.66..1.0 lysis burst
      const injectY = phase < 0.35 ? 105 + phase * 180 : 168;
      const burst = phase > 0.68 ? (phase - 0.68) * 140 : 0;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Host Bacterium */}
          <rect
            x="110"
            y="148"
            width="300"
            height="110"
            rx="54"
            fill="#064e3b"
            stroke="#34d399"
            strokeWidth="4"
            strokeDasharray={phase > 0.72 ? '12 8' : '0'}
          />
          {/* Phage T4 Head & Tail */}
          <g transform="translate(260, 74)">
            <polygon points="0,-36 28,-18 28,14 0,32 -28,14 -28,-18" fill="#8b5cf6" stroke="#ddd6fe" strokeWidth="2" />
            <rect x="-6" y="32" width="12" height="42" fill="#a78bfa" />
            <path d="M -6 74 L -32 94 M 6 74 L 32 94" stroke="#c4b5fd" strokeWidth="3" />
          </g>
          {/* Injected Phage dsDNA */}
          <path
            d={`M 260 ${injectY - 22} Q 272 ${injectY} 260 ${injectY + 22}`}
            fill="none"
            stroke="#facc15"
            strokeWidth="4"
          />
          {/* Daughter Phages assembling / bursting */}
          {phase > 0.45 &&
            [
              [-65, 18],
              [65, 18],
              [0, 32],
            ].map(([dx, dy], i) => (
              <polygon
                key={i}
                points="0,-10 9,-4 9,6 0,12 -9,6 -9,-4"
                transform={`translate(${260 + dx + (dx >= 0 ? burst : -burst)}, ${195 + dy - burst * 0.4})`}
                fill="#c084fc"
              />
            ))}
          {showAnnotations && (
            <text x="260" y="282" textAnchor="middle" className="fill-purple-300 text-[11px] font-medium">
              {phase < 0.35
                ? L(lang, '1. Tutunma ve dsDNA Enjeksiyonu', '1. Attachment & dsDNA Injection')
                : phase < 0.7
                  ? L(lang, '2. Konak Ribozomlarıyla Sentez', '2. Biosynthesis & Capsid Assembly')
                  : L(lang, '3. Lizis ve Yeni Fajların Salınımı', '3. Host Lysis & Virion Release')}
            </text>
          )}
        </svg>
      );
    }

    case 'enveloped-virus-cycle': {
      const virionX = 75 + Math.min(phase * 300, 115);
      const releaseX = 340 + (phase > 0.6 ? (phase - 0.6) * 240 : 0);
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Host Plasma Membrane & Cell */}
          <rect x="170" y="55" width="230" height="190" rx="34" fill="#172554" stroke="#38bdf8" strokeWidth="4" />
          {/* Spike-Receptor Fusion */}
          <g transform={`translate(${virionX}, 150)`} opacity={phase < 0.45 ? 1 : 0.3}>
            <circle r="24" fill="#7c3aed" stroke="#f43f5e" strokeWidth="3" strokeDasharray="5 4" />
            <circle r="10" fill="#fde047" />
          </g>
          {/* RNA Replication inside host */}
          <path
            d={`M 235 150 Q ${265 + wave * 12} 125 295 150 Q ${315 - wave * 12} 175 340 150`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="4"
          />
          {/* Budding Virion */}
          {phase > 0.55 && (
            <g transform={`translate(${releaseX}, 150)`}>
              <circle r="22" fill="#7c3aed" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5 4" />
              <circle r="9" fill="#fde047" />
            </g>
          )}
          {showAnnotations && (
            <text x="260" y="276" textAnchor="middle" className="fill-sky-300 text-[11px] font-medium">
              {L(lang, 'Reseptör Bağlanması → RNA Çoğalması → Tomurcuklanma', 'Receptor Binding → Genome Replication → Budding')}
            </text>
          )}
        </svg>
      );
    }

    case 'binary-fission': {
      const pinch = Math.max(0, Math.sin(phase * Math.PI));
      const sep = phase * 55;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          <ellipse cx={225 - sep * 0.5} cy="150" rx={82 - pinch * 10} ry="52" fill="#0f766e" stroke="#2dd4bf" strokeWidth="4" />
          <ellipse cx={295 + sep * 0.5} cy="150" rx={82 - pinch * 10} ry="52" fill="#0f766e" stroke="#2dd4bf" strokeWidth="4" />
          <circle cx={210 - sep * 0.5} cy="150" r="18" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="6 3" />
          <circle cx={310 + sep * 0.5} cy="150" r="18" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="6 3" />
          {showAnnotations && (
            <text x="260" y="254" textAnchor="middle" className="fill-teal-300 text-[11px] font-medium">
              {L(lang, 'Prokaryot İkiye Bölünme (DNA Eşlenmesi → Septum)', 'Prokaryotic Binary Fission (oriC Replication → Septum)')}
            </text>
          )}
        </svg>
      );
    }

    case 'mitosis': {
      const sep = Math.abs(wave) * 65;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          <ellipse cx="260" cy="150" rx={145 + sep * 0.4} ry={95 - sep * 0.25} fill="#1e1b4b" stroke="#818cf8" strokeWidth="4" />
          {/* Spindle Fibers */}
          <line x1="125" y1="150" x2={252 - sep} y2="118" stroke="#64748b" strokeWidth="1.5" />
          <line x1="125" y1="150" x2={252 - sep} y2="182" stroke="#64748b" strokeWidth="1.5" />
          <line x1="395" y1="150" x2={268 + sep} y2="118" stroke="#64748b" strokeWidth="1.5" />
          <line x1="395" y1="150" x2={268 + sep} y2="182" stroke="#64748b" strokeWidth="1.5" />
          {/* Chromatids */}
          <rect x={248 - sep} y="108" width="10" height="22" rx="4" fill="#f43f5e" />
          <rect x={248 - sep} y="172" width="10" height="22" rx="4" fill="#38bdf8" />
          <rect x={262 + sep} y="108" width="10" height="22" rx="4" fill="#f43f5e" />
          <rect x={262 + sep} y="172" width="10" height="22" rx="4" fill="#38bdf8" />
          {showAnnotations && (
            <text x="260" y="275" textAnchor="middle" className="fill-indigo-200 text-[11px] font-medium">
              {L(lang, 'Mitoz: Profaz → Metafaz → Anafaz → Telofaz (2n→2n)', 'Mitosis: Prophase → Metaphase → Anaphase → Telophase')}
            </text>
          )}
        </svg>
      );
    }

    case 'photosynthesis': {
      const photonY = 28 + Math.min(phase * 1.4, 1) * 102;
      const carrierT = phase;
      // Upper arc (Tilakoit -> Calvin): ATP & NADPH
      const atpX = 222 + carrierT * 118;
      const atpY = 140 - Math.sin(carrierT * Math.PI) * 34;
      // Lower return arc (Calvin -> Tilakoit): ADP & NADP+
      const adpX = 340 - carrierT * 118;
      const adpY = 180 + Math.sin(carrierT * Math.PI) * 32;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Chloroplast Outer & Inner Envelope */}
          <ellipse cx="260" cy="158" rx="196" ry="98" fill="#052e16" stroke="#22c55e" strokeWidth="4" />
          <ellipse cx="260" cy="158" rx="184" ry="87" fill="none" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Grana / Thylakoid Stack */}
          <g>
            <rect x="135" y="122" width="84" height="16" rx="7" fill="#15803d" stroke="#86efac" strokeWidth="1.5" />
            <rect x="135" y="142" width="84" height="16" rx="7" fill="#166534" stroke="#86efac" strokeWidth="1.5" />
            <rect x="135" y="162" width="84" height="16" rx="7" fill="#15803d" stroke="#86efac" strokeWidth="1.5" />
            <rect x="135" y="182" width="84" height="16" rx="7" fill="#166534" stroke="#86efac" strokeWidth="1.5" />
          </g>
          {/* Energy Transfer Arcs */}
          <path d="M 222 140 Q 281 106 340 140" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" opacity="0.6" />
          <path d="M 340 180 Q 281 212 222 180" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" opacity="0.5" />
          {/* Calvin Cycle */}
          <circle cx="372" cy="160" r="36" fill="none" stroke="#eab308" strokeWidth="4" strokeDasharray="8 5" strokeDashoffset={-phase * 70} />
          {/* Photon */}
          <circle cx="177" cy={photonY} r="7" fill="#fde047" />
          {/* ATP/NADPH carrier along curved path */}
          <circle cx={atpX} cy={atpY} r="6.5" fill="#38bdf8" />
          {/* ADP/NADP+ return carrier */}
          <circle cx={adpX} cy={adpY} r="5" fill="#cbd5e1" opacity="0.85" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="177" y="218" textAnchor="middle" className="fill-emerald-200">{L(lang, 'Işık Reaksiyonları (Tilakoit)', 'Light Reactions')}</text>
              <text x="281" y="96" textAnchor="middle" className="fill-sky-300">ATP + NADPH →</text>
              <text x="281" y="224" textAnchor="middle" className="fill-slate-400">← ADP + NADP⁺</text>
              <text x="372" y="214" textAnchor="middle" className="fill-yellow-200">{L(lang, 'Calvin Döngüsü (Glikoz)', 'Calvin Cycle (Sugar)')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'fish-gills': {
      const waterX = 85 + phase * 340;
      const bloodX = 425 - phase * 340;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Water flow top */}
          <rect x="75" y="85" width="370" height="44" rx="12" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          {/* Blood flow bottom (countercurrent!) */}
          <rect x="75" y="160" width="370" height="44" rx="12" fill="#7f1d1d" stroke="#f87171" strokeWidth="2" />
          <circle cx={waterX} cy="107" r="7" fill="#7dd3fc" />
          <circle cx={bloodX} cy="182" r="7" fill="#fca5a5" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="260" y="72" textAnchor="middle" className="fill-sky-300">{L(lang, 'Su Akışı (Solungaç Lamelleri) →', 'Water Flow →')}</text>
              <text x="260" y="232" textAnchor="middle" className="fill-rose-300">{L(lang, '← Ters Akım Kan Akışı (%80+ O₂ Difüzyonu)', '← Countercurrent Blood Flow (>80% O₂)')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'bird-respiration': {
      const airX = 95 + phase * 310;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          <ellipse cx="145" cy="155" rx="46" ry="30" fill="#0369a1" stroke="#38bdf8" strokeWidth="3" />
          <rect x="210" y="122" width="100" height="64" rx="12" fill="#15803d" stroke="#4ade80" strokeWidth="3" />
          <ellipse cx="375" cy="155" rx="46" ry="30" fill="#0369a1" stroke="#38bdf8" strokeWidth="3" />
          <circle cx={airX} cy="154" r="7" fill="#bae6fd" />
          {showAnnotations && (
            <text x="260" y="246" textAnchor="middle" className="fill-emerald-300 text-[11px] font-medium">
              {L(lang, 'Kuşlarda Tek Yönlü Hava Akışı (Arka Keseler → Parabronşlar → Ön Keseler)', 'Unidirectional Avian Airflow (Air Sacs & Parabronchi)')}
            </text>
          )}
        </svg>
      );
    }

    case 'dna-replication': {
      const forkX = 165 + phase * 185;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Parent double helix */}
          <path d={`M ${forkX} 150 L 460 150`} stroke="#38bdf8" strokeWidth="6" />
          <path d={`M ${forkX} 156 L 460 156`} stroke="#818cf8" strokeWidth="6" />
          {/* Unzipped Leading & Lagging Forks */}
          <path d={`M 65 92 L ${forkX} 150`} stroke="#38bdf8" strokeWidth="5" fill="none" />
          <path d={`M 65 212 L ${forkX} 156`} stroke="#818cf8" strokeWidth="5" fill="none" />
          {/* Newly synthesized leading strand */}
          <path d={`M 75 104 L ${forkX - 18} 145`} stroke="#34d399" strokeWidth="4" fill="none" />
          {/* Okazaki fragments */}
          <path d={`M 75 200 L 122 188 M 134 184 L 180 171 M 192 167 L ${Math.max(198, forkX - 18)} 160`} stroke="#f472b6" strokeWidth="4" strokeDasharray="34 8" fill="none" />
          {/* Helicase wedge */}
          <polygon points={`${forkX - 12},132 ${forkX + 22},153 ${forkX - 12},174`} fill="#f59e0b" />
          {/* Pol III */}
          <circle cx={forkX - 24} cy="128" r="10" fill="#10b981" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x={forkX} y="120" textAnchor="middle" className="fill-amber-300">{L(lang, 'Helikaz + DNA Pol III', 'Helicase & Pol III')}</text>
              <text x="150" y="78" textAnchor="middle" className="fill-emerald-300">{L(lang, 'Kesintisiz (Leading 5’→3’)', 'Leading Strand')}</text>
              <text x="150" y="236" textAnchor="middle" className="fill-pink-300">{L(lang, 'Okazaki Parçaları (Lagging)', 'Okazaki Fragments')}</text>
              <text x="260" y="276" textAnchor="middle" className="fill-sky-300">{L(lang, 'Yarı Korunumlu DNA Replikasyonu', 'Semiconservative DNA Replication')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'transcription-translation': {
      const rnapX = 92 + phase * 126;
      const riboX = 285 + phase * 145;
      const aaCount = Math.max(1, Math.floor(phase * 6) + 1);
      const aaColors = ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#a855f7'];
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Nucleus boundary */}
          <rect x="35" y="45" width="215" height="205" rx="28" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="6 4" />
          {/* DNA strand & RNAP */}
          <path d="M 55 135 L 225 135" stroke="#38bdf8" strokeWidth="5" />
          <ellipse cx={rnapX} cy="135" rx="20" ry="14" fill="#a855f7" />
          {/* mRNA leaving nuclear pore to ribosome */}
          <path d={`M ${rnapX} 145 Q 235 170 280 162 L 470 162`} fill="none" stroke="#facc15" strokeWidth="4" />
          {/* Ribosome */}
          <ellipse cx={riboX} cy="152" rx="26" ry="18" fill="#0f766e" stroke="#2dd4bf" strokeWidth="2" />
          <ellipse cx={riboX} cy="172" rx="20" ry="12" fill="#115e59" stroke="#2dd4bf" strokeWidth="2" />
          {/* Growing polypeptide chain of amino acid beads */}
          {Array.from({ length: aaCount }).map((_, idx) => (
            <circle
              key={idx}
              cx={riboX + idx * 8}
              cy={132 - idx * 9}
              r="5.5"
              fill={aaColors[idx % aaColors.length]}
              stroke="#0f172a"
              strokeWidth="1"
            />
          ))}
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="142" y="70" textAnchor="middle" className="fill-indigo-300">{L(lang, 'Çekirdek: Transkripsiyon', 'Nucleus: Transcription')}</text>
              <text x="380" y="70" textAnchor="middle" className="fill-teal-300">{L(lang, 'Ribozom: Translasyon (Polipeptit)', 'Ribosome: Translation')}</text>
              <text x="260" y="276" textAnchor="middle" className="fill-amber-200">{L(lang, 'Santral Dogma: DNA → mRNA → Protein', 'Central Dogma: DNA → mRNA → Protein')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'membrane-transport': {
      const ionY = 55 + phase * 190;
      const pumpProgress = Math.sin(phase * Math.PI * 2);
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Phospholipid Bilayer */}
          <rect x="40" y="122" width="440" height="56" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          {Array.from({ length: 18 }).map((_, idx) => {
            const x = 58 + idx * 24;
            if (Math.abs(x - 165) < 22 || Math.abs(x - 355) < 24) return null;
            return (
              <g key={idx}>
                <circle cx={x} cy="126" r="6" fill="#0ea5e9" />
                <circle cx={x} cy="174" r="6" fill="#0ea5e9" />
              </g>
            );
          })}
          {/* Facilitated Channel */}
          <rect x="148" y="114" width="34" height="72" rx="10" fill="#065f46" stroke="#34d399" strokeWidth="2.5" />
          <circle cx="165" cy={ionY} r="7" fill="#a7f3d0" />
          {/* Active Na+/K+-ATPase Pump */}
          <rect x="336" y="112" width="40" height="76" rx="12" fill="#7c2d12" stroke="#f59e0b" strokeWidth="2.5" />
          <circle cx="350" cy={180 - phase * 125} r="6" fill="#fde047" />
          <circle cx="364" cy={55 + phase * 125} r="6" fill="#c084fc" />
          <circle cx="385" cy={195 + pumpProgress * 6} r="9" fill="#ef4444" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="165" y="96" textAnchor="middle" className="fill-emerald-300">{L(lang, 'Kolaylaştırılmış Difüzyon', 'Passive Channel')}</text>
              <text x="356" y="96" textAnchor="middle" className="fill-amber-300">{L(lang, 'Aktif Taşıma (ATP)', 'Active Pump (ATP)')}</text>
              <text x="260" y="276" textAnchor="middle" className="fill-sky-300">{L(lang, 'Seçici Geçirgen Fosfolipit Çift Katmanı', 'Selective Phospholipid Bilayer Transport')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'cellular-respiration': {
      // Build exact sinusoidal/helical cristae curve from x=266 to x=414 so the carrier follows it smoothly.
      // The curve starts at the right edge of the Krebs ring (266, 148); the part inside the ring is not drawn.
      const cristaPoints: string[] = [];
      for (let i = 0; i <= 30; i += 1) {
        const u = i / 30;
        const px = 266 + u * 148;
        const py = 148 - Math.sin(u * Math.PI * 4) * 26;
        cristaPoints.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
      const cristaPath = cristaPoints.join(' ');

      // Carrier particle position along: Glycolysis (0..0.24) -> Krebs Circle (0.24..0.52) -> Cristae Helix (0.52..1.0)
      let carrierX = 154;
      let carrierY = 148;
      let carrierColor = '#38bdf8';
      if (phase < 0.24) {
        const u = phase / 0.24;
        carrierX = 154 + u * 64;
        carrierY = 148 - Math.sin(u * Math.PI) * 14;
        carrierColor = '#38bdf8';
      } else if (phase < 0.52) {
        const u = (phase - 0.24) / 0.28;
        // 1.5 tur: halkaya sol kenarından girer, sağ kenarında çıkar ve krista çizgisine kesintisiz geçer.
        const ang = -Math.PI + u * Math.PI * 3;
        carrierX = 242 + Math.cos(ang) * 24;
        carrierY = 148 + Math.sin(ang) * 24;
        carrierColor = '#fbbf24';
      } else {
        const u = (phase - 0.52) / 0.48;
        carrierX = 266 + u * 148;
        carrierY = 148 - Math.sin(u * Math.PI * 4) * 26;
        carrierColor = '#34d399';
      }
      // Döngü başında ve sonunda topçuk yumuşakça belirip kaybolur; böylece sağdan sola ışınlanma olmaz.
      const carrierOpacity =
        phase < 0.04 ? phase / 0.04 : phase > 0.96 ? Math.max(0, (1 - phase) / 0.04) : 1;
      const carrierRadius = 7 * (0.6 + 0.4 * carrierOpacity);

      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Cytosol Glycolysis box */}
          <rect x="38" y="92" width="114" height="112" rx="16" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          {/* Pyruvate entry bridge */}
          <path d="M 152 148 Q 185 130 218 148" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" opacity="0.65" />
          {/* Mitochondrion outer & inner membrane */}
          <ellipse cx="336" cy="148" rx="146" ry="92" fill="#451a03" stroke="#f59e0b" strokeWidth="4" />
          <ellipse cx="336" cy="148" rx="134" ry="80" fill="none" stroke="#d97706" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.7" />
          {/* Krebs Cycle ring */}
          <circle cx="242" cy="148" r="24" fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="7 4" strokeDashoffset={-phase * 90} />
          {/* Sinusoidal Cristae / ETC path */}
          <path d={cristaPath} fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
          {/* Carrier particle following exact path */}
          <circle cx={carrierX} cy={carrierY} r={carrierRadius} fill={carrierColor} stroke="#0f172a" strokeWidth="1.5" opacity={carrierOpacity} />
          {/* ATP Synthase rotor */}
          <circle cx="434" cy="148" r={16 + wave * 2.5} fill="#ef4444" stroke="#fde047" strokeWidth="2.5" />
          <circle cx="434" cy="148" r="6" fill="#fde047" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="95" y="135" textAnchor="middle" className="fill-sky-300">{L(lang, 'Glikoliz', 'Glycolysis')}</text>
              <text x="95" y="158" textAnchor="middle" className="fill-slate-300">2 ATP + Pirüvat</text>
              <text x="242" y="106" textAnchor="middle" className="fill-amber-200">{L(lang, 'Krebs', 'Krebs')}</text>
              <text x="345" y="106" textAnchor="middle" className="fill-amber-200">{L(lang, 'Krista ETS', 'Cristae ETC')}</text>
              <text x="434" y="186" textAnchor="middle" className="fill-yellow-300">~30-32 ATP</text>
              <text x="260" y="276" textAnchor="middle" className="fill-amber-300">{L(lang, 'Hücresel Solunum (Glikoliz → Krebs → Krista ETS → ATP)', 'Cellular Respiration (Glycolysis → Krebs → Cristae ETC)')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'apoptosis': {
      const blebScale = 1 + Math.sin(phase * Math.PI * 2) * 0.14;
      const fragOffset = phase * 35;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          <circle cx="150" cy="145" r="56" fill="#312e81" stroke="#818cf8" strokeWidth="3" />
          <circle cx="150" cy="145" r="22" fill="#4f46e5" />
          <g transform={`translate(345, 145) scale(${blebScale})`}>
            <circle cx={-fragOffset} cy={-fragOffset * 0.4} r="22" fill="#4c1d95" stroke="#c084fc" strokeWidth="2.5" />
            <circle cx={fragOffset} cy={-12} r="18" fill="#4c1d95" stroke="#c084fc" strokeWidth="2.5" />
            <circle cx={0} cy={fragOffset} r="20" fill="#4c1d95" stroke="#c084fc" strokeWidth="2.5" />
          </g>
          <path d="M 218 145 L 285 145" stroke="#f43f5e" strokeWidth="3" strokeDasharray="6 4" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="150" y="224" textAnchor="middle" className="fill-indigo-300">{L(lang, 'Mitokondriyel Sitokrom c Sinyali', 'Cytochrome c & Caspase Signal')}</text>
              <text x="345" y="224" textAnchor="middle" className="fill-purple-300">{L(lang, 'Apoptotik Cisimcikler (Temiz Fagositoz)', 'Apoptotic Bodies (No Inflammation)')}</text>
              <text x="260" y="276" textAnchor="middle" className="fill-rose-300">{L(lang, 'Programlı Hücre Ölümü (Apoptoz)', 'Programmed Cell Death (Apoptosis)')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'plant-xylem-phloem': {
      const xylemY = 230 - phase * 165;
      const phloemY = 65 + phase * 165;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* Xylem tube */}
          <rect x="145" y="55" width="66" height="185" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
          {/* Phloem sieve tube */}
          <rect x="310" y="55" width="66" height="185" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="3" />
          <line x1="310" y1="120" x2="376" y2="120" stroke="#6ee7b7" strokeWidth="2.5" strokeDasharray="4 4" />
          <line x1="310" y1="180" x2="376" y2="180" stroke="#6ee7b7" strokeWidth="2.5" strokeDasharray="4 4" />
          {/* Water droplets rising */}
          <circle cx="178" cy={xylemY} r="8" fill="#7dd3fc" />
          {/* Sugar droplets moving source->sink */}
          <circle cx="343" cy={phloemY} r="8" fill="#fde047" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="178" y="42" textAnchor="middle" className="fill-sky-300">{L(lang, 'Ksilem (Tek Yönlü Su ↑)', 'Xylem (H₂O Upward ↑)')}</text>
              <text x="343" y="42" textAnchor="middle" className="fill-emerald-300">{L(lang, 'Floem (Çift Yönlü Sakkaroz ↕)', 'Phloem (Sucrose Source→Sink)')}</text>
              <text x="260" y="276" textAnchor="middle" className="fill-teal-200">{L(lang, 'Bitkisel İletim Demetleri (Kohezyon-Gerilim & Basınç Akışı)', 'Vascular Transport (Cohesion-Tension & Pressure Flow)')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'stomata-transpiration': {
      const openness = 8 + Math.abs(Math.sin(phase * Math.PI)) * 22;
      const vaporY = 125 - phase * 70;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          <rect x="65" y="135" width="390" height="90" rx="20" fill="#064e3b" stroke="#22c55e" strokeWidth="3" />
          {/* Guard cells opening stoma pore */}
          <path d={`M 260 118 C ${220 - openness} 118, ${220 - openness} 182, 260 182`} fill="#16a34a" stroke="#86efac" strokeWidth="3" />
          <path d={`M 260 118 C ${300 + openness} 118, ${300 + openness} 182, 260 182`} fill="#16a34a" stroke="#86efac" strokeWidth="3" />
          <ellipse cx="260" cy="150" rx={openness} ry="20" fill="#020617" />
          {/* CO2 in & H2O vapor out */}
          <circle cx="242" cy={45 + phase * 105} r="6" fill="#facc15" />
          <circle cx="276" cy={vaporY} r="6" fill="#38bdf8" />
          {showAnnotations && (
            <g className="text-[11px] font-medium">
              <text x="260" y="256" textAnchor="middle" className="fill-emerald-200">{L(lang, 'K⁺ Turgor Kontrolüyle Stoma Açılması: CO₂ Alımı + Terleme', 'Guard Cell K⁺ Turgor Control: Stomatal Gas Exchange')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'biofilm-antibiotic': {
      const drugX = 110 + phase * 190;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          {/* EPS Polymer Matrix */}
          <path d="M 105 225 C 125 95, 395 95, 415 225 Z" fill="#0f766e" fillOpacity="0.45" stroke="#2dd4bf" strokeWidth="3" strokeDasharray="8 4" />
          {/* Biofilm rods */}
          {[
            [185, 195],
            [240, 178],
            [295, 192],
            [260, 150],
            [335, 200],
          ].map(([bx, by], i) => (
            <rect key={i} x={bx} y={by} width="26" height="12" rx="6" fill="#14b8a6" stroke="#ccfbf1" strokeWidth="1.5" />
          ))}
          {/* Blocked Antibiotic Particles */}
          <circle cx={Math.min(drugX, 175)} cy="135" r="7" fill="#f43f5e" />
          <circle cx={Math.min(drugX - 20, 165)} cy="165" r="7" fill="#fb7185" />
          {showAnnotations && (
            <text x="260" y="262" textAnchor="middle" className="fill-teal-300 text-[11px] font-medium">
              {L(lang, 'Quorum Sensing & EPS Biyofilm Matrisi (Antibiyotik Difüzyon Engeli)', 'Bacterial EPS Biofilm Matrix Shielding Persister Cells')}
            </text>
          )}
        </svg>
      );
    }

    case 'insect-trachea':
    default: {
      const o2x = 95 + phase * 290;
      return (
        <svg viewBox="0 0 520 300" className="w-full h-full select-none">
          <rect width="520" height="300" rx="16" className="fill-slate-950" />
          <circle cx="95" cy="150" r="18" fill="#ca8a04" stroke="#fde047" strokeWidth="3" />
          <path d="M 113 150 L 260 150 L 385 100 M 260 150 L 385 150 M 260 150 L 385 200" fill="none" stroke="#eab308" strokeWidth="8" strokeLinecap="round" />
          <circle cx={o2x} cy="150" r="6" fill="#38bdf8" />
          {showAnnotations && (
            <text x="260" y="255" textAnchor="middle" className="fill-amber-300 text-[11px] font-medium">
              {L(lang, 'Spirakulum → Trake → Trakeol (Kan Taşımadan Doğrudan O₂ İletimi)', 'Spiracles → Tracheae → Tracheoles (Direct O₂ to Cells)')}
            </text>
          )}
        </svg>
      );
    }
  }
};
