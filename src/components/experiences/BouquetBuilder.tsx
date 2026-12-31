import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { FLOWER_CATALOG, type FlowerType } from '../../data/flowers';
import { FlowerStemSvg } from '../common/FloralIllustrations';
import { soundEngine } from '../../utils/soundEngine';

interface BouquetStem {
  uid: string;
  type: FlowerType;
}

const WRAPPING_PAPERS = [
  { id: 'blush-linen', name: 'Blush Linen', fill: '#FBE4EC', fold: '#F3B6CB', border: '#D6B887' },
  { id: 'cream-parchment', name: 'Warm Cream', fill: '#FFF1E3', fold: '#EFE0CE', border: '#D6B887' },
  { id: 'lavender-silk', name: 'Lavender Silk', fill: '#E8DDF8', fold: '#D6C4F0', border: '#B79CED' },
  { id: 'pearl-velvet', name: 'Pearl White', fill: '#FFFAF7', fold: '#F2E7E1', border: '#D6B887' },
  { id: 'champagne-kraft', name: 'Champagne', fill: '#EFE0C9', fold: '#DCC5A1', border: '#B99764' },
];

const RIBBON_COLOURS = [
  { id: 'dusty-rose', name: 'Dusty Rose', color: '#C97D98', dark: '#793D58' },
  { id: 'champagne-gold', name: 'Champagne Gold', color: '#D6B887', dark: '#A6834D' },
  { id: 'deep-berry', name: 'Deep Berry', color: '#793D58', dark: '#49343D' },
  { id: 'lavender', name: 'Soft Lavender', color: '#B79CED', dark: '#7B5FB8' },
  { id: 'pastel-rose', name: 'Pastel Rose', color: '#F3B6CB', dark: '#C97D98' },
];

const ARRANGEMENTS = [
  { id: 'classic', label: 'Classic Dome' },
  { id: 'garden', label: 'Wild Garden' },
  { id: 'cascade', label: 'Romantic Fan' },
] as const;

type ArrangementId = (typeof ARRANGEMENTS)[number]['id'];

const INITIAL_STEMS: BouquetStem[] = [
  { uid: 'init-1', type: 'pink-rose' },
  { uid: 'init-2', type: 'peony' },
  { uid: 'init-3', type: 'lavender' },
  { uid: 'init-4', type: 'white-daisy' },
  { uid: 'init-5', type: 'babys-breath' },
];

function getStemPlacement(index: number, total: number, arrangement: ArrangementId) {
  const spread = arrangement === 'cascade' ? 46 : arrangement === 'garden' ? 38 : 32;
  const normalized = total <= 1 ? 0 : (index / (total - 1)) * 2 - 1;
  const angle = normalized * spread;
  const archOffset =
    arrangement === 'garden'
      ? Math.sin(index * 1.9) * 16 - Math.abs(normalized) * 8
      : -Math.abs(normalized) * (arrangement === 'cascade' ? 18 : 26);
  const xOffset = normalized * (arrangement === 'cascade' ? 78 : 66);
  const scale = arrangement === 'garden' ? 0.92 + ((index % 3) * 0.08) : 1 - Math.abs(normalized) * 0.1;
  return { angle, xOffset, yOffset: archOffset, scale };
}

function drawFlowerOnCanvas(
  ctx: CanvasRenderingContext2D,
  type: FlowerType,
  cx: number,
  cy: number,
  angleDeg: number,
  scale: number,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((angleDeg * Math.PI) / 180);
  ctx.scale(scale, scale);

  // Stem
  ctx.strokeStyle = '#6F8C6A';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.quadraticCurveTo(-8, 120, 0, 0);
  ctx.stroke();

  // Leaves
  ctx.fillStyle = '#86A37E';
  ctx.beginPath();
  ctx.ellipse(-22, 130, 22, 10, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(22, 98, 22, 10, 0.5, 0, Math.PI * 2);
  ctx.fill();

  if (type === 'pink-rose') {
    ctx.fillStyle = '#F3B6CB';
    ctx.beginPath();
    ctx.arc(0, -14, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#E092B0';
    ctx.beginPath();
    ctx.arc(0, -14, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#C97D98';
    ctx.beginPath();
    ctx.arc(0, -14, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#793D58';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -14, 11, 0.2, Math.PI * 1.65);
    ctx.stroke();
  } else if (type === 'tulip') {
    ctx.fillStyle = '#E89CB7';
    ctx.beginPath();
    ctx.moveTo(-36, -34);
    ctx.quadraticCurveTo(-40, 24, 0, 26);
    ctx.quadraticCurveTo(40, 24, 36, -34);
    ctx.quadraticCurveTo(18, -14, 0, -48);
    ctx.quadraticCurveTo(-18, -14, -36, -34);
    ctx.fill();
  } else if (type === 'sunflower') {
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.translate(0, -14);
      ctx.rotate((i * Math.PI) / 6);
      ctx.fillStyle = i % 2 === 0 ? '#F2C96B' : '#E2AE4B';
      ctx.beginPath();
      ctx.ellipse(0, -38, 11, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#6D4432';
    ctx.beginPath();
    ctx.arc(0, -14, 26, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'white-daisy') {
    for (let i = 0; i < 10; i++) {
      ctx.save();
      ctx.translate(0, -14);
      ctx.rotate((i * Math.PI) / 5);
      ctx.fillStyle = '#FFFAF7';
      ctx.strokeStyle = '#E5D3C2';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -34, 11, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#E8C268';
    ctx.beginPath();
    ctx.arc(0, -14, 18, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'lavender') {
    for (let i = 0; i < 6; i++) {
      const y = -68 + i * 18;
      ctx.fillStyle = i % 2 === 0 ? '#B79CED' : '#9B7ED9';
      ctx.beginPath();
      ctx.ellipse(-12, y, 13, 8, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D2BEF6';
      ctx.beginPath();
      ctx.ellipse(12, y - 4, 13, 8, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (type === 'peony') {
    for (let i = 0; i < 8; i++) {
      ctx.save();
      ctx.translate(0, -16);
      ctx.rotate((i * Math.PI) / 4);
      ctx.fillStyle = i % 2 === 0 ? '#F7C6D7' : '#F3B6CB';
      ctx.beginPath();
      ctx.arc(0, -24, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#FBE4EC';
    ctx.beginPath();
    ctx.arc(0, -16, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#D6B887';
    ctx.beginPath();
    ctx.arc(0, -16, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'cherry-blossom') {
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(0, -14);
      ctx.rotate((i * Math.PI * 2) / 5);
      ctx.fillStyle = '#FAD6E4';
      ctx.strokeStyle = '#DC98B4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -26, 16, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#C97D98';
    ctx.beginPath();
    ctx.arc(0, -14, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Baby's breath
    const dots = [
      [-34, -36],
      [34, -38],
      [-18, -62],
      [20, -56],
      [0, -40],
      [-38, -8],
      [36, -12],
      [0, -72],
    ];
    ctx.strokeStyle = '#8AA481';
    ctx.lineWidth = 3;
    dots.forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.lineTo(dx, dy);
      ctx.stroke();
      ctx.fillStyle = '#FFFAF7';
      ctx.beginPath();
      ctx.arc(dx, dy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D6B887';
      ctx.beginPath();
      ctx.arc(dx, dy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.restore();
}

export function BouquetBuilder() {
  const [stems, setStems] = useState<BouquetStem[]>(INITIAL_STEMS);
  const [wrapId, setWrapId] = useState(WRAPPING_PAPERS[0].id);
  const [ribbonId, setRibbonId] = useState(RIBBON_COLOURS[0].id);
  const [arrangement, setArrangement] = useState<ArrangementId>('classic');
  const [note, setNote] = useState('A little bouquet that never fades ♡');
  const [downloading, setDownloading] = useState(false);

  const selectedWrap = WRAPPING_PAPERS.find((w) => w.id === wrapId) ?? WRAPPING_PAPERS[0];
  const selectedRibbon = RIBBON_COLOURS.find((r) => r.id === ribbonId) ?? RIBBON_COLOURS[0];

  const countOf = (type: FlowerType) => stems.filter((s) => s.type === type).length;

  const addFlower = (type: FlowerType) => {
    if (stems.length >= 14) return;
    soundEngine.playSfx('bloom');
    setStems((prev) => [...prev, { uid: `${type}-${Date.now()}-${Math.random()}`, type }]);
  };

  const removeFlower = (type: FlowerType) => {
    const idx = [...stems].reverse().findIndex((s) => s.type === type);
    if (idx === -1) return;
    const realIndex = stems.length - 1 - idx;
    soundEngine.playSfx('chime');
    setStems((prev) => prev.filter((_, i) => i !== realIndex));
  };

  const handleDownloadBouquet = () => {
    setDownloading(true);
    soundEngine.playSfx('unwrap');
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1600;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Dreamy luxury background
      const grad = ctx.createLinearGradient(0, 0, 1200, 1600);
      grad.addColorStop(0, '#FFFAF7');
      grad.addColorStop(0.5, '#FFF1E3');
      grad.addColorStop(1, '#FBE4EC');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1200, 1600);

      // Editorial border
      ctx.strokeStyle = '#D6B887';
      ctx.lineWidth = 3;
      ctx.strokeRect(48, 48, 1104, 1504);

      // Title
      ctx.fillStyle = '#793D58';
      ctx.font = '600 24px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('A LITTLE SOMETHING FOR YOU · FLORAL ATELIER', 600, 128);

      ctx.fillStyle = '#49343D';
      ctx.font = 'italic 58px Georgia, serif';
      ctx.fillText(`Bouquet for ${personalization.herName}`, 600, 204);

      // Back wrapping cone
      ctx.save();
      ctx.fillStyle = selectedWrap.fold;
      ctx.strokeStyle = selectedWrap.border;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(310, 620);
      ctx.lineTo(600, 1220);
      ctx.lineTo(890, 620);
      ctx.quadraticCurveTo(600, 520, 310, 620);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Flowers
      stems.forEach((stem, idx) => {
        const place = getStemPlacement(idx, stems.length, arrangement);
        drawFlowerOnCanvas(
          ctx,
          stem.type,
          600 + place.xOffset * 2.9,
          640 + place.yOffset * 2.8,
          place.angle,
          place.scale * 1.25,
        );
      });

      // Front wrapping paper fold
      ctx.save();
      ctx.fillStyle = selectedWrap.fill;
      ctx.strokeStyle = selectedWrap.border;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(350, 740);
      ctx.lineTo(600, 1245);
      ctx.lineTo(850, 740);
      ctx.quadraticCurveTo(600, 820, 350, 740);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Ribbon tie & bow
      ctx.save();
      ctx.fillStyle = selectedRibbon.color;
      ctx.strokeStyle = selectedRibbon.dark;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(512, 985, 176, 36, 18);
      ctx.fill();
      ctx.stroke();
      // Bow loops
      ctx.beginPath();
      ctx.ellipse(545, 1003, 54, 26, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(655, 1003, 54, 26, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(600, 1003, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Note card
      if (note.trim()) {
        ctx.save();
        ctx.fillStyle = '#FFFAF7';
        ctx.strokeStyle = '#D6B887';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(220, 1300, 760, 130, 22);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#49343D';
        ctx.font = 'italic 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(note.slice(0, 62), 600, 1378);
        ctx.restore();
      }

      ctx.fillStyle = '#793D58';
      ctx.font = '24px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Real flowers fade. These are yours to keep.', 600, 1500);

      const link = document.createElement('a');
      link.download = `bouquet-for-${personalization.herName.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      window.setTimeout(() => setDownloading(false), 400);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-handwritten text-2xl text-[#C97D98] sm:text-3xl">
          Real flowers fade. These are yours to keep.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Live Bouquet Preview */}
        <div className="stationery-surface relative flex flex-col items-center overflow-hidden rounded-[26px] p-5 lg:col-span-6">
          <div className="flex w-full items-center justify-between text-xs text-[#793D58]/80">
            <span className="font-medium uppercase tracking-[0.16em]">Live Bouquet Studio</span>
            <span>{stems.length} / 14 stems</span>
          </div>

          {/* Bouquet Stage */}
          <div className="relative mt-3 flex h-[300px] w-full max-w-[330px] items-center justify-center sm:h-[365px]">
            {/* Back paper cone */}
            <svg
              viewBox="0 0 280 340"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M52 145 L140 315 L228 145 Q140 112 52 145 Z"
                fill={selectedWrap.fold}
                stroke={selectedWrap.border}
                strokeWidth="2"
              />
            </svg>

            {/* Animated Stems */}
            <div className="relative z-10 h-full w-full">
              <AnimatePresence>
                {stems.map((stem, idx) => {
                  const p = getStemPlacement(idx, stems.length, arrangement);
                  return (
                    <motion.div
                      key={stem.uid}
                      initial={{ opacity: 0, scale: 0.25, y: -40 }}
                      animate={{
                        opacity: 1,
                        scale: p.scale,
                        x: p.xOffset,
                        y: p.yOffset,
                        rotate: p.angle,
                      }}
                      exit={{ opacity: 0, scale: 0.3, y: -25 }}
                      transition={{ type: 'spring', stiffness: 210, damping: 18 }}
                      className="absolute top-[52px] left-1/2 -ml-10 origin-bottom"
                    >
                      <FlowerStemSvg type={stem.type} className="h-36 w-20 drop-shadow-sm" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {stems.length === 0 && (
                <div className="flex h-full items-center justify-center text-center text-sm text-[#793D58]/70">
                  Tap any flower to start your bouquet 🌸
                </div>
              )}
            </div>

            {/* Front wrapping cone & satin ribbon bow */}
            <svg
              viewBox="0 0 280 340"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M66 178 L140 322 L214 178 Q140 202 66 178 Z"
                fill={selectedWrap.fill}
                fillOpacity="0.96"
                stroke={selectedWrap.border}
                strokeWidth="2"
              />
              {/* Satin ribbon band + bow */}
              <rect
                x="105"
                y="238"
                width="70"
                height="16"
                rx="8"
                fill={selectedRibbon.color}
                stroke={selectedRibbon.dark}
                strokeWidth="1.2"
              />
              <ellipse
                cx="118"
                cy="246"
                rx="22"
                ry="11"
                transform="rotate(-18 118 246)"
                fill={selectedRibbon.color}
                stroke={selectedRibbon.dark}
                strokeWidth="1.2"
              />
              <ellipse
                cx="162"
                cy="246"
                rx="22"
                ry="11"
                transform="rotate(18 162 246)"
                fill={selectedRibbon.color}
                stroke={selectedRibbon.dark}
                strokeWidth="1.2"
              />
              <path d="M135 252 L119 286 L129 283 L140 256 Z" fill={selectedRibbon.color} />
              <path d="M145 252 L161 286 L151 283 L140 256 Z" fill={selectedRibbon.color} />
              <circle
                cx="140"
                cy="246"
                r="8"
                fill={selectedRibbon.color}
                stroke={selectedRibbon.dark}
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* Card Note preview */}
          {note.trim() && (
            <div className="mt-2 w-full rounded-xl border border-[#D6B887]/45 bg-[#FFFAF7] px-4 py-2.5 text-center shadow-sm">
              <p className="text-handwritten text-xl text-[#793D58]">{note}</p>
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadBouquet}
              disabled={stems.length === 0 || downloading}
              className="ribbon-btn inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#793D58] px-5 py-2.5 text-sm font-medium text-[#FFFAF7] shadow-md disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {downloading ? 'Saving High-Res PNG...' : 'Download Bouquet PNG'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('chime');
                setStems(INITIAL_STEMS);
              }}
              aria-label="Reset bouquet to default arrangement"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#D6B887]/55 bg-[#FFFAF7] px-4 py-2.5 text-xs font-medium text-[#793D58] hover:bg-[#FBE4EC]/65"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Florist Customization Panel */}
        <div className="space-y-5 lg:col-span-6">
          {/* Flower selection */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase">
              1. Pick Your Flowers
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {FLOWER_CATALOG.map((flower) => {
                const count = countOf(flower.id);
                return (
                  <div
                    key={flower.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-[#D6B887]/35 bg-[#FFFAF7] p-2.5 shadow-sm"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <FlowerStemSvg type={flower.id} className="h-11 w-7 shrink-0" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#49343D]">
                          {flower.name}
                        </p>
                        <p className="truncate text-[10px] text-[#793D58]/70">{flower.meaning}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      {count > 0 && (
                        <button
                          type="button"
                          onClick={() => removeFlower(flower.id)}
                          aria-label={`Remove one ${flower.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6B887]/50 bg-[#FFF1E3] text-[#793D58] hover:bg-[#FBE4EC]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {count > 0 && (
                        <span className="w-4 text-center text-xs font-semibold text-[#49343D]">
                          {count}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => addFlower(flower.id)}
                        disabled={stems.length >= 14}
                        aria-label={`Add one ${flower.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#793D58] text-[#FFFAF7] hover:bg-[#96506F] disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Arrangement Style */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase">
              2. Bouquet Shape
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {ARRANGEMENTS.map((arr) => (
                <button
                  key={arr.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playSfx('chime');
                    setArrangement(arr.id);
                  }}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium transition ${
                    arrangement === arr.id
                      ? 'bg-[#793D58] text-[#FFFAF7]'
                      : 'border border-[#D6B887]/45 bg-[#FFFAF7] text-[#49343D] hover:bg-[#FBE4EC]/60'
                  }`}
                >
                  {arr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Wrapping Paper & Ribbon */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase">
                3. Wrapping Paper
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {WRAPPING_PAPERS.map((paper) => (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('sparkle');
                      setWrapId(paper.id);
                    }}
                    aria-label={`Select ${paper.name} wrapping paper`}
                    title={paper.name}
                    style={{ backgroundColor: paper.fill }}
                    className={`h-10 w-10 rounded-full border-2 transition ${
                      wrapId === paper.id
                        ? 'scale-110 border-[#793D58] ring-2 ring-[#F3B6CB]'
                        : 'border-[#D6B887]/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase">
                4. Satin Ribbon
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {RIBBON_COLOURS.map((rib) => (
                  <button
                    key={rib.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('sparkle');
                      setRibbonId(rib.id);
                    }}
                    aria-label={`Select ${rib.name} ribbon`}
                    title={rib.name}
                    style={{ backgroundColor: rib.color }}
                    className={`h-10 w-10 rounded-full border-2 transition ${
                      ribbonId === rib.id
                        ? 'scale-110 border-[#49343D] ring-2 ring-[#D6B887]'
                        : 'border-white'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Personal Note Card */}
          <div>
            <label
              htmlFor="bouquet-note"
              className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D6B887]" />
              5. Little Bouquet Card Note
            </label>
            <input
              id="bouquet-note"
              type="text"
              maxLength={62}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write a small note for your bouquet..."
              className="mt-2 min-h-[46px] w-full rounded-2xl border border-[#D6B887]/55 bg-[#FFFAF7] px-4 py-2.5 text-sm text-[#49343D] placeholder:text-[#793D58]/45 focus:border-[#793D58] focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
