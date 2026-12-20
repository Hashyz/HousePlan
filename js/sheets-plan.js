/* ============================================================================
   SHEETS: A-01 (SITE PLAN), S-01 (FOUNDATION PLAN), A-02 (GROUND FLOOR PLAN)
   Unified 86' x 28' Lot & 46' x 22' Building Coordinate System
   ============================================================================ */

window.SHEETS_PLAN = (function () {
  const C = window.CAD;
  const n = C.n;

  /* ==========================================================================
     1. REUSABLE SITE PLAN GRAPHIC GROUP (86'-0" x 28'-0" Lot + East Front Road)
        Site Coords: sx in [0..28] (Left/South=0, Right/North=28)
                     sy in [0..86] (Rear/West=0, Front/East=86)
        House Footprint: sx in [3..25] (22'), sy in [12..58] (46')
        Roof Overhang:   sx in [1.5..26.5] (25', 1'-6" side eaves)
                         sy in [9.5..60.5] (51', 2'-6" front/rear eaves)
     ========================================================================== */
  function drawSitePlanGroup(ox, oy, sc, T, opts = {}) {
    const lotW = 28 * sc;
    const lotH = 86 * sc;
    const hx = ox + 3 * sc;
    const hy = oy + 12 * sc;
    const hw = 22 * sc;
    const hh = 46 * sc;

    // Roof overhang coordinates
    const rx = ox + 1.5 * sc;
    const ry = oy + 9.5 * sc;
    const rw = 25 * sc;
    const rh = 51 * sc;
    const ridgeY1 = ry + 12.5 * sc; // 45-deg hip ridge top
    const ridgeY2 = ry + rh - 12.5 * sc; // 45-deg hip ridge bottom
    const ridgeX = rx + rw / 2;

    let svg = `<g id="site-plan-group">`;

    // 1. Lot Base Fill (Lawn / Garden)
    svg += `<rect x="${n(ox)}" y="${n(oy)}" width="${n(lotW)}" height="${n(lotH)}" fill="${T.lotGrass}" class="fill-zone" stroke="${T.border}" stroke-width="2.2" />`;

    // 2. Perimeter Concrete Side Passages (3'-0" Left & Right) & Rear Laundry Apron
    svg += `
      <!-- Left 3' Concrete Service & Storm Drain Passage -->
      <rect x="${n(ox + 0.3 * sc)}" y="${n(oy + 0.3 * sc)}" width="${n(2.7 * sc)}" height="${n(85.4 * sc)}" fill="${T.slabFill}" class="fill-zone" stroke="${T.inkSoft}" stroke-width="0.65" />
      <!-- Right 3' Stepping-Stone Garden Passage -->
      <rect x="${n(ox + 25 * sc)}" y="${n(oy + 12 * sc)}" width="${n(2.7 * sc)}" height="${n(46 * sc)}" fill="${T.slabFill}" fill-opacity="0.65" class="fill-zone" stroke="${T.inkSoft}" stroke-width="0.55" />
      <!-- Rear 12' Yard: Semi-Covered Wet-Wash / Laundry Patio (Left-Rear 12' x 7') -->
      <rect x="${n(ox + 3 * sc)}" y="${n(oy + 5 * sc)}" width="${n(11.5 * sc)}" height="${n(7 * sc)}" fill="url(#pat-tile)" class="fill-zone" stroke="${T.inkMid}" stroke-width="0.9" />
    `;

    // 3. Rear Utilities (Septic Tank + Soak Pit in SW Corner, Clothesline, Rear Garden)
    svg += `
      <!-- Septic Tank (7' x 4') -->
      <rect x="${n(ox + 1.2 * sc)}" y="${n(oy + 1.0 * sc)}" width="${n(6.8 * sc)}" height="${n(3.5 * sc)}" fill="${T.septicFill}" class="fill-zone" stroke="${T.septicStroke}" stroke-width="1.15" stroke-dasharray="5 2" />
      <text x="${n(ox + 4.6 * sc)}" y="${n(oy + 2.6 * sc)}" text-anchor="middle" fill="${T.ink}" font-size="${n(Math.max(7.2, sc * 0.82))}" font-weight="700" class="cad-mono">SEPTIC</text>
      <text x="${n(ox + 4.6 * sc)}" y="${n(oy + 3.8 * sc)}" text-anchor="middle" fill="${T.inkMid}" font-size="${n(Math.max(6.5, sc * 0.7))}" class="cad-mono">7'×3.5'</text>

      <!-- Soak Pit (Dia 4') -->
      <circle cx="${n(ox + 11.2 * sc)}" cy="${n(oy + 2.7 * sc)}" r="${n(1.8 * sc)}" fill="${T.septicFill}" class="fill-zone" stroke="${T.septicStroke}" stroke-width="1.15" stroke-dasharray="4 2" />
      <text x="${n(ox + 11.2 * sc)}" y="${n(oy + 3.0 * sc)}" text-anchor="middle" fill="${T.ink}" font-size="${n(Math.max(6.8, sc * 0.74))}" font-weight="700" class="cad-mono">SOAK</text>

      <!-- Rear Tropical Trees / Planting Strip (NW Corner) -->
      ${C.furnTree(ox + 18.5 * sc, oy + 3.6 * sc, 2.6 * sc, T)}
      ${C.furnTree(ox + 24.0 * sc, oy + 4.2 * sc, 2.9 * sc, T, true)}
      <text x="${n(ox + 8.7 * sc)}" y="${n(oy + 8.8 * sc)}" text-anchor="middle" fill="${T.inkMid}" font-size="${n(Math.max(7.2, sc * 0.8))}" font-weight="700">LAUNDRY / WET PATIO</text>
    `;

    // 4. Front 28' Yard: Grass-Jointed Concrete Paver Driveway (Left 11.5'), Underground Water Tank, Stepped Entry Walk, Brick Planter & Frangipani Tree
    svg += `
      <!-- Left 28' Driveway (Grass-jointed concrete pavers matching photo!) -->
      <rect x="${n(ox + 2.5 * sc)}" y="${n(oy + 58 * sc)}" width="${n(11.5 * sc)}" height="${n(28 * sc)}" fill="url(#pat-pavers)" class="fill-zone" stroke="${T.inkMid}" stroke-width="0.9" />
      <!-- Guest Car / 2nd Parking Space Outline in 28' Front Driveway -->
      <rect x="${n(ox + 5.1 * sc)}" y="${n(oy + 64.5 * sc)}" width="${n(6.2 * sc)}" height="${n(15.0 * sc)}" rx="5" fill="none" stroke="${T.inkSoft}" stroke-width="0.95" stroke-dasharray="5 3" class="layer-furn" />
      <text x="${n(ox + 8.2 * sc)}" y="${n(oy + 72.5 * sc)}" text-anchor="middle" fill="${T.inkSoft}" font-size="${n(Math.max(7, sc * 0.78))}" font-weight="700" class="layer-furn">EXTRA CAR PARK</text>

      <!-- Underground Clean Water Storage Tank (6' x 5' x 6' deep — under Front-Right Lawn) -->
      <rect x="${n(ox + 20.8 * sc)}" y="${n(oy + 75.5 * sc)}" width="${n(5.6 * sc)}" height="${n(4.6 * sc)}" fill="${T.waterFill}" class="fill-zone" stroke="${T.waterStroke}" stroke-width="1.15" stroke-dasharray="5 2" />
      <text x="${n(ox + 23.6 * sc)}" y="${n(oy + 77.7 * sc)}" text-anchor="middle" fill="${T.waterStroke}" font-size="${n(Math.max(6.8, sc * 0.75))}" font-weight="700" class="cad-mono">U/G WATER</text>
      <text x="${n(ox + 23.6 * sc)}" y="${n(oy + 79.1 * sc)}" text-anchor="middle" fill="${T.waterStroke}" font-size="${n(Math.max(6.3, sc * 0.68))}" class="cad-mono">1,200 GAL</text>

      <!-- Pedestrian Entry Walkway & 5 Concrete Steps on LEFT of Entry Bay (sx = 15.0..20.5, aligned straight with Double Door D1!) -->
      <rect x="${n(ox + 15.5 * sc)}" y="${n(oy + 62.6 * sc)}" width="${n(4.6 * sc)}" height="${n(23.4 * sc)}" fill="${T.porchFill}" class="fill-zone" stroke="${T.inkMid}" stroke-width="0.8" />
      <rect x="${n(ox + 15.0 * sc)}" y="${n(oy + 58.0 * sc)}" width="${n(5.5 * sc)}" height="${n(4.6 * sc)}" fill="${T.porchFill}" class="fill-zone" stroke="${T.ink}" stroke-width="0.95" />
      <line x1="${n(ox + 15.0 * sc)}" y1="${n(oy + 59.15 * sc)}" x2="${n(ox + 20.5 * sc)}" y2="${n(oy + 59.15 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />
      <line x1="${n(ox + 15.0 * sc)}" y1="${n(oy + 60.30 * sc)}" x2="${n(ox + 20.5 * sc)}" y2="${n(oy + 60.30 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />
      <line x1="${n(ox + 15.0 * sc)}" y1="${n(oy + 61.45 * sc)}" x2="${n(ox + 20.5 * sc)}" y2="${n(oy + 61.45 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />

      <!-- Signature Red-Brick Planter Box Flush on FAR-RIGHT Edge (sx = 20.5..25.0, hiding 5C pedestal!) & Frangipani Tree -->
      <rect x="${n(ox + 20.5 * sc)}" y="${n(oy + 57.2 * sc)}" width="${n(4.5 * sc)}" height="${n(4.6 * sc)}" fill="url(#pat-brick)" class="fill-zone" stroke="${T.brickStroke}" stroke-width="1.15" />
      ${C.furnTree(ox + 23.2 * sc, oy + 59.8 * sc, 2.8 * sc, T, true)}
      ${C.furnTree(ox + 23.2 * sc, oy + 68.8 * sc, 2.3 * sc, T)}
    `;

    // 5. Storm Drainage Flow Line along Left 3'-0" Passage (West -> East Street Drain)
    const drainX = ox + 1.15 * sc;
    svg += `
      <line x1="${n(drainX)}" y1="${n(oy + 6 * sc)}" x2="${n(drainX)}" y2="${n(oy + 87.5 * sc)}" stroke="${T.waterStroke}" stroke-width="1.2" stroke-dasharray="7 3" />
      <polygon points="${n(drainX)},${n(oy + 88 * sc)} ${n(drainX - 3.5)},${n(oy + 81)} ${n(drainX - 3.5)},${n(oy + 88 * sc - 7)}" fill="none" />
      <polygon points="${n(drainX)},${n(oy + 87.5 * sc)} ${n(drainX - 3.5)},${n(oy + 87.5 * sc - 7)} ${n(drainX + 3.5)},${n(oy + 87.5 * sc - 7)}" fill="${T.waterStroke}" />
    `;

    // 6. House 46' x 22' Building Footprint & Standing-Seam Metal Hip Roof Plan
    svg += `
      <!-- 46' x 22' Structural Wall/Column Footprint -->
      <rect x="${n(hx)}" y="${n(hy)}" width="${n(hw)}" height="${n(hh)}" fill="${T.cardBg}" stroke="${T.wallStroke}" stroke-width="2.3" />

      <!-- Standing-Seam Metal Hip Roof Projection (25'-0" x 51'-0": 1'-6" side eaves, 2'-6" front/rear eaves) -->
      <rect x="${n(rx)}" y="${n(ry)}" width="${n(rw)}" height="${n(rh)}" fill="${T.roofMid}" fill-opacity="0.16" class="fill-soft" stroke="${T.accent}" stroke-width="1.35" stroke-dasharray="8 3" />

      <!-- Hip Roof Valley/Hip Lines & 26'-0" Central Ridge -->
      <line x1="${n(rx)}" y1="${n(ry)}" x2="${n(ridgeX)}" y2="${n(ridgeY1)}" stroke="${T.ink}" stroke-width="1.25" />
      <line x1="${n(rx + rw)}" y1="${n(ry)}" x2="${n(ridgeX)}" y2="${n(ridgeY1)}" stroke="${T.ink}" stroke-width="1.25" />
      <line x1="${n(rx)}" y1="${n(ry + rh)}" x2="${n(ridgeX)}" y2="${n(ridgeY2)}" stroke="${T.ink}" stroke-width="1.25" />
      <line x1="${n(rx + rw)}" y1="${n(ry + rh)}" x2="${n(ridgeX)}" y2="${n(ridgeY2)}" stroke="${T.ink}" stroke-width="1.25" />
      <line x1="${n(ridgeX)}" y1="${n(ridgeY1)}" x2="${n(ridgeX)}" y2="${n(ridgeY2)}" stroke="${T.ink}" stroke-width="2.0" />
    `;

    // Standing-seam roof rib lines for architectural richness
    for (let fy = 12; fy <= 58; fy += 2.5) {
      const syLine = oy + fy * sc;
      if (syLine > ridgeY1 && syLine < ridgeY2) {
        svg += `<line x1="${n(rx)}" y1="${n(syLine)}" x2="${n(rx + rw)}" y2="${n(syLine)}" stroke="${T.inkSoft}" stroke-width="0.45" stroke-opacity="0.45" />`;
      }
    }

    // Central Red-Brick Pier Marker at Front Facade Center
    svg += `<rect x="${n(hx + 10 * sc)}" y="${n(hy + 43.8 * sc)}" width="${n(2 * sc)}" height="${n(2.4 * sc)}" fill="url(#pat-brick)" stroke="${T.brickStroke}" stroke-width="1.1" />`;

    // Roof Slope Arrows & House Footprint Callout Badge
    const midHouseY = hy + hh * 0.47;
    svg += `
      <rect x="${n(hx + hw * 0.14)}" y="${n(midHouseY - 26)}" width="${n(hw * 0.72)}" height="54" rx="4" fill="${T.cardBg}" fill-opacity="0.93" stroke="${T.border}" stroke-width="1.1" />
      <text x="${n(hx + hw / 2)}" y="${n(midHouseY - 9)}" text-anchor="middle" fill="${T.ink}" font-size="${n(Math.max(9.5, sc * 1.05))}" font-weight="800">2-STORY RESIDENCE</text>
      <text x="${n(hx + hw / 2)}" y="${n(midHouseY + 6)}" text-anchor="middle" fill="${T.accent}" font-size="${n(Math.max(8.8, sc * 0.95))}" font-weight="800" class="cad-mono">46'-0" × 22'-0" FOOTPRINT</text>
      <text x="${n(hx + hw / 2)}" y="${n(midHouseY + 20)}" text-anchor="middle" fill="${T.inkMid}" font-size="${n(Math.max(7.6, sc * 0.8))}" font-weight="600" class="cad-mono">22° HIP ROOF (RIDGE +28'-6")</text>
    `;

    // 7. Front Boundary Wall, 11' Sliding/Swing Timber Vehicle Gate & 4' Pedestrian Timber Gate
    const gateY = oy + lotH;
    svg += `
      <!-- Masonry Boundary Wall segments at Front -->
      <line x1="${n(ox)}" y1="${n(gateY)}" x2="${n(ox + 2.5 * sc)}" y2="${n(gateY)}" stroke="${T.wallStroke}" stroke-width="4.2" />
      <line x1="${n(ox + 14.0 * sc)}" y1="${n(gateY)}" x2="${n(ox + 15.8 * sc)}" y2="${n(gateY)}" stroke="${T.wallStroke}" stroke-width="4.2" />
      <line x1="${n(ox + 19.8 * sc)}" y1="${n(gateY)}" x2="${n(ox + 28.0 * sc)}" y2="${n(gateY)}" stroke="${T.wallStroke}" stroke-width="4.2" />
      <!-- 11'-6" Vehicle Gate (Timber & Black Steel) -->
      <rect x="${n(ox + 2.5 * sc)}" y="${n(gateY - 2.5)}" width="${n(11.5 * sc)}" height="5" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="1.1" />
      <!-- 4'-0" Pedestrian Timber Entry Gate (Aligned w/ Steps & Double Door D1!) -->
      <rect x="${n(ox + 15.8 * sc)}" y="${n(gateY - 2.5)}" width="${n(4.0 * sc)}" height="5" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="1.1" />
    `;

    // 8. East Front Access Road (below sy = 86')
    const roadH = (opts.roadFt || 11) * sc;
    svg += `
      <rect x="${n(ox - 5 * sc)}" y="${n(gateY + 3)}" width="${n(lotW + 10 * sc)}" height="${n(roadH)}" fill="${T.slabFill}" fill-opacity="0.55" stroke="${T.borderSoft}" stroke-width="0.9" />
      <line x1="${n(ox - 5 * sc)}" y1="${n(gateY + 3 + roadH / 2)}" x2="${n(ox + lotW + 5 * sc)}" y2="${n(gateY + 3 + roadH / 2)}" stroke="${T.inkSoft}" stroke-width="1.2" stroke-dasharray="12 8" />
      <text x="${n(ox + lotW / 2)}" y="${n(gateY + 3 + roadH * 0.40)}" text-anchor="middle" fill="${T.ink}" font-size="${n(Math.max(9.5, sc * 1.0))}" font-weight="800" letter-spacing="1.4">EXISTING EAST FRONT ROAD (EL ±0'-0")</text>
      <text x="${n(ox + 8.2 * sc)}" y="${n(gateY + 3 + roadH * 0.80)}" text-anchor="middle" fill="${T.accent}" font-size="${n(Math.max(8, sc * 0.82))}" font-weight="700">▲ 11'-6" VEHICLE GATE</text>
      <text x="${n(ox + 19.2 * sc)}" y="${n(gateY + 3 + roadH * 0.80)}" text-anchor="middle" fill="${T.accent}" font-size="${n(Math.max(8, sc * 0.82))}" font-weight="700">▲ 4'-0" ENTRY GATE</text>
    `;

    // 9. Complete Setback & Overall Plot Dimension Chains
    if (opts.dims !== false) {
      // Top Horizontal Chain: 3'-0" + 22'-0" + 3'-0" = 28'-0"
      svg += C.dimH(ox, hx, oy - 24, "3'-0\"", T, { extY: oy, offsetSmall: false, fontSize: 9.8 });
      svg += C.dimH(hx, hx + hw, oy - 24, "22'-0\" HOUSE", T, { extY: hy, bold: true, fontSize: 10.2 });
      svg += C.dimH(hx + hw, ox + lotW, oy - 24, "3'-0\"", T, { extY: oy, fontSize: 9.8 });
      svg += C.dimH(ox, ox + lotW, oy - 50, "28'-0\" PLOT WIDTH", T, { extY: oy, bold: true, fontSize: 11 });

      // Left Vertical Chain: 12'-0" BACK + 46'-0" HOUSE + 28'-0" FRONT = 86'-0" PLOT LENGTH
      svg += C.dimV(ox - 28, oy, hy, "12'-0\" BACK", T, { extX: ox });
      svg += C.dimV(ox - 28, hy, hy + hh, "46'-0\" HOUSE LENGTH", T, { extX: hx, bold: true });
      svg += C.dimV(ox - 28, hy + hh, oy + lotH, "28'-0\" FRONT YARD", T, { extX: ox });
      svg += C.dimV(ox - 58, oy, oy + lotH, "86'-0\" TOTAL PLOT DEPTH", T, { extX: ox, bold: true, fontSize: 11 });

      // Right Vertical Roof Eave Projection Chain: 51'-0" ROOF SPAN
      svg += C.dimV(ox + lotW + 26, ry, ry + rh, "51'-0\" TOTAL ROOF SPAN (2'-6\" F/B EAVES)", T, { extX: rx + rw, fontSize: 9.5 });
    }

    svg += `</g>`;
    return svg;
  }

  /* ==========================================================================
     SHEET A-01: FULL SITE & ROOF DRAINAGE PLAN
     ========================================================================== */
  function renderSheetA01(theme, layers) {
    const T = C.THEMES[theme] || C.THEMES.paper;
    const sc = 10.2;
    const ox = 205;
    const oy = 112;

    // Enlarged Side Setback & Eave Clearance Diagram on Right of Canvas (x=700..1360)
    const dx = 720;
    const dy = 108;
    const dSc = 20; // 28' * 20 = 560px wide cross-diagram!

    const setbackDiagram = `
      <g transform="translate(${dx}, ${dy})">
        <rect x="0" y="0" width="640" height="430" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
        <rect x="0" y="0" width="640" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="12" font-weight="800" letter-spacing="0.6">SITE WIDTH SETBACK &amp; ROOF EAVE CLEARANCE SECTION (28'-0" LOT)</text>

        <!-- Ground Line at y=340 -->
        <rect x="40" y="340" width="560" height="36" fill="url(#pat-earth)" stroke="${T.inkMid}" stroke-width="1" />
        <line x1="30" y1="340" x2="610" y2="340" stroke="${T.ink}" stroke-width="1.8" />

        <!-- Left & Right Property Boundary Walls (x=40 and x=600 -> 560px = 28' @ 20px/ft) -->
        <rect x="36" y="220" width="8" height="120" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.3" />
        <rect x="596" y="220" width="8" height="120" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.3" />
        <line x1="40" y1="62" x2="40" y2="385" stroke="${T.accent}" stroke-width="1.3" stroke-dasharray="8 3" />
        <line x1="600" y1="62" x2="600" y2="385" stroke="${T.accent}" stroke-width="1.3" stroke-dasharray="8 3" />
        <text x="46" y="76" fill="${T.accent}" font-size="9.5" font-weight="800" class="cad-mono">SOUTH PROPERTY LINE</text>
        <text x="594" y="76" text-anchor="end" fill="${T.accent}" font-size="9.5" font-weight="800" class="cad-mono">NORTH PROPERTY LINE</text>

        <!-- 3' Side Drains (60px each side: x=40..100 and x=540..600) -->
        <rect x="46" y="340" width="16" height="14" fill="${T.waterFill}" stroke="${T.waterStroke}" stroke-width="1.1" />
        <rect x="578" y="340" width="16" height="14" fill="${T.waterFill}" stroke="${T.waterStroke}" stroke-width="1.1" />

        <!-- 22' House Body (x=100..540 = 440px, Plinth +2'-6" = 30px, 2 stories w/ Salvaged Teak Upper Floor Band) -->
        <rect x="100" y="310" width="440" height="30" fill="url(#pat-concrete)" stroke="${T.wallStroke}" stroke-width="1.3" />
        <rect x="100" y="150" width="440" height="160" fill="${T.porchFill}" class="fill-zone" stroke="${T.wallStroke}" stroke-width="1.8" />
        <rect x="100" y="223" width="440" height="7" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.2" />

        <!-- Concentric 5'-0" Footings Centered on Grid A (x=110) & Grid C (x=530) -> x=60..160 & x=480..580 (1'-0" CLEAR OF LOT LINE!) -->
        <rect x="60" y="362" width="100" height="18" fill="url(#pat-concrete)" stroke="${T.footingStroke}" stroke-width="1.2" />
        <rect x="480" y="362" width="100" height="18" fill="url(#pat-concrete)" stroke="${T.footingStroke}" stroke-width="1.2" />
        <text x="110" y="395" text-anchor="middle" fill="${T.footingStroke}" font-size="8.8" font-weight="700" class="cad-mono">5'-0" FOOTING (1'-0" CLEAR)</text>
        <text x="530" y="395" text-anchor="middle" fill="${T.footingStroke}" font-size="8.8" font-weight="700" class="cad-mono">5'-0" FOOTING (1'-0" CLEAR)</text>

        <!-- 25'-0" Hip Roof with 1'-6" (30px) Side Eaves & Rain Gutters (x=70..570) -->
        <polygon points="70,150 320,88 570,150" fill="url(#grad-roof)" stroke="${T.wallStroke}" stroke-width="1.8" />
        <rect x="70" y="150" width="500" height="6" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1" />

        <!-- Dimension Callouts inside Diagram -->
        ${C.dimH(40, 70, 112, "1'-6\"", T, { extY: 150, fontSize: 8.8 })}
        ${C.dimH(70, 100, 132, "1'-6\" EAVE", T, { extY: 150, fontSize: 8.8 })}
        ${C.dimH(40, 100, 290, "3'-0\"", T, { extY: 340, bold: true, fontSize: 9.8 })}
        ${C.dimH(100, 540, 290, "22'-0\" BUILDING OUTER WALLS", T, { extY: 310, bold: true, fontSize: 10.5 })}
        ${C.dimH(540, 600, 290, "3'-0\"", T, { extY: 340, bold: true, fontSize: 9.8 })}
        ${C.dimH(40, 600, 415, "28'-0\" TOTAL PLOT WIDTH (ZERO NEIGHBOR DRIP / ZERO FOOTING ENCROACHMENT)", T, { bold: true, fontSize: 9.8 })}
      </g>
    `;

    // Microclimate, Sun-Path & Orientation Card + Compass + Scale Bar (y=565..1140)
    const climateAndLegend = `
      <g transform="translate(${dx}, 562)">
        <rect x="0" y="0" width="640" height="310" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
        <rect x="0" y="0" width="640" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="12" font-weight="800" letter-spacing="0.6">ORIENTATION, SUN-PATH &amp; SITE ENGINEERING NOTES</text>

        <!-- Compass Rose -->
        ${C.compassRose(115, 165, 54, T)}

        <!-- Architectural Site Engineering Bullet Notes -->
        <g transform="translate(230, 56)" fill="${T.ink}" font-size="10.8">
          <text x="0" y="0" font-weight="800" fill="${T.accent}">1. EAST FRONTAGE ADVANTAGE:</text>
          <text x="14" y="17" fill="${T.inkMid}">Gentle morning sun illuminates the twin front timber balconies,</text>
          <text x="14" y="33" fill="${T.inkMid}">frangipani garden &amp; Master Bedroom while shielding from harsh West sun.</text>

          <text x="0" y="60" font-weight="800" fill="${T.accent}">2. COOL NORTH DAYLIGHT WALL (RIGHT SIDE):</text>
          <text x="14" y="77" fill="${T.inkMid}">Living Room, Dining, Master Suite &amp; Shrine Lounge align along the</text>
          <text x="14" y="93" fill="${T.inkMid}">North 3'-0" garden setback for glare-free cross-ventilation all day.</text>

          <text x="0" y="120" font-weight="800" fill="${T.accent}">3. SOUTH THERMAL &amp; PLUMBING SPINE (LEFT SIDE):</text>
          <text x="14" y="137" fill="${T.inkMid}">Carport, Stairwell &amp; stacked Bathrooms buffer South solar gain and</text>
          <text x="14" y="153" fill="${T.inkMid}">consolidate all water/soil/storm lines in one straight 3'-0" service trench.</text>

          <text x="0" y="180" font-weight="800" fill="${T.accent}">4. DUAL-CAR CAPACITY (1 COVERED + 1 DRIVEWAY):</text>
          <text x="14" y="197" fill="${T.inkMid}">16'-6" integrated carport + 28'-0" grass-paver driveway parks 2 SUVs</text>
          <text x="14" y="213" fill="${T.inkMid}">easily inside the gate while keeping 58% of the plot open green/yard space.</text>
        </g>
      </g>

      <!-- Graphic Scale Bar & Drawing Title Banner -->
      <g transform="translate(${dx}, 905)">
        <rect x="0" y="0" width="640" height="190" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.2" />
        <text x="22" y="30" fill="${T.ink}" font-size="13" font-weight="800">SITE LEGEND &amp; SYMBOLS</text>

        <rect x="22" y="46" width="24" height="14" fill="url(#pat-pavers)" stroke="${T.inkMid}" stroke-width="0.8" />
        <text x="56" y="57" fill="${T.inkMid}" font-size="10.2" font-weight="600">Grass-Jointed Concrete Driveway Pavers (+0'-4" to +0'-6")</text>

        <rect x="22" y="70" width="24" height="14" fill="url(#pat-brick)" stroke="${T.brickStroke}" stroke-width="0.9" />
        <text x="56" y="81" fill="${T.inkMid}" font-size="10.2" font-weight="600">Exposed Terracotta Red-Brick Feature Pier &amp; Tree Planter</text>

        <rect x="22" y="94" width="24" height="14" fill="${T.roofMid}" fill-opacity="0.2" stroke="${T.accent}" stroke-width="1.2" stroke-dasharray="5 2" />
        <text x="56" y="105" fill="${T.inkMid}" font-size="10.2" font-weight="600">22° Standing-Seam Hip Roof Overhang (1'-6" Sides / 2'-6" Front &amp; Rear)</text>

        <line x1="22" y1="124" x2="46" y2="124" stroke="${T.waterStroke}" stroke-width="1.5" stroke-dasharray="6 3" />
        <text x="56" y="128" fill="${T.inkMid}" font-size="10.2" font-weight="600">Perimeter PVC Storm &amp; Roof Gutter Drain (Slope 1:100 to East Street)</text>

        <g transform="translate(22, 155)">
          ${C.scaleBar(0, 0, sc, T, [0, 5, 10, 20, 30])}
        </g>
      </g>
    `;

    const bodySvg = `
      <text x="205" y="52" fill="${T.ink}" font-size="15" font-weight="800" letter-spacing="0.6">SITE, SETBACK &amp; ROOF DRAINAGE PLAN (86'-0" × 28'-0" PLOT)</text>
      ${drawSitePlanGroup(ox, oy, sc, T, { dims: true, roadFt: 10 })}
      ${setbackDiagram}
      ${climateAndLegend}
    `;

    const sidebarSvg = `
      ${C.sidebarTable(
        "SITE & AREA SCHEDULE",
        ["PARAMETER", "DIMENSION", "AREA / %"],
        [
          ["Total Plot Size", "86'-0\" × 28'-0\"", "2,408 sq ft"],
          ["House Footprint", "46'-0\" × 22'-0\"", "1,012 sq ft"],
          ["Ground Coverage", "Max Envelope", "42.0%"],
          ["Open Yard Area", "Front/Back/Sides", "1,396 sq ft (58%)"],
          ["Ground Floor GFA", "Incl. Carport", "1,012 sq ft"],
          ["Upper Floor GFA", "Incl. Balconies", "1,012 sq ft"],
          ["Total Built GFA", "2 Stories Total", "2,024 sq ft"],
          ["Conditioned Area", "GF 770 + UF 880", "1,650 sq ft"]
        ],
        [8, 128, 228],
        0,
        T,
        21
      )}

      ${C.sidebarTable(
        "SETBACK & CLEARANCE VERIFICATION",
        ["BOUNDARY", "WALL SETBACK", "ROOF EAVE GAP"],
        [
          ["Front (East Road)", "28'-0\" Clear", "25'-6\" Clear"],
          ["Rear (West Yard)", "12'-0\" Clear", "9'-6\" Clear"],
          ["Left (South Side)", "3'-0\" Clear", "1'-6\" Clear"],
          ["Right (North Side)", "3'-0\" Clear", "1'-6\" Clear"],
          ["Footing Clearance", "1'-0\" Inside Line", "Zero Overhang"]
        ],
        [8, 126, 232],
        235,
        T,
        21
      )}

      ${C.sidebarTable(
        "SITE UTILITIES SCHEDULE",
        ["UTILITY", "SPECIFICATION", "LOCATION"],
        [
          ["U/G Water Tank", "6'×5'×6' (1,200 Gal)", "Front NE Yard"],
          ["Septic Tank", "7'-0\"×3'-6\"×6'-0\"", "Rear SW Corner"],
          ["Soak Pit", "Ø 4'-0\" × 7'-0\" Deep", "Rear West Yard"],
          ["Storm Drainage", "6\" uPVC + Grate", "Left 3' Passage"],
          ["Parking Capacity", "1 Carport + 1 Drive", "Left South Spine"]
        ],
        [8, 114, 236],
        405,
        T,
        21
      )}
    `;

    return C.renderSheetShell({
      sheetCode: "A-01",
      sheetTitle: "SITE & ROOF DRAINAGE PLAN",
      subtitle: "86'×28' Plot Setbacks (28' Front / 12' Back / 3' Sides), Driveway & Utilities",
      scaleLabel: "1\" = 10'-0\"",
      theme,
      layers,
      bodySvg,
      sidebarSvg
    });
  }

  /* ==========================================================================
     2. REUSABLE FOUNDATION & COLUMN GRID GROUP (46'-0" x 22'-0" + 3' Lot Edges)
     ========================================================================== */
  const COLUMNS = [
    // Grid 1 (Rear, by = 0.5') — Spliced 2-Story 8"x8" Salvaged Teak Posts
    { id: "A1", ax: 0.5, ay: 0.5, fType: "F1", fSize: 4.5, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    { id: "B1", ax: 11.0, ay: 0.5, fType: "F1", fSize: 4.5, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    { id: "C1", ax: 21.5, ay: 0.5, fType: "F1", fSize: 4.5, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    // Grid 2 (by = 13.0') — Spliced 2-Story 8"x8" Salvaged Teak Posts
    { id: "A2", ax: 0.5, ay: 13.0, fType: "F2", fSize: 5.0, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    { id: "B2", ax: 11.0, ay: 13.0, fType: "F2", fSize: 5.0, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    { id: "C2", ax: 21.5, ay: 13.0, fType: "F2", fSize: 5.0, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    // Grid 3 (by = 29.5') — Continuous 2-Story Teak at A3/C3, Spliced at B3
    { id: "A3", ax: 0.5, ay: 29.5, fType: "F2", fSize: 5.0, cType: "TP1 (8\"×8\" 2-Story Teak)", continuous: true },
    { id: "B3", ax: 11.0, ay: 29.5, fType: "F2", fSize: 5.0, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    { id: "C3", ax: 21.5, ay: 29.5, fType: "F2", fSize: 5.0, cType: "TP1 (8\"×8\" 2-Story Teak)", continuous: true },
    // Grid 4 (by = 40.0') — Continuous 2-Story Teak at A4/C4, Spliced at B4
    { id: "A4", ax: 0.5, ay: 40.0, fType: "F1", fSize: 4.5, cType: "TP1 (8\"×8\" 2-Story Teak)", continuous: true },
    { id: "B4", ax: 11.0, ay: 40.0, fType: "F2", fSize: 5.0, cType: "TP2 (8\"×8\" Spliced Teak)", continuous: false },
    { id: "C4", ax: 21.5, ay: 40.0, fType: "F2", fSize: 5.0, cType: "TP1 (8\"×8\" 2-Story Teak)", continuous: true },
    // Grid 5 (Front, by = 45.5' — Full 3x5 Symmetric Grid: Continuous Teak A5/C5 + Brick Pier B5)
    { id: "A5", ax: 0.5, ay: 45.5, fType: "F1", fSize: 4.5, cType: "TP1 (8\"×8\" 2-Story Teak)", continuous: true },
    { id: "B5", ax: 11.0, ay: 45.5, fType: "F3", fSize: 5.5, cType: "BP1 (Brick Pier + RC Core)", continuous: true },
    { id: "C5", ax: 21.5, ay: 45.5, fType: "F1", fSize: 4.5, cType: "TP1 (8\"×8\" 2-Story Teak)", continuous: true }
  ];

  function drawFoundationGroup(ox, oy, sc, T, opts = {}) {
    const hw = 22 * sc;
    const hh = 46 * sc;
    let svg = `<g id="foundation-plan-group">`;

    // 1. Dashed 3'-0" Side Property Boundary Lines (proving 1'-0" footing clearance!)
    const lotLeftX = ox - 3 * sc;
    const lotRightX = ox + 25 * sc;
    svg += `
      <line x1="${n(lotLeftX)}" y1="${n(oy - 18)}" x2="${n(lotLeftX)}" y2="${n(oy + hh + 22)}" stroke="${T.accent}" stroke-width="1.25" stroke-dasharray="9 4" />
      <line x1="${n(lotRightX)}" y1="${n(oy - 18)}" x2="${n(lotRightX)}" y2="${n(oy + hh + 22)}" stroke="${T.accent}" stroke-width="1.25" stroke-dasharray="9 4" />
      <g transform="translate(${n(lotLeftX - 6)}, ${n(oy + hh * 0.52)}) rotate(-90)">
        <text x="0" y="0" text-anchor="middle" fill="${T.accent}" font-size="${n(Math.max(7.5, sc * 0.48))}" font-weight="700" class="cad-mono">SOUTH PROPERTY LINE (3'-0" SETBACK)</text>
      </g>
      <g transform="translate(${n(lotRightX + 12)}, ${n(oy + hh * 0.52)}) rotate(-90)">
        <text x="0" y="0" text-anchor="middle" fill="${T.accent}" font-size="${n(Math.max(7.5, sc * 0.48))}" font-weight="700" class="cad-mono">NORTH PROPERTY LINE (3'-0" SETBACK)</text>
      </g>
    `;

    // 2. Outer 46' x 22' Building Envelope Faint Backdrop
    svg += `<rect x="${n(ox)}" y="${n(oy)}" width="${n(hw)}" height="${n(hh)}" fill="${T.slabFill}" fill-opacity="0.35" class="fill-soft" stroke="${T.borderSoft}" stroke-width="0.9" stroke-dasharray="4 3" />`;

    // 3. Structural Grid Axes (A, B, C & 1..5)
    svg += C.drawStructuralGrid(ox, oy, sc, T, {
      extTop: opts.compact ? 22 : 34,
      extBottom: opts.compact ? 22 : 34,
      extLeft: opts.compact ? 42 : 58,
      extRight: opts.compact ? 26 : 42,
      bubbleR: opts.compact ? 9.5 : 11.5,
      rightBubbles: !opts.compact
    });

    // 4. Isolated RC Pad Footings (F1: 4'6"x4'6", F2: 5'0"x5'0", F3: 5'6"x5'6")
    for (const col of COLUMNS) {
      const cx = ox + col.ax * sc;
      const cy = oy + col.ay * sc;
      const fw = col.fSize * sc;
      const fx = cx - fw / 2;
      const fy = cy - fw / 2;
      // Outer PCC 3" projection (3" each side = 0.5' wider)
      const pccW = (col.fSize + 0.5) * sc;
      svg += `
        <rect x="${n(cx - pccW / 2)}" y="${n(cy - pccW / 2)}" width="${n(pccW)}" height="${n(pccW)}" fill="none" stroke="${T.inkSoft}" stroke-width="0.7" stroke-dasharray="3 2" />
        <rect x="${n(fx)}" y="${n(fy)}" width="${n(fw)}" height="${n(fw)}" fill="url(#pat-concrete)" class="fill-zone" stroke="${T.footingStroke}" stroke-width="1.5" />
        <!-- Tapered slope diagonals -->
        <line x1="${n(fx)}" y1="${n(fy)}" x2="${n(cx - 0.5 * sc)}" y2="${n(cy - 0.5 * sc)}" stroke="${T.footingStroke}" stroke-width="0.6" stroke-opacity="0.55" />
        <line x1="${n(fx + fw)}" y1="${n(fy)}" x2="${n(cx + 0.5 * sc)}" y2="${n(cy - 0.5 * sc)}" stroke="${T.footingStroke}" stroke-width="0.6" stroke-opacity="0.55" />
        <line x1="${n(fx)}" y1="${n(fy + fw)}" x2="${n(cx - 0.5 * sc)}" y2="${n(cy + 0.5 * sc)}" stroke="${T.footingStroke}" stroke-width="0.6" stroke-opacity="0.55" />
        <line x1="${n(fx + fw)}" y1="${n(fy + fw)}" x2="${n(cx + 0.5 * sc)}" y2="${n(cy + 0.5 * sc)}" stroke="${T.footingStroke}" stroke-width="0.6" stroke-opacity="0.55" />
      `;
    }

    // 5. Continuous RC Plinth / Grade Tie Beams PB1 (9" x 15" = 0.75' wide)
    const bw = 0.75 * sc;
    const drawBeam = (x1Ft, y1Ft, x2Ft, y2Ft, tag, dashed = false) => {
      const x1 = ox + x1Ft * sc;
      const y1 = oy + y1Ft * sc;
      const x2 = ox + x2Ft * sc;
      const y2 = oy + y2Ft * sc;
      const isH = Math.abs(y2 - y1) < 0.1;
      const rx = isH ? Math.min(x1, x2) : x1 - bw / 2;
      const ry = isH ? y1 - bw / 2 : Math.min(y1, y2);
      const rw = isH ? Math.abs(x2 - x1) : bw;
      const rh = isH ? bw : Math.abs(y2 - y1);
      let b = `<rect x="${n(rx)}" y="${n(ry)}" width="${n(rw)}" height="${n(rh)}" fill="${T.cardBg}" fill-opacity="0.82" stroke="${T.beamStroke}" stroke-width="1.35" ${dashed ? 'stroke-dasharray="5 3"' : ""} />`;
      if (tag && !opts.compact) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        if (isH) {
          b += `<text x="${n(mx)}" y="${n(my - bw / 2 - 3)}" text-anchor="middle" fill="${T.beamStroke}" font-size="8.2" font-weight="700" class="cad-mono">${tag}</text>`;
        } else {
          b += `<g transform="translate(${n(mx - bw / 2 - 4)}, ${n(my)}) rotate(-90)"><text x="0" y="0" text-anchor="middle" fill="${T.beamStroke}" font-size="8.2" font-weight="700" class="cad-mono">${tag}</text></g>`;
        }
      }
      return b;
    };

    // Longitudinal Plinth Beams (Full Symmetric Grid A: 1->5, Grid B: 1->5, Grid C: 1->5)
    svg += drawBeam(0.5, 0.5, 0.5, 45.5, "PB1 (9\"×15\")");
    svg += drawBeam(11.0, 0.5, 11.0, 45.5, "PB1 (9\"×15\")");
    svg += drawBeam(21.5, 0.5, 21.5, 45.5, "PB1 (9\"×15\")");

    // Transverse Plinth Beams (Grids 1, 2, 3, 4, 5 across A-B-C, plus Bath tie at y=20.5)
    svg += drawBeam(0.5, 0.5, 21.5, 0.5, "PB1 (9\"×15\")");
    svg += drawBeam(0.5, 13.0, 21.5, 13.0, "PB1 (9\"×15\")");
    svg += drawBeam(0.5, 18.2, 11.0, 18.2, "PB2 (9\"×12\")");
    svg += drawBeam(0.5, 29.5, 21.5, 29.5, "PB1 (9\"×15\")");
    svg += drawBeam(0.5, 40.0, 21.5, 40.0, "PB1 (9\"×15\")");
    svg += drawBeam(0.5, 45.5, 11.0, 45.5, "PB2 CARPORT SILL", true);
    svg += drawBeam(11.0, 45.5, 21.5, 45.5, "PB1 (9\"×15\")");

    // 6. ALL 14 Salvaged 8"x8" Teak Columns on 14"x14" RC Pedestals + Central Red-Brick Pier B5 (ZERO RC Superstructure Columns!)
    for (const col of COLUMNS) {
      const cx = ox + col.ax * sc;
      const cy = oy + col.ay * sc;
      if (col.id === "B5") {
        // Central Structural RC-Core Red-Brick Feature Pier (2'-0" x 2'-4")
        svg += `<rect x="${n(cx - 1.0 * sc)}" y="${n(cy - 1.1 * sc)}" width="${n(2.0 * sc)}" height="${n(2.2 * sc)}" fill="url(#pat-brick)" stroke="${T.wallStroke}" stroke-width="1.5" />`;
        svg += `<rect x="${n(cx - 0.5 * sc)}" y="${n(cy - 0.5 * sc)}" width="${n(1.0 * sc)}" height="${n(1.0 * sc)}" fill="${T.wallStroke}" />`;
      } else {
        // 14"x14" RC Pedestal Curb + 3/8" Matte-Black Steel U-Shoe + Warm Brown 8"x8" Salvaged Teak Post!
        svg += `<rect x="${n(cx - 0.58 * sc)}" y="${n(cy - 0.58 * sc)}" width="${n(1.16 * sc)}" height="${n(1.16 * sc)}" fill="${T.porchFill}" stroke="${T.wallStroke}" stroke-width="1.15" />`;
        svg += `<rect x="${n(cx - 0.43 * sc)}" y="${n(cy - 0.43 * sc)}" width="${n(0.86 * sc)}" height="${n(0.86 * sc)}" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="1.35" />`;
        if (col.continuous) {
          // Inner cross-grain mark distinguishing 2-story continuous (တိုင်ရှည်) 8"x8" posts
          svg += `<line x1="${n(cx - 0.43 * sc)}" y1="${n(cy - 0.43 * sc)}" x2="${n(cx + 0.43 * sc)}" y2="${n(cy + 0.43 * sc)}" stroke="${T.timberStroke}" stroke-width="0.75" />`;
        }
      }

      // Column & Footing Tag Label
      const labelFont = opts.compact ? 7.2 : 8.6;
      svg += `
        <rect x="${n(cx + 0.55 * sc)}" y="${n(cy - 1.95 * sc)}" width="${opts.compact ? 32 : 42}" height="${opts.compact ? 11 : 13}" rx="2" fill="${T.cardBg}" fill-opacity="0.92" stroke="${T.footingStroke}" stroke-width="0.7" />
        <text x="${n(cx + 0.55 * sc + (opts.compact ? 16 : 21))}" y="${n(cy - 1.95 * sc + (opts.compact ? 8.3 : 9.8))}" text-anchor="middle" fill="${T.ink}" font-size="${labelFont}" font-weight="800" class="cad-mono">${col.id}•${col.fType}</text>
      `;
    }

    // Slab Zone Callouts inside Foundation bays
    if (!opts.compact) {
      svg += `
        <text x="${n(ox + 5.75 * sc)}" y="${n(oy + 6.8 * sc)}" text-anchor="middle" fill="${T.inkSoft}" font-size="9" font-weight="700" class="cad-mono">4" RC SLAB ON GRADE (+2'-6")</text>
        <text x="${n(ox + 16.25 * sc)}" y="${n(oy + 6.8 * sc)}" text-anchor="middle" fill="${T.inkSoft}" font-size="9" font-weight="700" class="cad-mono">COMPACTED HARDCORE + DPM</text>
        <text x="${n(ox + 5.75 * sc)}" y="${n(oy + 35.0 * sc)}" text-anchor="middle" fill="${T.inkMid}" font-size="9.2" font-weight="700" class="cad-mono">CARPORT PAVER BED (+0'-6")</text>
        <text x="${n(ox + 16.5 * sc)}" y="${n(oy + 43.0 * sc)}" text-anchor="middle" fill="${T.inkMid}" font-size="8.8" font-weight="700" class="cad-mono">STEPPED PORCH (+2'-6")</text>
      `;
    }

    // 7. Grid & Outer Building Dimensions
    if (opts.dims !== false) {
      // Top Grid Spacing: 0'-6" | 10'-6" | 10'-6" | 0'-6" = 22'-0"
      svg += C.dimH(ox + 0.5 * sc, ox + 11.0 * sc, oy - 62, "10'-6\" C/C", T, { bold: true });
      svg += C.dimH(ox + 11.0 * sc, ox + 21.5 * sc, oy - 62, "10'-6\" C/C", T, { bold: true });
      svg += C.dimH(ox, ox + hw, oy - 86, "22'-0\" OUTER BUILDING WIDTH", T, { extY: oy, bold: true, fontSize: 11 });
      svg += C.dimH(lotLeftX, ox, oy - 86, "3'-0\"", T, { fontSize: 9.5 });
      svg += C.dimH(ox + hw, lotRightX, oy - 86, "3'-0\"", T, { fontSize: 9.5 });

      // Left Grid Spacing: 12'-6" | 16'-6" | 10'-6" | 5'-6" (+ 0'-6" + 0'-6" = 46'-0")
      const dx1 = ox - 92;
      svg += C.dimV(dx1, oy + 0.5 * sc, oy + 13.0 * sc, "12'-6\"", T);
      svg += C.dimV(dx1, oy + 13.0 * sc, oy + 29.5 * sc, "16'-6\"", T);
      svg += C.dimV(dx1, oy + 29.5 * sc, oy + 40.0 * sc, "10'-6\"", T);
      svg += C.dimV(dx1, oy + 40.0 * sc, oy + 45.5 * sc, "5'-6\"", T);
      svg += C.dimV(ox - 122, oy, oy + hh, "46'-0\" TOTAL FOOTPRINT LENGTH", T, { extX: ox, bold: true, fontSize: 11 });
    }

    svg += `</g>`;
    return svg;
  }

  /* ==========================================================================
     ENLARGED TYPICAL FOOTING & PLINTH SECTION DETAIL (-5'-0" to +2'-6")
     ========================================================================== */
  function drawFootingSectionDetail(dx, dy, T) {
    // Draws a 560 x 475 technical RC section detail box
    return `
      <g transform="translate(${n(dx)}, ${n(dy)})">
        <rect x="0" y="0" width="565" height="485" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.35" />
        <rect x="0" y="0" width="565" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="10.6" font-weight="800" letter-spacing="0.3">DETAIL 1/S-01: RC FOOTING, PLINTH PEDESTAL &amp; 8"×8" TEAK POST BASE (F2: 5'-0"×5'-0")</text>

        <!-- Vertical coordinates inside detail:
             +2'-8" Pedestal   -> y = 104
             +2'-6" FFL       -> y = 112
             ±0'-0" Site Grade -> y = 192  (32 px/ft vertical scale! 2.5' = 80px)
             -3'-6" Top of Pad -> y = 304
             -5'-0" Bot of Pad -> y = 352  (1'-6" = 18" footing depth = 48px)
             -5'-3" PCC Lean   -> y = 362  (3" PCC = 10px)
        -->
        <!-- Natural Soil / Subgrade Hatch below ±0'-0" (y=192) -->
        <rect x="130" y="192" width="380" height="190" fill="url(#pat-earth)" stroke="none" />
        <line x1="120" y1="192" x2="515" y2="192" stroke="${T.ink}" stroke-width="1.8" />

        <!-- Excavation Pit Lines -->
        <polyline points="178,192 178,364 412,364 412,192" fill="${T.sheetBg}" fill-opacity="0.55" stroke="${T.inkSoft}" stroke-width="1" stroke-dasharray="5 3" />

        <!-- 3" Lean Concrete PCC (1:3:6) Bed -->
        <rect x="183" y="352" width="224" height="12" fill="${T.porchFill}" stroke="${T.ink}" stroke-width="1.1" />

        <!-- 5'-0" x 5'-0" x 18" Tapered/Pad RC Footing (200px wide = 5.0' @ 40px/ft H) -->
        <polygon points="195,352 395,352 395,326 322,304 268,304 195,326" fill="url(#pat-concrete)" stroke="${T.footingStroke}" stroke-width="1.7" />

        <!-- 14" x 14" RC Pedestal Neck terminating at EL +2'-8" (2" damp curb above +2'-6" FFL!) -->
        <rect x="272" y="104" width="46" height="200" fill="url(#pat-concrete)" stroke="${T.footingStroke}" stroke-width="1.6" />

        <!-- 9" x 15" RC Plinth Beam PB1 (at +1'-3" to +2'-6" / under slab & brick GF wall) -->
        <rect x="277" y="124" width="36" height="44" fill="url(#pat-concrete)" stroke="${T.beamStroke}" stroke-width="1.8" />

        <!-- Right Side of Column: Compacted Sand Fill + 6" Stone Hardcore + DPM + 4" RC Ground Slab (+2'-6" FFL) -->
        <rect x="318" y="142" width="187" height="50" fill="${T.porchFill}" stroke="${T.inkSoft}" stroke-width="0.8" />
        <rect x="318" y="125" width="187" height="17" fill="${T.slabFill}" stroke="${T.inkMid}" stroke-width="0.9" />
        <rect x="318" y="112" width="187" height="13" fill="url(#pat-concrete)" stroke="${T.wallStroke}" stroke-width="1.5" />

        <!-- 3/8" Matte-Black Steel U-Shoe Anchor + 8"x8" Salvaged Teak Column rising from +2'-8" Pedestal! -->
        <rect x="276" y="92" width="38" height="12" fill="${T.roofDark}" stroke="${T.border}" stroke-width="1.1" />
        <circle cx="285" cy="98" r="2.0" fill="${T.sheetBg}" />
        <circle cx="305" cy="98" r="2.0" fill="${T.sheetBg}" />
        <rect x="280" y="46" width="30" height="46" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.5" />

        <!-- Steel Rebar Cage (Bottom Mesh #4 @ 6" c/c + Pedestal Dowels + Anchor Bolts at +2'-8") -->
        <line x1="204" y1="344" x2="386" y2="344" stroke="${T.rebar}" stroke-width="2.1" />
        <polyline points="265,344 282,344 282,108" fill="none" stroke="${T.rebar}" stroke-width="1.8" />
        <polyline points="325,344 308,344 308,108" fill="none" stroke="${T.rebar}" stroke-width="1.8" />
        <!-- Rebar dots along bottom mat -->
        ${[212, 228, 244, 260, 276, 295, 314, 330, 346, 362, 378].map(rx => `<circle cx="${rx}" cy="341" r="2.2" fill="${T.rebar}" />`).join("")}
        <!-- Pedestal ties/stirrups -->
        ${[118, 145, 175, 205, 235, 265, 292].map(ry => `<line x1="281" y1="${ry}" x2="309" y2="${ry}" stroke="${T.rebar}" stroke-width="1.2" />`).join("")}

        <!-- Level Benchmarks on Left -->
        ${C.elevDatum(136, 112, "+2'-6\"", "GROUND FFL", T, { side: "left", lineToX: 272, accent: true })}
        ${C.elevDatum(136, 192, "±0'-0\"", "SITE GRADE", T, { side: "left", lineToX: 180 })}
        ${C.elevDatum(136, 352, "-5'-0\"", "EXCAV. DEPTH", T, { side: "left", lineToX: 195, accent: true })}

        <!-- Technical Callout Leaders on Right -->
        <g fill="${T.ink}" font-size="9.3" font-weight="600">
          <text x="322" y="64" font-weight="800" fill="${T.accent}">8"×8" SALVAGED TEAK COLUMN (ALL 14 GRIDS)</text>
          <text x="322" y="80" fill="${T.inkMid}">3/8" Steel U-Shoe on +2'-8" RC Damp Curb</text>
          <text x="395" y="105" font-weight="700">4" RC GROUND SLAB + DPM</text>
          <text x="395" y="137" fill="${T.inkMid}">6" Compacted Stone Hardcore</text>
          <text x="395" y="168" fill="${T.inkMid}">Compacted Sand Fill (Layers)</text>
          <text x="418" y="255" font-weight="700" fill="${T.beamStroke}">PB1: 9"×15" RC PLINTH BEAM</text>
          <text x="418" y="270" fill="${T.inkMid}">Carries GF 9" Brick Walls Directly</text>
          <text x="418" y="318" font-weight="700" fill="${T.rebar}">#4 @ 6" C/C BOTH WAYS MESH</text>
          <text x="418" y="333" fill="${T.inkMid}">3" Clear Concrete Cover</text>
          <text x="418" y="362" fill="${T.inkMid}">3" Lean PCC (1:3:6) Leveling</text>
        </g>

        <!-- Footing Width Dimension -->
        ${C.dimH(195, 395, 396, "5'-0\" × 5'-0\" RC PAD FOOTING (18\" DEPTH)", T, { extY: 355, bold: true })}
        ${C.dimV(158, 192, 352, "5'-0\" DEPTH", T, { extX: 185, bold: true })}
        ${C.dimV(158, 112, 192, "2'-6\" PLINTH", T, { extX: 275 })}

        <!-- Bottom Engineering Notes Strip -->
        <rect x="14" y="422" width="537" height="50" rx="4" fill="${T.panelBg}" stroke="${T.borderSoft}" stroke-width="0.8" />
        <text x="24" y="440" fill="${T.ink}" font-size="9.5" font-weight="700">STRUCTURAL DESIGN BASIS:</text>
        <text x="24" y="454" fill="${T.inkMid}" font-size="9" class="cad-mono">• Concrete: f'c = 3,000 psi (M20/M25) | Reinforcing Steel: Grade 60 (fy = 60,000 psi)</text>
        <text x="24" y="467" fill="${T.inkMid}" font-size="9" class="cad-mono">• Assumed Safe Soil Bearing Capacity ≥ 1.5 Tons/sq.ft at -5'-0" below NGL (Verify on site)</text>
      </g>
    `;
  }

  /* ==========================================================================
     CARPORT TIMBER POST ON CONCRETE PEDESTAL DETAIL (2/S-01)
     ========================================================================== */
  function drawPedestalDetail(dx, dy, T) {
    return `
      <g transform="translate(${n(dx)}, ${n(dy)})">
        <rect x="0" y="0" width="565" height="260" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.35" />
        <rect x="0" y="0" width="565" height="30" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="20" fill="${T.ink}" font-size="10.4" font-weight="800" letter-spacing="0.4">DETAIL 2/S-01: SALVAGED 8"×8" TEAK POST &amp; RC PEDESTAL BASE (TP-01..03 — MATCHES PHOTO)</text>

        <!-- Carport Paver Grade at y=195 (+0'-6") -->
        <rect x="45" y="195" width="210" height="35" fill="url(#pat-earth)" />
        <rect x="45" y="185" width="210" height="10" fill="url(#pat-pavers)" stroke="${T.inkMid}" stroke-width="0.9" />
        <!-- 14" x 14" Exposed Architectural Concrete Pedestal (+0'-6" to +2'-0") -->
        <rect x="122" y="138" width="56" height="92" fill="url(#pat-concrete)" stroke="${T.footingStroke}" stroke-width="1.5" />
        <!-- Black Powder-Coated Steel Base Collar / U-Shoe (seen in photo!) -->
        <rect x="129" y="122" width="42" height="16" fill="${T.roofDark}" stroke="${T.border}" stroke-width="1.2" />
        <circle cx="139" cy="130" r="2.2" fill="${T.sheetBg}" />
        <circle cx="161" cy="130" r="2.2" fill="${T.sheetBg}" />
        <!-- 8" x 8" Solid Salvaged Antique Teak Post rising to Twin Girder -->
        <rect x="134" y="45" width="32" height="77" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.5" />

        <!-- Notes on Right of Detail -->
        <g transform="translate(274, 60)" fill="${T.ink}" font-size="9.8">
          <text x="0" y="0" font-weight="800" fill="${T.accent}">SALVAGED 8"×8" TEAK POST PROTECTION:</text>
          <text x="0" y="18" fill="${T.inkMid}">• Real salvaged 8"×8" antique teak post (cut 10'-6" from</text>
          <text x="10" y="33" fill="${T.inkMid}">15'–20' yard stock) kept 1'-6" above wet driveway splash.</text>
          <text x="0" y="53" fill="${T.inkMid}">• 3/8" matte-black structural steel U-shoe (8" clear pocket</text>
          <text x="10" y="68" fill="${T.inkMid}">w/ 1/4" EPDM damp pad) bolted into 14"×14" RC pedestal.</text>
          <text x="0" y="88" fill="${T.inkMid}">• Top clamped by salvaged Twin Sandwich Girders (ကပ်ကြေးရက်မ)</text>
          <text x="10" y="103" fill="${T.inkMid}">&amp; exposed joists—matching both your donor &amp; modern house!</text>
          <text x="0" y="132" font-weight="700" fill="${T.footingStroke}" class="cad-mono">8"×8" TEAK POST (18 SOUND PCS) | PEDESTAL: EL +2'-0"</text>
        </g>
      </g>
    `;
  }

  /* ==========================================================================
     SHEET S-01: FULL FOUNDATION & COLUMN GRID PLAN
     ========================================================================== */
  function renderSheetS01(theme, layers) {
    const T = C.THEMES[theme] || C.THEMES.paper;
    const sc = 18.2; // 46' * 18.2 = 837px tall, 22' * 18.2 = 400px wide
    const ox = 250;
    const oy = 188;

    const bodySvg = `
      <text x="120" y="54" fill="${T.ink}" font-size="15" font-weight="800" letter-spacing="0.6">FOUNDATION, FOOTING &amp; PLINTH BEAM PLAN (46'-0" × 22'-0")</text>
      <text x="120" y="73" fill="${T.inkMid}" font-size="10.8" font-weight="600">All concentric pad footings kept ≥ 1'-0" clear inside the 3'-0" side property boundaries (Zero Neighbor Encroachment)</text>
      ${drawFoundationGroup(ox, oy, sc, T, { dims: true })}
      ${drawFootingSectionDetail(815, 86, T)}
      ${drawPedestalDetail(815, 594, T)}
      <g transform="translate(815, 878)">
        <rect x="0" y="0" width="565" height="190" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.25" />
        ${C.compassRose(95, 95, 44, T)}
        <g transform="translate(215, 34)">
          <text x="0" y="0" fill="${T.ink}" font-size="11.2" font-weight="800">100% SALVAGED 8"×8" TEAK SUPERSTRUCTURE:</text>
          <text x="0" y="18" fill="${T.inkMid}" font-size="9.6">ALL 14 column grids (A1–C5) use your salvaged 8"×8"</text>
          <text x="0" y="33" fill="${T.inkMid}" font-size="9.6">antique teak posts on RC pedestals (ZERO RC columns!):</text>
          <text x="0" y="48" fill="${T.inkMid}" font-size="9.6">• 6 long posts (TP-01..06) run 2 stories continuously.</text>
          <text x="0" y="63" fill="${T.inkMid}" font-size="9.6">• 8 GF + 8 UF posts join via steel H-splices @ +13'-0".</text>
          <g transform="translate(0, 92)">
            ${C.scaleBar(0, 0, sc * 0.75, T, [0, 5, 10, 15])}
          </g>
        </g>
      </g>
    `;

    const sidebarSvg = `
      ${C.sidebarTable(
        "RC PAD FOOTING SCHEDULE (15 TOTAL @ -5'-0\")",
        ["MARK", "SIZE (L×W×D)", "REBAR MESH (BOT)"],
        [
          ["F1 (×6)", "4'-6\" × 4'-6\" × 15\"", "#4 @ 6\" c/c E.W."],
          ["F2 (×8)", "5'-0\" × 5'-0\" × 18\"", "#4 @ 5.5\" c/c E.W."],
          ["F3 (×1)", "5'-6\" × 5'-6\" × 18\"", "#5 @ 6\" c/c E.W."]
        ],
        [8, 92, 218],
        0,
        T,
        22
      )}

      ${C.sidebarTable(
        "SALVAGED TEAK COLUMN & PIER SCHEDULE",
        ["MARK", "GRID LOCATIONS", "SPECIFICATION"],
        [
          ["TP1 (×6)", "A5,C5,A4,C4,A3,C3", "8\"×8\" Teak (2-Story Cont.)"],
          ["TP2-G (×8)", "A1..C1,A2..C2,B3,B4", "8\"×8\" Teak GF (TP-07..14)"],
          ["TP2-U (×8)", "A1..C1,A2..C2,B3,B4", "8\"×8\" Teak UF (TP-15..18)"],
          ["BP1 (×1)", "B5 (Front Spine)", "24\"×30\" Brick + 12\" RC Core"],
          ["PED (×14)", "All A1–C5 Bases", "14\"×14\" RC + 3/8\" U-Shoe"]
        ],
        [8, 76, 198],
        132,
        T,
        22
      )}

      ${C.sidebarTable(
        "PLINTH & FULL-HOUSE TEAK FLOOR SCHEDULE",
        ["MARK", "SIZE", "SPECIFICATION"],
        [
          ["PB1", "9\" × 15\" RC", "3-#5 Top / 3-#5 Bot"],
          ["PB2", "9\" × 12\" RC", "2-#5 Top / 2-#5 Bot"],
          ["TG1", "2×(2.5\"×8\" Teak)", "Full-House Twin Girders"],
          ["FJ1", "2\"×5\" Teak @ 16\"", "Full-House Salvaged Joists"]
        ],
        [8, 108, 206],
        304,
        T,
        20
      )}

      <g transform="translate(0, 434)">
        <rect x="0" y="0" width="326" height="190" rx="4" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="0.9" />
        <text x="12" y="22" fill="${T.accent}" font-size="10.2" font-weight="800">CONSTRUCTION CHECKLIST (FOUNDATION):</text>
        <text x="12" y="42" fill="${T.inkMid}" font-size="9.3">1. Verify 28'-0" × 86'-0" pegs &amp; 3'-0" side setbacks.</text>
        <text x="12" y="60" fill="${T.inkMid}" font-size="9.3">2. Apply anti-termite soil treatment below PCC &amp; slab.</text>
        <text x="12" y="78" fill="${T.inkMid}" font-size="9.3">3. Provide 1,000-gauge polythene DPM under +2'-6" slab.</text>
        <text x="12" y="96" fill="${T.inkMid}" font-size="9.3">4. Cast 6" PVC sleeves in PB1 along Left (Grid A) for</text>
        <text x="22" y="111" fill="${T.inkMid}" font-size="9.3">bathroom soil &amp; kitchen waste lines before slab pour.</text>
        <text x="12" y="131" fill="${T.inkMid}" font-size="9.3">5. Slope Carport paver bed (+0'-6" to +0'-4") toward</text>
        <text x="22" y="146" fill="${T.inkMid}" font-size="9.3">front driveway trench drain.</text>
      </g>
    `;

    return C.renderSheetShell({
      sheetCode: "S-01",
      sheetTitle: "FOUNDATION & COLUMN GRID PLAN",
      subtitle: "3×5 Structural Grid (A–C / 1–5), Pad Footings F1–F3, Plinth Beams & Details",
      scaleLabel: "3/16\" = 1'-0\"",
      theme,
      layers,
      bodySvg,
      sidebarSvg
    });
  }

  /* ==========================================================================
     3. REUSABLE GROUND FLOOR PLAN GROUP (46'-0" x 22'-0", EL +2'-6" / +0'-6")
     ========================================================================== */
  function drawGroundFloorGroup(ox, oy, sc, T, opts = {}) {
    const hw = 22 * sc;
    const hh = 46 * sc;
    const wExt = 0.75 * sc; // 9" exterior structural masonry walls
    const wInt = 0.42 * sc; // 5" interior brick partitions

    let svg = `<g id="ground-floor-group">`;

    // 1. Structural Grid Axes behind Floor Plan
    svg += C.drawStructuralGrid(ox, oy, sc, T, {
      extTop: opts.compact ? 58 : 74,
      extBottom: opts.compact ? 64 : 80,
      extLeft: opts.compact ? 42 : 58,
      extRight: opts.compact ? 26 : 42,
      bubbleR: opts.compact ? 9.5 : 11.5,
      rightBubbles: !opts.compact
    });

    // 2. Context Exterior Strips: Rear Laundry Patio (top 4') & Front Entry Steps + Planter (bottom 4.5')
    svg += `
      <!-- Rear Covered Laundry Apron Slice (by = -4..0, bx = 0..11) -->
      <rect x="${n(ox)}" y="${n(oy - 3.8 * sc)}" width="${n(11 * sc)}" height="${n(3.8 * sc)}" fill="url(#pat-tile)" class="fill-zone" stroke="${T.inkMid}" stroke-width="0.9" />
      <!-- Rear 4 Steps down from Kitchen (+2'-6" -> +0'-6") aligned directly with Door D3 (bx = 6.95..9.85) -->
      <rect x="${n(ox + 6.75 * sc)}" y="${n(oy - 2.6 * sc)}" width="${n(3.3 * sc)}" height="${n(2.6 * sc)}" fill="${T.porchFill}" stroke="${T.ink}" stroke-width="0.9" />
      <line x1="${n(ox + 6.75 * sc)}" y1="${n(oy - 1.95 * sc)}" x2="${n(ox + 10.05 * sc)}" y2="${n(oy - 1.95 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />
      <line x1="${n(ox + 6.75 * sc)}" y1="${n(oy - 1.30 * sc)}" x2="${n(ox + 10.05 * sc)}" y2="${n(oy - 1.30 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />
      <line x1="${n(ox + 6.75 * sc)}" y1="${n(oy - 0.65 * sc)}" x2="${n(ox + 10.05 * sc)}" y2="${n(oy - 0.65 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />

      <!-- Front Entry 5 Concrete Risers on LEFT next to Brick Pier B5 (by = 46..49.6, bx = 12.0..17.5 = 5'-6" clear!) -->
      <rect x="${n(ox + 12.0 * sc)}" y="${n(oy + 46 * sc)}" width="${n(5.5 * sc)}" height="${n(3.6 * sc)}" fill="${T.porchFill}" class="fill-zone" stroke="${T.ink}" stroke-width="1.05" />
      ${[0.9, 1.8, 2.7].map(dy => `<line x1="${n(ox + 12.0 * sc)}" y1="${n(oy + (46 + dy) * sc)}" x2="${n(ox + 17.5 * sc)}" y2="${n(oy + (46 + dy) * sc)}" stroke="${T.inkMid}" stroke-width="0.75" />`).join("")}

      <!-- Front Red-Brick Planter Box Flush on FAR-RIGHT Edge (bx = 17.5..22.0, by = 45.1..49.6, concealing 5C pedestal!) & Frangipani Tree -->
      <rect x="${n(ox + 17.5 * sc)}" y="${n(oy + 45.1 * sc)}" width="${n(4.5 * sc)}" height="${n(4.5 * sc)}" fill="url(#pat-brick)" class="fill-zone" stroke="${T.brickStroke}" stroke-width="1.2" />
      ${C.furnTree(ox + 20.1 * sc, oy + 47.4 * sc, 2.35 * sc, T, true)}
      <!-- North 3'-0" Side Garden Gate cleanly outside house in right setback (bx = 22.05..24.75) -->
      <rect x="${n(ox + 22.05 * sc)}" y="${n(oy + 45.35 * sc)}" width="${n(2.65 * sc)}" height="${n(0.32 * sc)}" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="0.95" />
    `;

    // 3. Floor Finish Zones inside 46' x 22' Footprint
    svg += `
      <!-- Carport (bx = 0..11, by = 29.5..46.0, EL +0'-6") -->
      <rect x="${n(ox)}" y="${n(oy + 29.5 * sc)}" width="${n(11 * sc)}" height="${n(16.5 * sc)}" fill="url(#pat-pavers)" class="fill-zone" stroke="${T.inkMid}" stroke-width="1" />

      <!-- Covered Front Entry Porch (bx = 11..22, by = 40..46, EL +2'-6") -->
      <rect x="${n(ox + 11 * sc)}" y="${n(oy + 40 * sc)}" width="${n(11 * sc)}" height="${n(6 * sc)}" fill="${T.porchFill}" class="fill-zone" stroke="${T.ink}" stroke-width="1.1" />

      <!-- Enclosed Interior Main Floor Slab (Living, Dining, Central Hall: EL +2'-6") -->
      <rect x="${n(ox + 11 * sc)}" y="${n(oy + 13 * sc)}" width="${n(11 * sc)}" height="${n(27 * sc)}" fill="${T.cardBg}" class="fill-zone" />
      <rect x="${n(ox + 7.5 * sc)}" y="${n(oy + 13 * sc)}" width="${n(3.5 * sc)}" height="${n(16.5 * sc)}" fill="${T.cardBg}" class="fill-zone" />

      <!-- Kitchen Floor (bx = 0..10.5, by = 0..13) -->
      <rect x="${n(ox)}" y="${n(oy)}" width="${n(10.5 * sc)}" height="${n(13 * sc)}" fill="${T.porchFill}" class="fill-zone" />

      <!-- Ground Floor Bedroom 1 Salvaged Wide Teak Floor (bx = 10.5..22, by = 0..13) -->
      <rect x="${n(ox + 10.5 * sc)}" y="${n(oy)}" width="${n(11.5 * sc)}" height="${n(13 * sc)}" fill="${T.woodFloor}" class="fill-zone" />

      <!-- Common Bathroom 1 Ceramic Tile Floor (bx = 0..7.5, by = 13..18.2) -->
      <rect x="${n(ox)}" y="${n(oy + 13 * sc)}" width="${n(7.5 * sc)}" height="${n(5.2 * sc)}" fill="url(#pat-tile)" class="fill-zone" />
    `;

    // Dashed Overhead Balcony Projection Line across Carport & Entry Porch (by = 46, bx = 0..22)
    svg += `
      <line x1="${n(ox)}" y1="${n(oy + 46 * sc)}" x2="${n(ox + 22 * sc)}" y2="${n(oy + 46 * sc)}" stroke="${T.accent}" stroke-width="1.2" stroke-dasharray="6 3" />
    `;

    // 4. North-South U-Staircase (bx = 0.75..7.5, by = 18.4..29.1) leaving FULL 3'-6" Flat Central Hallway (bx = 7.5..11.0)!
    svg += C.drawStaircasePlan(ox, oy, sc, T, false);

    // 3 exterior steps inside Carport (+0'-6" to +2'-6") aligned 100% with Hallway Door D2 (bx = 7.75..10.45)
    svg += `
      <rect x="${n(ox + 7.65 * sc)}" y="${n(oy + 29.5 * sc)}" width="${n(2.85 * sc)}" height="${n(2.0 * sc)}" fill="${T.porchFill}" stroke="${T.ink}" stroke-width="0.95" />
      <line x1="${n(ox + 7.65 * sc)}" y1="${n(oy + 30.16 * sc)}" x2="${n(ox + 10.5 * sc)}" y2="${n(oy + 30.16 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />
      <line x1="${n(ox + 7.65 * sc)}" y1="${n(oy + 30.83 * sc)}" x2="${n(ox + 10.5 * sc)}" y2="${n(oy + 30.83 * sc)}" stroke="${T.inkMid}" stroke-width="0.7" />
    `;

    // 5. Furniture & Fixtures (Layer: layer-furn)
    svg += `<g class="layer-furn">`;
    // SUV in Carport (leaves by = 43.0..45.8 completely clear below front bumper for COVERED CARPORT label!)
    svg += C.furnSUVTop(ox + 2.5 * sc, oy + 30.4 * sc, 5.7 * sc, 11.8 * sc, T);

    // Living Room Furniture (bx = 11..22, by = 25..40): L-Sofa along North wall (by = 26.6..33.8), leaving by = 34.2..37.2 clear for label!
    svg += `
      <rect x="${n(ox + 12.6 * sc)}" y="${n(oy + 26.5 * sc)}" width="${n(7.8 * sc)}" height="${n(7.6 * sc)}" rx="3" fill="none" stroke="${T.inkSoft}" stroke-width="0.7" stroke-dasharray="3 2" />
      <rect x="${n(ox + 18.3 * sc)}" y="${n(oy + 26.7 * sc)}" width="${n(2.6 * sc)}" height="${n(7.2 * sc)}" rx="2.5" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="1.15" />
      <rect x="${n(ox + 15.0 * sc)}" y="${n(oy + 26.7 * sc)}" width="${n(3.3 * sc)}" height="${n(2.4 * sc)}" rx="2.5" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="1.15" />
      <line x1="${n(ox + 20.2 * sc)}" y1="${n(oy + 26.9 * sc)}" x2="${n(ox + 20.2 * sc)}" y2="${n(oy + 33.7 * sc)}" stroke="${T.furnStroke}" stroke-width="0.8" />
      <rect x="${n(ox + 14.9 * sc)}" y="${n(oy + 30.1 * sc)}" width="${n(2.1 * sc)}" height="${n(3.4 * sc)}" rx="2" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="1" />
      <rect x="${n(ox + 11.45 * sc)}" y="${n(oy + 29.8 * sc)}" width="${n(1.25 * sc)}" height="${n(4.6 * sc)}" rx="1.5" fill="${T.timberFill}" fill-opacity="0.45" stroke="${T.furnStroke}" stroke-width="1" />
    `;

    // Dining Room (bx = 11..22, by = 13..25): 6-Seater Dining Table + Chairs
    const dtX = ox + 14.3 * sc;
    const dtY = oy + 14.3 * sc;
    const dtW = 4.6 * sc;
    const dtH = 6.0 * sc;
    svg += `
      <rect x="${n(dtX)}" y="${n(dtY)}" width="${n(dtW)}" height="${n(dtH)}" rx="3" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="1.2" />
      ${[0.18, 0.62].map(f => `
        <rect x="${n(dtX - 0.95 * sc)}" y="${n(dtY + dtH * f)}" width="${n(0.85 * sc)}" height="${n(1.3 * sc)}" rx="2" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
        <rect x="${n(dtX + dtW + 0.1 * sc)}" y="${n(dtY + dtH * f)}" width="${n(0.85 * sc)}" height="${n(1.3 * sc)}" rx="2" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      `).join("")}
      <rect x="${n(dtX + dtW * 0.32)}" y="${n(dtY - 0.92 * sc)}" width="${n(1.6 * sc)}" height="${n(0.82 * sc)}" rx="2" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <rect x="${n(dtX + dtW * 0.32)}" y="${n(dtY + dtH + 0.1 * sc)}" width="${n(1.6 * sc)}" height="${n(0.82 * sc)}" rx="2" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
    `;

    // Kitchen Fixtures: L-Counter ends cleanly at bx = 6.10' (10" clear of Rear Door D3 at bx = 6.95..9.85!)
    svg += `
      <path d="M ${n(ox + 0.75 * sc)} ${n(oy + 0.75 * sc)} H ${n(ox + 6.10 * sc)} V ${n(oy + 2.65 * sc)} H ${n(ox + 2.65 * sc)} V ${n(oy + 9.8 * sc)} H ${n(ox + 0.75 * sc)} Z"
        fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="1.1" />
      <!-- Double Kitchen Sink under Rear Window (bx = 3.1..5.5) -->
      <rect x="${n(ox + 3.1 * sc)}" y="${n(oy + 1.0 * sc)}" width="${n(2.4 * sc)}" height="${n(1.3 * sc)}" rx="1.5" fill="${T.waterFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <line x1="${n(ox + 4.3 * sc)}" y1="${n(oy + 1.0 * sc)}" x2="${n(ox + 4.3 * sc)}" y2="${n(oy + 2.3 * sc)}" stroke="${T.furnStroke}" stroke-width="0.8" />
      <!-- 4-Burner Stove along Left Wall -->
      <rect x="${n(ox + 0.92 * sc)}" y="${n(oy + 4.5 * sc)}" width="${n(1.5 * sc)}" height="${n(2.3 * sc)}" rx="1.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.95" />
      <circle cx="${n(ox + 1.35 * sc)}" cy="${n(oy + 5.1 * sc)}" r="${n(0.22 * sc)}" fill="none" stroke="${T.accent}" stroke-width="1" />
      <circle cx="${n(ox + 2.02 * sc)}" cy="${n(oy + 5.1 * sc)}" r="${n(0.22 * sc)}" fill="none" stroke="${T.accent}" stroke-width="1" />
      <circle cx="${n(ox + 1.35 * sc)}" cy="${n(oy + 6.2 * sc)}" r="${n(0.22 * sc)}" fill="none" stroke="${T.accent}" stroke-width="1" />
      <circle cx="${n(ox + 2.02 * sc)}" cy="${n(oy + 6.2 * sc)}" r="${n(0.22 * sc)}" fill="none" stroke="${T.accent}" stroke-width="1" />
      <!-- Refrigerator (Bottom-Left of Kitchen) -->
      <rect x="${n(ox + 0.85 * sc)}" y="${n(oy + 10.15 * sc)}" width="${n(2.15 * sc)}" height="${n(2.15 * sc)}" rx="2" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="1.1" />
      <text x="${n(ox + 1.92 * sc)}" y="${n(oy + 11.45 * sc)}" text-anchor="middle" fill="${T.inkSoft}" font-size="7.5" font-weight="700" class="cad-mono">REF</text>
    `;

    // Common Bath 1 Fixtures (bx = 0.75..7.3, by = 13.2..18.0): Walk-in Shower on Left, WC & Vanity along Top Plumbing Wall!
    svg += `
      <!-- Left Glass Shower Zone (bx = 0.75..2.85, by = 13.25..17.95) -->
      <line x1="${n(ox + 2.85 * sc)}" y1="${n(oy + 13.25 * sc)}" x2="${n(ox + 2.85 * sc)}" y2="${n(oy + 17.95 * sc)}" stroke="${T.waterStroke}" stroke-width="1.2" stroke-dasharray="4 2" />
      <circle cx="${n(ox + 1.75 * sc)}" cy="${n(oy + 15.6 * sc)}" r="2.8" fill="none" stroke="${T.inkSoft}" stroke-width="0.9" />
      <!-- WC on Top Wall (bx = 3.2..4.6) -->
      <rect x="${n(ox + 3.25 * sc)}" y="${n(oy + 13.3 * sc)}" width="${n(1.35 * sc)}" height="${n(0.7 * sc)}" rx="1.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <ellipse cx="${n(ox + 3.92 * sc)}" cy="${n(oy + 14.55 * sc)}" rx="${n(0.52 * sc)}" ry="${n(0.68 * sc)}" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <!-- Vanity Basin on Top-Right Wall (bx = 5.05..7.1) -->
      <rect x="${n(ox + 5.05 * sc)}" y="${n(oy + 13.3 * sc)}" width="${n(2.05 * sc)}" height="${n(1.25 * sc)}" rx="1.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.95" />
      <ellipse cx="${n(ox + 6.08 * sc)}" cy="${n(oy + 13.92 * sc)}" rx="${n(0.58 * sc)}" ry="${n(0.38 * sc)}" fill="${T.waterFill}" stroke="${T.furnStroke}" stroke-width="0.8" />
    `;

    // Ground Floor Bedroom 1 Furniture (bx = 10.7..21.25, by = 0.75..12.8): Queen Bed on North wall (by = 2.3..7.4), leaving bottom-right clear for label!
    svg += C.furnBed(ox + 14.7 * sc, oy + 2.3 * sc, 6.4 * sc, 5.1 * sc, "right", false, T);
    svg += `
      <rect x="${n(ox + 19.7 * sc)}" y="${n(oy + 0.85 * sc)}" width="${n(1.35 * sc)}" height="${n(1.25 * sc)}" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <rect x="${n(ox + 19.7 * sc)}" y="${n(oy + 7.6 * sc)}" width="${n(1.35 * sc)}" height="${n(1.25 * sc)}" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <!-- Built-In Wardrobe (by = 0.85..6.8, 3'-4" clear above Bedroom 1 Door D2 swing!) -->
      <rect x="${n(ox + 10.82 * sc)}" y="${n(oy + 0.85 * sc)}" width="${n(1.8 * sc)}" height="${n(6.0 * sc)}" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="1" />
      <line x1="${n(ox + 10.82 * sc)}" y1="${n(oy + 0.85 * sc)}" x2="${n(ox + 12.62 * sc)}" y2="${n(oy + 6.85 * sc)}" stroke="${T.inkSoft}" stroke-width="0.6" />
    `;
    svg += `</g>`;

    // 6. Masonry Structural & Partition Walls (Heavy Cut Lines!)
    const drawWallH = (x1Ft, x2Ft, yFt, thick = wExt) =>
      `<rect x="${n(ox + x1Ft * sc)}" y="${n(oy + yFt * sc - thick / 2)}" width="${n((x2Ft - x1Ft) * sc)}" height="${n(thick)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.4" />`;
    const drawWallV = (xFt, y1Ft, y2Ft, thick = wExt) =>
      `<rect x="${n(ox + xFt * sc - thick / 2)}" y="${n(oy + y1Ft * sc)}" width="${n(thick)}" height="${n((y2Ft - y1Ft) * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.4" />`;

    svg += `
      <!-- Exterior 9" Perimeter Masonry Walls of Enclosed Ground Floor -->
      ${drawWallH(0, 22, 0.375)}               <!-- Rear Exterior Wall (Grid 1) -->
      ${drawWallV(0.375, 0, 29.5)}             <!-- Left South Wall (Kitchen, Bath, Stair) -->
      ${drawWallV(21.625, 0, 40.0)}            <!-- Right North Wall (GF Bed, Dining, Living) -->
      ${drawWallH(0, 11.2, 29.5)}              <!-- Carport Rear Wall (Grid 3) -->
      ${drawWallV(11.0, 29.5, 40.375)}         <!-- Living West/Carport-Side Exterior Wall (Grid B: 3->4) -->
      ${drawWallH(10.625, 22, 40.0)}           <!-- Main Front Entrance Wall (Grid 4, Right Bay) -->

      <!-- Interior 5" Partition Walls -->
      ${drawWallH(0.5, 21.5, 13.0, wInt)}      <!-- Grid 2 Wall separating Kitchen & GF Bed from Bath/Hall/Dining -->
      ${drawWallV(10.5, 0.5, 13.0, wInt)}      <!-- Wall between Kitchen and GF Bedroom -->
      ${drawWallH(0.5, 7.5, 18.2, wInt)}       <!-- Wall between Common Bath 1 and N-S Stairwell -->
      ${drawWallV(7.5, 13.0, 18.4, wInt)}      <!-- Wall between Common Bath 1 and 3'-6" Flat Central Hall -->
    `;

    // 7. Exposed Central Red-Brick Feature Pier (B5) & ALL 14 Salvaged 8"x8" Teak Columns (A1..C5)!
    svg += `
      <!-- Central Red-Brick Feature Pier (bx = 10.0..12.0, by = 43.6..46.0) -->
      <rect x="${n(ox + 10.0 * sc)}" y="${n(oy + 43.6 * sc)}" width="${n(2.0 * sc)}" height="${n(2.4 * sc)}" fill="url(#pat-brick)" stroke="${T.wallStroke}" stroke-width="1.6" />
      <!-- Carport Inner Trim Companion Post B5-W next to Brick Pier (from TP-13 offcut, matching reference photo!) -->
      <rect x="${n(ox + 9.05 * sc)}" y="${n(oy + 45.05 * sc)}" width="${n(0.76 * sc)}" height="${n(0.76 * sc)}" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="1.2" />
    `;
    // Render ALL 14 grid intersections (A1..C5 except B5) as warm brown 8"x8" Salvaged Teak Posts!
    for (const col of COLUMNS) {
      if (col.id !== "B5") {
        const cx = ox + col.ax * sc;
        const cy = oy + col.ay * sc;
        const cs = 0.84 * sc;
        svg += `<rect x="${n(cx - cs / 2)}" y="${n(cy - cs / 2)}" width="${n(cs)}" height="${n(cs)}" fill="${T.timberFill}" stroke="${T.wallStroke}" stroke-width="1.35" />`;
      }
    }

    // 8. Architectural Doors & Windows (100% Segment-Bounded cadDoorH / cadDoorV — Zero Column or Fixture Collisions!)
    svg += `
      <!-- D1: Main Double Salvaged Teak Entrance Door (5'-0" wide at by = 40.0, bx = 12.35..17.35 — aligned straight w/ 5'-6" Left Steps!) -->
      ${C.cadDoubleDoor(ox + 14.85 * sc, oy + 40.0 * sc, 5.0 * sc, true, T, "D1")}

      <!-- D2: Carport Rainy-Day Side Entry Door into 3'-6" Flat Central Hall (by = 29.5, bx = 7.75..10.45) -->
      ${C.cadDoorH(ox + 7.75 * sc, ox + 10.45 * sc, oy + 29.5 * sc, "left", "up", T, "D2", T.cardBg)}

      <!-- D2: Enclosed Odor-Control Kitchen Door from 3'-6" Flat Central Hall (by = 13.0, bx = 7.65..10.20) -->
      ${C.cadDoorH(ox + 7.65 * sc, ox + 10.20 * sc, oy + 13.0 * sc, "right", "up", T, "D2", T.porchFill)}

      <!-- D3: Kitchen Rear Backyard Laundry Door (by = 0.375, bx = 6.95..9.80, completely clear of L-counter at 6.10!) -->
      ${C.cadDoorH(ox + 6.95 * sc, ox + 9.80 * sc, oy + 0.375 * sc, "right", "down", T, "D3", T.porchFill)}

      <!-- D2: Ground-Floor Bedroom 1 Door (by = 13.0, bx = 11.75..14.55, clears Column B2 & Wardrobe!) -->
      ${C.cadDoorH(ox + 11.75 * sc, ox + 14.55 * sc, oy + 13.0 * sc, "left", "up", T, "D2", T.woodFloor)}

      <!-- D4: Common Bath 1 Door from 3'-6" Central Hall (bx = 7.5, by = 15.4..17.8) -->
      ${C.cadDoorV(ox + 7.5 * sc, oy + 15.4 * sc, oy + 17.8 * sc, "bottom", "left", T, "D4", T.wetFill)}

      <!-- Windows along Cool North Garden Wall (Right: bx = 21.625) -->
      ${C.cadWindowV(ox + 21.625 * sc, oy + 30.8 * sc, 5.8 * sc, wExt, T, "W1")}
      ${C.cadWindowV(ox + 21.625 * sc, oy + 18.2 * sc, 5.5 * sc, wExt, T, "W1")}
      ${C.cadWindowV(ox + 21.625 * sc, oy + 5.6 * sc, 5.0 * sc, wExt, T, "W1")}

      <!-- Windows along Rear West Wall (by = 0.375) -->
      ${C.cadWindowH(ox + 4.1 * sc, oy + 0.375 * sc, 3.8 * sc, wExt, T, "W2")}
      ${C.cadWindowH(ox + 16.6 * sc, oy + 0.375 * sc, 4.5 * sc, wExt, T, "W2")}

      <!-- Windows along Left South Wall (bx = 0.375): Stairwell & Bath Louver & Kitchen -->
      ${C.cadWindowV(ox + 0.375 * sc, oy + 24.8 * sc, 3.8 * sc, wExt, T, "W3", false)}
      ${C.cadWindowV(ox + 0.375 * sc, oy + 15.6 * sc, 2.2 * sc, wExt, T, "W4", false)}
      ${C.cadWindowV(ox + 0.375 * sc, oy + 7.8 * sc, 3.2 * sc, wExt, T, "W2", false)}
    `;

    // 9. Room Labels (100% Disjoint from Furniture, Fixtures & Door Swings!)
    const fTitle = opts.compact ? 9.0 : 10.6;
    const fSub = opts.compact ? 7.6 : 8.8;
    svg += `
      ${C.roomLabel(ox + 5.5 * sc, oy + 44.1 * sc, "COVERED CARPORT", "11'-0\" × 16'-6\"", T, { elev: "EL +0'-6\"", fontSize: fTitle, subSize: fSub })}
      ${C.roomLabel(ox + 15.0 * sc, oy + 43.0 * sc, "ENTRY PORCH", "10'-0\" × 6'-0\"", T, { elev: "EL +2'-6\"", fontSize: fTitle - 0.5, subSize: fSub })}
      ${C.roomLabel(ox + 16.6 * sc, oy + 35.8 * sc, "LIVING ROOM", "11'-0\" × 15'-0\"", T, { elev: "EL +2'-6\"", fontSize: fTitle, subSize: fSub })}
      ${C.roomLabel(ox + 16.6 * sc, oy + 23.3 * sc, "DINING HALL", "11'-0\" × 12'-0\"", T, { fontSize: fTitle, subSize: fSub })}
      ${C.roomLabel(ox + 5.9 * sc, oy + 7.2 * sc, "KITCHEN", "10'-6\" × 13'-0\"", T, { elev: "EL +2'-6\"", fontSize: fTitle, subSize: fSub })}
      ${C.roomLabel(ox + 17.6 * sc, oy + 10.7 * sc, "BEDROOM 1 (GUEST)", "11'-6\" × 13'-0\"", T, { elev: "EL +2'-6\"", fontSize: fTitle - 0.3, subSize: fSub })}
      ${C.roomLabel(ox + 4.35 * sc, oy + 16.25 * sc, "BATH 1", "7'-6\"×5'-3\"", T, { fontSize: fTitle - 1.1, subSize: fSub - 0.7 })}
    `;

    // 10. Architectural Dimension Chains
    if (opts.dims !== false) {
      const topD1 = opts.compact ? oy - 90 : oy - 110;
      const topD2 = opts.compact ? oy - 112 : oy - 134;
      svg += C.dimH(ox, ox + 10.5 * sc, topD1, "10'-6\" KITCHEN", T, { extY: oy });
      svg += C.dimH(ox + 10.5 * sc, ox + 22 * sc, topD1, "11'-6\" BEDROOM 1", T, { extY: oy });
      svg += C.dimH(ox, ox + hw, topD2, "22'-0\" OVERALL HOUSE WIDTH", T, { extY: oy, bold: true, fontSize: 11 });

      const botD = opts.compact ? oy + hh + 96 : oy + hh + 116;
      svg += C.dimH(ox, ox + 10.0 * sc, botD, "10'-0\" CARPORT BAY", T);
      svg += C.dimH(ox + 10.0 * sc, ox + 12.0 * sc, botD, "2'-0\"", T);
      svg += C.dimH(ox + 12.0 * sc, ox + 22.0 * sc, botD, "10'-0\" ENTRY PORCH", T);

      // Left Vertical Chain (South Spine): 13'-0" KITCHEN + 5'-3" BATH + 11'-3" STAIR + 16'-6" CARPORT = 46'-0"
      const lx1 = ox - 92;
      svg += C.dimV(lx1, oy, oy + 13.0 * sc, "13'-0\" KITCHEN", T);
      svg += C.dimV(lx1, oy + 13.0 * sc, oy + 18.2 * sc, "5'-3\" BATH", T);
      svg += C.dimV(lx1, oy + 18.2 * sc, oy + 29.5 * sc, "11'-3\" STAIR", T);
      svg += C.dimV(lx1, oy + 29.5 * sc, oy + 46.0 * sc, "16'-6\" CARPORT", T);
      svg += C.dimV(ox - 122, oy, oy + hh, "46'-0\" OVERALL HOUSE LENGTH", T, { extX: ox, bold: true, fontSize: 11 });

      // Right Vertical Chain (North Spine): 13'-0" BEDROOM 1 + 12'-0" DINING + 15'-0" LIVING + 6'-0" PORCH = 46'-0"
      const rx1 = ox + hw + 78;
      svg += C.dimV(rx1, oy, oy + 13.0 * sc, "13'-0\" BEDROOM 1", T);
      svg += C.dimV(rx1, oy + 13.0 * sc, oy + 25.0 * sc, "12'-0\" DINING", T);
      svg += C.dimV(rx1, oy + 25.0 * sc, oy + 40.0 * sc, "15'-0\" LIVING ROOM", T);
      svg += C.dimV(rx1, oy + 40.0 * sc, oy + 46.0 * sc, "6'-0\" PORCH", T);
    }

    svg += `</g>`;
    return svg;
  }

  /* ==========================================================================
     SHEET A-02: FULL GROUND FLOOR PLAN (+2'-6" FFL / +0'-6" CARPORT)
     ========================================================================== */
  function renderSheetA02(theme, layers) {
    const T = C.THEMES[theme] || C.THEMES.paper;
    const sc = 16.2;
    const ox = 250;
    const oy = 228;

    const rightPanelCanvas = `
      <g transform="translate(835, 86)">
        <!-- Architectural Design Highlights Box -->
        <rect x="0" y="0" width="545" height="360" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
        <rect x="0" y="0" width="545" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="12" font-weight="800" letter-spacing="0.5">GROUND FLOOR ARCHITECTURAL HIGHLIGHTS (+2'-6" FFL)</text>

        <g transform="translate(18, 54)" fill="${T.ink}" font-size="10.4">
          <text x="0" y="0" font-weight="800" fill="${T.accent}">1. PHOTO-ACCURATE FRONT FACADE ENTRY &amp; CARPORT:</text>
          <text x="12" y="17" fill="${T.inkMid}">• Left Bay: 11'-0" × 16'-6" covered SUV carport at +0'-6" framed by</text>
          <text x="20" y="32" fill="${T.inkMid}">warm teak posts on 14" concrete pedestals, plus dry rainy-day side door D2.</text>
          <text x="12" y="50" fill="${T.inkMid}">• Center Spine: Monumental 2'-0" × 2'-6" exposed red-brick feature pier (Grid B5).</text>
          <text x="12" y="68" fill="${T.inkMid}">• Right Bay: 5 architectural concrete risers (+2'-6") flanked by the brick</text>
          <text x="20" y="83" fill="${T.inkMid}">frangipani tree planter leading to 5'-0" × 8'-0" double teak entry door D1.</text>

          <text x="0" y="112" font-weight="800" fill="${T.accent}">2. 27'-0" GREAT ROOM (LIVING + DINING ALONG NORTH GARDEN):</text>
          <text x="12" y="129" fill="${T.inkMid}">• Uninterrupted 27'-0" × 11'-0" open-plan Living &amp; Dining zone illuminated</text>
          <text x="20" y="144" fill="${T.inkMid}">by oversized North casement windows (cool daylight, zero afternoon glare).</text>

          <text x="0" y="173" font-weight="800" fill="${T.accent}">3. GROUND-FLOOR ELDERLY / GUEST SUITE &amp; WET SPINE:</text>
          <text x="12" y="190" fill="${T.inkMid}">• Quiet rear-right Bedroom 1 (11'-6" × 13'-0") sits steps from Common Bath 1</text>
          <text x="20" y="205" fill="${T.inkMid}">without any stairs—ideal for parents, guests, or home office.</text>
          <text x="12" y="223" fill="${T.inkMid}">• Spacious 10'-6" × 13'-0" L-Kitchen opens both to Dining and directly out</text>
          <text x="20" y="238" fill="${T.inkMid}">via rear door D3 to the 12'-0" backyard laundry &amp; wet-kitchen patio.</text>

          <text x="0" y="268" font-weight="700" fill="${T.dim}" class="cad-mono">OVERHEAD CEILING: EXPOSED SALVAGED TEAK TWIN GIRDERS &amp; 2"×5" JOISTS</text>
          <text x="0" y="286" font-weight="700" fill="${T.dim}" class="cad-mono">14× 8"×8" TEAK COLUMNS + 9" BRICK GF WALLS ON PB1 PLINTH BEAMS</text>
        </g>

        <!-- Door & Window Schedule on Canvas -->
        <g transform="translate(0, 385)">
          <rect x="0" y="0" width="545" height="310" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
          <rect x="0" y="0" width="545" height="30" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
          <text x="16" y="20" fill="${T.ink}" font-size="11.5" font-weight="800" letter-spacing="0.5">DOOR &amp; WINDOW SCHEDULE (GROUND &amp; UPPER FLOORS)</text>

          <g transform="translate(14, 46)" font-size="9.6" fill="${T.ink}">
            <text x="0" y="0" font-weight="800" fill="${T.accent}">TAG</text>
            <text x="48" y="0" font-weight="800" fill="${T.accent}">SIZE (W × H)</text>
            <text x="155" y="0" font-weight="800" fill="${T.accent}">SILL / HEAD</text>
            <text x="255" y="0" font-weight="800" fill="${T.accent}">SPECIFICATION</text>
            <line x1="0" y1="7" x2="516" y2="7" stroke="${T.borderSoft}" stroke-width="0.9" />

            ${[
              ["D1", "5'-0\" × 8'-0\"", "+0'-0\" / +8'-0\"", "Double Solid Teak Main Entry Door, Matte Black Hardware"],
              ["D2", "3'-0\" × 7'-0\"", "+0'-0\" / +7'-0\"", "Single Solid Timber Frame & Teak Flush Bedroom/Side Door"],
              ["D3", "3'-0\" × 7'-0\"", "+0'-0\" / +7'-0\"", "Weatherproof Hardwood + Frosted Glass Kitchen Rear Door"],
              ["D4", "2'-8\" × 7'-0\"", "+0'-0\" / +7'-0\"", "Moisture-Resistant Teak Veneer Bathroom Door w/ Louver"],
              ["SD1", "6'-0\" × 8'-0\"", "+0'-0\" / +8'-0\"", "Black Aluminum Double Glass Balcony Door (Upper Floor)"],
              ["W1", "5'-0\" × 4'-6\"", "+2'-6\" / +7'-0\"", "Black Powder-Coated Casement Window, Clear Low-E Glass"],
              ["W2", "4'-0\" × 3'-6\"", "+3'-6\" / +7'-0\"", "2-Panel Sliding / Casement Kitchen & Rear Garden Window"],
              ["W3", "3'-6\" × 4'-6\"", "+2'-6\" / +7'-0\"", "Stairwell Daylight Casement Window w/ Safety Mullion"],
              ["W4", "2'-6\" × 2'-0\"", "+5'-0\" / +7'-0\"", "High Frosted Louver Exhaust Window (All 3 Bathrooms)"]
            ].map((row, idx) => {
              const ry = 24 + idx * 26;
              return `
                <text x="0" y="${ry}" font-weight="800" class="cad-mono">${C.esc(row[0])}</text>
                <text x="48" y="${ry}" class="cad-mono" fill="${T.inkMid}">${C.esc(row[1])}</text>
                <text x="155" y="${ry}" class="cad-mono" fill="${T.inkMid}">${C.esc(row[2])}</text>
                <text x="255" y="${ry}" fill="${T.inkMid}">${C.esc(row[3])}</text>
                <line x1="0" y1="${ry + 7}" x2="516" y2="${ry + 7}" stroke="${T.borderSoft}" stroke-width="0.45" stroke-opacity="0.6" />
              `;
            }).join("")}
          </g>
        </g>

        <!-- Compass Rose & Scale Bar Footer Box -->
        <g transform="translate(0, 718)">
          <rect x="0" y="0" width="545" height="175" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.2" />
          ${C.compassRose(105, 88, 44, T)}
          <g transform="translate(230, 52)">
            <text x="0" y="0" fill="${T.ink}" font-size="11" font-weight="800">FLOOR ELEVATION BENCHMARKS:</text>
            <text x="0" y="20" fill="${T.inkMid}" font-size="10" class="cad-mono">• Road / Site Datum:   EL ±0'-0"</text>
            <text x="0" y="37" fill="${T.inkMid}" font-size="10" class="cad-mono">• Carport Paver Slab:  EL +0'-6"</text>
            <text x="0" y="54" fill="${T.accent}" font-size="10" font-weight="700" class="cad-mono">• Ground Floor FFL:    EL +2'-6" (5 Steps)</text>
            <g transform="translate(0, 80)">
              ${C.scaleBar(0, 0, sc * 0.75, T, [0, 5, 10, 15])}
            </g>
          </g>
        </g>
      </g>
    `;

    const bodySvg = `
      <text x="125" y="49" fill="${T.ink}" font-size="15" font-weight="800" letter-spacing="0.6">GROUND FLOOR PLAN — EL +2'-6" FFL (46'-0" × 22'-0")</text>
      <text x="125" y="67" fill="${T.inkMid}" font-size="10.8" font-weight="600">Integrated SUV Carport (+0'-6"), Stepped Porch, Great Room, Kitchen, Common Bath, Stair &amp; Guest Bedroom</text>
      ${drawGroundFloorGroup(ox, oy, sc, T, { dims: true })}
      ${rightPanelCanvas}
    `;

    const sidebarSvg = `
      ${C.sidebarTable(
        "GROUND FLOOR ROOM & AREA SCHEDULE",
        ["SPACE / ROOM", "CLEAR / GRID", "AREA"],
        [
          ["Living Room", "11'-0\" × 15'-0\"", "165.0 sq ft"],
          ["Dining Hall", "11'-0\" × 12'-0\"", "132.0 sq ft"],
          ["Kitchen", "10'-6\" × 13'-0\"", "136.5 sq ft"],
          ["Bedroom 1 (GF)", "11'-6\" × 13'-0\"", "149.5 sq ft"],
          ["Common Bath 1", "7'-6\" × 5'-3\"", "39.4 sq ft"],
          ["N-S Stair & 3'-6\" Hall", "7'-6\"×11'-3\" + Hall", "147.6 sq ft"],
          ["Enclosed GF Total", "Conditioned", "770.0 sq ft"],
          ["Covered Carport", "11'-0\" × 16'-6\"", "181.5 sq ft"],
          ["Entry Porch + Pier", "11'-0\" × 5'-6\"", "60.5 sq ft"],
          ["Total GF Footprint", "46'-0\" × 22'-0\"", "1,012.0 sq ft"]
        ],
        [8, 128, 236],
        0,
        T,
        21
      )}

      ${C.sidebarTable(
        "STAIRCASE & HALLWAY SPECIFICATION",
        ["PARAMETER", "VALUE", "CODE CHECK"],
        [
          ["Floor-to-Floor", "11'-0\" (132\")", "+2'-6\" to +13'-6\""],
          ["Total Risers", "18 Risers (N-S)", "7 + 4 Turn + 7"],
          ["Riser Height", "7.33 inches", "< 7.75\" Max (OK)"],
          ["Tread Depth", "10.00 inches", "≥ 10.0\" Min (OK)"],
          ["Central Hallway", "3'-6\" Flat Clear", "Unobstructed!"],
          ["Stair Material", "Salvaged 8\"×8\" Teak", "TP-16/17 + TP-19"]
        ],
        [8, 118, 228],
        270,
        T,
        21
      )}

      <g transform="translate(0, 456)">
        <rect x="0" y="0" width="326" height="158" rx="4" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="0.9" />
        <text x="12" y="21" fill="${T.accent}" font-size="10.2" font-weight="800">MATERIAL FINISHES (GROUND FLOOR):</text>
        <text x="12" y="40" fill="${T.inkMid}" font-size="9.3">• Exterior Walls: Smooth warm off-white lime/cement</text>
        <text x="20" y="54" fill="${T.inkMid}" font-size="9.3">stucco (#EAE5DC) matching reference facade.</text>
        <text x="12" y="72" fill="${T.inkMid}" font-size="9.3">• Central Spine: Hand-laid terracotta clay brick</text>
        <text x="20" y="86" fill="${T.inkMid}" font-size="9.3">with recessed raked mortar joints.</text>
        <text x="12" y="104" fill="${T.inkMid}" font-size="9.3">• Living/Dining: 24"×24" matte warm stone porcelain.</text>
        <text x="12" y="122" fill="${T.inkMid}" font-size="9.3">• Bedroom 1: Salvaged wide antique teak floorboards.</text>
        <text x="12" y="140" fill="${T.inkMid}" font-size="9.3">• Stair &amp; D1 Door: Resawn from salvaged 8"×8" teak (T-01).</text>
      </g>
    `;

    return C.renderSheetShell({
      sheetCode: "A-02",
      sheetTitle: "GROUND FLOOR PLAN (EL +2'-6\")",
      subtitle: "Carport (+0'-6\"), Porch, Living, Dining, Kitchen, Bath 1 & Guest Bedroom",
      scaleLabel: "3/16\" = 1'-0\"",
      theme,
      layers,
      bodySvg,
      sidebarSvg
    });
  }

  return {
    COLUMNS,
    drawSitePlanGroup,
    drawFoundationGroup,
    drawFootingSectionDetail,
    drawPedestalDetail,
    drawGroundFloorGroup,
    renderSheetA01,
    renderSheetS01,
    renderSheetA02
  };
})();
