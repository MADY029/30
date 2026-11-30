import { DAY_PLATES } from '../data/programData';

// Vivid Gouache WOW Palettes directly inspired by the sunlit gallery video,
// paired with crisp centered Anton numerals (01..30) and warm cream passe-partout mats.

export interface PlatePalette {
  bg: string;
  shape: string;
  fg: string;
  subFg: string;
  accent: string;
  softTint: string;
}

export const PLATE_PALETTES: PlatePalette[] = [
  {
    // 1. Sunlit Lemon & Cobalt (Teacup & Lemon frame)
    bg: '#FDE047',
    shape: '#FFF2A6',
    fg: '#1D4ED8',
    subFg: 'rgba(29, 78, 216, 0.78)',
    accent: '#E85A34',
    softTint: '#FEF7CD',
  },
  {
    // 2. Petal Blush & Botanical Plum (Pink Blooms / Lemons on Gingham)
    bg: '#F7AFC0',
    shape: '#FCD5DF',
    fg: '#2A1D24',
    subFg: 'rgba(42, 29, 36, 0.72)',
    accent: '#236B44',
    softTint: '#FDE8EE',
  },
  {
    // 3. Cobalt Ultramarine & Sunshine (Cobalt striped jug)
    bg: '#1E4DD8',
    shape: '#3B6BF0',
    fg: '#FDE047',
    subFg: 'rgba(253, 248, 238, 0.85)',
    accent: '#FDF8EE',
    softTint: '#E9EFFE',
  },
  {
    // 4. Blood Orange & Warm Cream (Blood Orange Bowl)
    bg: '#EB5A36',
    shape: '#F58567',
    fg: '#FDF8EE',
    subFg: 'rgba(253, 248, 238, 0.85)',
    accent: '#FDE047',
    softTint: '#FDECE7',
  },
  {
    // 5. Warm Apricot & Electric Cobalt (Sunlit table)
    bg: '#F9BC7C',
    shape: '#FDDCAC',
    fg: '#1E4DD8',
    subFg: 'rgba(42, 29, 36, 0.72)',
    accent: '#EB5A36',
    softTint: '#FEF2E3',
  },
  {
    // 6. Citrus Leaf Green & Butter Cream (Lemon Tree)
    bg: '#236B44',
    shape: '#37895B',
    fg: '#FCE570',
    subFg: 'rgba(253, 248, 238, 0.84)',
    accent: '#F7AFC0',
    softTint: '#E8F4ED',
  },
  {
    // 7. Lilac Gouache & Deep Plum (Oranges & Lavender)
    bg: '#D3BEF0',
    shape: '#E7DCFA',
    fg: '#2A1D24',
    subFg: 'rgba(42, 29, 36, 0.72)',
    accent: '#EB5A36',
    softTint: '#F2ECFC',
  },
  {
    // 8. Coral Rose & Warm Cream
    bg: '#E44965',
    shape: '#F1798F',
    fg: '#FDF8EE',
    subFg: 'rgba(253, 248, 238, 0.84)',
    accent: '#FDE047',
    softTint: '#FCE9ED',
  },
];

export function getPlatePalette(index: number): PlatePalette {
  return PLATE_PALETTES[index % PLATE_PALETTES.length];
}

export interface ArtworkAssets {
  canvases: HTMLCanvasElement[];
  dataUrls: string[];
}

const W = 560;
const H = 762;

function renderPlate(canvas: HTMLCanvasElement, index: number) {
  const plate = DAY_PLATES[index];
  const ctx = canvas.getContext('2d');
  if (!ctx || !plate) return;

  const pal = getPlatePalette(index);

  // Outer warm cream passe-partout mat (exact sunlit museum mat look from video)
  ctx.fillStyle = '#FDF8EE';
  ctx.fillRect(0, 0, W, H);

  const m = 26;
  const innerW = W - m * 2;
  const innerH = H - m * 2;

  // Vivid gouache canvas
  ctx.save();
  ctx.beginPath();
  ctx.rect(m, m, innerW, innerH);
  ctx.clip();

  ctx.fillStyle = pal.bg;
  ctx.fillRect(m, m, innerW, innerH);

  // Subtle sun-lit geometric gouache motif behind the numeral for depth & WOW factor
  ctx.fillStyle = pal.shape;
  const motif = index % 4;
  if (motif === 0) {
    // Sunlit arch
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.48, innerW * 0.42, Math.PI, 0);
    ctx.lineTo(W / 2 + innerW * 0.42, H - m);
    ctx.lineTo(W / 2 - innerW * 0.42, H - m);
    ctx.closePath();
    ctx.fill();
  } else if (motif === 1) {
    // Rising citrus sun circle
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.44, innerW * 0.38, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === 2) {
    // Lower horizon color block
    ctx.fillRect(m, H * 0.56, innerW, innerH * 0.44);
  } else {
    // Soft vertical sunlit band
    ctx.fillRect(W / 2 - innerW * 0.34, m, innerW * 0.68, innerH);
  }

  // Crisp top pill/bar accent
  ctx.fillStyle = pal.accent;
  ctx.fillRect(W / 2 - 28, m + 36, 56, 4);

  // Week label
  ctx.fillStyle = pal.subFg;
  ctx.textAlign = 'center';
  ctx.font = '400 18px "Anton", Impact, sans-serif';
  ctx.fillText(plate.weekLabel, W / 2, m + 76);

  // Monumental centered Day Number (01..30)
  ctx.fillStyle = pal.fg;
  ctx.font = '400 268px "Anton", Impact, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(plate.numberLabel, W / 2, H * 0.49);

  // Clean divider
  ctx.fillStyle = pal.accent;
  ctx.fillRect(W / 2 - 42, H * 0.74, 84, 3);

  // Concise day title
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = pal.fg;
  ctx.font = '400 25px "Anton", Impact, sans-serif';
  ctx.fillText(plate.title.toUpperCase(), W / 2, H * 0.815);

  ctx.fillStyle = pal.subFg;
  ctx.font = '400 16px "Anton", Impact, sans-serif';
  ctx.fillText(`JOUR ${plate.numberLabel} SUR 30`, W / 2, H * 0.868);

  ctx.restore();
}

let cachedAssets: ArtworkAssets | null = null;

export function getGalleryArtworkAssets(forceRedraw = false): ArtworkAssets {
  if (cachedAssets && !forceRedraw) return cachedAssets;

  if (!cachedAssets) {
    const canvases: HTMLCanvasElement[] = [];
    const dataUrls: string[] = [];
    for (let i = 0; i < DAY_PLATES.length; i++) {
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      renderPlate(canvas, i);
      canvases.push(canvas);
      dataUrls.push(canvas.toDataURL('image/png'));
    }
    cachedAssets = { canvases, dataUrls };
    return cachedAssets;
  }

  for (let i = 0; i < DAY_PLATES.length; i++) {
    renderPlate(cachedAssets.canvases[i], i);
    cachedAssets.dataUrls[i] = cachedAssets.canvases[i].toDataURL('image/png');
  }
  return cachedAssets;
}
