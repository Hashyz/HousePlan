/* ============================================================================
   CAD PRIMITIVES & THEME ENGINE
   Pure parametric SVG drafting helpers for Architectural & Structural Sheets
   ============================================================================ */

window.CAD = (function () {
  const THEMES = {
    paper: {
      name: "Arch Paper",
      sheetBg: "#FCFBF7",
      panelBg: "#F4F1E8",
      cardBg: "#FFFFFF",
      border: "#18222D",
      borderSoft: "#9AA5B1",
      ink: "#16202A",
      inkMid: "#364554",
      inkSoft: "#64748B",
      grid: "#C0392B",
      dim: "#1B4F72",
      dimBg: "#FCFBF7",
      wallStroke: "#141C24",
      wallFill: "#AEB8C2",
      partitionFill: "#CBD2D9",
      brickFill: "#C6583A",
      brickStroke: "#7A2E19",
      timberFill: "#C88D55",
      timberStroke: "#78471E",
      timberLight: "#E8CFAF",
      roofDark: "#2B333C",
      roofMid: "#3E4854",
      roofSeam: "#181E24",
      slabFill: "#EFEFEF",
      porchFill: "#EDE6DA",
      woodFloor: "#F6ECDF",
      wetFill: "#E4F0F6",
      carportFill: "#E7EAE6",
      lotGrass: "#E2EEDB",
      paverFill: "#DFDDD6",
      treeFill: "#88B772",
      treeStroke: "#3A662E",
      flowerAccent: "#F4A261",
      waterFill: "#CDE5F7",
      waterStroke: "#1E6091",
      septicFill: "#E9DFD3",
      septicStroke: "#6D4C3D",
      footingFill: "#D5E2EE",
      footingStroke: "#163A5F",
      beamStroke: "#A93226",
      rebar: "#B02A1E",
      earthFill: "#E6DDD0",
      glassFill: "#CFE8F7",
      glassDark: "#2C4257",
      furnStroke: "#485868",
      furnFill: "#FBF9F5",
      accent: "#C6583A",
      skyTop: "#E9F2F9",
      skyBot: "#F9F7F1"
    },
    blueprint: {
      name: "Blueprint",
      sheetBg: "#0A2744",
      panelBg: "#071E36",
      cardBg: "#0D3054",
      border: "#E6F3FF",
      borderSoft: "#4B7FB0",
      ink: "#F0F8FF",
      inkMid: "#B8DCFA",
      inkSoft: "#6DA4D4",
      grid: "#FFD166",
      dim: "#7CE2FF",
      dimBg: "#0A2744",
      wallStroke: "#FFFFFF",
      wallFill: "#2A5C8F",
      partitionFill: "#1F4B78",
      brickFill: "#C96A4B",
      brickStroke: "#FFD4C4",
      timberFill: "#B98856",
      timberStroke: "#FFE1BD",
      timberLight: "#8F6A43",
      roofDark: "#143A61",
      roofMid: "#1D4D7C",
      roofSeam: "#A9D6FF",
      slabFill: "#0F3458",
      porchFill: "#133C64",
      woodFloor: "#11375D",
      wetFill: "#134572",
      carportFill: "#0E3153",
      lotGrass: "#0E384D",
      paverFill: "#143D66",
      treeFill: "#1B5E63",
      treeStroke: "#8CE8C8",
      flowerAccent: "#FFD166",
      waterFill: "#124E80",
      waterStroke: "#7CE2FF",
      septicFill: "#1A4066",
      septicStroke: "#F4C095",
      footingFill: "#174673",
      footingStroke: "#B0DCFF",
      beamStroke: "#FFD166",
      rebar: "#FF9F68",
      earthFill: "#123456",
      glassFill: "#24669E",
      glassDark: "#0E2D4C",
      furnStroke: "#9AD0FA",
      furnFill: "#0F355A",
      accent: "#FFD166",
      skyTop: "#0D355C",
      skyBot: "#0A2744"
    },
    dark: {
      name: "Dark CAD",
      sheetBg: "#12171F",
      panelBg: "#171E28",
      cardBg: "#1C2430",
      border: "#E2E8F0",
      borderSoft: "#475569",
      ink: "#F1F5F9",
      inkMid: "#B6C4D4",
      inkSoft: "#64748B",
      grid: "#FF6B57",
      dim: "#58B8F0",
      dimBg: "#12171F",
      wallStroke: "#F8FAFC",
      wallFill: "#3B495C",
      partitionFill: "#2B3646",
      brickFill: "#B85237",
      brickStroke: "#F7A992",
      timberFill: "#AF7744",
      timberStroke: "#ECC397",
      timberLight: "#6E4B2A",
      roofDark: "#212934",
      roofMid: "#2F3A48",
      roofSeam: "#94A3B8",
      slabFill: "#1A212C",
      porchFill: "#22252A",
      woodFloor: "#231F1C",
      wetFill: "#182936",
      carportFill: "#192028",
      lotGrass: "#17271F",
      paverFill: "#202833",
      treeFill: "#264F36",
      treeStroke: "#7FD198",
      flowerAccent: "#F4A261",
      waterFill: "#17324A",
      waterStroke: "#58B8F0",
      septicFill: "#282320",
      septicStroke: "#D4A373",
      footingFill: "#1E2F42",
      footingStroke: "#85CAFF",
      beamStroke: "#FF8A65",
      rebar: "#FF7043",
      earthFill: "#23201C",
      glassFill: "#254866",
      glassDark: "#152230",
      furnStroke: "#8CA0B5",
      furnFill: "#1B232E",
      accent: "#E07A5F",
      skyTop: "#1A2432",
      skyBot: "#12171F"
    }
  };

  function n(v) {
    return Math.round(v * 100) / 100;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtFtIn(feetFloat) {
    const sign = feetFloat < 0 ? "-" : "";
    const totalIn = Math.round(Math.abs(feetFloat) * 12);
    const ft = Math.floor(totalIn / 12);
    const inch = totalIn % 12;
    return `${sign}${ft}'-${inch}"`;
  }

  function buildDefsAndStyle(T, layers) {
    const showGrid = layers.grid !== false;
    const showDims = layers.dims !== false;
    const showFurn = layers.furn !== false;
    const showFill = layers.fill !== false;

    return `
      <style>
        svg.cad-sheet-svg {
          font-family: "Segoe UI", "Inter", "Helvetica Neue", Arial, sans-serif;
          background: ${T.sheetBg};
        }
        .cad-mono {
          font-family: Consolas, "SFMono-Regular", "Courier New", monospace;
        }
        .layer-grid { display: ${showGrid ? "inline" : "none"}; }
        .layer-dims { display: ${showDims ? "inline" : "none"}; }
        .layer-furn { display: ${showFurn ? "inline" : "none"}; }
        ${!showFill ? `
          .fill-zone { fill: transparent !important; }
          .fill-soft { fill-opacity: 0.08 !important; }
        ` : ""}
      </style>
      <defs>
        <!-- Diagonal Concrete Hatch -->
        <pattern id="pat-concrete" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="${T.footingFill}" />
          <path d="M0,12 L12,0 M-3,3 L3,-3 M9,15 L15,9" stroke="${T.inkSoft}" stroke-width="0.65" stroke-opacity="0.55" />
          <circle cx="4" cy="3" r="0.7" fill="${T.inkSoft}" fill-opacity="0.5" />
          <circle cx="9" cy="8" r="0.6" fill="${T.inkSoft}" fill-opacity="0.5" />
        </pattern>

        <!-- Red Brick Masonry Hatch -->
        <pattern id="pat-brick" width="14" height="8" patternUnits="userSpaceOnUse">
          <rect width="14" height="8" fill="${T.brickFill}" />
          <path d="M0,0 H14 M0,4 H14 M7,0 V4 M0,4 V8 M14,4 V8" stroke="${T.brickStroke}" stroke-width="0.75" stroke-opacity="0.75" />
        </pattern>

        <!-- Section Cut Brick / Masonry -->
        <pattern id="pat-masonry-cut" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="${T.wallFill}" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="${T.wallStroke}" stroke-width="1.1" stroke-opacity="0.45" />
          <line x1="4" y1="0" x2="4" y2="8" stroke="${T.wallStroke}" stroke-width="0.6" stroke-opacity="0.35" />
        </pattern>

        <!-- Compacted Earth / Subgrade Hatch -->
        <pattern id="pat-earth" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="${T.earthFill}" />
          <path d="M0,16 L16,0 M0,8 L8,0 M8,16 L16,8" stroke="${T.inkSoft}" stroke-width="0.75" stroke-opacity="0.48" />
        </pattern>

        <!-- Grass Jointed Driveway Pavers -->
        <pattern id="pat-pavers" width="18" height="12" patternUnits="userSpaceOnUse">
          <rect width="18" height="12" fill="${T.lotGrass}" />
          <rect x="1.5" y="1.5" width="15" height="9" rx="1" fill="${T.paverFill}" stroke="${T.inkSoft}" stroke-width="0.55" stroke-opacity="0.6" />
        </pattern>

        <!-- Ceramic Wet Tile Grid (Bath / Laundry) -->
        <pattern id="pat-tile" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="${T.wetFill}" />
          <path d="M10,0 L0,0 0,10" fill="none" stroke="${T.inkSoft}" stroke-width="0.45" stroke-opacity="0.45" />
        </pattern>

        <!-- Warm Teak Timber Plank Texture -->
        <pattern id="pat-timber" width="20" height="7" patternUnits="userSpaceOnUse">
          <rect width="20" height="7" fill="${T.timberFill}" />
          <line x1="0" y1="3.5" x2="20" y2="3.5" stroke="${T.timberStroke}" stroke-width="0.55" stroke-opacity="0.55" />
          <line x1="0" y1="7" x2="20" y2="7" stroke="${T.timberStroke}" stroke-width="0.7" stroke-opacity="0.65" />
        </pattern>

        <!-- Timber Decking Light -->
        <pattern id="pat-deck" width="16" height="6" patternUnits="userSpaceOnUse">
          <rect width="16" height="6" fill="${T.timberLight}" />
          <line x1="0" y1="6" x2="16" y2="6" stroke="${T.timberStroke}" stroke-width="0.55" stroke-opacity="0.45" />
        </pattern>

        <!-- Standing Seam Metal Roof Gradient -->
        <linearGradient id="grad-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${T.roofMid}" />
          <stop offset="100%" stop-color="${T.roofDark}" />
        </linearGradient>

        <!-- Elevation Sky Backdrop -->
        <linearGradient id="grad-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${T.skyTop}" />
          <stop offset="100%" stop-color="${T.skyBot}" />
        </linearGradient>

        <!-- Window Glass Reflection -->
        <linearGradient id="grad-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${T.glassDark}" />
          <stop offset="48%" stop-color="${T.glassFill}" stop-opacity="0.7" />
          <stop offset="100%" stop-color="${T.glassDark}" />
        </linearGradient>
      </defs>
    `;
  }

  /* --------------------------------------------------------------------------
     ARCHITECTURAL DIMENSION LINES (Horizontal & Vertical)
     -------------------------------------------------------------------------- */
  function dimH(x1, x2, y, label, T, opts = {}) {
    if (Math.abs(x2 - x1) < 1) return "";
    const xa = Math.min(x1, x2);
    const xb = Math.max(x1, x2);
    const extFromY = opts.extY !== undefined ? opts.extY : y;
    const dir = y >= extFromY ? 1 : -1;
    const fontSize = opts.fontSize || 10.5;
    const col = opts.color || T.dim;
    const textW = Math.max(30, String(label).length * (fontSize * 0.62) + 10);
    const cx = (xa + xb) / 2;
    const tick = 4.2;

    let extSvg = "";
    if (opts.extY !== undefined) {
      extSvg = `
        <line x1="${n(xa)}" y1="${n(extFromY + dir * 3)}" x2="${n(xa)}" y2="${n(y + dir * 5)}" stroke="${col}" stroke-width="0.75" stroke-opacity="0.65" />
        <line x1="${n(xb)}" y1="${n(extFromY + dir * 3)}" x2="${n(xb)}" y2="${n(y + dir * 5)}" stroke="${col}" stroke-width="0.75" stroke-opacity="0.65" />
      `;
    } else {
      extSvg = `
        <line x1="${n(xa)}" y1="${n(y - 5)}" x2="${n(xa)}" y2="${n(y + 5)}" stroke="${col}" stroke-width="0.85" />
        <line x1="${n(xb)}" y1="${n(y - 5)}" x2="${n(xb)}" y2="${n(y + 5)}" stroke="${col}" stroke-width="0.85" />
      `;
    }

    const labelY = (xb - xa) < textW + 8 && opts.offsetSmall
      ? y + (dir * 13)
      : y;

    return `
      <g class="layer-dims">
        ${extSvg}
        <line x1="${n(xa)}" y1="${n(y)}" x2="${n(xb)}" y2="${n(y)}" stroke="${col}" stroke-width="${opts.bold ? 1.35 : 1.0}" />
        <line x1="${n(xa - tick)}" y1="${n(y + tick)}" x2="${n(xa + tick)}" y2="${n(y - tick)}" stroke="${col}" stroke-width="1.4" />
        <line x1="${n(xb - tick)}" y1="${n(y + tick)}" x2="${n(xb + tick)}" y2="${n(y - tick)}" stroke="${col}" stroke-width="1.4" />
        <rect x="${n(cx - textW / 2)}" y="${n(labelY - fontSize * 0.72)}" width="${n(textW)}" height="${n(fontSize * 1.38)}" rx="2.5" fill="${T.dimBg}" />
        <text x="${n(cx)}" y="${n(labelY + fontSize * 0.34)}" text-anchor="middle" fill="${col}" font-size="${fontSize}" font-weight="${opts.bold ? 700 : 600}" class="cad-mono">${esc(label)}</text>
      </g>
    `;
  }

  function dimV(x, y1, y2, label, T, opts = {}) {
    if (Math.abs(y2 - y1) < 1) return "";
    const ya = Math.min(y1, y2);
    const yb = Math.max(y1, y2);
    const extFromX = opts.extX !== undefined ? opts.extX : x;
    const dir = x >= extFromX ? 1 : -1;
    const fontSize = opts.fontSize || 10.5;
    const col = opts.color || T.dim;
    const textW = Math.max(30, String(label).length * (fontSize * 0.62) + 10);
    const cy = (ya + yb) / 2;
    const tick = 4.2;

    let extSvg = "";
    if (opts.extX !== undefined) {
      extSvg = `
        <line x1="${n(extFromX + dir * 3)}" y1="${n(ya)}" x2="${n(x + dir * 5)}" y2="${n(ya)}" stroke="${col}" stroke-width="0.75" stroke-opacity="0.65" />
        <line x1="${n(extFromX + dir * 3)}" y1="${n(yb)}" x2="${n(x + dir * 5)}" y2="${n(yb)}" stroke="${col}" stroke-width="0.75" stroke-opacity="0.65" />
      `;
    } else {
      extSvg = `
        <line x1="${n(x - 5)}" y1="${n(ya)}" x2="${n(x + 5)}" y2="${n(ya)}" stroke="${col}" stroke-width="0.85" />
        <line x1="${n(x - 5)}" y1="${n(yb)}" x2="${n(x + 5)}" y2="${n(yb)}" stroke="${col}" stroke-width="0.85" />
      `;
    }

    return `
      <g class="layer-dims">
        ${extSvg}
        <line x1="${n(x)}" y1="${n(ya)}" x2="${n(x)}" y2="${n(yb)}" stroke="${col}" stroke-width="${opts.bold ? 1.35 : 1.0}" />
        <line x1="${n(x - tick)}" y1="${n(ya + tick)}" x2="${n(x + tick)}" y2="${n(ya - tick)}" stroke="${col}" stroke-width="1.4" />
        <line x1="${n(x - tick)}" y1="${n(yb + tick)}" x2="${n(x + tick)}" y2="${n(yb - tick)}" stroke="${col}" stroke-width="1.4" />
        <g transform="translate(${n(x)}, ${n(cy)}) rotate(-90)">
          <rect x="${n(-textW / 2)}" y="${n(-fontSize * 0.72)}" width="${n(textW)}" height="${n(fontSize * 1.38)}" rx="2.5" fill="${T.dimBg}" />
          <text x="0" y="${n(fontSize * 0.34)}" text-anchor="middle" fill="${col}" font-size="${fontSize}" font-weight="${opts.bold ? 700 : 600}" class="cad-mono">${esc(label)}</text>
        </g>
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     STRUCTURAL GRID AXES (A, B, C & 1, 2, 3, 4, 5)
     Building local coords:
       bx in [0..22] (Left/South = 0, Right/North = 22)
       by in [0..46] (Rear/West = 0 at TOP, Front/East = 46 at BOTTOM)
     -------------------------------------------------------------------------- */
  const X_AXES = [
    { id: "A", ft: 0.5 },
    { id: "B", ft: 11.0 },
    { id: "C", ft: 21.5 }
  ];

  // From Rear (by = 0) to Front (by = 46):
  // Grid 1 = 0'-6" (Rear wall centerline)
  // Grid 2 = 13'-0" (Rear rooms wall centerline)
  // Grid 3 = 29'-6" (Rear of Carport / Stair wall centerline)
  // Grid 4 = 40'-0" (Main Entry Wall & Upper Balcony Glass Wall centerline)
  // Grid 5 = 45'-6" (Front Carport Posts, Brick Pier & Front Balcony Beam centerline)
  const Y_AXES = [
    { id: "1", ft: 0.5 },
    { id: "2", ft: 13.0 },
    { id: "3", ft: 29.5 },
    { id: "4", ft: 40.0 },
    { id: "5", ft: 45.5 }
  ];

  function drawStructuralGrid(ox, oy, sc, T, opts = {}) {
    const wPx = 22 * sc;
    const hPx = 46 * sc;
    const extT = opts.extTop !== undefined ? opts.extTop : 32;
    const extB = opts.extBottom !== undefined ? opts.extBottom : 32;
    const extL = opts.extLeft !== undefined ? opts.extLeft : 34;
    const extR = opts.extRight !== undefined ? opts.extRight : 34;
    const r = opts.bubbleR || 11;
    let out = `<g class="layer-grid">`;

    for (const ax of X_AXES) {
      const x = ox + ax.ft * sc;
      const yTop = oy - extT;
      const yBot = oy + hPx + extB;
      out += `
        <line x1="${n(x)}" y1="${n(yTop)}" x2="${n(x)}" y2="${n(yBot)}" stroke="${T.grid}" stroke-width="0.85" stroke-dasharray="11 4 2.5 4" stroke-opacity="0.78" />
        <circle cx="${n(x)}" cy="${n(yTop - r)}" r="${r}" fill="${T.sheetBg}" stroke="${T.grid}" stroke-width="1.35" />
        <text x="${n(x)}" y="${n(yTop - r + 4)}" text-anchor="middle" fill="${T.grid}" font-size="11" font-weight="700" class="cad-mono">${ax.id}</text>
      `;
      if (opts.bottomBubbles !== false) {
        out += `
          <circle cx="${n(x)}" cy="${n(yBot + r)}" r="${r}" fill="${T.sheetBg}" stroke="${T.grid}" stroke-width="1.35" />
          <text x="${n(x)}" y="${n(yBot + r + 4)}" text-anchor="middle" fill="${T.grid}" font-size="11" font-weight="700" class="cad-mono">${ax.id}</text>
        `;
      }
    }

    for (const ay of Y_AXES) {
      const y = oy + ay.ft * sc;
      const xLeft = ox - extL;
      const xRight = ox + wPx + extR;
      out += `
        <line x1="${n(xLeft)}" y1="${n(y)}" x2="${n(xRight)}" y2="${n(y)}" stroke="${T.grid}" stroke-width="0.85" stroke-dasharray="11 4 2.5 4" stroke-opacity="0.78" />
        <circle cx="${n(xLeft - r)}" cy="${n(y)}" r="${r}" fill="${T.sheetBg}" stroke="${T.grid}" stroke-width="1.35" />
        <text x="${n(xLeft - r)}" y="${n(y + 4)}" text-anchor="middle" fill="${T.grid}" font-size="11" font-weight="700" class="cad-mono">${ay.id}</text>
      `;
      if (opts.rightBubbles !== false) {
        out += `
          <circle cx="${n(xRight + r)}" cy="${n(y)}" r="${r}" fill="${T.sheetBg}" stroke="${T.grid}" stroke-width="1.35" />
          <text x="${n(xRight + r)}" y="${n(y + 4)}" text-anchor="middle" fill="${T.grid}" font-size="11" font-weight="700" class="cad-mono">${ay.id}</text>
        `;
      }
    }

    out += `</g>`;
    return out;
  }

  /* --------------------------------------------------------------------------
     COMPASS ROSE (East-Facing Front Road = Bottom, True North = Right)
     -------------------------------------------------------------------------- */
  function compassRose(cx, cy, r, T) {
    return `
      <g transform="translate(${n(cx)}, ${n(cy)})">
        <circle cx="0" cy="0" r="${r}" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
        <circle cx="0" cy="0" r="${n(r - 4)}" fill="none" stroke="${T.borderSoft}" stroke-width="0.7" stroke-dasharray="2 2" />
        <!-- Crosshairs -->
        <line x1="${-r + 5}" y1="0" x2="${r - 5}" y2="0" stroke="${T.inkSoft}" stroke-width="0.8" />
        <line x1="0" y1="${-r + 5}" x2="0" y2="${r - 5}" stroke="${T.inkSoft}" stroke-width="0.8" />
        <!-- North Pointer (Right = +X = True North!) -->
        <polygon points="${r - 3},0 0,-6.5 4,0" fill="${T.accent}" stroke="${T.border}" stroke-width="0.7" />
        <polygon points="${r - 3},0 0,6.5 4,0" fill="${T.ink}" stroke="${T.border}" stroke-width="0.7" />
        <!-- Labels -->
        <text x="${r + 11}" y="4" text-anchor="middle" fill="${T.accent}" font-size="12" font-weight="800">N</text>
        <text x="${-r - 10}" y="4" text-anchor="middle" fill="${T.inkMid}" font-size="10" font-weight="700">S</text>
        <text x="0" y="${-r - 7}" text-anchor="middle" fill="${T.inkMid}" font-size="10" font-weight="700">W (REAR)</text>
        <text x="0" y="${r + 14}" text-anchor="middle" fill="${T.ink}" font-size="10" font-weight="700">E (FRONT ROAD)</text>
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     GRAPHIC BAR SCALE IN FEET
     -------------------------------------------------------------------------- */
  function scaleBar(x, y, sc, T, steps = [0, 5, 10, 20]) {
    let segs = "";
    for (let i = 0; i < steps.length - 1; i++) {
      const f0 = steps[i];
      const f1 = steps[i + 1];
      const sx = x + f0 * sc;
      const sw = (f1 - f0) * sc;
      const fill = i % 2 === 0 ? T.ink : T.cardBg;
      segs += `<rect x="${n(sx)}" y="${n(y)}" width="${n(sw)}" height="6" fill="${fill}" stroke="${T.ink}" stroke-width="0.9" />`;
      segs += `<text x="${n(sx)}" y="${n(y + 17)}" text-anchor="middle" fill="${T.inkMid}" font-size="9.5" class="cad-mono">${f0}'</text>`;
    }
    const lastFt = steps[steps.length - 1];
    segs += `<text x="${n(x + lastFt * sc)}" y="${n(y + 17)}" text-anchor="middle" fill="${T.inkMid}" font-size="9.5" class="cad-mono">${lastFt}'</text>`;
    return `
      <g>
        <text x="${n(x)}" y="${n(y - 5)}" fill="${T.inkSoft}" font-size="9" font-weight="700" letter-spacing="0.6">GRAPHIC SCALE (FEET)</text>
        ${segs}
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     ELEVATION LEVEL DATUM BENCHMARK
     -------------------------------------------------------------------------- */
  function elevDatum(x, y, elevStr, descStr, T, opts = {}) {
    const side = opts.side || "left"; // 'left' places tag left of x, extending line right to lineToX
    const dir = side === "left" ? -1 : 1;
    const lineToX = opts.lineToX !== undefined ? opts.lineToX : x + (side === "left" ? 60 : -60);
    const anchor = side === "left" ? "end" : "start";
    const yOff = opts.yOffset || 0;
    const ty = y + yOff;
    const tx = x + dir * 18;
    const col = opts.accent ? T.accent : T.dim;

    return `
      <g class="layer-dims">
        <line x1="${n(x)}" y1="${n(y)}" x2="${n(lineToX)}" y2="${n(y)}" stroke="${col}" stroke-width="0.95" stroke-dasharray="6 3" stroke-opacity="0.85" />
        ${yOff !== 0 ? `<polyline points="${n(x)},${n(y)} ${n(x + dir * 6)},${n(ty)} ${n(x + dir * 14)},${n(ty)}" fill="none" stroke="${col}" stroke-width="0.95" />` : ""}
        <g transform="translate(${n(yOff !== 0 ? dir * 6 : 0)}, ${n(yOff)})">
          <polygon points="${n(x)},${n(y)} ${n(x + dir * 11)},${n(y - 6)} ${n(x + dir * 11)},${n(y)}" fill="${col}" />
          <polygon points="${n(x)},${n(y)} ${n(x + dir * 11)},${n(y + 6)} ${n(x + dir * 11)},${n(y)}" fill="${T.cardBg}" stroke="${col}" stroke-width="0.95" />
          <line x1="${n(x + dir * 11)}" y1="${n(y - 6)}" x2="${n(x + dir * 78)}" y2="${n(y - 6)}" stroke="${col}" stroke-width="0.85" />
        </g>
        <text x="${n(tx + (yOff !== 0 ? dir * 6 : 0))}" y="${n(ty - 9)}" text-anchor="${anchor}" fill="${opts.accent ? T.accent : T.ink}" font-size="10.5" font-weight="800" class="cad-mono">${esc(elevStr)}</text>
        <text x="${n(tx + (yOff !== 0 ? dir * 6 : 0))}" y="${n(ty + 11)}" text-anchor="${anchor}" fill="${T.inkMid}" font-size="9.0" font-weight="600">${esc(descStr)}</text>
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     ARCHITECTURAL DOORS, WINDOWS & TAGS
     -------------------------------------------------------------------------- */
  function cadDoorH(xLeft, xRight, yWall, hingeSide, openDir, T, tag, clearBg) {
    const xa = Math.min(xLeft, xRight);
    const xb = Math.max(xLeft, xRight);
    const w = xb - xa;
    const hx = hingeSide === "left" ? xa : xb;
    const hy = yWall;
    const cx = hingeSide === "left" ? xb : xa;
    const cy = yWall;
    const lx = hx;
    const ly = yWall + (openDir === "up" ? -w : w);
    const cross = (cx - hx) * (ly - hy) - (cy - hy) * (lx - hx);
    const sweep = cross > 0 ? 1 : 0;

    const vx = (cx - hx) + (lx - hx);
    const vy = (cy - hy) + (ly - hy);
    const vLen = Math.hypot(vx, vy) || 1;
    const mx = hx + (vx / vLen) * (w * 0.52);
    const my = hy + (vy / vLen) * (w * 0.52);

    return `
      <g>
        <line x1="${n(xa)}" y1="${n(yWall)}" x2="${n(xb)}" y2="${n(yWall)}" stroke="${clearBg || T.cardBg}" stroke-width="8.5" />
        <path d="M ${n(cx)} ${n(cy)} A ${n(w)} ${n(w)} 0 0 ${sweep} ${n(lx)} ${n(ly)}" fill="none" stroke="${T.inkSoft}" stroke-width="0.95" stroke-dasharray="3 2" />
        <line x1="${n(hx)}" y1="${n(hy)}" x2="${n(lx)}" y2="${n(ly)}" stroke="${T.timberStroke}" stroke-width="2.7" stroke-linecap="round" />
        ${tag ? `
          <circle cx="${n(mx)}" cy="${n(my)}" r="7.2" fill="${T.cardBg}" stroke="${T.accent}" stroke-width="1.05" />
          <text x="${n(mx)}" y="${n(my + 2.9)}" text-anchor="middle" fill="${T.accent}" font-size="8.0" font-weight="700" class="cad-mono">${esc(tag)}</text>
        ` : ""}
      </g>
    `;
  }

  function cadDoorV(xWall, yTop, yBot, hingeSide, openDir, T, tag, clearBg) {
    const ya = Math.min(yTop, yBot);
    const yb = Math.max(yTop, yBot);
    const w = yb - ya;
    const hx = xWall;
    const hy = hingeSide === "top" ? ya : yb;
    const cx = xWall;
    const cy = hingeSide === "top" ? yb : ya;
    const lx = xWall + (openDir === "left" ? -w : w);
    const ly = hy;
    const cross = (cx - hx) * (ly - hy) - (cy - hy) * (lx - hx);
    const sweep = cross > 0 ? 1 : 0;

    const vx = (cx - hx) + (lx - hx);
    const vy = (cy - hy) + (ly - hy);
    const vLen = Math.hypot(vx, vy) || 1;
    const mx = hx + (vx / vLen) * (w * 0.52);
    const my = hy + (vy / vLen) * (w * 0.52);

    return `
      <g>
        <line x1="${n(xWall)}" y1="${n(ya)}" x2="${n(xWall)}" y2="${n(yb)}" stroke="${clearBg || T.cardBg}" stroke-width="8.5" />
        <path d="M ${n(cx)} ${n(cy)} A ${n(w)} ${n(w)} 0 0 ${sweep} ${n(lx)} ${n(ly)}" fill="none" stroke="${T.inkSoft}" stroke-width="0.95" stroke-dasharray="3 2" />
        <line x1="${n(hx)}" y1="${n(hy)}" x2="${n(lx)}" y2="${n(ly)}" stroke="${T.timberStroke}" stroke-width="2.7" stroke-linecap="round" />
        ${tag ? `
          <circle cx="${n(mx)}" cy="${n(my)}" r="7.2" fill="${T.cardBg}" stroke="${T.accent}" stroke-width="1.05" />
          <text x="${n(mx)}" y="${n(my + 2.9)}" text-anchor="middle" fill="${T.accent}" font-size="8.0" font-weight="700" class="cad-mono">${esc(tag)}</text>
        ` : ""}
      </g>
    `;
  }

  function cadDoubleDoor(cx, y, totalWidthPx, openUp, T, tag) {
    const hw = totalWidthPx / 2;
    const xL = cx - hw;
    const xR = cx + hw;
    const dir = openUp ? -1 : 1;
    const ly = y + dir * hw;
    const sweepL = openUp ? 1 : 0;
    const sweepR = openUp ? 0 : 1;
    return `
      <g>
        <line x1="${n(xL)}" y1="${n(y)}" x2="${n(xR)}" y2="${n(y)}" stroke="${T.sheetBg}" stroke-width="8" />
        <path d="M ${n(cx)} ${n(y)} A ${n(hw)} ${n(hw)} 0 0 ${sweepL} ${n(xL)} ${n(ly)}" fill="none" stroke="${T.inkSoft}" stroke-width="0.9" stroke-dasharray="3 2" />
        <path d="M ${n(cx)} ${n(y)} A ${n(hw)} ${n(hw)} 0 0 ${sweepR} ${n(xR)} ${n(ly)}" fill="none" stroke="${T.inkSoft}" stroke-width="0.9" stroke-dasharray="3 2" />
        <line x1="${n(xL)}" y1="${n(y)}" x2="${n(xL)}" y2="${n(ly)}" stroke="${T.timberStroke}" stroke-width="2.8" />
        <line x1="${n(xR)}" y1="${n(y)}" x2="${n(xR)}" y2="${n(ly)}" stroke="${T.timberStroke}" stroke-width="2.8" />
        ${tag ? `
          <circle cx="${n(cx)}" cy="${n(y + dir * (hw * 0.55))}" r="8" fill="${T.cardBg}" stroke="${T.accent}" stroke-width="1.1" />
          <text x="${n(cx)}" y="${n(y + dir * (hw * 0.55) + 3)}" text-anchor="middle" fill="${T.accent}" font-size="8.5" font-weight="700" class="cad-mono">${esc(tag)}</text>
        ` : ""}
      </g>
    `;
  }

  function cadSlidingDoorH(x, y, w, wallT, T, tag) {
    return `
      <g>
        <rect x="${n(x)}" y="${n(y - wallT / 2)}" width="${n(w)}" height="${n(wallT)}" fill="${T.glassFill}" stroke="${T.wallStroke}" stroke-width="1.1" />
        <line x1="${n(x + 2)}" y1="${n(y - 1.6)}" x2="${n(x + w * 0.56)}" y2="${n(y - 1.6)}" stroke="${T.ink}" stroke-width="1.8" />
        <line x1="${n(x + w * 0.44)}" y1="${n(y + 1.6)}" x2="${n(x + w - 2)}" y2="${n(y + 1.6)}" stroke="${T.ink}" stroke-width="1.8" />
        ${tag ? `
          <rect x="${n(x + w / 2 - 9)}" y="${n(y - 16)}" width="18" height="12" rx="3" fill="${T.cardBg}" stroke="${T.accent}" stroke-width="1" />
          <text x="${n(x + w / 2)}" y="${n(y - 7)}" text-anchor="middle" fill="${T.accent}" font-size="8" font-weight="700" class="cad-mono">${esc(tag)}</text>
        ` : ""}
      </g>
    `;
  }

  function cadWindowH(cx, y, w, wallT, T, tag) {
    const x = cx - w / 2;
    return `
      <g>
        <rect x="${n(x)}" y="${n(y - wallT / 2)}" width="${n(w)}" height="${n(wallT)}" fill="${T.glassFill}" stroke="${T.wallStroke}" stroke-width="1.05" />
        <line x1="${n(x)}" y1="${n(y - 1.3)}" x2="${n(x + w)}" y2="${n(y - 1.3)}" stroke="${T.waterStroke}" stroke-width="0.95" />
        <line x1="${n(x)}" y1="${n(y + 1.3)}" x2="${n(x + w)}" y2="${n(y + 1.3)}" stroke="${T.waterStroke}" stroke-width="0.95" />
        <line x1="${n(cx)}" y1="${n(y - wallT / 2)}" x2="${n(cx)}" y2="${n(y + wallT / 2)}" stroke="${T.wallStroke}" stroke-width="0.9" />
        ${tag ? `
          <text x="${n(cx)}" y="${n(y - wallT / 2 - 4)}" text-anchor="middle" fill="${T.waterStroke}" font-size="8" font-weight="700" class="cad-mono">${esc(tag)}</text>
        ` : ""}
      </g>
    `;
  }

  function cadWindowV(x, cy, h, wallT, T, tag, labelOutsideRight = true) {
    const y = cy - h / 2;
    const lx = labelOutsideRight ? x + wallT / 2 + 10 : x - wallT / 2 - 10;
    return `
      <g>
        <rect x="${n(x - wallT / 2)}" y="${n(y)}" width="${n(wallT)}" height="${n(h)}" fill="${T.glassFill}" stroke="${T.wallStroke}" stroke-width="1.05" />
        <line x1="${n(x - 1.3)}" y1="${n(y)}" x2="${n(x - 1.3)}" y2="${n(y + h)}" stroke="${T.waterStroke}" stroke-width="0.95" />
        <line x1="${n(x + 1.3)}" y1="${n(y)}" x2="${n(x + 1.3)}" y2="${n(y + h)}" stroke="${T.waterStroke}" stroke-width="0.95" />
        <line x1="${n(x - wallT / 2)}" y1="${n(cy)}" x2="${n(x + wallT / 2)}" y2="${n(cy)}" stroke="${T.wallStroke}" stroke-width="0.9" />
        ${tag ? `
          <text x="${n(lx)}" y="${n(cy + 3)}" text-anchor="middle" fill="${T.waterStroke}" font-size="8" font-weight="700" class="cad-mono">${esc(tag)}</text>
        ` : ""}
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     ROOM CALLOUT TAG (Room Title + Clear Size + Elevation Badge)
     -------------------------------------------------------------------------- */
  function roomLabel(cx, cy, title, dimsStr, T, opts = {}) {
    const fTitle = opts.fontSize || 11;
    const fSub = opts.subSize || 9.2;
    return `
      <g>
        <text x="${n(cx)}" y="${n(cy - (opts.elev ? 7 : 3))}" text-anchor="middle" fill="${T.ink}" font-size="${fTitle}" font-weight="800" letter-spacing="0.3">${esc(title)}</text>
        <text x="${n(cx)}" y="${n(cy + (opts.elev ? 5 : 9))}" text-anchor="middle" fill="${T.inkMid}" font-size="${fSub}" font-weight="600" class="cad-mono">${esc(dimsStr)}</text>
        ${opts.elev ? `
          <text x="${n(cx)}" y="${n(cy + 16.5)}" text-anchor="middle" fill="${T.accent}" font-size="${n(fSub - 0.8)}" font-weight="700" class="cad-mono">${esc(opts.elev)}</text>
        ` : ""}
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     FURNITURE & FIXTURE CAD SYMBOLS
     -------------------------------------------------------------------------- */
  function furnSUVTop(x, y, w, h, T) {
    // Top-down architectural CAD silhouette of SUV parked in carport (w ~ 6.2ft, h ~ 15.2ft)
    const r = w * 0.22;
    return `
      <g class="layer-furn">
        <!-- Body -->
        <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${T.cardBg}" fill-opacity="0.88" stroke="${T.furnStroke}" stroke-width="1.4" />
        <!-- Tires -->
        <rect x="${n(x - 2)}" y="${n(y + h * 0.14)}" width="2.5" height="${n(h * 0.15)}" rx="1" fill="${T.ink}" />
        <rect x="${n(x + w - 0.5)}" y="${n(y + h * 0.14)}" width="2.5" height="${n(h * 0.15)}" rx="1" fill="${T.ink}" />
        <rect x="${n(x - 2)}" y="${n(y + h * 0.72)}" width="2.5" height="${n(h * 0.15)}" rx="1" fill="${T.ink}" />
        <rect x="${n(x + w - 0.5)}" y="${n(y + h * 0.72)}" width="2.5" height="${n(h * 0.15)}" rx="1" fill="${T.ink}" />
        <!-- Hood & Windshield (Front facing down toward East street) -->
        <path d="M ${n(x + w * 0.12)} ${n(y + h * 0.66)} L ${n(x + w * 0.88)} ${n(y + h * 0.66)} L ${n(x + w * 0.80)} ${n(y + h * 0.52)} L ${n(x + w * 0.20)} ${n(y + h * 0.52)} Z" fill="${T.glassFill}" stroke="${T.furnStroke}" stroke-width="1" />
        <!-- Roof & Rear Glass -->
        <rect x="${n(x + w * 0.18)}" y="${n(y + h * 0.22)}" width="${n(w * 0.64)}" height="${n(h * 0.30)}" rx="3" fill="none" stroke="${T.furnStroke}" stroke-width="0.95" />
        <path d="M ${n(x + w * 0.18)} ${n(y + h * 0.22)} L ${n(x + w * 0.82)} ${n(y + h * 0.22)} L ${n(x + w * 0.86)} ${n(y + h * 0.13)} L ${n(x + w * 0.14)} ${n(y + h * 0.13)} Z" fill="${T.glassFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <!-- Headlights at bottom (front) -->
        <rect x="${n(x + w * 0.12)}" y="${n(y + h - 3)}" width="${n(w * 0.2)}" height="2.2" rx="1" fill="${T.accent}" />
        <rect x="${n(x + w * 0.68)}" y="${n(y + h - 3)}" width="${n(w * 0.2)}" height="2.2" rx="1" fill="${T.accent}" />
      </g>
    `;
  }

  function furnBed(x, y, w, h, headSide, isKing, T) {
    // headSide: 'top' | 'right' | 'left'
    let pillows = "";
    if (headSide === "right") {
      const pw = w * 0.18;
      const ph = h * 0.34;
      pillows = `
        <rect x="${n(x + w - pw - 4)}" y="${n(y + h * 0.11)}" width="${n(pw)}" height="${n(ph)}" rx="2.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <rect x="${n(x + w - pw - 4)}" y="${n(y + h * 0.55)}" width="${n(pw)}" height="${n(ph)}" rx="2.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <line x1="${n(x + w * 0.66)}" y1="${n(y)}" x2="${n(x + w * 0.66)}" y2="${n(y + h)}" stroke="${T.furnStroke}" stroke-width="0.85" />
      `;
    } else if (headSide === "left") {
      const pw = w * 0.18;
      const ph = h * 0.34;
      pillows = `
        <rect x="${n(x + 4)}" y="${n(y + h * 0.11)}" width="${n(pw)}" height="${n(ph)}" rx="2.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <rect x="${n(x + 4)}" y="${n(y + h * 0.55)}" width="${n(pw)}" height="${n(ph)}" rx="2.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <line x1="${n(x + w * 0.34)}" y1="${n(y)}" x2="${n(x + w * 0.34)}" y2="${n(y + h)}" stroke="${T.furnStroke}" stroke-width="0.85" />
      `;
    } else {
      const pw = w * 0.34;
      const ph = h * 0.17;
      pillows = `
        <rect x="${n(x + w * 0.11)}" y="${n(y + 4)}" width="${n(pw)}" height="${n(ph)}" rx="2.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <rect x="${n(x + w * 0.55)}" y="${n(y + 4)}" width="${n(pw)}" height="${n(ph)}" rx="2.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <line x1="${n(x)}" y1="${n(y + h * 0.32)}" x2="${n(x + w)}" y2="${n(y + h * 0.32)}" stroke="${T.furnStroke}" stroke-width="0.85" />
      `;
    }
    return `
      <g class="layer-furn">
        <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="3" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="1.15" />
        ${pillows}
      </g>
    `;
  }

  function furnTree(cx, cy, r, T, withFlowers = false) {
    let petals = "";
    for (let a = 0; a < 360; a += 45) {
      const rad = (a * Math.PI) / 180;
      const px = cx + Math.cos(rad) * r * 0.48;
      const py = cy + Math.sin(rad) * r * 0.48;
      petals += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(r * 0.54)}" fill="${T.treeFill}" fill-opacity="0.48" stroke="${T.treeStroke}" stroke-width="0.8" />`;
    }
    let blooms = "";
    if (withFlowers) {
      blooms = `
        <circle cx="${n(cx - r * 0.28)}" cy="${n(cy - r * 0.22)}" r="2.6" fill="${T.flowerAccent}" />
        <circle cx="${n(cx + r * 0.32)}" cy="${n(cy - r * 0.12)}" r="2.3" fill="${T.flowerAccent}" />
        <circle cx="${n(cx + r * 0.08)}" cy="${n(cy + r * 0.34)}" r="2.5" fill="${T.flowerAccent}" />
      `;
    }
    return `
      <g class="fill-soft">
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${T.treeFill}" fill-opacity="0.35" stroke="${T.treeStroke}" stroke-width="1.15" stroke-dasharray="4 2" />
        ${petals}
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.14)}" fill="${T.timberStroke}" />
        ${blooms}
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     NORTH-SOUTH U-SHAPED SALVAGED TEAK STAIRCASE (18 Risers x 7.33" = 11'-0")
     Fits bx = 0.75..7.5 (6'-9" wide), by = 18.4..29.1 (leaving FULL 3'-6"
     uninterrupted flat Central Hallway along bx = 7.5..11.0 on BOTH floors!)
     -------------------------------------------------------------------------- */
  function drawStaircasePlan(ox, oy, sc, T, isUpper = false) {
    const xLeft = ox + 0.75 * sc;      // Inside face of Left South 9" exterior wall
    const xMid1 = ox + 3.98 * sc;      // Outer flight right edge (3'-2.5" clear width)
    const xMid2 = ox + 4.27 * sc;      // Inner flight left edge (3.5" teak handrail gap)
    const xRight = ox + 7.50 * sc;     // Stairwell edge ->bx = 7.5..11.0 is 3'-6" flat corridor!

    const yArrive = oy + 18.45 * sc;   // Top of 3'-0" flat arrival/start landing (by = 18.45..21.35)
    const yStart = oy + 21.35 * sc;    // First riser line
    const yTurn = oy + 26.35 * sc;     // Half-landing start (5'-0" straight run = 6 treads @ 10")
    const yBot = oy + 29.10 * sc;      // Inside face of Grid 3 wall (2'-9" deep turn landing)

    const nTreads = 6;                 // 6 straight treads per flight x 10.0" + 4 turn risers = 18R
    const treadH = (yTurn - yStart) / nTreads;

    let treadsSvg = "";
    for (let i = 0; i <= nTreads; i++) {
      const ty = yStart + i * treadH;
      // Inner flight (right half: walking +Y down toward half-landing)
      treadsSvg += `<line x1="${n(xMid2)}" y1="${n(ty)}" x2="${n(xRight)}" y2="${n(ty)}" stroke="${T.inkMid}" stroke-width="0.95" />`;
      // Outer flight (left half: walking -Y back up toward flat landing)
      treadsSvg += `<line x1="${n(xLeft)}" y1="${n(ty)}" x2="${n(xMid1)}" y2="${n(ty)}" stroke="${T.inkMid}" stroke-width="0.95" />`;
    }
    // Split landing steps on half-landing (risers 8, 9, 10)
    const xCenter = (xMid1 + xMid2) / 2;
    treadsSvg += `
      <line x1="${n(xCenter)}" y1="${n(yTurn)}" x2="${n(xCenter)}" y2="${n(yBot)}" stroke="${T.inkMid}" stroke-width="0.95" />
      <line x1="${n(xMid2)}" y1="${n(yTurn)}" x2="${n(xRight)}" y2="${n(yBot)}" stroke="${T.inkSoft}" stroke-width="0.75" />
      <line x1="${n(xMid1)}" y1="${n(yTurn)}" x2="${n(xLeft)}" y2="${n(yBot)}" stroke="${T.inkSoft}" stroke-width="0.75" />
    `;

    const cxIn = (xMid2 + xRight) / 2;
    const cxOut = (xLeft + xMid1) / 2;
    const yHalfMid = (yTurn + yBot) / 2;
    const dirLabel = isUpper ? "DN 18R" : "UP 18R";

    return `
      <g>
        <!-- Flat 3'-0" Arrival/Departure Landing (by = 18.45..21.35) -->
        <rect x="${n(xLeft)}" y="${n(yArrive)}" width="${n(xRight - xLeft)}" height="${n(yStart - yArrive)}" fill="${T.cardBg}" class="fill-zone" stroke="${T.inkSoft}" stroke-width="0.6" />
        <!-- Active Treads & Half-Landing Box (by = 21.35..29.10) -->
        <rect x="${n(xLeft)}" y="${n(yStart)}" width="${n(xRight - xLeft)}" height="${n(yBot - yStart)}" fill="${T.timberLight}" fill-opacity="0.55" class="fill-zone" stroke="${T.inkMid}" stroke-width="0.95" />
        ${treadsSvg}
        <!-- Center Salvaged Teak Balustrade + Right Corridor Guardrail (by = 21.35..29.10) -->
        <rect x="${n(xMid1)}" y="${n(yStart)}" width="${n(xMid2 - xMid1)}" height="${n(yTurn - yStart + 3)}" fill="${T.timberFill}" stroke="${T.wallStroke}" stroke-width="1.05" />
        <line x1="${n(xRight)}" y1="${n(yStart)}" x2="${n(xRight)}" y2="${n(yBot)}" stroke="${T.wallStroke}" stroke-width="2.2" />
        <!-- Travel Path Arrow: Enter from Hallway -> +Y on Inner Flight -> Turn Half-Landing -> -Y on Outer Flight -> Flat Landing -->
        <polyline points="${n(cxIn)},${n(yStart - 6)} ${n(cxIn)},${n(yHalfMid)} ${n(cxOut)},${n(yHalfMid)} ${n(cxOut)},${n(yStart - 6)}"
          fill="none" stroke="${T.accent}" stroke-width="1.35" />
        <polygon points="${n(cxOut)},${n(yStart - 11)} ${n(cxOut - 3.8)},${n(yStart - 4)} ${n(cxOut + 3.8)},${n(yStart - 4)}" fill="${T.accent}" />
        <rect x="${n(xLeft + 4)}" y="${n(yArrive + 5)}" width="${n(xRight - xLeft - 8)}" height="12.5" rx="2" fill="${T.cardBg}" fill-opacity="0.9" />
        <text x="${n((xLeft + xRight) / 2)}" y="${n(yArrive + 14)}" text-anchor="middle" fill="${T.ink}" font-size="8.0" font-weight="800" class="cad-mono">${esc(dirLabel)} • 3'-6" HALL →</text>
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     STANDARD A3 ARCHITECTURAL SHEET SHELL & RIGHT TITLE BLOCK
     ViewBox: 1800 x 1240 (Drawing area: x=24..1404, Right Title Block: x=1416..1776)
     -------------------------------------------------------------------------- */
  function renderSheetShell(cfg) {
    const W = cfg.width || 1800;
    const H = cfg.height || 1240;
    const T = THEMES[cfg.theme] || THEMES.paper;
    const layers = cfg.layers || { grid: true, dims: true, furn: true, fill: true };
    const tbX = W - 380;
    const tbW = 356;

    // Coordinate Margin Labels (1..8 horizontally, A..E vertically)
    let marginTicks = "";
    const cols = 8;
    for (let i = 0; i < cols; i++) {
      const cx = 24 + ((W - 48) * (i + 0.5)) / cols;
      marginTicks += `<text x="${n(cx)}" y="16" text-anchor="middle" fill="${T.inkSoft}" font-size="9.5" font-weight="700" class="cad-mono">${i + 1}</text>`;
      marginTicks += `<text x="${n(cx)}" y="${H - 7}" text-anchor="middle" fill="${T.inkSoft}" font-size="9.5" font-weight="700" class="cad-mono">${i + 1}</text>`;
    }
    const rows = ["A", "B", "C", "D", "E"];
    for (let j = 0; j < rows.length; j++) {
      const cy = 24 + ((H - 48) * (j + 0.5)) / rows.length;
      marginTicks += `<text x="12" y="${n(cy + 3)}" text-anchor="middle" fill="${T.inkSoft}" font-size="9.5" font-weight="700" class="cad-mono">${rows[j]}</text>`;
      marginTicks += `<text x="${W - 12}" y="${n(cy + 3)}" text-anchor="middle" fill="${T.inkSoft}" font-size="9.5" font-weight="700" class="cad-mono">${rows[j]}</text>`;
    }

    return `
      <svg class="cad-sheet-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
        ${buildDefsAndStyle(T, layers)}
        <!-- Sheet Paper Background -->
        <rect x="0" y="0" width="${W}" height="${H}" fill="${T.sheetBg}" />

        <!-- Outer & Inner CAD Sheet Border -->
        <rect x="22" y="22" width="${W - 44}" height="${H - 44}" fill="none" stroke="${T.border}" stroke-width="2.4" />
        <rect x="27" y="27" width="${W - 54}" height="${H - 54}" fill="none" stroke="${T.border}" stroke-width="0.85" />
        ${marginTicks}

        <!-- Main Drawing Canvas Frame -->
        <g id="drawing-body">
          ${cfg.bodySvg || ""}
        </g>

        <!-- Right Architectural Title Block & Schedules Column -->
        <g id="title-block">
          <line x1="${tbX}" y1="27" x2="${tbX}" y2="${H - 27}" stroke="${T.border}" stroke-width="1.8" />
          <rect x="${tbX + 1}" y="28" width="${W - 28 - tbX}" height="${H - 56}" fill="${T.panelBg}" />

          <!-- Custom Sheet Schedules / Notes Region (Top of Right Column) -->
          <g transform="translate(${tbX + 14}, 42)">
            ${cfg.sidebarSvg || ""}
          </g>

          <!-- Standard Project Stamp Box (Bottom of Right Column) -->
          <g transform="translate(${tbX}, ${H - 258})">
            <line x1="0" y1="0" x2="${W - 27 - tbX}" y2="0" stroke="${T.border}" stroke-width="1.8" />
            <rect x="1" y="1" width="${W - 29 - tbX}" height="44" fill="${T.accent}" fill-opacity="0.14" />
            <text x="14" y="18" fill="${T.accent}" font-size="9.5" font-weight="800" letter-spacing="1">TROPICAL TIMBER &amp; BRICK RESIDENCE</text>
            <text x="14" y="36" fill="${T.ink}" font-size="14" font-weight="800">46'-0" × 22'-0" TWO-STORY HOUSE</text>

            <line x1="0" y1="45" x2="${W - 27 - tbX}" y2="45" stroke="${T.border}" stroke-width="1" />
            <text x="14" y="62" fill="${T.inkSoft}" font-size="8.8" font-weight="700" letter-spacing="0.7">SITE &amp; SETBACKS</text>
            <text x="14" y="77" fill="${T.ink}" font-size="11" font-weight="600" class="cad-mono">PLOT: 86'-0" × 28'-0" (2,408 SQ FT) • EAST ROAD</text>
            <text x="14" y="92" fill="${T.inkMid}" font-size="10.2" font-weight="600" class="cad-mono">FRONT: 28'-0" | BACK: 12'-0" | SIDES: 3'-0" EA</text>

            <line x1="0" y1="102" x2="${W - 27 - tbX}" y2="102" stroke="${T.border}" stroke-width="1" />
            <text x="14" y="118" fill="${T.inkSoft}" font-size="8.8" font-weight="700" letter-spacing="0.7">SHEET TITLE</text>
            <text x="14" y="138" fill="${T.ink}" font-size="14" font-weight="800">${esc(cfg.sheetTitle)}</text>
            <text x="14" y="154" fill="${T.inkMid}" font-size="9.1" font-weight="600">${esc(cfg.subtitle || "")}</text>

            <line x1="0" y1="166" x2="${W - 27 - tbX}" y2="166" stroke="${T.border}" stroke-width="1.2" />
            <line x1="125" y1="166" x2="125" y2="231" stroke="${T.border}" stroke-width="1" />
            <line x1="242" y1="166" x2="242" y2="231" stroke="${T.border}" stroke-width="1" />

            <text x="14" y="182" fill="${T.inkSoft}" font-size="8.5" font-weight="700">SCALE</text>
            <text x="14" y="202" fill="${T.ink}" font-size="12" font-weight="700" class="cad-mono">${esc(cfg.scaleLabel || "AS SHOWN")}</text>
            <text x="14" y="218" fill="${T.inkSoft}" font-size="8.8" class="cad-mono">UNITS: FT-IN</text>

            <text x="137" y="182" fill="${T.inkSoft}" font-size="8.5" font-weight="700">TOTAL HEIGHT</text>
            <text x="137" y="202" fill="${T.ink}" font-size="12" font-weight="700" class="cad-mono">+28'-6" RIDGE</text>
            <text x="137" y="218" fill="${T.inkSoft}" font-size="8.8" class="cad-mono">22° HIP ROOF</text>

            <rect x="243" y="167" width="${W - 28 - tbX - 243}" height="63" fill="${T.accent}" fill-opacity="0.16" />
            <text x="${243 + (W - 28 - tbX - 243) / 2}" y="183" text-anchor="middle" fill="${T.inkSoft}" font-size="8.5" font-weight="700">SHEET NO.</text>
            <text x="${243 + (W - 28 - tbX - 243) / 2}" y="214" text-anchor="middle" fill="${T.accent}" font-size="25" font-weight="900" class="cad-mono">${esc(cfg.sheetCode)}</text>
          </g>
        </g>
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
     SIDEBAR TABLE HELPER FOR RIGHT COLUMN SCHEDULES
     -------------------------------------------------------------------------- */
  function sidebarTable(title, headers, rows, colXs, yStart, T, rowH = 20) {
    const w = 326;
    let svg = `
      <g transform="translate(0, ${n(yStart)})">
        <rect x="0" y="0" width="${w}" height="22" rx="2" fill="${T.ink}" />
        <text x="9" y="15" fill="${T.sheetBg}" font-size="10" font-weight="800" letter-spacing="0.7">${esc(title)}</text>
        <rect x="0" y="22" width="${w}" height="19" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="0.7" />
    `;
    headers.forEach((h, idx) => {
      svg += `<text x="${colXs[idx]}" y="35" fill="${T.inkSoft}" font-size="8.8" font-weight="800">${esc(h)}</text>`;
    });
    rows.forEach((r, rIdx) => {
      const ry = 41 + rIdx * rowH;
      const bg = rIdx % 2 === 0 ? T.cardBg : T.panelBg;
      svg += `<rect x="0" y="${n(ry)}" width="${w}" height="${rowH}" fill="${bg}" stroke="${T.borderSoft}" stroke-width="0.55" />`;
      r.forEach((cell, cIdx) => {
        const isBold = cIdx === 0 || r.highlight;
        svg += `<text x="${colXs[cIdx]}" y="${n(ry + rowH * 0.68)}" fill="${isBold ? T.ink : T.inkMid}" font-size="9.2" font-weight="${isBold ? 700 : 500}" class="${cIdx > 0 ? "cad-mono" : ""}">${esc(cell)}</text>`;
      });
    });
    svg += `</g>`;
    return svg;
  }

  return {
    THEMES,
    X_AXES,
    Y_AXES,
    n,
    esc,
    fmtFtIn,
    buildDefsAndStyle,
    dimH,
    dimV,
    drawStructuralGrid,
    compassRose,
    scaleBar,
    elevDatum,
    cadDoorH,
    cadDoorV,
    cadDoubleDoor,
    cadSlidingDoorH,
    cadWindowH,
    cadWindowV,
    roomLabel,
    furnSUVTop,
    furnBed,
    furnTree,
    drawStaircasePlan,
    renderSheetShell,
    sidebarTable
  };
})();
