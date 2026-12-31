import { useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Leaf, Minus, Move3d, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import {
  EUCALYPTUS_IMAGE,
  FLOWER_CATALOG,
  FLOWER_MAP,
  type FlowerType,
} from '../../data/flowers';
import { useEnvironment } from '../../hooks/useEnvironment';
import { soundEngine } from '../../utils/soundEngine';

interface BouquetStem {
  uid: string;
  type: FlowerType;
}

const WRAPPING_PAPERS = [
  {
    id: 'blush-linen',
    name: 'Blush Linen',
    backLight: '#FCE9F0',
    backDeep: '#ECC4D4',
    frontLight: '#FFF3F7',
    frontDeep: '#F3CEDC',
    crease: '#D9A7BC',
    trim: '#D6B887',
  },
  {
    id: 'cream-parchment',
    name: 'Warm Cream',
    backLight: '#FFF6EC',
    backDeep: '#EAD6BE',
    frontLight: '#FFFBF5',
    frontDeep: '#F2E2CE',
    crease: '#D4BC9F',
    trim: '#D6B887',
  },
  {
    id: 'lavender-silk',
    name: 'Lavender Silk',
    backLight: '#F0E8FC',
    backDeep: '#D3C0EE',
    frontLight: '#F8F4FF',
    frontDeep: '#E2D4F6',
    crease: '#BBA4DC',
    trim: '#C9B3E8',
  },
  {
    id: 'champagne-kraft',
    name: 'Parisian Kraft',
    backLight: '#E8D5BA',
    backDeep: '#CBB08B',
    frontLight: '#F1E3CE',
    frontDeep: '#DBC19E',
    crease: '#B7976C',
    trim: '#E8D5BA',
  },
  {
    id: 'pearl-velvet',
    name: 'Pearl Ivory',
    backLight: '#FFFAF7',
    backDeep: '#E8DDD6',
    frontLight: '#FFFFFF',
    frontDeep: '#F4EAE4',
    crease: '#D7C8BF',
    trim: '#D6B887',
  },
];

const RIBBON_COLOURS = [
  { id: 'dusty-rose', name: 'Dusty Rose', light: '#DDA0B6', mid: '#C97D98', dark: '#8A4862' },
  { id: 'champagne-gold', name: 'Champagne Gold', light: '#EBD3A7', mid: '#D6B887', dark: '#9C7B47' },
  { id: 'deep-berry', name: 'Velvet Berry', light: '#9E5976', mid: '#793D58', dark: '#492234' },
  { id: 'lavender', name: 'Soft Lavender', light: '#D2C0F7', mid: '#A88CE0', dark: '#7358AB' },
  { id: 'blush-silk', name: 'Blush Silk', light: '#FDECF2', mid: '#F3B6CB', dark: '#C17A93' },
];

const ARRANGEMENTS = [
  { id: 'classic', label: 'Parisian Dome' },
  { id: 'garden', label: 'Wild Garden' },
  { id: 'cascade', label: 'Romantic Fan' },
] as const;

type ArrangementId = (typeof ARRANGEMENTS)[number]['id'];

const INITIAL_STEMS: BouquetStem[] = [
  { uid: 'init-1', type: 'babys-breath' },
  { uid: 'init-2', type: 'lavender' },
  { uid: 'init-3', type: 'pink-rose' },
  { uid: 'init-4', type: 'peony' },
  { uid: 'init-5', type: 'tulip' },
  { uid: 'init-6', type: 'pink-rose' },
  { uid: 'init-7', type: 'cherry-blossom' },
];

interface StemTransform {
  angle: number;
  xOffset: number;
  yOffset: number;
  scale: number;
  zDepth: number;
  zIndex: number;
}

function getStemPlacement(
  stem: BouquetStem,
  index: number,
  total: number,
  arrangement: ArrangementId,
): StemTransform {
  const spec = FLOWER_MAP[stem.type];
  const spread = arrangement === 'cascade' ? 42 : arrangement === 'garden' ? 36 : 30;
  const normalized = total <= 1 ? 0 : (index / (total - 1)) * 2 - 1;
  const angle = normalized * spread + (arrangement === 'garden' ? Math.sin(index * 2.1) * 5 : 0);

  // Layering: airy fillers & tall spikes sit slightly higher & further back; hero roses/peonies nestle forward
  const layerLift = spec.layerBias === 'back' ? -18 : spec.layerBias === 'front' ? 12 : 0;
  const domeCurve = Math.abs(normalized) * (arrangement === 'cascade' ? 16 : 24);
  const gardenJitter = arrangement === 'garden' ? Math.sin(index * 1.7) * 12 : 0;

  const xOffset = normalized * (arrangement === 'cascade' ? 76 : 64);
  const yOffset = domeCurve + layerLift + gardenJitter;
  const baseScale = (1 - Math.abs(normalized) * 0.1) * spec.scaleBoost;

  const zDepth = spec.layerBias === 'back' ? 2 : spec.layerBias === 'mid' ? 16 : 30;
  const zIndex = (spec.layerBias === 'back' ? 10 : spec.layerBias === 'mid' ? 20 : 30) + index;

  return { angle, xOffset, yOffset, scale: baseScale, zDepth, zIndex };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function BouquetBuilder() {
  const [stems, setStems] = useState<BouquetStem[]>(INITIAL_STEMS);
  const [wrapId, setWrapId] = useState(WRAPPING_PAPERS[0].id);
  const [ribbonId, setRibbonId] = useState(RIBBON_COLOURS[0].id);
  const [arrangement, setArrangement] = useState<ArrangementId>('classic');
  const [withEucalyptus, setWithEucalyptus] = useState(true);
  const [note, setNote] = useState(`A bouquet that never fades, for ${personalization.herName} ♡`);
  const [downloading, setDownloading] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 35 });
  const [sparklePulse, setSparklePulse] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useEnvironment();

  const selectedWrap = WRAPPING_PAPERS.find((w) => w.id === wrapId) ?? WRAPPING_PAPERS[0];
  const selectedRibbon = RIBBON_COLOURS.find((r) => r.id === ribbonId) ?? RIBBON_COLOURS[0];

  const countOf = (type: FlowerType) => stems.filter((s) => s.type === type).length;

  const addFlower = (type: FlowerType) => {
    if (stems.length >= 14) return;
    soundEngine.playSfx('bloom');
    setSparklePulse((p) => p + 1);
    setStems((prev) => [...prev, { uid: `${type}-${Date.now()}-${Math.random()}`, type }]);
  };

  const removeFlower = (type: FlowerType) => {
    const idx = [...stems].reverse().findIndex((s) => s.type === type);
    if (idx === -1) return;
    const realIndex = stems.length - 1 - idx;
    soundEngine.playSfx('chime');
    setStems((prev) => prev.filter((_, i) => i !== realIndex));
  };

  // Interactive 3D perspective tilt on both mouse hover & touch drag
  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1
    setTilt({
      rx: (0.5 - ny) * 16,
      ry: (nx - 0.5) * 20,
      sheenX: Math.round(nx * 100),
      sheenY: Math.round(ny * 100),
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, sheenX: 50, sheenY: 35 });
  };

  // Photorealistic 1200x1600 Studio PNG Bouquet Export
  const handleDownloadBouquet = async () => {
    setDownloading(true);
    soundEngine.playSfx('unwrap');
    try {
      const uniqueSrcs = Array.from(
        new Set([
          ...(withEucalyptus ? [EUCALYPTUS_IMAGE] : []),
          ...stems.map((s) => FLOWER_MAP[s.type].image),
        ]),
      );
      const loadedPairs = await Promise.all(
        uniqueSrcs.map(async (src) => [src, await loadImage(src)] as const),
      );
      const imageCache = new Map<string, HTMLImageElement>(loadedPairs);

      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1600;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Studio linen backdrop gradient
      const bgGrad = ctx.createRadialGradient(600, 480, 90, 600, 750, 980);
      bgGrad.addColorStop(0, '#FFFAF7');
      bgGrad.addColorStop(0.55, '#FFF2E6');
      bgGrad.addColorStop(1, '#F6E2EA');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1200, 1600);

      // Subtle museum border
      ctx.strokeStyle = 'rgba(214, 184, 135, 0.72)';
      ctx.lineWidth = 3;
      ctx.strokeRect(48, 48, 1104, 1504);

      // Header typography
      ctx.fillStyle = '#793D58';
      ctx.font = '600 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('A LITTLE SOMETHING FOR YOU · PARISIAN FLORAL ATELIER', 600, 122);

      ctx.fillStyle = '#49343D';
      ctx.font = 'italic 58px Georgia, serif';
      ctx.fillText(`Bouquet for ${personalization.herName}`, 600, 198);

      // Soft studio drop shadow behind bouquet
      ctx.save();
      ctx.fillStyle = 'rgba(73, 52, 61, 0.12)';
      ctx.filter = 'blur(34px)';
      ctx.beginPath();
      ctx.ellipse(600, 910, 290, 320, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Back layered florist wrapping paper
      ctx.save();
      const backGrad = ctx.createLinearGradient(280, 520, 920, 1220);
      backGrad.addColorStop(0, selectedWrap.backLight);
      backGrad.addColorStop(1, selectedWrap.backDeep);
      ctx.fillStyle = backGrad;
      ctx.strokeStyle = selectedWrap.trim;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(260, 595);
      ctx.quadraticCurveTo(440, 480, 600, 520);
      ctx.quadraticCurveTo(760, 480, 940, 595);
      ctx.lineTo(600, 1240);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Helper to draw real botanical PNG anchored at stem base
      const drawRealStem = (
        src: string,
        x: number,
        y: number,
        angleDeg: number,
        targetHeight: number,
        shadowBlur = 20,
      ) => {
        const img = imageCache.get(src);
        if (!img) return;
        const aspect = img.naturalWidth / img.naturalHeight;
        const drawH = targetHeight;
        const drawW = drawH * aspect;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((angleDeg * Math.PI) / 180);
        ctx.shadowColor = 'rgba(73, 52, 61, 0.24)';
        ctx.shadowBlur = shadowBlur;
        ctx.shadowOffsetY = 12;
        ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
        ctx.restore();
      };

      // Eucalyptus framing foliage behind flowers
      if (withEucalyptus) {
        drawRealStem(EUCALYPTUS_IMAGE, 455, 975, -32, 540, 16);
        drawRealStem(EUCALYPTUS_IMAGE, 745, 975, 32, 540, 16);
        drawRealStem(EUCALYPTUS_IMAGE, 595, 945, -4, 560, 14);
      }

      // Draw stems ordered back -> mid -> front for realistic 3D depth
      const orderedStems = stems
        .map((stem, idx) => ({
          stem,
          place: getStemPlacement(stem, idx, stems.length, arrangement),
        }))
        .sort((a, b) => a.place.zIndex - b.place.zIndex);

      for (const { stem, place } of orderedStems) {
        const cx = 600 + place.xOffset * 2.55;
        const cy = 995 + place.yOffset * 1.9;
        const h = 485 * place.scale;
        drawRealStem(
          FLOWER_MAP[stem.type].image,
          cx,
          cy,
          place.angle,
          h,
          place.zDepth > 20 ? 26 : 16,
        );
      }

      // Front overlapping folded linen wrapping paper
      ctx.save();
      const leftFlapGrad = ctx.createLinearGradient(310, 740, 620, 1245);
      leftFlapGrad.addColorStop(0, selectedWrap.frontLight);
      leftFlapGrad.addColorStop(1, selectedWrap.frontDeep);
      ctx.fillStyle = leftFlapGrad;
      ctx.strokeStyle = selectedWrap.crease;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = 'rgba(73, 52, 61, 0.22)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.beginPath();
      ctx.moveTo(318, 755);
      ctx.quadraticCurveTo(485, 845, 650, 995);
      ctx.lineTo(600, 1255);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const rightFlapGrad = ctx.createLinearGradient(890, 740, 580, 1245);
      rightFlapGrad.addColorStop(0, selectedWrap.frontLight);
      rightFlapGrad.addColorStop(1, selectedWrap.frontDeep);
      ctx.fillStyle = rightFlapGrad;
      ctx.beginPath();
      ctx.moveTo(882, 755);
      ctx.quadraticCurveTo(715, 845, 550, 995);
      ctx.lineTo(600, 1255);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Satin Ribbon Bow
      ctx.save();
      const ribGrad = ctx.createLinearGradient(490, 985, 710, 1045);
      ribGrad.addColorStop(0, selectedRibbon.dark);
      ribGrad.addColorStop(0.5, selectedRibbon.light);
      ribGrad.addColorStop(1, selectedRibbon.dark);
      ctx.fillStyle = ribGrad;
      ctx.shadowColor = 'rgba(73, 52, 61, 0.28)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;

      // Flowing tails
      ctx.beginPath();
      ctx.moveTo(584, 1015);
      ctx.quadraticCurveTo(540, 1105, 505, 1168);
      ctx.lineTo(542, 1152);
      ctx.quadraticCurveTo(568, 1098, 600, 1025);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(616, 1015);
      ctx.quadraticCurveTo(660, 1105, 695, 1168);
      ctx.lineTo(658, 1152);
      ctx.quadraticCurveTo(632, 1098, 600, 1025);
      ctx.fill();

      // Wrap band
      ctx.beginPath();
      ctx.roundRect(520, 990, 160, 34, 17);
      ctx.fill();
      // Silk loops
      ctx.beginPath();
      ctx.ellipse(538, 1006, 62, 28, -0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(662, 1006, 62, 28, 0.32, 0, Math.PI * 2);
      ctx.fill();
      // Knot
      ctx.fillStyle = selectedRibbon.mid;
      ctx.beginPath();
      ctx.arc(600, 1007, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Stationery Note Card
      if (note.trim()) {
        ctx.save();
        ctx.fillStyle = '#FFFAF7';
        ctx.strokeStyle = '#D6B887';
        ctx.lineWidth = 2.5;
        ctx.shadowColor = 'rgba(73, 52, 61, 0.14)';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.roundRect(190, 1305, 820, 126, 22);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#49343D';
        ctx.font = 'italic 32px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(note.slice(0, 62), 600, 1380);
        ctx.restore();
      }

      ctx.fillStyle = '#793D58';
      ctx.font = '23px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Real flowers fade. These are yours to keep.', 600, 1502);

      const link = document.createElement('a');
      link.download = `bouquet-for-${personalization.herName.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      window.setTimeout(() => setDownloading(false), 350);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="text-center">
        <p className="text-handwritten text-2xl text-[#C97D98] sm:text-3xl">
          Real flowers fade. These are yours to keep.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* 3D Interactive Photorealistic Bouquet Stage */}
        <div className="stationery-surface relative flex flex-col items-center overflow-hidden rounded-[26px] p-4 sm:p-5 lg:col-span-6">
          <div className="flex w-full items-center justify-between gap-2 text-xs text-[#793D58]/80">
            <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.14em]">
              <Move3d className="h-3.5 w-3.5 text-[#D6B887]" />
              3D Studio · Tilt to View
            </span>
            <span className="shrink-0 font-medium">{stems.length} / 14 stems</span>
          </div>

          {/* 3D Perspective Stage */}
          <div
            ref={stageRef}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={resetTilt}
            onPointerUp={resetTilt}
            style={{ perspective: '1100px' }}
            className="relative mt-3 flex h-[350px] w-full max-w-[360px] touch-pan-y select-none items-center justify-center overflow-hidden rounded-[22px] border border-[#D6B887]/35 bg-gradient-to-b from-[#FFFDFB] via-[#FFF4EA] to-[#F9E7EE] shadow-inner sm:h-[420px]"
          >
            {/* Sunlit studio window light glow */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,0.85) 0%, rgba(255,241,227,0.35) 38%, transparent 72%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-[background] duration-150"
            />

            {/* Golden sparkle burst on adding a bloom */}
            <AnimatePresence>
              {sparklePulse > 0 && (
                <div
                  key={sparklePulse}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[34%] left-1/2 z-50"
                >
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const angle = (i / 6) * Math.PI * 2;
                    return (
                      <motion.span
                        key={i}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                        animate={{
                          x: Math.cos(angle) * 72,
                          y: Math.sin(angle) * 58 - 18,
                          opacity: 0,
                          scale: 1.2,
                        }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                        className="absolute text-sm text-[#D6B887]"
                      >
                        ✦
                      </motion.span>
                    );
                  })}
                </div>
              )}
            </AnimatePresence>

            {/* 3D Tilting Bouquet Assembly */}
            <motion.div
              animate={{
                rotateX: tilt.rx,
                rotateY: tilt.ry,
              }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-full w-full"
            >
              {/* Layer 0: Soft studio depth shadow cast behind bouquet */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(-36px)' }}
                className="pointer-events-none absolute top-[22%] left-1/2 h-[220px] w-[200px] -translate-x-1/2 rounded-full bg-[#49343D]/15 blur-2xl"
              />

              {/* Layer 1: Back Multi-Fold Florist Wrapping Paper */}
              <svg
                viewBox="0 0 320 390"
                style={{ transform: 'translateZ(-18px)' }}
                className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-md"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`back-paper-${wrapId}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={selectedWrap.backLight} />
                    <stop offset="100%" stopColor={selectedWrap.backDeep} />
                  </linearGradient>
                </defs>
                {/* Crisp folded bouquet back sheet */}
                <path
                  d="M44 148 Q104 102 160 118 Q216 102 276 148 L160 362 Z"
                  fill={`url(#back-paper-${wrapId})`}
                  stroke={selectedWrap.trim}
                  strokeWidth="1.6"
                />
                {/* Inner soft fold crease */}
                <path
                  d="M160 118 L160 356"
                  stroke={selectedWrap.crease}
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Layer 2: Real Silver-Dollar Eucalyptus Greenery Framing */}
              {withEucalyptus && (
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(-6px)' }}
                  className="pointer-events-none absolute inset-0"
                >
                  <img
                    src={EUCALYPTUS_IMAGE}
                    alt=""
                    className="absolute top-[52px] left-1/2 h-48 w-auto -translate-x-[108%] -rotate-[28deg] object-contain opacity-95 drop-shadow-[0_8px_10px_rgba(73,52,61,0.22)] sm:h-56"
                  />
                  <img
                    src={EUCALYPTUS_IMAGE}
                    alt=""
                    className="absolute top-[52px] left-1/2 h-48 w-auto translate-x-[8%] rotate-[28deg] object-contain opacity-95 drop-shadow-[0_8px_10px_rgba(73,52,61,0.22)] sm:h-56"
                  />
                  <img
                    src={EUCALYPTUS_IMAGE}
                    alt=""
                    className="absolute top-[30px] left-1/2 h-48 w-auto -translate-x-1/2 -rotate-[4deg] object-contain opacity-90 drop-shadow-[0_8px_10px_rgba(73,52,61,0.18)] sm:h-56"
                  />
                </div>
              )}

              {/* Layer 3: Real Photorealistic Botanical Flower Stems in True 3D Z-Planes */}
              <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
                <AnimatePresence>
                  {stems.map((stem, idx) => {
                    const p = getStemPlacement(stem, idx, stems.length, arrangement);
                    const spec = FLOWER_MAP[stem.type];

                    return (
                      <motion.div
                        key={stem.uid}
                        initial={{ opacity: 0, scale: 0.35, y: -36 }}
                        animate={{
                          opacity: 1,
                          scale: p.scale,
                          x: p.xOffset,
                          y: p.yOffset,
                          rotate: p.angle,
                        }}
                        exit={{ opacity: 0, scale: 0.3, y: -20 }}
                        transition={{ type: 'spring', stiffness: 195, damping: 18 }}
                        style={{
                          zIndex: p.zIndex,
                          transform: `translateZ(${p.zDepth}px)`,
                        }}
                        className="pointer-events-none absolute top-[54px] left-1/2 -ml-[58px] w-[116px] origin-bottom sm:top-[64px] sm:-ml-[68px] sm:w-[136px]"
                      >
                        <img
                          src={spec.image}
                          alt={spec.name}
                          draggable={false}
                          className="block h-44 w-full object-contain drop-shadow-[0_12px_14px_rgba(73,52,61,0.28)] sm:h-52"
                        />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {stems.length === 0 && (
                  <div className="flex h-full items-center justify-center px-6 text-center text-sm text-[#793D58]/75">
                    Tap any real flower below to craft your 3D bouquet 🌸
                  </div>
                )}
              </div>

              {/* Layer 4: Overlapping Front Folded Linen Wrapping Paper Cone */}
              <svg
                viewBox="0 0 320 390"
                style={{ transform: 'translateZ(38px)' }}
                className="pointer-events-none absolute inset-0 z-40 h-full w-full drop-shadow-[0_10px_18px_rgba(73,52,61,0.22)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`front-left-${wrapId}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={selectedWrap.frontLight} />
                    <stop offset="100%" stopColor={selectedWrap.frontDeep} />
                  </linearGradient>
                  <linearGradient id={`front-right-${wrapId}`} x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={selectedWrap.frontLight} />
                    <stop offset="100%" stopColor={selectedWrap.frontDeep} />
                  </linearGradient>
                  <linearGradient id={`ribbon-grad-${ribbonId}`} x1="0" y1="0" x2="1" y2="0.4">
                    <stop offset="0%" stopColor={selectedRibbon.dark} />
                    <stop offset="45%" stopColor={selectedRibbon.light} />
                    <stop offset="100%" stopColor={selectedRibbon.dark} />
                  </linearGradient>
                </defs>

                {/* Left overlapping paper fold */}
                <path
                  d="M66 198 Q122 232 178 278 L160 368 Z"
                  fill={`url(#front-left-${wrapId})`}
                  stroke={selectedWrap.crease}
                  strokeWidth="1.2"
                />
                {/* Right overlapping paper fold */}
                <path
                  d="M254 198 Q198 232 142 278 L160 368 Z"
                  fill={`url(#front-right-${wrapId})`}
                  stroke={selectedWrap.crease}
                  strokeWidth="1.2"
                />
                {/* Subtle golden piping along top edges */}
                <path
                  d="M66 198 Q122 232 178 278"
                  stroke={selectedWrap.trim}
                  strokeOpacity="0.8"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M254 198 Q198 232 142 278"
                  stroke={selectedWrap.trim}
                  strokeOpacity="0.8"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* Layer 5: Sculpted 3D Satin Ribbon & Flowing Tails */}
                <g filter="drop-shadow(0px 4px 6px rgba(73,52,61,0.28))">
                  {/* Flowing silk tails */}
                  <path
                    d="M154 282 Q138 315 124 342 L139 336 Q150 314 160 286 Z"
                    fill={`url(#ribbon-grad-${ribbonId})`}
                  />
                  <path
                    d="M166 282 Q182 315 196 342 L181 336 Q170 314 160 286 Z"
                    fill={`url(#ribbon-grad-${ribbonId})`}
                  />
                  {/* Waist ribbon wrap */}
                  <rect
                    x="126"
                    y="270"
                    width="68"
                    height="16"
                    rx="8"
                    fill={`url(#ribbon-grad-${ribbonId})`}
                  />
                  {/* Left & right satin bow loops */}
                  <ellipse
                    cx="134"
                    cy="278"
                    rx="25"
                    ry="11"
                    transform="rotate(-18 134 278)"
                    fill={`url(#ribbon-grad-${ribbonId})`}
                  />
                  <ellipse
                    cx="186"
                    cy="278"
                    rx="25"
                    ry="11"
                    transform="rotate(18 186 278)"
                    fill={`url(#ribbon-grad-${ribbonId})`}
                  />
                  {/* Center silk knot */}
                  <circle cx="160" cy="278" r="9.5" fill={selectedRibbon.mid} stroke={selectedRibbon.light} strokeWidth="1.2" />
                </g>
              </svg>
            </motion.div>
          </div>

          {/* Note Card preview */}
          {note.trim() && (
            <div className="mt-3 w-full rounded-xl border border-[#D6B887]/45 bg-[#FFFAF7] px-4 py-2.5 text-center shadow-sm">
              <p className="text-handwritten text-xl text-[#793D58]">{note}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleDownloadBouquet()}
              disabled={stems.length === 0 || downloading}
              className="ribbon-btn inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#793D58] px-5 py-2.5 text-sm font-medium text-[#FFFAF7] shadow-md disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {downloading ? 'Rendering Studio PNG...' : 'Download Bouquet PNG'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('chime');
                setStems(INITIAL_STEMS);
                setWithEucalyptus(true);
              }}
              aria-label="Reset bouquet to Parisian default arrangement"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#D6B887]/55 bg-[#FFFAF7] px-4 py-2.5 text-xs font-medium text-[#793D58] hover:bg-[#FBE4EC]/65"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Florist Customization Panel */}
        <div className="space-y-5 lg:col-span-6">
          {/* Real Flower Picker */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase">
                1. Pick Your Fresh Blooms
              </h3>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('sparkle');
                  setWithEucalyptus((e) => !e);
                }}
                aria-pressed={withEucalyptus}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                  withEucalyptus
                    ? 'border-[#6F8C6A] bg-[#EEF4EB] text-[#4A6445]'
                    : 'border-[#D6B887]/50 bg-[#FFFAF7] text-[#793D58]/70'
                }`}
              >
                <Leaf className="h-3.5 w-3.5" />
                Eucalyptus {withEucalyptus ? 'On' : 'Off'}
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {FLOWER_CATALOG.map((flower) => {
                const count = countOf(flower.id);
                return (
                  <div
                    key={flower.id}
                    className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#D6B887]/40 bg-[#FFFAF7] p-2.5 shadow-sm transition hover:border-[#C97D98]/60"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D6B887]/35 bg-gradient-to-b from-[#FFFAF7] to-[#FBE4EC]/55 p-1">
                        <img
                          src={flower.image}
                          alt={flower.name}
                          loading="lazy"
                          className="h-full w-full object-contain drop-shadow-sm"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#49343D]">
                          {flower.name}
                        </p>
                        <p className="truncate text-[10px] text-[#793D58]/75">{flower.meaning}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      {count > 0 && (
                        <button
                          type="button"
                          onClick={() => removeFlower(flower.id)}
                          aria-label={`Remove one ${flower.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6B887]/50 bg-[#FFF1E3] text-[#793D58] hover:bg-[#FBE4EC]"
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
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#793D58] text-[#FFFAF7] hover:bg-[#96506F] disabled:opacity-40"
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
              2. Bouquet Styling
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

          {/* Wrapping Paper & Satin Ribbon */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase">
                3. Florist Wrap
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
                    style={{
                      background: `linear-gradient(135deg, ${paper.frontLight}, ${paper.backDeep})`,
                    }}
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
                    style={{
                      background: `linear-gradient(135deg, ${rib.light}, ${rib.mid}, ${rib.dark})`,
                    }}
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
