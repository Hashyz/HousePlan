/* ============================================================================
   3D ARCHITECTURAL & 100% SALVAGED TEAK SUPERSTRUCTURE ORBIT VIEWER
   Zero-dependency HTML5 Canvas 3D solid + wireframe CAD engine (100% offline)
   World Coords (in feet):
     X in [0..28]   : Left/South (Carport=3..14) -> Right/North (Entry=14..25)
     Y in [0..86]   : Rear/West (0..12) -> House (12..58) -> Front/East (58..86)
     Z in [-5..28.5]: Footings (-5) -> Road (0) -> GF (+2.5) -> UF (+13.5) -> Eave (+23.5) -> Ridge (+28.5)
   ============================================================================ */

window.VIEWER_3D = (function () {
  function shadeHex(hex, factor) {
    const c = hex.replace("#", "");
    const r = Math.min(255, Math.max(0, Math.round(parseInt(c.substring(0, 2), 16) * factor)));
    const g = Math.min(255, Math.max(0, Math.round(parseInt(c.substring(2, 4), 16) * factor)));
    const b = Math.min(255, Math.max(0, Math.round(parseInt(c.substring(4, 6), 16) * factor)));
    return `rgb(${r},${g},${b})`;
  }

  /* --------------------------------------------------------------------------
     BUILD COMPLETE 3D SCENE PRIMITIVES (BOXES, ORGANIC DOMES, BEAMS, LABELS)
     -------------------------------------------------------------------------- */
  function buildSceneGeometry(opts = {}) {
    const xray = !!opts.xrayTeak;
    const showRoofSkin = opts.showRoofSkin !== false && !xray;
    const showWalls = opts.showWalls !== false;
    const showFoundations = !!opts.showFoundations || xray;
    const showLot = opts.showLot !== false;
    const showInternalSkeleton = xray || !showWalls || !showRoofSkin;

    const faces = [];
    const labels = [];

    function pushQuad(pts, color, alpha = 1, stroke = "rgba(20,28,36,0.38)", lineW = 0.7, isTeak = false, bias = 0) {
      faces.push({ pts, color, alpha, stroke, lineW, isTeak, bias });
    }

    // Axis-aligned 3D Box helper: [x0, x1], [y0, y1], [z0, z1]
    function addBox(x0, x1, y0, y1, z0, z1, baseHex, optsBox = {}) {
      const a = optsBox.alpha !== undefined ? optsBox.alpha : 1;
      const st = optsBox.stroke !== undefined ? optsBox.stroke : "rgba(20,28,36,0.42)";
      const lw = optsBox.lineW !== undefined ? optsBox.lineW : 0.75;
      const tk = !!optsBox.isTeak;
      const bs = optsBox.bias || 0;

      const cTop = tk && xray ? "#F3A847" : shadeHex(baseHex, 1.08);
      const cEast = tk && xray ? "#E08E2B" : shadeHex(baseHex, 0.98);  // +Y Front
      const cNorth = tk && xray ? "#CC7B1F" : shadeHex(baseHex, 0.88); // +X Right
      const cSouth = tk && xray ? "#C2721A" : shadeHex(baseHex, 0.82); // -X Left
      const cWest = tk && xray ? "#B06414" : shadeHex(baseHex, 0.76);  // -Y Rear
      const cBot = shadeHex(baseHex, 0.68);
      const strokeCol = tk && xray ? "#5C2D06" : st;

      pushQuad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cTop, a, strokeCol, lw, tk, bs);
      if (optsBox.bottom) {
        pushQuad([[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]], cBot, a, strokeCol, lw, tk, bs);
      }
      pushQuad([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], cEast, a, strokeCol, lw, tk, bs);
      pushQuad([[x1, y0, z0], [x0, y0, z0], [x0, y0, z1], [x1, y0, z1]], cWest, a, strokeCol, lw, tk, bs);
      pushQuad([[x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x1, y1, z1]], cNorth, a, strokeCol, lw, tk, bs);
      pushQuad([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], cSouth, a, strokeCol, lw, tk, bs);
    }

    // Sloped / arbitrary 3D beam along line (p1 -> p2) with rectangular section (w, h)
    function addBeam3D(p1, p2, w, h, baseHex, isTeak = true, bias = 0.2) {
      const dx = p2[0] - p1[0];
      const dy = p2[1] - p1[1];
      const lenXY = Math.hypot(dx, dy) || 0.001;
      const nx = (-dy / lenXY) * (w / 2);
      const ny = (dx / lenXY) * (w / 2);
      const hz = h / 2;

      const A0 = [p1[0] - nx, p1[1] - ny, p1[2] - hz];
      const B0 = [p1[0] + nx, p1[1] + ny, p1[2] - hz];
      const B1 = [p1[0] + nx, p1[1] + ny, p1[2] + hz];
      const A1 = [p1[0] - nx, p1[1] - ny, p1[2] + hz];

      const C0 = [p2[0] - nx, p2[1] - ny, p2[2] - hz];
      const D0 = [p2[0] + nx, p2[1] + ny, p2[2] - hz];
      const D1 = [p2[0] + nx, p2[1] + ny, p2[2] + hz];
      const C1 = [p2[0] - nx, p2[1] - ny, p2[2] + hz];

      const colTop = isTeak && xray ? "#F5AF53" : shadeHex(baseHex, 1.06);
      const colSide1 = isTeak && xray ? "#DA8625" : shadeHex(baseHex, 0.88);
      const colSide2 = isTeak && xray ? "#C27218" : shadeHex(baseHex, 0.78);
      const st = isTeak && xray ? "#5C2D06" : "rgba(35,20,10,0.45)";

      pushQuad([A1, B1, D1, C1], colTop, 1, st, 0.7, isTeak, bias);
      pushQuad([B0, D0, D1, B1], colSide1, 1, st, 0.7, isTeak, bias);
      pushQuad([C0, A0, A1, C1], colSide2, 1, st, 0.7, isTeak, bias);
      pushQuad([A0, B0, D0, C0], colSide2, 1, st, 0.6, isTeak, bias);
    }

    // Faceted 3D Organic Botanical Canopy Dome (replaces blocky green boxes with smooth multi-faceted crown!)
    function addOrganicCanopy(cx, cy, cz, rx, ry, rz, baseHex, bias = 3) {
      const segs = 10;
      const apex = [cx, cy, cz + rz];
      const baseCenter = [cx, cy, cz - rz * 0.42];
      const ringUpper = [];
      const ringMid = [];
      const ringLow = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const wobble = 1 + 0.06 * Math.sin(i * 3);
        const ca = Math.cos(a) * wobble;
        const sa = Math.sin(a) * wobble;
        ringUpper.push([cx + ca * rx * 0.62, cy + sa * ry * 0.62, cz + rz * 0.64]);
        ringMid.push([cx + ca * rx, cy + sa * ry, cz + rz * 0.08]);
        ringLow.push([cx + ca * rx * 0.76, cy + sa * ry * 0.76, cz - rz * 0.36]);
      }
      const st = "rgba(38, 74, 30, 0.24)";
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        const sun = 0.96 + 0.14 * Math.sin((i / segs) * Math.PI * 2 + 0.7);
        pushQuad([apex, ringUpper[i], ringUpper[j]], shadeHex(baseHex, sun * 1.07), 0.93, st, 0.45, false, bias);
        pushQuad([ringUpper[i], ringMid[i], ringMid[j], ringUpper[j]], shadeHex(baseHex, sun * 0.98), 0.93, st, 0.45, false, bias);
        pushQuad([ringMid[i], ringLow[i], ringLow[j], ringMid[j]], shadeHex(baseHex, sun * 0.85), 0.92, st, 0.4, false, bias);
        pushQuad([ringLow[j], ringLow[i], baseCenter], shadeHex(baseHex, 0.74), 0.88, st, 0.35, false, bias);
      }
    }

    // House coordinates in site space:
    // House X: 3..25 (22' wide; Grid A=3.5, Grid B=14.0, Grid C=24.5)
    // House Y: 12..58 (46' long; Grid 1=12.5, Grid 2=25.0, Grid 3=41.5, Grid 4=52.0, Grid 5=57.5)
    const HX = 3;
    const HY = 12;

    // 1. SITE PLOT & LANDSCAPE (86' x 28')
    if (showLot) {
      const grassAlpha = showFoundations ? 0.28 : 1.0;
      addBox(0, 28, 0, 86, -0.35, 0, "#CFE3C3", { alpha: grassAlpha, bias: -8 });
      addBox(-3, 31, 86, 96, -0.4, -0.05, "#CBD2D9", { alpha: grassAlpha, bias: -9 });
      addBox(2.6, 13.8, 58, 86, 0, 0.22, "#DCDAD2", { alpha: showFoundations ? 0.42 : 1, bias: -5 });
      addBox(3.0, 14.0, 41.5, 58, 0, 0.5, "#E0DED7", { alpha: showFoundations ? 0.50 : 1, bias: -4 });
      addBox(3.0, 14.0, 5.0, 12.0, 0, 0.35, "#DCE8EE", { alpha: grassAlpha });

      // Front Entry Pedestrian Walkway aligned straight with Left 5'-6" Concrete Steps & Double Door D1 (X = 15.5..20.1)!
      addBox(15.5, 20.1, 62.5, 86, 0, 0.18, "#E8E2D7", { alpha: grassAlpha, bias: -4 });

      // 5 Clean Architectural Concrete Risers on LEFT next to Central Brick Pier B5 (X = 15.0..20.5, ZERO overlap with planter!)
      for (let s = 0; s < 5; s++) {
        addBox(15.0, 20.5, 58.0, 58.0 + (5 - s) * 0.90, s * 0.5, (s + 1) * 0.5, "#EAE3D7", { alpha: xray ? 0.48 : 1 });
      }

      // Signature Red-Brick Planter Box Flush on FAR-RIGHT Edge of Porch (X = 20.5..25.0, Y = 57.1..61.8, Z = 0..3.35)
      // Acts as right cheek-wall of the 5 steps and cleanly hides 5C's concrete pedestal inside its back-right corner!
      addBox(20.5, 25.0, 57.1, 61.8, 0.0, 3.35, "#C4573A", { alpha: xray ? 0.38 : 1 });
      if (!xray) {
        // Sandstone/concrete planter coping rim & dark garden soil bed
        addBox(20.42, 25.06, 57.05, 61.86, 3.35, 3.52, "#E6DFD2");
        addBox(20.72, 24.78, 57.35, 61.55, 3.36, 3.54, "#4E3929");

        // Low tropical planter ferns at base of Frangipani
        addOrganicCanopy(21.7, 59.8, 3.85, 0.85, 0.85, 0.38, "#639A50", 2);
        addOrganicCanopy(23.5, 60.2, 3.88, 0.95, 0.90, 0.42, "#6CA458", 2);

        // Graceful Right-Leaning Multi-Stem Frangipani Trunks (curving over planter so Double Teak Door D1 is 100% unobstructed!)
        addBeam3D([22.5, 59.6, 3.5], [22.9, 59.7, 6.4], 0.28, 0.28, "#6B4A31", false, 2.5);
        addBeam3D([22.9, 59.7, 6.3], [21.9, 60.0, 9.5], 0.20, 0.20, "#755238", false, 2.5);
        addBeam3D([22.8, 59.6, 5.9], [24.0, 59.4, 8.3], 0.21, 0.21, "#755238", false, 2.5);
        addBeam3D([24.0, 59.4, 8.2], [25.0, 59.2, 10.2], 0.16, 0.16, "#7E593E", false, 2.5);
        addBeam3D([23.0, 59.6, 6.8], [23.4, 59.5, 10.8], 0.17, 0.17, "#7E593E", false, 2.5);

        // 3 Sculpted Faceted Organic Botanical Canopy Crowns + Cream-Gold Plumeria Blossoms
        addOrganicCanopy(21.8, 60.0, 9.85, 1.35, 1.25, 0.82, "#79AD63", 4);
        addOrganicCanopy(24.9, 59.3, 10.45, 1.45, 1.30, 0.86, "#74A85E", 4);
        addOrganicCanopy(23.4, 59.5, 11.15, 1.65, 1.45, 0.95, "#83B76C", 4.5);

        // Delicate Plumeria / Frangipani Cream-Gold Blossom Clusters
        for (const [bx, by, bz] of [[21.6, 60.8, 10.2], [23.2, 60.5, 11.5], [24.8, 60.1, 10.8], [22.4, 60.6, 10.9]]) {
          addBox(bx - 0.14, bx + 0.14, by - 0.14, by + 0.14, bz - 0.10, bz + 0.10, "#FFF4CC", { stroke: "rgba(217,119,6,0.45)", lineW: 0.4, bias: 5 });
        }
      }

      // Perimeter Boundary Walls, North Side-Passage Timber Gate (strictly inside X=25..28 setback!) & Front Gates
      if (!xray) {
        addBox(0, 28, 0, 0.5, 0, 5.5, "#D8D6CE", { alpha: 0.7 });
        addBox(0, 0.45, 0, 86, 0, 5.2, "#D8D6CE", { alpha: 0.45 });
        addBox(27.55, 28, 0, 86, 0, 5.2, "#D8D6CE", { alpha: 0.45 });
        // North 3'-0" Side Garden Timber Gate & Pier (matching reference photo, zero overlap with 5C!)
        addBox(25.08, 27.15, 57.55, 57.80, 0.0, 4.4, "#C6884E", { isTeak: true });
        addBox(27.15, 27.55, 57.45, 57.90, 0.0, 4.8, "#DEDAD0");
      }
      // Front Salvaged Teak Vehicle Gate (11'-6") & Pedestrian Entry Gate (4'-0" aligned w/ walkway!)
      addBox(2.6, 13.8, 85.65, 85.95, 0.2, 4.3, "#C6884E", { isTeak: true });
      addBox(15.8, 19.8, 85.65, 85.95, 0.2, 4.4, "#C6884E", { isTeak: true });
    }

    // 2. RC PAD FOOTINGS (-5'-0", ALL 15 INCL. 5C!) & 14 RC PEDESTALS + PLINTH BEAMS (SUBSTRUCTURE ONLY!)
    if (showFoundations) {
      const fCoords = [
        [3.5, 12.5, 4.5], [14.0, 12.5, 4.5], [24.5, 12.5, 4.5],
        [3.5, 25.0, 5.0], [14.0, 25.0, 5.0], [24.5, 25.0, 5.0],
        [3.5, 41.5, 5.0], [14.0, 41.5, 5.0], [24.5, 41.5, 5.0],
        [3.5, 52.0, 4.5], [14.0, 52.0, 5.0], [24.5, 52.0, 5.0],
        [3.5, 57.5, 4.5], [14.0, 57.5, 5.5], [24.5, 57.5, 4.5]
      ];
      for (const [fx, fy, fs] of fCoords) {
        addBox(fx - fs / 2, fx + fs / 2, fy - fs / 2, fy + fs / 2, -5.0, -3.5, "#7E9AB5", { alpha: 0.70 });
        addBox(fx - 0.50, fx + 0.50, fy - 0.50, fy + 0.50, -3.5, 2.0, "#8EA7BF", { alpha: 0.65 });
      }
      for (const gx of [3.5, 14.0, 24.5]) {
        addBox(gx - 0.35, gx + 0.35, 12.5, 57.5, 1.0, 2.25, "#9BB0C4", { alpha: 0.45 });
      }
      for (const gy of [12.5, 25.0, 41.5, 52.0, 57.5]) {
        addBox(3.5, 24.5, gy - 0.35, gy + 0.35, 1.0, 2.25, "#9BB0C4", { alpha: 0.45 });
      }
    }

    // 3. GROUND FLOOR RC PLINTH SLAB (+2'-6") & GF GUEST BEDROOM SALVAGED TEAK FLOORBOARDS
    const slabAlpha = xray ? 0.24 : 1.0;
    addBox(HX, HX + 22, HY, HY + 29.5, 0, 2.5, "#D8D5CD", { alpha: slabAlpha });
    addBox(HX + 11, HX + 22, HY + 29.5, HY + 46, 0, 2.5, "#DFD9CE", { alpha: slabAlpha });
    if (showInternalSkeleton) {
      addBox(HX + 10.6, HX + 21.5, HY + 0.5, HY + 12.8, 2.5, 2.68, "#C78B52", { isTeak: true, alpha: xray ? 0.45 : 1 });
    }

    // 4. CENTRAL FULL-HEIGHT RED-BRICK FEATURE PIER (Grid B5: X = 13..15, Y = 55.6..58.1, Z = 0.5..23.5)
    addBox(13.0, 15.0, 55.6, 58.1, 0.5, 23.5, "#C25538", { alpha: xray ? 0.45 : 1 });

    // 5. ALL 14 GRID COLUMNS = 8"×8" SALVAGED ANTIQUE TEAK POSTS (ZERO RC SUPERSTRUCTURE COLUMNS!)
    // In Exterior Photo mode (!showInternalSkeleton), only the exposed Carport, Porch & Balcony posts (A5, C5, A4 + B5-W) render outside;
    // the 11 enclosed columns sit cleanly inside the smooth modern white stucco walls (and appear immediately in X-Ray / Open-Roof mode!).
    const all14TeakCols = [
      { grid: "A5", cx: 3.5,  cy: 57.5, carport: true,  inPlanter: false, exposedExt: true,  continuous: true },
      { grid: "C5", cx: 24.5, cy: 57.5, carport: false, inPlanter: true,  exposedExt: true,  continuous: true },
      { grid: "A4", cx: 3.5,  cy: 52.0, carport: true,  inPlanter: false, exposedExt: true,  continuous: true },
      { grid: "C4", cx: 24.5, cy: 52.0, carport: false, inPlanter: false, exposedExt: false, continuous: true },
      { grid: "A3", cx: 3.5,  cy: 41.5, carport: false, inPlanter: false, exposedExt: false, continuous: true },
      { grid: "C3", cx: 24.5, cy: 41.5, carport: false, inPlanter: false, exposedExt: false, continuous: true },
      { grid: "B4", cx: 14.0, cy: 52.0, carport: false, inPlanter: false, exposedExt: false, continuous: false },
      { grid: "B3", cx: 14.0, cy: 41.5, carport: false, inPlanter: false, exposedExt: false, continuous: false },
      { grid: "A2", cx: 3.5,  cy: 25.0, carport: false, inPlanter: false, exposedExt: false, continuous: false },
      { grid: "B2", cx: 14.0, cy: 25.0, carport: false, inPlanter: false, exposedExt: false, continuous: false },
      { grid: "C2", cx: 24.5, cy: 25.0, carport: false, inPlanter: false, exposedExt: false, continuous: false },
      { grid: "A1", cx: 3.5,  cy: 12.5, carport: false, inPlanter: false, exposedExt: false, continuous: false },
      { grid: "B1", cx: 14.0, cy: 12.5, carport: false, inPlanter: false, exposedExt: false, continuous: false },
      { grid: "C1", cx: 24.5, cy: 12.5, carport: false, inPlanter: false, exposedExt: false, continuous: false }
    ];

    for (const col of all14TeakCols) {
      if (!col.exposedExt && !showInternalSkeleton) continue;

      if (col.inPlanter) {
        // 5C (Grid C5): Waterproof RC pedestal socket hidden inside the Far-Right Red-Brick Planter!
        if (xray) {
          addBox(col.cx - 0.48, col.cx + 0.48, col.cy - 0.48, col.cy + 0.48, 2.0, 3.35, "#C9CED4", { alpha: 0.72 });
        }
        addBox(col.cx - 0.40, col.cx + 0.40, col.cy - 0.40, col.cy + 0.40, 3.35, 3.68, "#222930");
        addBox(col.cx - 0.34, col.cx + 0.34, col.cy - 0.34, col.cy + 0.34, 3.68, 23.35, "#C5864B", { isTeak: true });
      } else {
        const pedZ0 = col.carport ? 0.5 : 2.5;
        const pedZ1 = col.carport ? 2.0 : 2.68;
        const shoeZ1 = pedZ1 + 0.36;

        // For A4 (at Y=52.0 balcony wall corner), only GF carport shaft (Z <= 13.5) is outside; upper shaft is inside Bed 2 wall unless X-Ray!
        const topZ = (!showInternalSkeleton && col.grid === "A4") ? 13.45 : 23.35;

        addBox(col.cx - 0.50, col.cx + 0.50, col.cy - 0.50, col.cy + 0.50, pedZ0, pedZ1, "#C9CED4", { alpha: xray ? 0.72 : 1 });
        addBox(col.cx - 0.40, col.cx + 0.40, col.cy - 0.40, col.cy + 0.40, pedZ1, shoeZ1, "#222930");

        if (col.continuous) {
          addBox(col.cx - 0.34, col.cx + 0.34, col.cy - 0.34, col.cy + 0.34, shoeZ1, topZ, "#C5864B", { isTeak: true });
        } else {
          addBox(col.cx - 0.34, col.cx + 0.34, col.cy - 0.34, col.cy + 0.34, shoeZ1, 12.75, "#C5864B", { isTeak: true });
          addBox(col.cx - 0.39, col.cx + 0.39, col.cy - 0.39, col.cy + 0.39, 12.20, 13.30, "#222930");
          addBox(col.cx - 0.34, col.cx + 0.34, col.cy - 0.34, col.cy + 0.34, 12.75, 23.35, "#C5864B", { isTeak: true });
        }
      }
    }

    // Carport Companion Trim Post B5-W next to Brick Pier (from TP-13 offcut, matching reference photo!)
    addBox(12.35 - 0.50, 12.35 + 0.50, 57.45 - 0.50, 57.45 + 0.50, 0.5, 2.0, "#C9CED4", { alpha: xray ? 0.72 : 1 });
    addBox(12.35 - 0.40, 12.35 + 0.40, 57.45 - 0.40, 57.45 + 0.40, 2.0, 2.36, "#222930");
    addBox(12.35 - 0.33, 12.35 + 0.33, 57.45 - 0.33, 57.45 + 0.33, 2.36, 12.6, "#C5864B", { isTeak: true });

    if (showInternalSkeleton) {
      addBox(22.1, 22.65, 15.2, 15.75, 13.5, 22.8, "#C5864B", { isTeak: true });
      addBox(22.1, 22.65, 20.4, 20.95, 13.5, 22.8, "#C5864B", { isTeak: true });
      addBox(22.2, 24.2, 15.3, 20.8, 13.5, 16.4, "#B8783E", { isTeak: true });
    }

    // 6. 100% SALVAGED TEAK STRUCTURAL UPPER FLOOR (PHOTO-2 TWIN SANDWICH GIRDERS + 2"×5" JOISTS + PLANKS!)
    // A. Exposed Front Carport, Entry Porch & Twin Balcony Twin Sandwich Girders + Joists + Fascia Deck (ALWAYS visible, matching photo!)
    // Left Carport Twin Girders (Y = 41.5..58.45)
    addBox(3.04, 3.22, 41.5, 58.45, 11.98, 12.65, "#B9793E", { isTeak: true });
    addBox(3.84, 4.02, 41.5, 58.45, 11.98, 12.65, "#B9793E", { isTeak: true });
    addBox(2.90, 13.0, 56.96, 57.16, 11.98, 12.65, "#B9793E", { isTeak: true });
    addBox(2.90, 13.0, 57.84, 58.04, 11.98, 12.65, "#B9793E", { isTeak: true });
    // Right Entry Porch / Master Balcony Twin Girders (Y = 52.0..58.45)
    addBox(23.98, 24.16, 52.0, 58.45, 11.98, 12.65, "#B9793E", { isTeak: true });
    addBox(24.78, 24.96, 52.0, 58.45, 11.98, 12.65, "#B9793E", { isTeak: true });
    addBox(15.0, 25.10, 56.96, 57.16, 11.98, 12.65, "#B9793E", { isTeak: true });
    addBox(15.0, 25.10, 57.84, 58.04, 11.98, 12.65, "#B9793E", { isTeak: true });

    // Exposed Carport & Entry Porch 2"×5" Ceiling Joists + Twin Balcony Teak Fascia & Decking
    for (let jy = 42.7; jy <= 56.9; jy += 1.50) {
      addBox(3.0, 13.0, jy - 0.09, jy + 0.09, 12.65, 13.08, "#CE9158", { isTeak: true });
    }
    for (let jy = 52.7; jy <= 56.9; jy += 1.40) {
      addBox(15.0, 25.0, jy - 0.09, jy + 0.09, 12.65, 13.08, "#CE9158", { isTeak: true });
    }
    addBox(2.92, 13.0, 52.0, 58.05, 13.08, 13.55, "#C78B52", { isTeak: true, alpha: xray ? 0.42 : 1 });
    addBox(15.0, 25.08, 52.0, 58.05, 13.08, 13.55, "#C78B52", { isTeak: true, alpha: xray ? 0.42 : 1 });

    // B. Interior Enclosed-House Twin Sandwich Girders, Full-House 2"×5" Joists, Floorboards & N-S Staircase
    // (Kept cleanly inside the smooth white stucco walls in Exterior Photo view; revealed in full detail in X-Ray / Open-Roof!)
    if (showInternalSkeleton) {
      for (const gx of [3.5, 14.0, 24.5]) {
        const yEnd = gx === 3.5 ? 41.5 : (gx === 14.0 ? 55.6 : 52.0);
        addBox(gx - 0.50, gx - 0.34, 12.2, yEnd, 11.98, 12.65, "#B9793E", { isTeak: true });
        addBox(gx + 0.34, gx + 0.50, 12.2, yEnd, 11.98, 12.65, "#B9793E", { isTeak: true });
      }
      for (const gy of [12.5, 25.0, 41.5, 52.0]) {
        addBox(3.15, 24.85, gy - 0.50, gy - 0.34, 11.98, 12.65, "#B9793E", { isTeak: true });
        addBox(3.15, 24.85, gy + 0.34, gy + 0.50, 11.98, 12.65, "#B9793E", { isTeak: true });
      }
      addBox(3.5, 14.0, 30.0, 30.4, 11.98, 12.65, "#B9793E", { isTeak: true });

      for (let jy = 13.3; jy <= 51.4; jy += 1.50) {
        if (jy > 30.5 && jy < 41.0) {
          addBox(10.5, 24.85, jy - 0.09, jy + 0.09, 12.65, 13.08, "#CE9158", { isTeak: true });
        } else if (jy > 41.5) {
          addBox(14.0, 24.85, jy - 0.09, jy + 0.09, 12.65, 13.08, "#CE9158", { isTeak: true });
        } else {
          addBox(3.15, 24.85, jy - 0.09, jy + 0.09, 12.65, 13.08, "#CE9158", { isTeak: true });
        }
      }

      const plankAlpha = xray ? 0.24 : 0.95;
      addBox(3.2, 24.8, 12.2, 25.0, 13.08, 13.48, "#C78B52", { isTeak: true, alpha: plankAlpha });
      addBox(10.5, 17.2, 25.0, 31.0, 13.08, 13.48, "#C78B52", { isTeak: true, alpha: plankAlpha });
      addBox(10.5, 24.8, 31.0, 52.0, 13.08, 13.48, "#C78B52", { isTeak: true, alpha: plankAlpha });
      addBox(3.2, 10.5, 41.5, 52.0, 13.08, 13.48, "#C78B52", { isTeak: true, alpha: plankAlpha });
      addBox(3.3, 10.5, 25.0, 30.2, 13.08, 13.50, "#BFD8E6", { alpha: xray ? 0.45 : 0.95 });
      addBox(17.2, 24.7, 25.0, 31.0, 13.08, 13.50, "#BFD8E6", { alpha: xray ? 0.45 : 0.95 });

      // Salvaged Teak North-South U-Staircase (18R)
      for (let s = 0; s < 8; s++) {
        const sy0 = 33.35 + s * 0.65;
        const sz = 2.5 + (s + 1) * 0.61;
        addBox(7.25, 10.45, sy0, sy0 + 0.62, sz - 0.18, sz, "#C88A50", { isTeak: true });
      }
      addBox(7.1, 10.45, 38.4, 41.1, 7.55, 7.8, "#C08045", { isTeak: true });
      addBox(3.75, 7.1, 38.4, 41.1, 8.15, 8.4, "#C08045", { isTeak: true });
      for (let s = 0; s < 8; s++) {
        const sy0 = 38.4 - (s + 1) * 0.65;
        const sz = 8.4 + (s + 1) * 0.635;
        addBox(3.75, 6.95, sy0, sy0 + 0.62, sz - 0.18, sz, "#C88A50", { isTeak: true });
      }
    }

    // 7. BLACK LUXURY SUV PARKED IN COVERED CARPORT
    if (!xray) {
      addBox(5.4, 11.2, 43.4, 56.6, 1.3, 3.7, "#1F262E");
      addBox(5.8, 10.8, 45.2, 52.8, 3.7, 5.65, "#2C3744");
      addBox(7.2, 9.4, 56.55, 56.72, 2.3, 3.1, "#DCE3EA");
    }

    // 8. SMOOTH MODERN WHITE STUCCO EXTERIOR WALLS (Continuous Z = 2.5..23.35 on Side/Rear Walls, Cut Cleanly Around D1!)
    const wallAlpha = xray ? 0.10 : (showWalls ? 1.0 : 0.16);
    const wallCol = "#F1ECE2";
    const wallSt = xray ? "rgba(100,120,140,0.20)" : "rgba(30,38,46,0.34)";

    if (showWalls || xray) {
      // Rear West Stucco Wall (Full 2-Story smooth surface: Y = 12.0..12.65, Z = 2.5..23.35)
      addBox(HX, HX + 22, HY, HY + 0.65, 2.5, 23.35, wallCol, { alpha: wallAlpha, stroke: wallSt });
      // Right North Garden Stucco Wall (Full 2-Story seamless modern stucco: X = 24.35..25.0, Y = 12.0..52.0, Z = 2.5..23.35!)
      addBox(HX + 21.35, HX + 22, HY, HY + 40.0, 2.5, 23.35, wallCol, { alpha: wallAlpha, stroke: wallSt });
      // Left South Stucco Wall: Rear Enclosed Section (Y = 12.0..41.5, Z = 2.5..23.35) + Upper Bedroom 2 above Carport (Y = 41.5..52.0, Z = 13.5..23.35)
      addBox(HX, HX + 0.65, HY, HY + 29.5, 2.5, 23.35, wallCol, { alpha: wallAlpha, stroke: wallSt });
      addBox(HX, HX + 0.65, HY + 29.5, HY + 40.0, 13.55, 23.35, wallCol, { alpha: wallAlpha, stroke: wallSt });

      // Carport Recessed Rear & Inner Stucco Walls
      addBox(HX, HX + 11.2, HY + 28.85, HY + 29.55, 0.5, 13.0, wallCol, { alpha: wallAlpha, stroke: wallSt });
      addBox(HX + 10.65, HX + 11.35, HY + 29.5, HY + 40.0, 2.5, 13.0, wallCol, { alpha: wallAlpha, stroke: wallSt });

      // Ground Floor Entry Porch Wall @ Grid 4 (Y = 51.45..52.0) — CUT CLEANLY AROUND DOUBLE TEAK DOOR D1 (X = 15.35..20.35, Z = 2.5..10.5)!
      addBox(14.0, 15.35, 51.45, 52.0, 2.5, 13.0, wallCol, { alpha: wallAlpha, stroke: wallSt });
      addBox(20.35, 25.0, 51.45, 52.0, 2.5, 13.0, wallCol, { alpha: wallAlpha, stroke: wallSt });
      addBox(15.35, 20.35, 51.45, 52.0, 10.5, 13.0, wallCol, { alpha: wallAlpha, stroke: wallSt });

      // Upper Floor Balcony Wall @ Grid 4 (Y = 51.45..52.0, Z = 13.55..23.35)
      addBox(HX, HX + 22, 51.45, 52.0, 13.55, 23.35, wallCol, { alpha: wallAlpha, stroke: wallSt });
    }

    // 9. CARVED DOUBLE SOLID SALVAGED TEAK MAIN ENTRY DOOR D1 (X = 15.35..20.35, Z = 2.5..10.5 — 100% VISIBLE & DETAILED!)
    // Outer 4"x8" Dark Teak Jamb & Head Frame
    addBox(15.32, 20.38, 51.82, 52.04, 2.5, 10.52, "#7C4C22", { isTeak: true, bias: 1.0 });
    // Left & Right Golden Antique Teak Door Leaves (separated by crisp center seam at X = 17.85)
    addBox(15.48, 17.82, 51.86, 52.06, 2.54, 10.38, "#C48448", { isTeak: true, bias: 1.4 });
    addBox(17.88, 20.22, 51.86, 52.06, 2.54, 10.38, "#C48448", { isTeak: true, bias: 1.4 });
    if (!xray) {
      // 4 Architectural Raised Teak Panels + Matte-Black Vertical Pull Handles
      for (const [px0, px1] of [[15.80, 17.50], [18.20, 19.90]]) {
        addBox(px0, px1, 52.04, 52.09, 6.5, 9.8, "#AC6C34", { bias: 1.8 });
        addBox(px0, px1, 52.04, 52.09, 3.1, 5.8, "#AC6C34", { bias: 1.8 });
      }
      addBox(17.54, 17.68, 52.07, 52.15, 5.7, 6.8, "#1A2026", { bias: 2.2 });
      addBox(18.02, 18.16, 52.07, 52.15, 5.7, 6.8, "#1A2026", { bias: 2.2 });
    }

    // Flush Black-Framed Architectural Windows & Upper Balcony Sliding Glass Doors (Zero protruding boxes!)
    if (!xray) {
      // Upper Balcony Glass Doors SD1
      for (const [gx0, gx1] of [[6.0, 10.8], [17.2, 22.2]]) {
        addBox(gx0 - 0.12, gx1 + 0.12, 51.98, 52.04, 13.58, 21.55, "#1E252D", { bias: 1.2 });
        addBox(gx0, gx1, 52.01, 52.06, 13.65, 21.42, "#395A74", { bias: 1.5 });
        const gMid = (gx0 + gx1) / 2;
        addBox(gMid - 0.07, gMid + 0.07, 52.03, 52.09, 13.65, 21.42, "#1E252D", { bias: 1.8 });
      }
      // Flush North Garden Casement Windows (on X = 25.0 smooth stucco face)
      for (const [wy0, wy1, wz0, wz1] of [
        [40.5, 46.2, 5.0, 9.5],
        [27.8, 33.2, 5.0, 9.5],
        [15.2, 20.2, 5.0, 9.5],
        [40.5, 46.2, 16.0, 20.5],
        [15.5, 20.3, 16.0, 20.5]
      ]) {
        addBox(24.98, 25.03, wy0 - 0.12, wy1 + 0.12, wz0 - 0.12, wz1 + 0.12, "#1E252D", { bias: 35.5 });
        addBox(25.00, 25.04, wy0, wy1, wz0, wz1, "#395A74", { bias: 36.0 });
        const wMid = (wy0 + wy1) / 2;
        addBox(25.02, 25.06, wMid - 0.06, wMid + 0.06, wz0, wz1, "#1E252D", { bias: 36.5 });
      }
    }

    // Full-Height Vertical Salvaged Teak Louver Privacy Screens flanking Central Red-Brick Pier
    for (let lx = 9.2; lx <= 12.7; lx += 0.48) {
      addBox(lx, lx + 0.16, 57.3, 57.58, 13.7, 22.9, "#C88B52", { isTeak: true });
    }
    for (let rx = 15.3; rx <= 18.8; rx += 0.48) {
      addBox(rx, rx + 0.16, 57.3, 57.58, 13.7, 22.9, "#C88B52", { isTeak: true });
    }
    // Black Horizontal-Rod Balcony Railings (+13'-6" to +16'-8") — Front + Side Returns!
    addBox(3.1, 13.0, 57.75, 57.92, 16.55, 16.75, "#C5864B", { isTeak: true });
    addBox(15.0, 24.9, 57.75, 57.92, 16.55, 16.75, "#C5864B", { isTeak: true });
    addBox(3.05, 3.22, 52.0, 57.85, 16.55, 16.75, "#C5864B", { isTeak: true });
    addBox(24.78, 24.95, 52.0, 57.85, 16.55, 16.75, "#C5864B", { isTeak: true });
    for (const rz of [14.3, 15.05, 15.8]) {
      addBox(3.2, 13.0, 57.8, 57.88, rz, rz + 0.08, "#1E252D");
      addBox(15.0, 24.8, 57.8, 57.88, rz, rz + 0.08, "#1E252D");
      addBox(3.08, 3.16, 52.0, 57.8, rz, rz + 0.08, "#1E252D");
      addBox(24.84, 24.92, 52.0, 57.8, rz, rz + 0.08, "#1E252D");
    }

    // 10. PHOTO-3 SALVAGED TEAK 22° HIP ROOF CARPENTRY FRAME
    const rx0 = 1.5, rx1 = 26.5, ry0 = 9.5, ry1 = 60.5;
    const zEave = 23.5, zRidge = 28.5;
    const rYStart = 22.0, rYEnd = 48.0, rMidX = 14.0;

    if (!showRoofSkin) {
      addBeam3D([3.5, 12.3, 23.35], [3.5, 57.7, 23.35], 0.55, 0.55, "#B9793E", true);
      addBeam3D([24.5, 12.3, 23.35], [24.5, 57.7, 23.35], 0.55, 0.55, "#B9793E", true);
      addBeam3D([14.0, 12.3, 23.35], [14.0, 57.7, 23.35], 0.50, 0.50, "#B9793E", true);
      for (const gy of [12.5, 25.0, 41.5, 52.0, 57.5]) {
        addBeam3D([3.5, gy, 23.35], [24.5, gy, 23.35], 0.52, 0.52, "#B9793E", true);
      }

      addBeam3D([rMidX, rYStart, zRidge - 0.25], [rMidX, rYEnd, zRidge - 0.25], 0.55, 0.55, "#C5864B", true);
      for (const ky of [22.0, 30.5, 39.5, 48.0]) {
        addBox(rMidX - 0.28, rMidX + 0.28, ky - 0.28, ky + 0.28, 23.35, zRidge - 0.3, "#C5864B", { isTeak: true });
      }

      addBeam3D([rx0, ry0, zEave], [rMidX, rYStart, zRidge - 0.2], 0.50, 0.50, "#C5864B", true);
      addBeam3D([rx1, ry0, zEave], [rMidX, rYStart, zRidge - 0.2], 0.50, 0.50, "#C5864B", true);
      addBeam3D([rx0, ry1, zEave], [rMidX, rYEnd, zRidge - 0.2], 0.50, 0.50, "#C5864B", true);
      addBeam3D([rx1, ry1, zEave], [rMidX, rYEnd, zRidge - 0.2], 0.50, 0.50, "#C5864B", true);

      addBeam3D([7.75, 15.75, 25.9], [7.75, 54.25, 25.9], 0.28, 0.28, "#B9793E", true);
      addBeam3D([20.25, 15.75, 25.9], [20.25, 54.25, 25.9], 0.28, 0.28, "#B9793E", true);
      addBeam3D([7.75, 54.25, 25.9], [20.25, 54.25, 25.9], 0.28, 0.28, "#B9793E", true);
      addBeam3D([7.75, 15.75, 25.9], [20.25, 15.75, 25.9], 0.28, 0.28, "#B9793E", true);

      for (let cy = 22.0; cy <= 48.0; cy += 3.25) {
        addBeam3D([rx0, cy, zEave], [rMidX, cy, zRidge - 0.25], 0.25, 0.38, "#CE9158", true);
        addBeam3D([rx1, cy, zEave], [rMidX, cy, zRidge - 0.25], 0.25, 0.38, "#CE9158", true);
      }
      for (const fx of [5.5, 9.8, 14.0, 18.2, 22.5]) {
        const dist = Math.abs(fx - rMidX);
        const zJoin = zRidge - 0.2 - (dist / 12.5) * (zRidge - zEave);
        const yJoinFront = rYEnd + (dist / 12.5) * 12.5;
        const yJoinRear = rYStart - (dist / 12.5) * 12.5;
        addBeam3D([fx, ry1, zEave], [fx, yJoinFront, zJoin], 0.24, 0.36, "#CE9158", true);
        addBeam3D([fx, ry0, zEave], [fx, yJoinRear, zJoin], 0.24, 0.36, "#CE9158", true);
      }
    }

    // Well-spaced X-Ray Structural Callout Tags
    if (xray) {
      labels.push({ pos: [3.5, 57.5, 8.2], text: "TP-01 (A5 2-Story 8\"×8\")", color: "#9C4A00" });
      labels.push({ pos: [24.5, 57.5, 8.2], text: "TP-02 (5C in Planter Socket)", color: "#9C4A00" });
      labels.push({ pos: [3.5, 41.5, 19.2], text: "6 Continuous 2-Story Posts", color: "#9C4A00" });
      labels.push({ pos: [14.0, 18.0, 15.0], text: "8 Steel H-Splices @ +13'-0\"", color: "#9C4A00" });
      labels.push({ pos: [24.5, 34.0, 12.6], text: "Photo-2 Full Teak Girders + Joists", color: "#9C4A00" });
      labels.push({ pos: [3.8, 35.5, 6.2], text: "Teak N-S U-Stair (18R)", color: "#9C4A00" });
      labels.push({ pos: [14.0, 35.0, 29.0], text: "Photo-3 Salvaged Teak 22° Hip Roof", color: "#9C4A00" });
    }

    // 11. STANDING-SEAM CHARCOAL METAL HIP ROOF SKIN + WARM TEAK SOFFIT
    if (showRoofSkin) {
      for (let sy = ry0; sy < ry1 - 0.1; sy += 8.5) {
        const syNext = Math.min(ry1, sy + 8.5);
        addBox(rx0, rx1, sy, syNext, zEave - 0.32, zEave, "#B87A42", { isTeak: true, bias: 22 });
      }
      pushQuad([[rx0, ry1, zEave], [rx1, ry1, zEave], [rMidX, rYEnd, zRidge]], "#323C47", 1.0, "#181E24", 1.5, false, 58);
      pushQuad([[rx1, ry0, zEave], [rx0, ry0, zEave], [rMidX, rYStart, zRidge]], "#262E37", 1.0, "#181E24", 1.5, false, 58);
      pushQuad([[rx1, ry1, zEave], [rx1, ry0, zEave], [rMidX, rYStart, zRidge], [rMidX, rYEnd, zRidge]], "#3B4654", 1.0, "#181E24", 1.5, false, 58);
      pushQuad([[rx0, ry0, zEave], [rx0, ry1, zEave], [rMidX, rYEnd, zRidge], [rMidX, rYStart, zRidge]], "#2C353F", 1.0, "#181E24", 1.5, false, 58);
    }

    return { faces, labels };
  }

  /* --------------------------------------------------------------------------
     RENDER 3D SCENE ONTO ANY CANVAS (INTERACTIVE OR HEADLESS PNG EXPORT!)
     -------------------------------------------------------------------------- */
  function renderToCanvas(canvas, cam, opts = {}) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const theme = opts.theme || "paper";
    const xray = !!opts.xrayTeak;

    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    if (theme === "blueprint") {
      bgGrad.addColorStop(0, "#081F37");
      bgGrad.addColorStop(1, "#0D3258");
    } else if (theme === "dark" || xray) {
      bgGrad.addColorStop(0, "#0E141D");
      bgGrad.addColorStop(1, "#182230");
    } else {
      bgGrad.addColorStop(0, "#EBF2F8");
      bgGrad.addColorStop(0.55, "#F9F7F1");
      bgGrad.addColorStop(1, "#EFECE3");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const tx = cam.targetX !== undefined ? cam.targetX : 14.0;
    const ty = cam.targetY !== undefined ? cam.targetY : 44.0;
    const tz = cam.targetZ !== undefined ? cam.targetZ : 11.5;

    const az = (cam.azimuthDeg * Math.PI) / 180;
    const el = (cam.elevDeg * Math.PI) / 180;
    const dist = cam.distance || 125;
    const fovScale = (Math.min(W, H) * (cam.zoom || 1.0)) * 1.18;

    const eyeX = tx + dist * Math.cos(el) * Math.cos(az);
    const eyeY = ty + dist * Math.cos(el) * Math.sin(az);
    const eyeZ = tz + dist * Math.sin(el);

    let fx = tx - eyeX, fy = ty - eyeY, fz = tz - eyeZ;
    const fLen = Math.hypot(fx, fy, fz) || 1;
    fx /= fLen; fy /= fLen; fz /= fLen;

    let rx = fy * 1 - fz * 0;
    let ry = fz * 0 - fx * 1;
    let rz = 0;
    const rLen = Math.hypot(rx, ry, rz) || 1;
    rx /= rLen; ry /= rLen; rz /= rLen;

    const ux = ry * fz - rz * fy;
    const uy = rz * fx - rx * fz;
    const uz = rx * fy - ry * fx;

    function project(pt) {
      const wx = 28.0 - pt[0];
      const dx = wx - eyeX;
      const dy = pt[1] - eyeY;
      const dz = pt[2] - eyeZ;
      const depth = dx * fx + dy * fy + dz * fz;
      if (depth < 2) return null;
      const camX = dx * rx + dy * ry + dz * rz;
      const camY = dx * ux + dy * uy + dz * uz;
      const persp = fovScale / depth;
      return {
        x: W * 0.5 + camX * persp,
        y: H * 0.54 - camY * persp,
        depth
      };
    }

    const scene = buildSceneGeometry(opts);

    const drawList = [];
    for (const face of scene.faces) {
      const projPts = [];
      let sumDepth = 0;
      let valid = true;
      for (const p of face.pts) {
        const pr = project(p);
        if (!pr) { valid = false; break; }
        projPts.push(pr);
        sumDepth += pr.depth;
      }
      if (!valid) continue;
      const avgDepth = sumDepth / projPts.length - (face.bias || 0) * 0.45;
      drawList.push({ face, projPts, sortDepth: avgDepth });
    }

    drawList.sort((a, b) => b.sortDepth - a.sortDepth);

    ctx.lineJoin = "round";
    for (const item of drawList) {
      const { face, projPts } = item;
      ctx.save();
      ctx.globalAlpha = face.alpha;
      ctx.beginPath();
      ctx.moveTo(projPts[0].x, projPts[0].y);
      for (let i = 1; i < projPts.length; i++) {
        ctx.lineTo(projPts[i].x, projPts[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = face.color;
      ctx.fill();
      if (face.stroke && face.lineW > 0) {
        ctx.strokeStyle = face.stroke;
        ctx.lineWidth = face.lineW * (W / 1400);
        ctx.stroke();
      }
      ctx.restore();
    }

    const uiScale = W / 1600;
    if (scene.labels.length > 0) {
      ctx.save();
      ctx.font = `700 ${Math.round(11.5 * uiScale)}px Consolas, "Segoe UI", sans-serif`;
      for (const lb of scene.labels) {
        const pr = project(lb.pos);
        if (!pr) continue;
        const tw = ctx.measureText(lb.text).width + 14 * uiScale;
        const th = 19 * uiScale;
        ctx.fillStyle = "rgba(255, 248, 235, 0.93)";
        ctx.strokeStyle = "#D97706";
        ctx.lineWidth = 1.4 * uiScale;
        ctx.beginPath();
        ctx.roundRect(pr.x - tw / 2, pr.y - th / 2, tw, th, 4 * uiScale);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#7C2D12";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(lb.text, pr.x, pr.y);
      }
      ctx.restore();
    }

    ctx.save();
    const isDarkBg = theme === "blueprint" || theme === "dark" || xray;
    const headCol = isDarkBg ? "#F8FAFC" : "#16202A";
    const subCol = isDarkBg ? "#94A3B8" : "#475569";
    const accentCol = xray ? "#F59E0B" : "#C6583A";

    ctx.fillStyle = isDarkBg ? "rgba(15, 23, 34, 0.86)" : "rgba(252, 251, 247, 0.90)";
    ctx.strokeStyle = isDarkBg ? "rgba(148, 163, 184, 0.35)" : "rgba(24, 34, 45, 0.25)";
    ctx.lineWidth = 1.5 * uiScale;
    ctx.beginPath();
    ctx.roundRect(24 * uiScale, 22 * uiScale, 710 * uiScale, 76 * uiScale, 8 * uiScale);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentCol;
    ctx.font = `800 ${Math.round(11 * uiScale)}px "Segoe UI", sans-serif`;
    ctx.fillText(
      xray
        ? "3D X-RAY STRUCTURAL VIEW — ALL 14 SALVAGED 8\"×8\" TEAK COLUMNS, FULL TEAK FLOOR & TEAK ROOF"
        : "3D ARCHITECTURAL MASSING & SALVAGED TEAK VIEW — 46'-0\" × 22'-0\" HOUSE ON 86' × 28' PLOT",
      40 * uiScale,
      46 * uiScale
    );
    ctx.fillStyle = headCol;
    ctx.font = `800 ${Math.round(16 * uiScale)}px "Segoe UI", sans-serif`;
    ctx.fillText("Tropical Modern Residence • 100% Salvaged Teak Columns, Floor & Hip Roof", 40 * uiScale, 69 * uiScale);
    ctx.fillStyle = subCol;
    ctx.font = `600 ${Math.round(11 * uiScale)}px Consolas, monospace`;
    ctx.fillText("14× 8\"×8\" Teak Grids (Zero RC Columns) • Photo-2 Teak Upper Floor • Photo-3 Teak 22° Roof (+28'-6\")", 40 * uiScale, 87 * uiScale);
    ctx.restore();
  }

  return {
    buildSceneGeometry,
    renderToCanvas
  };
})();
