/* ============================================================================
   SHEETS: A-03 (UPPER FLOOR & ROOF PLAN), A-04 (FRONT ELEVATION & SECTION),
           A-00 (MASTER ALL-IN-ONE ARCHITECTURAL & STRUCTURAL BOARD)
   ============================================================================ */

window.SHEETS_UPPER = (function () {
  const C = window.CAD;
  const P = window.SHEETS_PLAN;
  const n = C.n;

  /* ==========================================================================
     1. REUSABLE UPPER (FIRST) FLOOR PLAN GROUP (46'-0" x 22'-0", EL +13'-6")
     ========================================================================== */
  function drawUpperFloorGroup(ox, oy, sc, T, opts = {}) {
    const hw = 22 * sc;
    const hh = 46 * sc;
    const wExt = 0.75 * sc;
    const wInt = 0.42 * sc;

    let svg = `<g id="upper-floor-group">`;

    // 1. Dashed Roof Overhang Line around Upper Floor (1'-6" Sides, 2'-6" Front & Rear = 25' x 51')
    svg += `
      <rect x="${n(ox - 1.5 * sc)}" y="${n(oy - 2.5 * sc)}" width="${n(25 * sc)}" height="${n(51 * sc)}"
        fill="none" stroke="${T.accent}" stroke-width="1.15" stroke-dasharray="8 4" />
    `;
    if (!opts.compact) {
      svg += `<text x="${n(ox + 23.3 * sc)}" y="${n(oy - 2.5 * sc + 12)}" text-anchor="end" fill="${T.accent}" font-size="8.2" font-weight="700" class="cad-mono">ROOF EAVE OVERHANG LINE (25'-0" × 51'-0")</text>`;
    }

    // 2. Structural Grid Axes
    svg += C.drawStructuralGrid(ox, oy, sc, T, {
      extTop: opts.compact ? 32 : 48,
      extBottom: opts.compact ? 34 : 52,
      extLeft: opts.compact ? 42 : 58,
      extRight: opts.compact ? 30 : 48,
      bubbleR: opts.compact ? 9.5 : 11.5,
      rightBubbles: !opts.compact
    });

    // 3. Floor Finish Zones inside 46' x 22' Upper Footprint
    svg += `
      <!-- Twin Front Covered Balconies (by = 40..46, bx = 0..10 & 12..22, Timber Decking EL +13'-5") -->
      <rect x="${n(ox)}" y="${n(oy + 40 * sc)}" width="${n(22 * sc)}" height="${n(6 * sc)}" fill="url(#pat-deck)" class="fill-zone" stroke="${T.timberStroke}" stroke-width="1.3" />

      <!-- Bedrooms Warm Engineered Teak Flooring -->
      <!-- Master Bedroom + WIC (bx = 11..22, by = 19..40) -->
      <rect x="${n(ox + 11 * sc)}" y="${n(oy + 19 * sc)}" width="${n(11 * sc)}" height="${n(21 * sc)}" fill="${T.woodFloor}" class="fill-zone" />
      <!-- Bedroom 2 Front-Left (bx = 0..11, by = 29.5..40) -->
      <rect x="${n(ox)}" y="${n(oy + 29.5 * sc)}" width="${n(11 * sc)}" height="${n(10.5 * sc)}" fill="${T.woodFloor}" class="fill-zone" />
      <!-- Bedroom 3 Rear-Left (bx = 0..10.5, by = 0..13) -->
      <rect x="${n(ox)}" y="${n(oy)}" width="${n(10.5 * sc)}" height="${n(13 * sc)}" fill="${T.woodFloor}" class="fill-zone" />

      <!-- Family Lounge & Shrine Room Rear-Right (bx = 10.5..22, by = 0..13 — Salvaged Wide Teak Planks!) -->
      <rect x="${n(ox + 10.5 * sc)}" y="${n(oy)}" width="${n(11.5 * sc)}" height="${n(13 * sc)}" fill="${T.woodFloor}" class="fill-zone" />
      <!-- Upper Central Gallery Hallway (bx = 7.5..11, by = 13..29.5) + Shrine Vestibule & Linen Niche (bx = 11..14.2, by = 13..19 — Salvaged Wide Teak Planks!) -->
      <rect x="${n(ox + 7.5 * sc)}" y="${n(oy + 13 * sc)}" width="${n(3.5 * sc)}" height="${n(16.5 * sc)}" fill="${T.woodFloor}" class="fill-zone" />
      <rect x="${n(ox + 11.0 * sc)}" y="${n(oy + 13 * sc)}" width="${n(3.2 * sc)}" height="${n(6.0 * sc)}" fill="${T.woodFloor}" class="fill-zone" />

      <!-- Wet Tile Floors on 3/4" SmartBoard + EPDM Tanking Membrane over Teak Joists: Master Bath 2 & Shared Bath 3 -->
      <rect x="${n(ox + 14.2 * sc)}" y="${n(oy + 13 * sc)}" width="${n(7.8 * sc)}" height="${n(6 * sc)}" fill="url(#pat-tile)" class="fill-zone" />
      <rect x="${n(ox)}" y="${n(oy + 13 * sc)}" width="${n(7.5 * sc)}" height="${n(5.2 * sc)}" fill="url(#pat-tile)" class="fill-zone" />
    `;

    // 4. North-South U-Staircase Arriving at Upper Floor (+13'-6") leaving FULL 3'-6" Flat Corridor (bx = 7.5..11.0)!
    svg += C.drawStaircasePlan(ox, oy, sc, T, true);

    // 5. Twin Front Balcony Railings & Vertical Teak Louver Screens (matching reference photo!)
    svg += `
      <!-- Black Horizontal-Bar Metal Railings along Front & Side Balcony Edges -->
      <polyline points="${n(ox + 0.15 * sc)},${n(oy + 40 * sc)} ${n(ox + 0.15 * sc)},${n(oy + 45.85 * sc)} ${n(ox + 10.0 * sc)},${n(oy + 45.85 * sc)}"
        fill="none" stroke="${T.wallStroke}" stroke-width="2.2" />
      <polyline points="${n(ox + 12.0 * sc)},${n(oy + 45.85 * sc)} ${n(ox + 21.85 * sc)},${n(oy + 45.85 * sc)} ${n(ox + 21.85 * sc)},${n(oy + 40 * sc)}"
        fill="none" stroke="${T.wallStroke}" stroke-width="2.2" />

      <!-- Signature Vertical Teak Louver Privacy Screens flanking Central Red-Brick Pier (by = 45.55) -->
      <rect x="${n(ox + 5.8 * sc)}" y="${n(oy + 45.25 * sc)}" width="${n(4.1 * sc)}" height="${n(0.45 * sc)}" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="1" />
      <rect x="${n(ox + 12.1 * sc)}" y="${n(oy + 45.25 * sc)}" width="${n(4.1 * sc)}" height="${n(0.45 * sc)}" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="1" />
      <!-- Left Return Louver Screen (seen on left balcony side in photo!) -->
      <rect x="${n(ox + 0.35 * sc)}" y="${n(oy + 40.3 * sc)}" width="${n(0.42 * sc)}" height="${n(3.2 * sc)}" fill="${T.timberFill}" stroke="${T.timberStroke}" stroke-width="0.9" />
    `;

    // 6. Upper Floor Furniture & Fixtures (Layer: layer-furn)
    svg += `<g class="layer-furn">`;

    // Master Bedroom (bx = 11..22, by = 25..40): King Bed against Right/North wall (by = 28.4..34.4), leaving bottom clear for label!
    svg += C.furnBed(ox + 14.6 * sc, oy + 28.5 * sc, 6.5 * sc, 5.8 * sc, "right", true, T);
    svg += `
      <rect x="${n(ox + 19.7 * sc)}" y="${n(oy + 27.0 * sc)}" width="${n(1.35 * sc)}" height="${n(1.25 * sc)}" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <rect x="${n(ox + 19.7 * sc)}" y="${n(oy + 34.55 * sc)}" width="${n(1.35 * sc)}" height="${n(1.25 * sc)}" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <rect x="${n(ox + 11.45 * sc)}" y="${n(oy + 29.8 * sc)}" width="${n(1.2 * sc)}" height="${n(4.8 * sc)}" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="0.95" />

      <!-- Master Walk-In Closet Parallel Wardrobes (bx = 11..22, by = 19..25 — private entry from Master Bed!) -->
      <rect x="${n(ox + 11.45 * sc)}" y="${n(oy + 19.35 * sc)}" width="${n(1.85 * sc)}" height="${n(5.3 * sc)}" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="0.95" />
      <rect x="${n(ox + 19.3 * sc)}" y="${n(oy + 19.35 * sc)}" width="${n(1.85 * sc)}" height="${n(5.3 * sc)}" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="0.95" />

      <!-- Hallway Built-in Linen Closet (bx = 11.2..14.0, by = 16.3..18.8) -->
      <rect x="${n(ox + 11.35 * sc)}" y="${n(oy + 16.45 * sc)}" width="${n(2.6 * sc)}" height="${n(2.3 * sc)}" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <text x="${n(ox + 12.65 * sc)}" y="${n(oy + 17.8 * sc)}" text-anchor="middle" fill="${T.inkSoft}" font-size="7.2" font-weight="700" class="cad-mono">LINEN</text>

      <!-- Master Ensuite Bath 2 Fixtures (bx = 14.2..22, by = 13..19): Right Walk-in Shower (19.1..21.25), Top Vanity & WC -->
      <line x1="${n(ox + 19.1 * sc)}" y1="${n(oy + 13.3 * sc)}" x2="${n(ox + 19.1 * sc)}" y2="${n(oy + 18.7 * sc)}" stroke="${T.waterStroke}" stroke-width="1.2" stroke-dasharray="4 2" />
      <circle cx="${n(ox + 20.15 * sc)}" cy="${n(oy + 16.0 * sc)}" r="3.0" fill="none" stroke="${T.inkSoft}" stroke-width="0.9" />
      <rect x="${n(ox + 16.45 * sc)}" y="${n(oy + 13.32 * sc)}" width="${n(2.3 * sc)}" height="${n(1.3 * sc)}" rx="1.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.95" />
      <ellipse cx="${n(ox + 17.6 * sc)}" cy="${n(oy + 13.97 * sc)}" rx="${n(0.58 * sc)}" ry="${n(0.38 * sc)}" fill="${T.waterFill}" stroke="${T.furnStroke}" stroke-width="0.8" />
      <rect x="${n(ox + 14.55 * sc)}" y="${n(oy + 13.32 * sc)}" width="${n(1.35 * sc)}" height="${n(0.7 * sc)}" rx="1.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <ellipse cx="${n(ox + 15.22 * sc)}" cy="${n(oy + 14.55 * sc)}" rx="${n(0.52 * sc)}" ry="${n(0.68 * sc)}" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
    `;

    // Bedroom 2 Front-Left (bx = 0..11, by = 29.5..40): Queen Bed (by = 32.0..36.8), Wardrobe (bx = 3.2..7.1, clear of Door D2!)
    svg += C.furnBed(ox + 0.85 * sc, oy + 31.8 * sc, 6.0 * sc, 4.8 * sc, "left", false, T);
    svg += `
      <rect x="${n(ox + 3.2 * sc)}" y="${n(oy + 29.85 * sc)}" width="${n(3.9 * sc)}" height="${n(1.6 * sc)}" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="0.95" />
    `;

    // Bedroom 3 Rear-Left (bx = 0..10.5, by = 0..13): Queen Bed (by = 1.6..6.5), Wardrobe (by = 10.85..12.55), leaving center wide open for label!
    svg += C.furnBed(ox + 0.85 * sc, oy + 1.6 * sc, 6.1 * sc, 4.9 * sc, "left", false, T);
    svg += `
      <rect x="${n(ox + 0.85 * sc)}" y="${n(oy + 10.85 * sc)}" width="${n(5.2 * sc)}" height="${n(1.7 * sc)}" fill="${T.timberLight}" stroke="${T.furnStroke}" stroke-width="0.95" />
    `;

    // Shared Upper Bath 3 Fixtures (bx = 0..7.5, by = 13..18.2 - 100% stacked over GF Bath 1!)
    svg += `
      <line x1="${n(ox + 2.85 * sc)}" y1="${n(oy + 13.25 * sc)}" x2="${n(ox + 2.85 * sc)}" y2="${n(oy + 17.95 * sc)}" stroke="${T.waterStroke}" stroke-width="1.2" stroke-dasharray="4 2" />
      <circle cx="${n(ox + 1.75 * sc)}" cy="${n(oy + 15.6 * sc)}" r="2.8" fill="none" stroke="${T.inkSoft}" stroke-width="0.9" />
      <rect x="${n(ox + 3.25 * sc)}" y="${n(oy + 13.3 * sc)}" width="${n(1.35 * sc)}" height="${n(0.7 * sc)}" rx="1.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <ellipse cx="${n(ox + 3.92 * sc)}" cy="${n(oy + 14.55 * sc)}" rx="${n(0.52 * sc)}" ry="${n(0.68 * sc)}" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <rect x="${n(ox + 5.05 * sc)}" y="${n(oy + 13.3 * sc)}" width="${n(2.05 * sc)}" height="${n(1.25 * sc)}" rx="1.5" fill="${T.cardBg}" stroke="${T.furnStroke}" stroke-width="0.95" />
      <ellipse cx="${n(ox + 6.08 * sc)}" cy="${n(oy + 13.92 * sc)}" rx="${n(0.58 * sc)}" ry="${n(0.38 * sc)}" fill="${T.waterFill}" stroke="${T.furnStroke}" stroke-width="0.8" />
    `;

    // Family Lounge & Shrine Room Rear-Right (bx = 10.5..22, by = 0..13): Elevated Teak Shrine Altar on North wall
    svg += `
      <rect x="${n(ox + 19.2 * sc)}" y="${n(oy + 3.0 * sc)}" width="${n(2.0 * sc)}" height="${n(5.4 * sc)}" rx="2" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.2" />
      <circle cx="${n(ox + 20.2 * sc)}" cy="${n(oy + 5.7 * sc)}" r="${n(0.55 * sc)}" fill="${T.flowerAccent}" stroke="${T.timberStroke}" stroke-width="0.9" />
      <rect x="${n(ox + 15.2 * sc)}" y="${n(oy + 3.5 * sc)}" width="${n(3.2 * sc)}" height="${n(4.2 * sc)}" rx="2" fill="none" stroke="${T.accent}" stroke-width="0.9" stroke-dasharray="3 2" />
      <rect x="${n(ox + 12.0 * sc)}" y="${n(oy + 0.95 * sc)}" width="${n(5.0 * sc)}" height="${n(1.95 * sc)}" rx="2" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="1" />
    `;

    // Balcony Chairs tucked cleanly at outer ends (zero overlap with LEFT BALCONY / MASTER BALCONY labels!)
    svg += `
      <rect x="${n(ox + 1.15 * sc)}" y="${n(oy + 42.1 * sc)}" width="${n(1.55 * sc)}" height="${n(1.55 * sc)}" rx="2.5" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
      <rect x="${n(ox + 19.3 * sc)}" y="${n(oy + 42.1 * sc)}" width="${n(1.55 * sc)}" height="${n(1.55 * sc)}" rx="2.5" fill="${T.furnFill}" stroke="${T.furnStroke}" stroke-width="0.9" />
    `;
    svg += `</g>`;

    // 7. Masonry Structural & Partition Walls (Upper Floor)
    const drawWallH = (x1Ft, x2Ft, yFt, thick = wExt) =>
      `<rect x="${n(ox + x1Ft * sc)}" y="${n(oy + yFt * sc - thick / 2)}" width="${n((x2Ft - x1Ft) * sc)}" height="${n(thick)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.4" />`;
    const drawWallV = (xFt, y1Ft, y2Ft, thick = wExt) =>
      `<rect x="${n(ox + xFt * sc - thick / 2)}" y="${n(oy + y1Ft * sc)}" width="${n(thick)}" height="${n((y2Ft - y1Ft) * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.4" />`;

    svg += `
      <!-- Outer 9" Perimeter Masonry Walls of Enclosed Upper Floor (by = 0..40, bx = 0..22) -->
      ${drawWallH(0, 22, 0.375)}               <!-- Rear Wall (Grid 1) -->
      ${drawWallV(0.375, 0, 40.0)}             <!-- Left South Wall -->
      ${drawWallV(21.625, 0, 40.0)}            <!-- Right North Wall -->
      ${drawWallH(0, 22, 40.0)}                <!-- Front Balcony Wall (Grid 4) -->

      <!-- Interior 5" Partition Walls (Clean Hallway Vestibule to Shrine + Private Master Suite!) -->
      ${drawWallH(0.5, 21.5, 13.0, wInt)}      <!-- Grid 2 Wall (Bed 3 & Shrine Lounge) -->
      ${drawWallV(10.5, 0.5, 13.0, wInt)}      <!-- Partition between Bed 3 and Family/Shrine Room -->
      ${drawWallH(0.5, 7.5, 18.2, wInt)}       <!-- Bath 3 / N-S Stairwell Wall -->
      ${drawWallV(7.5, 13.0, 18.4, wInt)}      <!-- Bath 3 / 3'-6" Corridor Wall -->
      ${drawWallH(0.5, 11.0, 29.5, wInt)}      <!-- Grid 3 Wall (Bedroom 2 / Stairwell & Hall) -->
      ${drawWallV(11.0, 16.2, 40.0, wInt)}     <!-- Grid B Spine (solid along WIC & Master, open vestibule at 13..16.2!) -->
      ${drawWallH(11.0, 14.2, 16.2, wInt)}     <!-- Top of Shrine Vestibule / Linen Closet -->
      ${drawWallV(14.2, 13.0, 19.0, wInt)}     <!-- Master Bath 2 West Wall -->
      ${drawWallH(11.0, 21.5, 19.0, wInt)}     <!-- Master Bath 2 / Walk-In Closet Wall -->
      ${drawWallH(11.0, 14.7, 25.0, wInt)}     <!-- WIC / Master Bedroom Wall (Left of 3'-4" private dressing archway) -->
      ${drawWallH(18.1, 21.5, 25.0, wInt)}     <!-- WIC / Master Bedroom Wall (Right of 3'-4" private dressing archway) -->
    `;

    // 8. Central Red-Brick Feature Pier (B5) & ALL 14 Salvaged 8"x8" Teak Columns (A1..C5)!
    svg += `
      <rect x="${n(ox + 10.0 * sc)}" y="${n(oy + 43.6 * sc)}" width="${n(2.0 * sc)}" height="${n(2.4 * sc)}" fill="url(#pat-brick)" stroke="${T.wallStroke}" stroke-width="1.6" />
    `;
    // Render ALL 14 grid intersections (A1..C5 except B5) as warm brown 8"x8" Salvaged Teak Posts!
    for (const col of P.COLUMNS) {
      if (col.id !== "B5") {
        const cx = ox + col.ax * sc;
        const cy = oy + col.ay * sc;
        const cs = 0.84 * sc;
        svg += `<rect x="${n(cx - cs / 2)}" y="${n(cy - cs / 2)}" width="${n(cs)}" height="${n(cs)}" fill="${T.timberFill}" stroke="${T.wallStroke}" stroke-width="1.35" />`;
      }
    }

    // 9. Upper Floor Doors (100% Segment-Bounded cadDoorH / cadDoorV — Direct Hallway Access to Every Room!)
    svg += `
      <!-- SD1: Twin Front Balcony Glass Doors (6'-0" wide on Grid 4) -->
      ${C.cadSlidingDoorH(ox + 2.4 * sc, oy + 40.0 * sc, 5.8 * sc, wExt, T, "SD1")}
      ${C.cadSlidingDoorH(ox + 13.6 * sc, oy + 40.0 * sc, 6.2 * sc, wExt, T, "SD1")}

      <!-- D2: Master Bedroom Direct Entry Door from 3'-6" Flat Upper Hallway (bx = 11.0, by = 25.6..28.4) -->
      ${C.cadDoorV(ox + 11.0 * sc, oy + 25.6 * sc, oy + 28.4 * sc, "top", "right", T, "D2", T.woodFloor)}

      <!-- D4: Master Ensuite Bath 2 Private Door from Walk-In Closet Aisle (by = 19.0, bx = 15.8..18.2) -->
      ${C.cadDoorH(ox + 15.8 * sc, ox + 18.2 * sc, oy + 19.0 * sc, "right", "up", T, "D4", T.wetFill)}

      <!-- D2: Bedroom 2 Direct Entry Door from 3'-6" Flat Upper Hallway (by = 29.5, bx = 7.75..10.35) -->
      ${C.cadDoorH(ox + 7.75 * sc, ox + 10.35 * sc, oy + 29.5 * sc, "right", "down", T, "D2", T.woodFloor)}

      <!-- D4: Upper Shared Bath 3 Door from 3'-6" Upper Hallway (bx = 7.5, by = 15.4..17.8) -->
      ${C.cadDoorV(ox + 7.5 * sc, oy + 15.4 * sc, oy + 17.8 * sc, "bottom", "left", T, "D4", T.wetFill)}

      <!-- D2: Bedroom 3 Direct Entry Door from 3'-6" Upper Hallway (by = 13.0, bx = 7.65..10.20) -->
      ${C.cadDoorH(ox + 7.65 * sc, ox + 10.20 * sc, oy + 13.0 * sc, "right", "up", T, "D2", T.woodFloor)}

      <!-- D2: Family / Shrine Room Direct Entry Door from Hallway Vestibule (by = 13.0, bx = 11.55..13.95) -->
      ${C.cadDoorH(ox + 11.55 * sc, ox + 13.95 * sc, oy + 13.0 * sc, "left", "up", T, "D2", T.woodFloor)}

      <!-- North Garden Wall Windows (Right: bx = 21.625) -->
      ${C.cadWindowV(ox + 21.625 * sc, oy + 31.4 * sc, 5.5 * sc, wExt, T, "W1")}
      ${C.cadWindowV(ox + 21.625 * sc, oy + 22.0 * sc, 3.2 * sc, wExt, T, "W2")}
      ${C.cadWindowV(ox + 21.625 * sc, oy + 16.0 * sc, 2.6 * sc, wExt, T, "W4")}
      ${C.cadWindowV(ox + 21.625 * sc, oy + 6.0 * sc, 4.8 * sc, wExt, T, "W1")}

      <!-- Rear West Wall Windows (by = 0.375) -->
      ${C.cadWindowH(ox + 4.8 * sc, oy + 0.375 * sc, 4.5 * sc, wExt, T, "W1")}
      ${C.cadWindowH(ox + 15.8 * sc, oy + 0.375 * sc, 4.5 * sc, wExt, T, "W1")}

      <!-- Left South Wall Windows (bx = 0.375) -->
      ${C.cadWindowV(ox + 0.375 * sc, oy + 34.4 * sc, 3.8 * sc, wExt, T, "W2", false)}
      ${C.cadWindowV(ox + 0.375 * sc, oy + 24.8 * sc, 3.8 * sc, wExt, T, "W3", false)}
      ${C.cadWindowV(ox + 0.375 * sc, oy + 15.6 * sc, 2.2 * sc, wExt, T, "W4", false)}
      ${C.cadWindowV(ox + 0.375 * sc, oy + 6.2 * sc, 3.6 * sc, wExt, T, "W2", false)}
    `;

    // 10. Room Labels (100% Disjoint from Furniture, Fixtures & Door Swings!)
    const fT = opts.compact ? 9.0 : 10.6;
    const fS = opts.compact ? 7.6 : 8.8;
    svg += `
      ${C.roomLabel(ox + 6.1 * sc, oy + 42.9 * sc, "LEFT BALCONY", "10'-0\" × 6'-0\"", T, { fontSize: fT - 0.8, subSize: fS })}
      ${C.roomLabel(ox + 15.6 * sc, oy + 42.9 * sc, "MASTER BALCONY", "10'-0\" × 6'-0\"", T, { fontSize: fT - 0.8, subSize: fS })}
      ${C.roomLabel(ox + 16.5 * sc, oy + 37.3 * sc, "MASTER BEDROOM", "11'-0\" × 15'-0\"", T, { elev: "EL +13'-6\"", fontSize: fT, subSize: fS })}
      ${C.roomLabel(ox + 16.4 * sc, oy + 22.0 * sc, "WALK-IN CLOSET", "11'-0\" × 6'-0\"", T, { fontSize: fT - 1, subSize: fS - 0.4 })}
      ${C.roomLabel(ox + 16.6 * sc, oy + 15.9 * sc, "MASTER BATH", "7'-10\"×6'-0\"", T, { fontSize: fT - 1.2, subSize: fS - 0.7 })}
      ${C.roomLabel(ox + 5.6 * sc, oy + 37.3 * sc, "BEDROOM 2", "11'-0\" × 10'-6\"", T, { elev: "EL +13'-6\"", fontSize: fT - 0.3, subSize: fS })}
      ${C.roomLabel(ox + 5.3 * sc, oy + 8.6 * sc, "BEDROOM 3", "10'-6\" × 13'-0\"", T, { elev: "EL +13'-6\"", fontSize: fT, subSize: fS })}
      ${C.roomLabel(ox + 16.3 * sc, oy + 9.4 * sc, "FAMILY / SHRINE", "11'-6\" × 13'-0\"", T, { elev: "EL +13'-6\"", fontSize: fT, subSize: fS })}
      ${C.roomLabel(ox + 4.35 * sc, oy + 16.25 * sc, "BATH 3", "7'-6\"×5'-3\"", T, { fontSize: fT - 1.1, subSize: fS - 0.7 })}
    `;

    // 11. Dimension Chains
    if (opts.dims !== false) {
      svg += C.dimH(ox, ox + 10.5 * sc, oy - 86, "10'-6\" BEDROOM 3", T, { extY: oy });
      svg += C.dimH(ox + 10.5 * sc, ox + 22 * sc, oy - 86, "11'-6\" FAMILY / SHRINE", T, { extY: oy });
      svg += C.dimH(ox, ox + hw, oy - 110, "22'-0\" UPPER FLOOR WIDTH (25'-0\" ROOF SPAN)", T, { extY: oy, bold: true, fontSize: 10.8 });

      const lx1 = ox - 92;
      svg += C.dimV(lx1, oy, oy + 13.0 * sc, "13'-0\" BED 3", T);
      svg += C.dimV(lx1, oy + 13.0 * sc, oy + 18.2 * sc, "5'-3\" BATH 3", T);
      svg += C.dimV(lx1, oy + 18.2 * sc, oy + 29.5 * sc, "11'-3\" STAIR", T);
      svg += C.dimV(lx1, oy + 29.5 * sc, oy + 40.0 * sc, "10'-6\" BED 2", T);
      svg += C.dimV(lx1, oy + 40.0 * sc, oy + 46.0 * sc, "6'-0\" BALCONY", T);
      svg += C.dimV(ox - 122, oy, oy + hh, "46'-0\" UPPER FLOOR LENGTH", T, { extX: ox, bold: true, fontSize: 11 });

      const rx1 = ox + hw + 84;
      svg += C.dimV(rx1, oy, oy + 13.0 * sc, "13'-0\" SHRINE / FAMILY", T);
      svg += C.dimV(rx1, oy + 13.0 * sc, oy + 19.0 * sc, "6'-0\" BATH 2", T);
      svg += C.dimV(rx1, oy + 19.0 * sc, oy + 25.0 * sc, "6'-0\" WIC", T);
      svg += C.dimV(rx1, oy + 25.0 * sc, oy + 40.0 * sc, "15'-0\" MASTER BED", T);
      svg += C.dimV(rx1, oy + 40.0 * sc, oy + 46.0 * sc, "6'-0\" BALCONY", T);
    }

    svg += `</g>`;
    return svg;
  }

  /* ==========================================================================
     ROOF FRAMING & DRAINAGE INSET DIAGRAM (FOR SHEET A-03)
     ========================================================================== */
  function drawRoofFramingInset(dx, dy, T) {
    const rSc = 10.5; // 51' * 10.5 = 535.5px tall, 25' * 10.5 = 262.5px wide
    const rx = 148;
    const ry = 88;
    const rw = 25 * rSc;
    const rh = 51 * rSc;
    const hx = rx + 1.5 * rSc;
    const hy = ry + 2.5 * rSc;
    const hw = 22 * rSc;
    const hh = 46 * rSc;
    const midX = rx + rw / 2;
    const rY1 = ry + 12.5 * rSc;
    const rY2 = ry + rh - 12.5 * rSc;

    // Generate common rafters @ 2'-6" spacing
    let rafters = "";
    for (let f = 2.5; f < 51; f += 2.5) {
      const yLine = ry + f * rSc;
      if (yLine >= rY1 && yLine <= rY2) {
        rafters += `<line x1="${n(rx)}" y1="${n(yLine)}" x2="${n(rx + rw)}" y2="${n(yLine)}" stroke="${T.inkSoft}" stroke-width="0.65" stroke-opacity="0.7" />`;
      } else if (yLine < rY1) {
        const dxSpan = f * rSc;
        rafters += `<line x1="${n(midX - dxSpan)}" y1="${n(yLine)}" x2="${n(midX + dxSpan)}" y2="${n(yLine)}" stroke="${T.inkSoft}" stroke-width="0.65" stroke-opacity="0.7" />`;
      } else {
        const dxSpan = (51 * rSc - f * rSc);
        rafters += `<line x1="${n(midX - dxSpan)}" y1="${n(yLine)}" x2="${n(midX + dxSpan)}" y2="${n(yLine)}" stroke="${T.inkSoft}" stroke-width="0.65" stroke-opacity="0.7" />`;
      }
    }

    return `
      <g transform="translate(${n(dx)}, ${n(dy)})">
        <rect x="0" y="0" width="540" height="725" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
        <rect x="0" y="0" width="540" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="12" font-weight="800" letter-spacing="0.5">HIP ROOF FRAMING &amp; GUTTER PLAN (25'-0" × 51'-0" • 22° PITCH)</text>

        <!-- Outer 25' x 51' Roof Eave & Perimeter Gutter -->
        <rect x="${n(rx)}" y="${n(ry)}" width="${n(rw)}" height="${n(rh)}" fill="${T.roofMid}" fill-opacity="0.16" stroke="${T.wallStroke}" stroke-width="1.9" />
        ${rafters}

        <!-- Dashed 22' x 46' Supporting Wall/Beam Ring Below -->
        <rect x="${n(hx)}" y="${n(hy)}" width="${n(hw)}" height="${n(hh)}" fill="none" stroke="${T.beamStroke}" stroke-width="1.35" stroke-dasharray="6 3" />

        <!-- 4 Structural Steel/Timber Hip Rafters + 26'-0" Central Ridge Beam (+28'-6") -->
        <line x1="${n(rx)}" y1="${n(ry)}" x2="${n(midX)}" y2="${n(rY1)}" stroke="${T.ink}" stroke-width="2.0" />
        <line x1="${n(rx + rw)}" y1="${n(ry)}" x2="${n(midX)}" y2="${n(rY1)}" stroke="${T.ink}" stroke-width="2.0" />
        <line x1="${n(rx)}" y1="${n(ry + rh)}" x2="${n(midX)}" y2="${n(rY2)}" stroke="${T.ink}" stroke-width="2.0" />
        <line x1="${n(rx + rw)}" y1="${n(ry + rh)}" x2="${n(midX)}" y2="${n(rY2)}" stroke="${T.ink}" stroke-width="2.0" />
        <line x1="${n(midX)}" y1="${n(rY1)}" x2="${n(midX)}" y2="${n(rY2)}" stroke="${T.accent}" stroke-width="3.0" />

        <!-- 4 Rainwater Downpipes (Ø 4" RWP at building corners) -->
        ${[
          [hx, hy],
          [hx + hw, hy],
          [hx, hy + hh * 0.64],
          [hx + hw, hy + hh * 0.87]
        ].map(([px, py]) => `<circle cx="${n(px)}" cy="${n(py)}" r="5" fill="${T.waterFill}" stroke="${T.waterStroke}" stroke-width="1.5" />`).join("")}

        <!-- Slope Arrows & Ridge Label -->
        <rect x="${n(midX - 58)}" y="${n((rY1 + rY2) / 2 - 22)}" width="116" height="44" rx="3" fill="${T.cardBg}" fill-opacity="0.93" stroke="${T.border}" stroke-width="0.95" />
        <text x="${n(midX)}" y="${n((rY1 + rY2) / 2 - 5)}" text-anchor="middle" fill="${T.accent}" font-size="9.5" font-weight="800" class="cad-mono">RIDGE EL +28'-6"</text>
        <text x="${n(midX)}" y="${n((rY1 + rY2) / 2 + 9)}" text-anchor="middle" fill="${T.ink}" font-size="8.8" font-weight="700" class="cad-mono">26'-0" RIDGE BEAM</text>
        <text x="${n(midX)}" y="${n((rY1 + rY2) / 2 + 20)}" text-anchor="middle" fill="${T.inkMid}" font-size="8" class="cad-mono">SLOPE 22° (4 Sides)</text>

        <!-- Roof Dimensions -->
        ${C.dimH(rx, rx + rw, ry - 24, "25'-0\" ROOF WIDTH (22' + 2×1'-6\")", T, { bold: true, fontSize: 9.8 })}
        ${C.dimV(rx - 30, ry, ry + rh, "51'-0\" TOTAL ROOF LENGTH (46' + 2×2'-6\")", T, { bold: true, fontSize: 9.8 })}
        ${C.dimV(rx + rw + 28, rY1, rY2, "26'-0\" CENTRAL RIDGE", T, { fontSize: 9.5 })}

        <!-- Bottom Roof Notes -->
        <text x="20" y="660" fill="${T.ink}" font-size="10" font-weight="800">SALVAGED TEAK ROOF &amp; UPPER FLOOR SPEC (PHOTO 2 &amp; 3):</text>
        <text x="20" y="677" fill="${T.inkMid}" font-size="9.3">• Donor Teak Rafters (ဒိုင်း), Purlins (မြှား) &amp; King-Posts under 24-Ga Standing-Seam Metal.</text>
        <text x="20" y="693" fill="${T.inkMid}" font-size="9.3">• Full-House Teak Upper Floor: Twin Girders (ရက်မ) + 2"×5" Joists (ဆင့်) + Teak Floorboards.</text>
        <text x="20" y="709" fill="${T.inkMid}" font-size="9.3">• Upper Walls: Lightweight Stucco SmartBoard; Baths: 3/4" SmartBoard + EPDM + Tile.</text>
      </g>
    `;
  }

  /* ==========================================================================
     SHEET A-03: FULL UPPER (FIRST) FLOOR PLAN & ROOF FRAMING PLAN
     ========================================================================== */
  function renderSheetA03(theme, layers) {
    const T = C.THEMES[theme] || C.THEMES.paper;
    const sc = 17.2;
    const ox = 250;
    const oy = 198;

    const bodySvg = `
      <text x="125" y="54" fill="${T.ink}" font-size="15" font-weight="800" letter-spacing="0.6">UPPER (FIRST) FLOOR PLAN — EL +13'-6" FFL (46'-0" × 22'-0")</text>
      <text x="125" y="73" fill="${T.inkMid}" font-size="10.8" font-weight="600">Twin Timber-Screened Balconies, Master Suite (WIC + Bath 2), Bedrooms 2 &amp; 3, Bath 3 &amp; Family/Shrine Lounge</text>
      ${drawUpperFloorGroup(ox, oy, sc, T, { dims: true })}
      ${drawRoofFramingInset(845, 86, T)}
      <g transform="translate(845, 835)">
        <rect x="0" y="0" width="540" height="240" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.25" />
        ${C.compassRose(100, 118, 45, T)}
        <g transform="translate(220, 40)">
          <text x="0" y="0" fill="${T.ink}" font-size="11.5" font-weight="800">UPPER FLOOR VERTICAL CLEARANCES:</text>
          <text x="0" y="21" fill="${T.accent}" font-size="10" font-weight="700" class="cad-mono">• Upper Floor FFL:      EL +13'-6"</text>
          <text x="0" y="39" fill="${T.inkMid}" font-size="10" class="cad-mono">• Balcony Deck Level:   EL +13'-5" (1" Drop)</text>
          <text x="0" y="57" fill="${T.inkMid}" font-size="10" class="cad-mono">• Balcony Railing Top:  EL +16'-8" (3'-2" High)</text>
          <text x="0" y="75" fill="${T.inkMid}" font-size="10" class="cad-mono">• Ceiling / Eave Line:  EL +23'-6" (10'-0" Tall)</text>
          <text x="0" y="93" fill="${T.accent}" font-size="10" font-weight="700" class="cad-mono">• Hip Roof Ridge Peak:  EL +28'-6" (+5'-0" Rise)</text>
          <g transform="translate(0, 125)">
            ${C.scaleBar(0, 0, sc * 0.75, T, [0, 5, 10, 15])}
          </g>
        </g>
      </g>
    `;

    const sidebarSvg = `
      ${C.sidebarTable(
        "UPPER FLOOR ROOM & AREA SCHEDULE",
        ["SPACE / ROOM", "CLEAR / GRID", "AREA"],
        [
          ["Master Bedroom", "11'-0\" × 15'-0\"", "165.0 sq ft"],
          ["Master WIC", "11'-0\" × 6'-0\"", "66.0 sq ft"],
          ["Master Bath 2", "11'-0\" × 6'-0\"", "66.0 sq ft"],
          ["Bedroom 2 (Front)", "11'-0\" × 10'-6\"", "115.5 sq ft"],
          ["Bedroom 3 (Rear)", "10'-6\" × 13'-0\"", "136.5 sq ft"],
          ["Family / Shrine", "11'-6\" × 13'-0\"", "149.5 sq ft"],
          ["Shared Bath 3", "7'-6\" × 7'-6\"", "56.3 sq ft"],
          ["Stair & Corridor", "Landing + 3'-6\" Hall", "125.2 sq ft"],
          ["Enclosed UF Total", "Conditioned", "880.0 sq ft"],
          ["Twin Balconies", "2 × (10'×6') + Pier", "132.0 sq ft"],
          ["Total UF Footprint", "46'-0\" × 22'-0\"", "1,012.0 sq ft"]
        ],
        [8, 126, 236],
        0,
        T,
        20.5
      )}

      ${C.sidebarTable(
        "ROOF GEOMETRY & HEIGHT SCHEDULE",
        ["PARAMETER", "VALUE", "NOTES"],
        [
          ["Roof Style", "4-Side Hip Roof", "Standing-Seam Metal"],
          ["Roof Plan Size", "25'-0\" × 51'-0\"", "1,275 sq ft Plan"],
          ["Side Eaves (L/R)", "1'-6\" Overhang", "1'-6\" Lot Clearance"],
          ["Front/Back Eaves", "2'-6\" Overhang", "Teak Lined Soffits"],
          ["Roof Pitch", "22.0° (~4.85:12)", "Fast Monsoon Runoff"],
          ["Roof Vertical Rise", "5'-0\" Above Eave", "+23'-6\" to +28'-6\""],
          ["Ridge Length", "26'-0\" Central", "Longitudinal Axis B"]
        ],
        [8, 114, 218],
        288,
        T,
        21
      )}

      <g transform="translate(0, 495)">
        <rect x="0" y="0" width="326" height="126" rx="4" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="0.9" />
        <text x="12" y="19" fill="${T.accent}" font-size="9.9" font-weight="800">100% SALVAGED TEAK UPPER FLOOR &amp; WALLS:</text>
        <text x="12" y="36" fill="${T.inkMid}" font-size="9.0">• Zero Upper RC Slab: Donor Twin Girders (2×2.5"×8")</text>
        <text x="20" y="49" fill="${T.inkMid}" font-size="9.0">+ 2"×5" Joists @ 16" c/c + Wide Teak Planks throughout.</text>
        <text x="12" y="65" fill="${T.inkMid}" font-size="9.0">• Bath 2 &amp; 3: 3/4" SmartBoard + 2-Coat EPDM Waterproof</text>
        <text x="20" y="78" fill="${T.inkMid}" font-size="9.0">Tanking Membrane (8" wall turn-up) + Ceramic Tile.</text>
        <text x="12" y="94" fill="${T.inkMid}" font-size="9.0">• UF Walls: Double-sided Stucco SmartBoard w/ Rockwool</text>
        <text x="20" y="107" fill="${T.inkMid}" font-size="9.0">(80% lighter on teak girders, smooth white stucco look!).</text>
      </g>
    `;

    return C.renderSheetShell({
      sheetCode: "A-03",
      sheetTitle: "UPPER FLOOR & ROOF PLAN (EL +13'-6\")",
      subtitle: "Twin Balconies, 3 Bedrooms, 2 Baths, Shrine Lounge & 22° Hip Roof",
      scaleLabel: "3/16\" = 1'-0\"",
      theme,
      layers,
      bodySvg,
      sidebarSvg
    });
  }

  /* ==========================================================================
     2. FRONT (EAST) ARCHITECTURAL ELEVATION (FAITHFUL TO REFERENCE PHOTO!)
        Width = 28'-0" full plot frontage (Left 3' + 22' House + Right 3')
        Vertical Levels:
          ±0'-0"  Road / Natural Site Grade (y0)
          +0'-6"  Carport Paver Slab
          +2'-6"  Ground Floor FFL (5 concrete steps)
          +13'-6" Upper Floor FFL (11'-0" GF Floor-to-Floor)
          +16'-8" Balcony Railing Top (3'-2" Railing)
          +23'-6" Roof Eave Line (10'-0" UF Height)
          +28'-6" Hip Roof Ridge Peak (+5'-0" Roof Rise @ 22°)
     ========================================================================== */
  function drawFrontElevationGroup(ox, oyGrade, sc, T, opts = {}) {
    // ox = Left Property Line (sx = 0'); sx in [0..28']
    // oyGrade = y pixel of ±0'-0" Road/Site Grade; UP is negative y: y(elevFt) = oyGrade - elevFt * sc
    const X = ft => ox + ft * sc;
    const Y = elevFt => oyGrade - elevFt * sc;

    let svg = `<g id="front-elevation-group">`;

    // Sky & Ground Backdrop Frame
    svg += `
      <rect x="${n(X(-1.5))}" y="${n(Y(31.2))}" width="${n(31 * sc)}" height="${n(31.2 * sc)}" rx="4" fill="url(#grad-sky)" class="fill-soft" />
      <rect x="${n(X(-1.5))}" y="${n(Y(0))}" width="${n(31 * sc)}" height="${n(2.0 * sc)}" fill="url(#pat-earth)" />
    `;

    // Left & Right Property Boundary Lines (28'-0" Lot Width)
    svg += `
      <line x1="${n(X(0))}" y1="${n(Y(30.5))}" x2="${n(X(0))}" y2="${n(Y(-1.5))}" stroke="${T.accent}" stroke-width="1.2" stroke-dasharray="8 3" />
      <line x1="${n(X(28))}" y1="${n(Y(30.5))}" x2="${n(X(28))}" y2="${n(Y(-1.5))}" stroke="${T.accent}" stroke-width="1.2" stroke-dasharray="8 3" />
    `;

    // 1. Background Tropical Perimeter Walls & Side Timber Pedestrian Gates (seen left & right in photo!)
    svg += `
      <!-- Rear/Side 6'-6" Concrete Perimeter Walls in 3' Setbacks -->
      <rect x="${n(X(0))}" y="${n(Y(6.5))}" width="${n(3.0 * sc)}" height="${n(6.5 * sc)}" fill="${T.slabFill}" stroke="${T.inkMid}" stroke-width="1" />
      <rect x="${n(X(25.0))}" y="${n(Y(6.5))}" width="${n(3.0 * sc)}" height="${n(6.5 * sc)}" fill="${T.slabFill}" stroke="${T.inkMid}" stroke-width="1" />
      <!-- Tropical Greenery behind Side Walls -->
      <circle cx="${n(X(1.6))}" cy="${n(Y(8.2))}" r="${n(1.6 * sc)}" fill="${T.treeFill}" fill-opacity="0.55" stroke="${T.treeStroke}" stroke-width="0.9" />
      <circle cx="${n(X(26.5))}" cy="${n(Y(8.0))}" r="${n(1.45 * sc)}" fill="${T.treeFill}" fill-opacity="0.55" stroke="${T.treeStroke}" stroke-width="0.9" />
      <!-- Left & Right Side Garden Timber Gates strictly inside 3'-0" Setbacks (sx = 0.2..2.5 & sx = 25.1..27.2 — ZERO overlap with 5C Post!) -->
      <rect x="${n(X(0.2))}" y="${n(Y(4.2))}" width="${n(2.3 * sc)}" height="${n(4.2 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.5" />
      <rect x="${n(X(25.1))}" y="${n(Y(4.4))}" width="${n(2.1 * sc)}" height="${n(4.4 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.5" />
      <rect x="${n(X(27.2))}" y="${n(Y(4.8))}" width="${n(0.8 * sc)}" height="${n(4.8 * sc)}" fill="${T.porchFill}" stroke="${T.wallStroke}" stroke-width="1.1" />
    `;

    // 2. Ground Floor Enclosed Masses (Left Rear Carport Wall + Right Entry Stucco Facade)
    svg += `
      <!-- Left Carport Recessed Stucco Rear Wall (x = 3..13, +0'-6" to +12'-4") -->
      <rect x="${n(X(3.8))}" y="${n(Y(12.4))}" width="${n(9.2 * sc)}" height="${n(11.9 * sc)}" fill="${T.porchFill}" stroke="${T.wallStroke}" stroke-width="1.2" />
      <!-- Right Main Entry Stucco Wall (x = 15..25, +2'-6" to +12'-6") -->
      <rect x="${n(X(15.0))}" y="${n(Y(12.6))}" width="${n(10.0 * sc)}" height="${n(10.1 * sc)}" fill="${T.cardBg}" stroke="${T.wallStroke}" stroke-width="1.4" />

      <!-- Double Solid Teak Main Entry Door D1 (5'-0" x 8'-0" at sx = 15.35..20.35 — 100% UNOBSTRUCTED & Aligned w/ Left Steps!) -->
      <rect x="${n(X(15.2))}" y="${n(Y(10.65))}" width="${n(5.3 * sc)}" height="${n(8.15 * sc)}" fill="${T.timberStroke}" stroke="${T.wallStroke}" stroke-width="1.3" />
      <rect x="${n(X(15.35))}" y="${n(Y(10.5))}" width="${n(5.0 * sc)}" height="${n(8.0 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.6" />
      <line x1="${n(X(17.85))}" y1="${n(Y(10.5))}" x2="${n(X(17.85))}" y2="${n(Y(2.5))}" stroke="${T.wallStroke}" stroke-width="1.5" />
      <!-- Carved Architectural Recessed Teak Door Panels -->
      <rect x="${n(X(15.75))}" y="${n(Y(9.9))}" width="${n(1.7 * sc)}" height="${n(3.5 * sc)}" fill="none" stroke="${T.timberStroke}" stroke-width="0.95" />
      <rect x="${n(X(15.75))}" y="${n(Y(5.8))}" width="${n(1.7 * sc)}" height="${n(2.6 * sc)}" fill="none" stroke="${T.timberStroke}" stroke-width="0.95" />
      <rect x="${n(X(18.25))}" y="${n(Y(9.9))}" width="${n(1.7 * sc)}" height="${n(3.5 * sc)}" fill="none" stroke="${T.timberStroke}" stroke-width="0.95" />
      <rect x="${n(X(18.25))}" y="${n(Y(5.8))}" width="${n(1.7 * sc)}" height="${n(2.6 * sc)}" fill="none" stroke="${T.timberStroke}" stroke-width="0.95" />
      <!-- Matte Black Vertical Pull Handles -->
      <rect x="${n(X(17.48))}" y="${n(Y(6.6))}" width="${n(0.18 * sc)}" height="${n(1.1 * sc)}" fill="${T.wallStroke}" />
      <rect x="${n(X(18.04))}" y="${n(Y(6.6))}" width="${n(0.18 * sc)}" height="${n(1.1 * sc)}" fill="${T.wallStroke}" />
    `;

    // 3. Carport Timber Posts on Concrete Pedestals (Left: x = 3..4, Inner-Right near Pier: x = 11.7..12.6) + SUV Silhouette
    svg += `
      <!-- Carport Paver Slab (+0'-6") -->
      <rect x="${n(X(2.5))}" y="${n(Y(0.5))}" width="${n(10.5 * sc)}" height="${n(0.5 * sc)}" fill="${T.paverFill}" stroke="${T.ink}" stroke-width="1" />

      <!-- Recessed Middle Left Carport Post (Grid A4 in depth perspective) -->
      <rect x="${n(X(4.8))}" y="${n(Y(12.3))}" width="${n(0.65 * sc)}" height="${n(10.5 * sc)}" fill="${T.timberFill}" fill-opacity="0.72" stroke="${T.timberStroke}" stroke-width="0.9" />
      <rect x="${n(X(4.7))}" y="${n(Y(1.8))}" width="${n(0.85 * sc)}" height="${n(1.3 * sc)}" fill="url(#pat-concrete)" stroke="${T.inkMid}" stroke-width="0.9" />

      <!-- SUV Front Elevation Silhouette Parked Inside Carport (x = 5.0..11.4, +0'-6" to +6'-2") -->
      <g class="layer-furn">
        <!-- Tires -->
        <rect x="${n(X(5.25))}" y="${n(Y(1.8))}" width="${n(1.05 * sc)}" height="${n(1.3 * sc)}" rx="2" fill="${T.roofDark}" stroke="${T.border}" stroke-width="1" />
        <rect x="${n(X(10.1))}" y="${n(Y(1.8))}" width="${n(1.05 * sc)}" height="${n(1.3 * sc)}" rx="2" fill="${T.roofDark}" stroke="${T.border}" stroke-width="1" />
        <!-- Lower SUV Body -->
        <rect x="${n(X(5.05))}" y="${n(Y(3.9))}" width="${n(6.3 * sc)}" height="${n(2.45 * sc)}" rx="5" fill="${T.roofDark}" stroke="${T.border}" stroke-width="1.2" />
        <!-- SUV Cabin & Windshield -->
        <path d="M ${n(X(5.65))} ${n(Y(3.9))} L ${n(X(6.25))} ${n(Y(5.85))} L ${n(X(10.15))} ${n(Y(5.85))} L ${n(X(10.75))} ${n(Y(3.9))} Z"
          fill="url(#grad-glass)" stroke="${T.border}" stroke-width="1.2" />
        <!-- Kidney Grille & Headlights (matching black BMW SUV in photo!) -->
        <rect x="${n(X(7.15))}" y="${n(Y(3.25))}" width="${n(0.95 * sc)}" height="${n(0.75 * sc)}" rx="2" fill="${T.cardBg}" fill-opacity="0.85" stroke="${T.border}" stroke-width="0.8" />
        <rect x="${n(X(8.25))}" y="${n(Y(3.25))}" width="${n(0.95 * sc)}" height="${n(0.75 * sc)}" rx="2" fill="${T.cardBg}" fill-opacity="0.85" stroke="${T.border}" stroke-width="0.8" />
        <polygon points="${n(X(5.3))},${n(Y(3.35))} ${n(X(6.75))},${n(Y(3.2))} ${n(X(6.75))},${n(Y(2.85))} ${n(X(5.3))},${n(Y(2.95))}" fill="${T.cardBg}" />
        <polygon points="${n(X(11.1))},${n(Y(3.35))} ${n(X(9.65))},${n(Y(3.2))} ${n(X(9.65))},${n(Y(2.85))} ${n(X(11.1))},${n(Y(2.95))}" fill="${T.cardBg}" />
      </g>

      <!-- Front-Left Primary Carport Teak Post A5 (x = 3.05..3.95) on 14" Concrete Pedestal + Black Steel Collar -->
      <rect x="${n(X(2.95))}" y="${n(Y(2.0))}" width="${n(1.15 * sc)}" height="${n(1.5 * sc)}" fill="url(#pat-concrete)" stroke="${T.wallStroke}" stroke-width="1.2" />
      <rect x="${n(X(3.05))}" y="${n(Y(2.35))}" width="${n(0.95 * sc)}" height="${n(0.35 * sc)}" fill="${T.roofDark}" />
      <rect x="${n(X(3.1))}" y="${n(Y(12.4))}" width="${n(0.85 * sc)}" height="${n(10.05 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.35" />

      <!-- Inner Carport Post next to Brick Pier (x = 11.9..12.75) -->
      <rect x="${n(X(11.8))}" y="${n(Y(2.0))}" width="${n(1.1 * sc)}" height="${n(1.5 * sc)}" fill="url(#pat-concrete)" stroke="${T.wallStroke}" stroke-width="1.2" />
      <rect x="${n(X(11.9))}" y="${n(Y(2.35))}" width="${n(0.9 * sc)}" height="${n(0.35 * sc)}" fill="${T.roofDark}" />
      <rect x="${n(X(11.95))}" y="${n(Y(12.4))}" width="${n(0.8 * sc)}" height="${n(10.05 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.35" />

      <!-- Expressed Double Timber Joist Ends under Left Balcony Deck (seen clearly in photo!) -->
      <rect x="${n(X(2.8))}" y="${n(Y(12.7))}" width="${n(10.2 * sc)}" height="${n(0.45 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.1" />
      <rect x="${n(X(3.5))}" y="${n(Y(12.3))}" width="${n(0.45 * sc)}" height="${n(0.45 * sc)}" fill="${T.timberStroke}" />
      <rect x="${n(X(11.5))}" y="${n(Y(12.3))}" width="${n(0.45 * sc)}" height="${n(0.45 * sc)}" fill="${T.timberStroke}" />
      <rect x="${n(X(12.1))}" y="${n(Y(12.3))}" width="${n(0.45 * sc)}" height="${n(0.45 * sc)}" fill="${T.timberStroke}" />
    `;

    // 4. Clean Left Entry Concrete Steps (sx = 15.0..20.5) + Far-Right Flush Red-Brick Planter (sx = 20.5..25.0, hiding 5C pedestal!) + Sculpted Frangipani Angled Right!
    let stepsSvg = `<rect x="${n(X(15.0))}" y="${n(Y(2.5))}" width="${n(5.5 * sc)}" height="${n(2.5 * sc)}" fill="${T.porchFill}" stroke="${T.wallStroke}" stroke-width="1.0" />`;
    for (let s = 0; s < 5; s++) {
      const topEl = (s + 1) * 0.5;
      stepsSvg += `<rect x="${n(X(15.0))}" y="${n(Y(topEl))}" width="${n(5.5 * sc)}" height="${n(0.5 * sc)}" fill="${T.porchFill}" stroke="${T.wallStroke}" stroke-width="1.05" />`;
    }
    svg += stepsSvg;

    // 5C (Grid C5) 2-Story Salvaged 8"x8" Teak Post TP-02 rising cleanly out of Far-Right Red-Brick Planter (pedestal concealed inside planter!)
    svg += `
      <rect x="${n(X(24.08))}" y="${n(Y(12.4))}" width="${n(0.84 * sc)}" height="${n(9.1 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.35" />
      <!-- Matching Twin Sandwich Girders & Expressed Beam Tails under Right Master Balcony! -->
      <rect x="${n(X(15.0))}" y="${n(Y(12.7))}" width="${n(10.1 * sc)}" height="${n(0.45 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.1" />
      <rect x="${n(X(15.4))}" y="${n(Y(12.3))}" width="${n(0.45 * sc)}" height="${n(0.45 * sc)}" fill="${T.timberStroke}" />
      <rect x="${n(X(24.08))}" y="${n(Y(12.3))}" width="${n(0.45 * sc)}" height="${n(0.45 * sc)}" fill="${T.timberStroke}" />

      <!-- Flush Far-Right Red-Brick Planter Box (sx = 20.5..25.0, +0'-0" to +3'-4" — forms clean right cheek-wall of steps, ZERO step sliver!) -->
      <rect x="${n(X(20.5))}" y="${n(Y(3.35))}" width="${n(4.5 * sc)}" height="${n(3.35 * sc)}" fill="url(#pat-brick)" stroke="${T.brickStroke}" stroke-width="1.35" />
      <!-- Sandstone / Concrete Coping Lip atop Brick Planter -->
      <rect x="${n(X(20.42))}" y="${n(Y(3.52))}" width="${n(4.64 * sc)}" height="${n(0.18 * sc)}" fill="${T.porchFill}" stroke="${T.wallStroke}" stroke-width="0.95" />

      <!-- Sculptural Frangipani Tree Angled Gracefully Right over Planter (sx = 20.8..26.0 — leaves Double Teak Door D1 100% clear!) -->
      <g class="fill-soft">
        <!-- Base Tropical Planter Ferns -->
        <ellipse cx="${n(X(21.6))}" cy="${n(Y(3.85))}" rx="${n(0.95 * sc)}" ry="${n(0.42 * sc)}" fill="${T.treeFill}" fill-opacity="0.82" stroke="${T.treeStroke}" stroke-width="0.85" />
        <ellipse cx="${n(X(23.6))}" cy="${n(Y(3.85))}" rx="${n(1.05 * sc)}" ry="${n(0.45 * sc)}" fill="${T.treeFill}" fill-opacity="0.82" stroke="${T.treeStroke}" stroke-width="0.85" />
        <!-- Graceful Right-Leaning Multi-Stem Frangipani Trunks -->
        <path d="M ${n(X(22.5))} ${n(Y(3.55))} Q ${n(X(22.8))} ${n(Y(6.8))} ${n(X(21.6))} ${n(Y(9.8))}
                 M ${n(X(22.7))} ${n(Y(5.6))} Q ${n(X(23.9))} ${n(Y(8.2))} ${n(X(25.0))} ${n(Y(10.5))}
                 M ${n(X(23.1))} ${n(Y(7.4))} Q ${n(X(23.4))} ${n(Y(9.6))} ${n(X(23.4))} ${n(Y(11.3))}"
          fill="none" stroke="${T.timberStroke}" stroke-width="2.2" stroke-linecap="round" />
        <!-- Layered Organic Botanical Canopy Crowns (Right of Door D1!) -->
        <ellipse cx="${n(X(21.6))}" cy="${n(Y(10.3))}" rx="${n(1.45 * sc)}" ry="${n(0.95 * sc)}" fill="${T.treeFill}" fill-opacity="0.80" stroke="${T.treeStroke}" stroke-width="1" />
        <ellipse cx="${n(X(24.9))}" cy="${n(Y(10.9))}" rx="${n(1.55 * sc)}" ry="${n(1.0 * sc)}" fill="${T.treeFill}" fill-opacity="0.80" stroke="${T.treeStroke}" stroke-width="1" />
        <ellipse cx="${n(X(23.3))}" cy="${n(Y(11.6))}" rx="${n(1.75 * sc)}" ry="${n(1.08 * sc)}" fill="${T.treeFill}" fill-opacity="0.86" stroke="${T.treeStroke}" stroke-width="1" />
        <!-- Plumeria / Frangipani Cream-Gold Blossoms -->
        <circle cx="${n(X(21.7))}" cy="${n(Y(10.5))}" r="2.4" fill="${T.flowerAccent}" />
        <circle cx="${n(X(23.4))}" cy="${n(Y(11.8))}" r="2.6" fill="${T.flowerAccent}" />
        <circle cx="${n(X(24.8))}" cy="${n(Y(11.1))}" r="2.4" fill="${T.flowerAccent}" />
      </g>
    `;

    // 5. Upper Floor Stucco Facade, Balcony Timber Deck Fascia Band (+12'-7" to +13'-8"), Glass Doors, Vertical Louver Screens & Railings
    svg += `
      <!-- Upper Floor Enclosed Stucco Walls (x = 3.8..13 & x = 15..25, +13'-6" to +22'-10") -->
      <rect x="${n(X(3.8))}" y="${n(Y(22.9))}" width="${n(9.2 * sc)}" height="${n(9.3 * sc)}" fill="${T.cardBg}" stroke="${T.wallStroke}" stroke-width="1.35" />
      <rect x="${n(X(15.0))}" y="${n(Y(22.9))}" width="${n(10.0 * sc)}" height="${n(9.3 * sc)}" fill="${T.cardBg}" stroke="${T.wallStroke}" stroke-width="1.35" />

      <!-- Upper Balcony Tall Black-Framed Glass Doors SD1 (6'-0" x 8'-0": +13'-6" to +21'-6") -->
      <!-- Left Balcony Door (Bedroom 2) -->
      <rect x="${n(X(6.4))}" y="${n(Y(21.5))}" width="${n(4.8 * sc)}" height="${n(8.0 * sc)}" fill="url(#grad-glass)" stroke="${T.wallStroke}" stroke-width="1.8" />
      <line x1="${n(X(8.8))}" y1="${n(Y(21.5))}" x2="${n(X(8.8))}" y2="${n(Y(13.5))}" stroke="${T.wallStroke}" stroke-width="1.6" />
      <!-- Right Balcony Door (Master Bedroom) -->
      <rect x="${n(X(17.8))}" y="${n(Y(21.5))}" width="${n(5.2 * sc)}" height="${n(8.0 * sc)}" fill="url(#grad-glass)" stroke="${T.wallStroke}" stroke-width="1.8" />
      <line x1="${n(X(20.4))}" y1="${n(Y(21.5))}" x2="${n(X(20.4))}" y2="${n(Y(13.5))}" stroke="${T.wallStroke}" stroke-width="1.6" />

      <!-- Upper Corner Solid Teak Roof-Support Posts at A5 (x=3.1..3.95) & C5 (x=24.05..24.9) -->
      <rect x="${n(X(3.1))}" y="${n(Y(23.5))}" width="${n(0.85 * sc)}" height="${n(9.9 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.35" />
      <rect x="${n(X(24.05))}" y="${n(Y(23.5))}" width="${n(0.85 * sc)}" height="${n(9.9 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.35" />

      <!-- Left Return Timber Louver Screen -->
      <rect x="${n(X(4.1))}" y="${n(Y(22.4))}" width="${n(1.3 * sc)}" height="${n(8.8 * sc)}" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1" />
    `;

    // Signature Full-Height Vertical Teak Slat Louver Screens flanking Central Red-Brick Pier (x=9.1..13.0 & x=15.0..18.9, +13'-8" to +22'-9")
    const drawLouverPanel = (xStartFt, widthFt) => {
      let lv = `<rect x="${n(X(xStartFt))}" y="${n(Y(22.8))}" width="${n(widthFt * sc)}" height="${n(9.1 * sc)}" fill="${T.timberLight}" fill-opacity="0.72" stroke="${T.timberStroke}" stroke-width="1.3" />`;
      const slats = 11;
      for (let i = 1; i < slats; i++) {
        const sx = X(xStartFt + (widthFt * i) / slats);
        lv += `<line x1="${n(sx)}" y1="${n(Y(22.8))}" x2="${n(sx)}" y2="${n(Y(13.7))}" stroke="${T.timberStroke}" stroke-width="1.05" />`;
      }
      // Mid horizontal stiffener rail (seen in photo!)
      lv += `<line x1="${n(X(xStartFt))}" y1="${n(Y(18.2))}" x2="${n(X(xStartFt + widthFt))}" y2="${n(Y(18.2))}" stroke="${T.timberStroke}" stroke-width="1.2" />`;
      return lv;
    };
    svg += drawLouverPanel(9.15, 3.8);
    svg += drawLouverPanel(15.05, 3.8);

    // Horizontal Teak Balcony Deck Fascia Band (+12'-7" to +13'-8") on Left & Cantilevered Right
    svg += `
      <rect x="${n(X(2.75))}" y="${n(Y(13.7))}" width="${n(10.25 * sc)}" height="${n(1.05 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.4" />
      <rect x="${n(X(15.0))}" y="${n(Y(13.7))}" width="${n(10.25 * sc)}" height="${n(1.05 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.4" />
    `;

    // Black Horizontal-Rod Metal Balcony Balustrades (3'-2" high: +13'-7" to +16'-9")
    const drawBalustrade = (x1Ft, x2Ft) => {
      let b = `
        <!-- Top Teak Handrail & Vertical Stanchions -->
        <rect x="${n(X(x1Ft))}" y="${n(Y(16.85))}" width="${n((x2Ft - x1Ft) * sc)}" height="${n(0.22 * sc)}" fill="${T.timberFill}" stroke="${T.wallStroke}" stroke-width="1" />
        <line x1="${n(X(x1Ft + 0.1))}" y1="${n(Y(16.65))}" x2="${n(X(x1Ft + 0.1))}" y2="${n(Y(13.7))}" stroke="${T.wallStroke}" stroke-width="1.6" />
        <line x1="${n(X((x1Ft + x2Ft) / 2))}" y1="${n(Y(16.65))}" x2="${n(X((x1Ft + x2Ft) / 2))}" y2="${n(Y(13.7))}" stroke="${T.wallStroke}" stroke-width="1.4" />
        <line x1="${n(X(x2Ft - 0.1))}" y1="${n(Y(16.65))}" x2="${n(X(x2Ft - 0.1))}" y2="${n(Y(13.7))}" stroke="${T.wallStroke}" stroke-width="1.6" />
      `;
      for (let r = 1; r <= 5; r++) {
        const ry = Y(13.7 + r * 0.52);
        b += `<line x1="${n(X(x1Ft))}" y1="${n(ry)}" x2="${n(X(x2Ft))}" y2="${n(ry)}" stroke="${T.wallStroke}" stroke-width="0.85" />`;
      }
      return b;
    };
    svg += drawBalustrade(2.9, 13.0);
    svg += drawBalustrade(15.0, 25.1);

    // 6. Monumental Full-Height Central Red-Brick Feature Pier (x = 13.0..15.0 = 2'-0" wide, +0'-6" all the way to +23'-6" Roof Soffit!)
    svg += `
      <rect x="${n(X(13.0))}" y="${n(Y(23.5))}" width="${n(2.0 * sc)}" height="${n(23.0 * sc)}" fill="url(#pat-brick)" stroke="${T.wallStroke}" stroke-width="1.7" />
    `;

    // 7. Deep Timber-Lined Roof Eave Soffit (+22'-10" to +23'-6", x = 1.5..26.5 = 25'-0" Roof Width!) & 22° Standing-Seam Metal Hip Roof (+23'-6" to +28'-6")
    svg += `
      <!-- Teak Wood Under-Soffit & Upper Timber Beam Band -->
      <polygon points="${n(X(1.5))},${n(Y(23.5))} ${n(X(26.5))},${n(Y(23.5))} ${n(X(25.1))},${n(Y(22.8))} ${n(X(2.9))},${n(Y(22.8))}"
        fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.4" />

      <!-- 22° Standing-Seam Charcoal Metal Hip Roof (Eave x=1.5..26.5 @ +23'-6", Front Hip Apex Peak @ +28'-6") -->
      <polygon points="${n(X(1.5))},${n(Y(23.5))} ${n(X(14.0))},${n(Y(28.5))} ${n(X(26.5))},${n(Y(23.5))}"
        fill="url(#grad-roof)" stroke="${T.wallStroke}" stroke-width="2.1" />
      <!-- Fascia Gutter Lip -->
      <rect x="${n(X(1.4))}" y="${n(Y(23.7))}" width="${n(25.2 * sc)}" height="${n(0.28 * sc)}" fill="${T.roofDark}" stroke="${T.wallStroke}" stroke-width="1.1" />
    `;
    // Standing-seam radial ribs across the hip roof face
    for (let sxFt = 3.0; sxFt <= 25.0; sxFt += 1.55) {
      const distFromCenter = Math.abs(sxFt - 14.0);
      const topYFt = 28.5 - (distFromCenter / 12.5) * 0.35; // converges toward central ridge apex
      const apexXFt = 14.0 + (sxFt - 14.0) * 0.14;
      svg += `<line x1="${n(X(sxFt))}" y1="${n(Y(23.7))}" x2="${n(X(apexXFt))}" y2="${n(Y(Math.min(28.45, topYFt)))}" stroke="${T.roofSeam}" stroke-width="0.9" stroke-opacity="0.8" />`;
    }

    // Ground Grade Line (±0'-0")
    svg += `<line x1="${n(X(-1.8))}" y1="${n(Y(0))}" x2="${n(X(29.8))}" y2="${n(Y(0))}" stroke="${T.ink}" stroke-width="2.4" />`;

    // 8. Complete Elevation Benchmarks & Height Dimension Chains
    if (opts.dims !== false) {
      const bLeft = X(-1.2);
      svg += C.elevDatum(bLeft, Y(28.5), "+28'-6\"", "HIP ROOF RIDGE", T, { side: "left", lineToX: X(14.0), accent: true });
      svg += C.elevDatum(bLeft, Y(23.5), "+23'-6\"", "ROOF EAVE / SOFFIT", T, { side: "left", lineToX: X(1.5) });
      svg += C.elevDatum(bLeft, Y(16.7), "+16'-8\"", "RAILING TOP (3'-2\")", T, { side: "left", lineToX: X(2.9), yOffset: -8 });
      svg += C.elevDatum(bLeft, Y(13.5), "+13'-6\"", "UPPER FLOOR FFL", T, { side: "left", lineToX: X(2.8), accent: true, yOffset: 6 });
      svg += C.elevDatum(bLeft, Y(2.5), "+2'-6\"", "GROUND FLOOR FFL", T, { side: "left", lineToX: X(15.0), accent: true, yOffset: -9 });
      svg += C.elevDatum(bLeft, Y(0.0), "±0'-0\"", "ROAD / SITE GRADE", T, { side: "left", lineToX: X(0), yOffset: 10 });

      // Right Side Floor-to-Floor & Roof Height Chain: 2'-6" + 11'-0" + 10'-0" + 5'-0" = 28'-6"
      const rDim1 = X(29.8);
      const rDim2 = X(32.2);
      svg += C.dimV(rDim1, Y(2.5), Y(0), "2'-6\"", T, { extX: X(28) });
      svg += C.dimV(rDim1, Y(13.5), Y(2.5), "11'-0\" GF HT", T, { extX: X(25.2), bold: true });
      svg += C.dimV(rDim1, Y(23.5), Y(13.5), "10'-0\" UF HT", T, { extX: X(26.5), bold: true });
      svg += C.dimV(rDim1, Y(28.5), Y(23.5), "5'-0\" ROOF", T, { extX: X(14), bold: true });
      svg += C.dimV(rDim2, Y(28.5), Y(0), "28'-6\" TOTAL HEIGHT", T, { bold: true, fontSize: 11 });

      // Bottom Horizontal Setback & Roof Width Chain: 3'-0" + 22'-0" + 3'-0" = 28'-0"
      svg += C.dimH(X(0), X(3), Y(-2.0), "3'-0\"", T, { extY: Y(0) });
      svg += C.dimH(X(3), X(13), Y(-2.0), "10'-0\" CARPORT", T, { extY: Y(0) });
      svg += C.dimH(X(13), X(15), Y(-2.0), "2'-0\"", T, { extY: Y(0) });
      svg += C.dimH(X(15), X(25), Y(-2.0), "10'-0\" ENTRY BAY", T, { extY: Y(0) });
      svg += C.dimH(X(25), X(28), Y(-2.0), "3'-0\"", T, { extY: Y(0) });
      svg += C.dimH(X(0), X(28), Y(-4.1), "28'-0\" PLOT FRONTAGE (25'-0\" ROOF SPAN W/ 1'-6\" SIDE EAVES)", T, { bold: true, fontSize: 10.5 });
    }

    svg += `</g>`;
    return svg;
  }

  /* ==========================================================================
     3. LONGITUDINAL BUILDING CROSS-SECTION A–A (46'-0" LENGTH + -5'-0" FOOTINGS)
        Shows complete vertical section from -5'-0" Footings to +28'-6" Ridge!
        Horizontal: by in [-3..49] (Rear 0' on Left -> Front 46' on Right)
     ========================================================================== */
  function drawLongitudinalSectionGroup(ox, oyGrade, sc, T, opts = {}) {
    // X(byFt): Rear wall by=0 is at ox, Front wall by=46 is at ox + 46*sc
    const X = ft => ox + ft * sc;
    const Y = elevFt => oyGrade - elevFt * sc;

    let svg = `<g id="building-section-group">`;

    // 1. Subgrade Earth Zone (-5'-6" to ±0'-0")
    svg += `
      <rect x="${n(X(-4))}" y="${n(Y(0))}" width="${n(54 * sc)}" height="${n(6.2 * sc)}" fill="url(#pat-earth)" />
      <line x1="${n(X(-4.5))}" y1="${n(Y(0))}" x2="${n(X(50.5))}" y2="${n(Y(0))}" stroke="${T.ink}" stroke-width="2.0" />
    `;

    // 2. Five Cut RC Pad Footings at Grid 1 (0.5'), Grid 2 (13.0'), Grid 3 (29.5'), Grid 4 (40.0'), Grid 5 (45.5') at Depth -5'-0"
    const gridFs = [
      { id: "1", ft: 0.5, w: 4.5 },
      { id: "2", ft: 13.0, w: 5.0 },
      { id: "3", ft: 29.5, w: 5.0 },
      { id: "4", ft: 40.0, w: 5.0 },
      { id: "5", ft: 45.5, w: 5.5 }
    ];
    for (const g of gridFs) {
      svg += `
        <!-- Grid Line -->
        <line x1="${n(X(g.ft))}" y1="${n(Y(31.2))}" x2="${n(X(g.ft))}" y2="${n(Y(-5.5))}" stroke="${T.grid}" stroke-width="0.75" stroke-dasharray="9 3 2 3" stroke-opacity="0.7" class="layer-grid" />
        <circle cx="${n(X(g.ft))}" cy="${n(Y(32.5))}" r="9.5" fill="${T.sheetBg}" stroke="${T.grid}" stroke-width="1.25" class="layer-grid" />
        <text x="${n(X(g.ft))}" y="${n(Y(32.5) + 3.5)}" text-anchor="middle" fill="${T.grid}" font-size="10" font-weight="700" class="cad-mono layer-grid">${g.id}</text>

        <!-- 3" PCC + 18" RC Pad Footing at -5'-0" + Column Neck -->
        <rect x="${n(X(g.ft - g.w / 2 - 0.2))}" y="${n(Y(-5.0))}" width="${n((g.w + 0.4) * sc)}" height="${n(0.3 * sc)}" fill="${T.porchFill}" stroke="${T.inkMid}" stroke-width="0.8" />
        <rect x="${n(X(g.ft - g.w / 2))}" y="${n(Y(-3.5))}" width="${n(g.w * sc)}" height="${n(1.5 * sc)}" fill="url(#pat-concrete)" stroke="${T.footingStroke}" stroke-width="1.35" />
        <rect x="${n(X(g.ft - 0.45))}" y="${n(Y(2.5))}" width="${n(0.9 * sc)}" height="${n(6.0 * sc)}" fill="url(#pat-concrete)" stroke="${T.footingStroke}" stroke-width="1.2" />
      `;
    }

    // 3. Plinth Fill (+0'-0" to +2'-2"), 4" Ground Slab (+2'-6" from 0..40'), Carport Slab (+0'-6" from 29.5..46') & Front Entry Steps
    svg += `
      <!-- Compacted Plinth Hardcore/Sand Fill under Enclosed House (by = 0..29.5) -->
      <rect x="${n(X(0.5))}" y="${n(Y(2.15))}" width="${n(29.0 * sc)}" height="${n(2.15 * sc)}" fill="${T.porchFill}" stroke="${T.inkMid}" stroke-width="0.9" />
      <!-- 4" RC Ground Floor Slab (+2'-6" FFL, by = 0..29.5, plus Living/Porch background to 46') -->
      <rect x="${n(X(0))}" y="${n(Y(2.5))}" width="${n(29.9 * sc)}" height="${n(0.45 * sc)}" fill="url(#pat-concrete)" stroke="${T.wallStroke}" stroke-width="1.5" />
      <!-- Carport Paver Slab at +0'-6" (by = 29.5..46.0) -->
      <rect x="${n(X(29.5))}" y="${n(Y(0.5))}" width="${n(17.5 * sc)}" height="${n(0.5 * sc)}" fill="url(#pat-pavers)" stroke="${T.wallStroke}" stroke-width="1.2" />
    `;

    // 4. Interior Spaces Backdrop (+2'-6" to +23'-6")
    svg += `
      <!-- Ground Floor Rooms: Kitchen (0..13), Bath 1 (13..18.2), N-S Stairwell (18.2..29.5), Carport (29.5..46) -->
      <rect x="${n(X(0.75))}" y="${n(Y(13.0))}" width="${n(12.25 * sc)}" height="${n(10.5 * sc)}" fill="${T.cardBg}" class="fill-zone" />
      <rect x="${n(X(13.0))}" y="${n(Y(13.0))}" width="${n(5.2 * sc)}" height="${n(10.5 * sc)}" fill="url(#pat-tile)" class="fill-zone" />
      <rect x="${n(X(18.2))}" y="${n(Y(13.0))}" width="${n(11.3 * sc)}" height="${n(10.5 * sc)}" fill="${T.porchFill}" class="fill-zone" />
      <rect x="${n(X(29.5))}" y="${n(Y(12.5))}" width="${n(16.5 * sc)}" height="${n(12.0 * sc)}" fill="${T.carportFill}" fill-opacity="0.55" class="fill-zone" />

      <!-- Upper Floor Rooms: Bedroom 3 (0..13), Shared Bath 3 (13..18.2), Stair Landing (18.2..29.5), Bedroom 2 (29.5..40), Front Balcony (40..46) -->
      <rect x="${n(X(0.75))}" y="${n(Y(23.5))}" width="${n(12.25 * sc)}" height="${n(10.0 * sc)}" fill="${T.woodFloor}" class="fill-zone" />
      <rect x="${n(X(13.0))}" y="${n(Y(23.5))}" width="${n(5.2 * sc)}" height="${n(10.0 * sc)}" fill="${T.woodFloor}" fill-opacity="0" />
      <rect x="${n(X(13.0))}" y="${n(Y(23.5))}" width="${n(5.2 * sc)}" height="${n(10.0 * sc)}" fill="url(#pat-tile)" class="fill-zone" />
      <rect x="${n(X(18.2))}" y="${n(Y(23.5))}" width="${n(11.3 * sc)}" height="${n(10.0 * sc)}" fill="${T.porchFill}" class="fill-zone" />
      <rect x="${n(X(29.5))}" y="${n(Y(23.5))}" width="${n(10.5 * sc)}" height="${n(10.0 * sc)}" fill="${T.woodFloor}" class="fill-zone" />
      <rect x="${n(X(40.0))}" y="${n(Y(23.5))}" width="${n(6.0 * sc)}" height="${n(10.0 * sc)}" fill="${T.skyBot}" fill-opacity="0.4" class="fill-zone" />
    `;

    // 5. North-South U-Staircase Flights in Longitudinal Section (by = 18.4..21.35 Flat Landing, 21.35..26.55 Flights, 26.55..29.1 Half-Landing!)
    let stairSteps = `<polyline points="`;
    for (let i = 0; i <= 8; i++) {
      const sx1 = X(21.35 + i * 0.65);
      const sy1 = Y(2.5 + i * 0.68);
      const sx2 = X(21.35 + (i + 1) * 0.65);
      stairSteps += `${n(sx1)},${n(sy1)} `;
      if (i < 8) stairSteps += `${n(sx2)},${n(sy1)} `;
    }
    stairSteps += `" fill="none" stroke="${T.ink}" stroke-width="1.35" />`;
    let stairUpper = `<polyline points="`;
    for (let i = 0; i <= 8; i++) {
      const sx1 = X(26.55 - i * 0.65);
      const sy1 = Y(8.1 + i * 0.675);
      const sx2 = X(26.55 - (i + 1) * 0.65);
      stairUpper += `${n(sx1)},${n(sy1)} `;
      if (i < 8) stairUpper += `${n(sx2)},${n(sy1)} `;
    }
    stairUpper += `" fill="none" stroke="${T.accent}" stroke-width="1.4" />`;
    svg += stairSteps + stairUpper;

    // 6. 100% SALVAGED TEAK STRUCTURAL UPPER FLOOR (+12'-4" Twin Girders + 2"×5" Joists + Wide Teak Planks @ +13'-6" FFL!)
    svg += `
      <!-- Salvaged 8"×8" Teak Columns rising from RC Plinth Pedestals (+2'-8") to Roof Plate (+23'-6") w/ Steel H-Splices -->
      ${[0.5, 13.0, 29.5, 40.0, 45.5].map(gx => `
        <rect x="${n(X(gx - 0.34))}" y="${n(Y(23.5))}" width="${n(0.68 * sc)}" height="${n(20.9 * sc)}" fill="url(#pat-timber)" fill-opacity="0.72" stroke="${T.timberStroke}" stroke-width="1.05" />
        <rect x="${n(X(gx - 0.42))}" y="${n(Y(2.85))}" width="${n(0.84 * sc)}" height="${n(0.35 * sc)}" fill="${T.roofDark}" />
        ${(gx < 29) ? `<rect x="${n(X(gx - 0.40))}" y="${n(Y(13.15))}" width="${n(0.80 * sc)}" height="${n(0.45 * sc)}" fill="${T.roofDark}" />` : ""}
      `).join("")}

      <!-- Full-House Salvaged Wide Teak Floorboards (+13'-4" to +13'-6") + 2"×5" Teak Joists (ဆင့် @ 16" c/c) -->
      <rect x="${n(X(0))}" y="${n(Y(13.55))}" width="${n(46.0 * sc)}" height="${n(0.22 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.35" />
      <rect x="${n(X(0))}" y="${n(Y(13.33))}" width="${n(46.0 * sc)}" height="${n(0.42 * sc)}" fill="${T.timberLight}" stroke="${T.timberStroke}" stroke-width="1.05" />
      ${Array.from({ length: 34 }, (_, k) => 1.2 + k * 1.33).map(jx => `<rect x="${n(X(jx - 0.08))}" y="${n(Y(13.33))}" width="${n(0.16 * sc)}" height="${n(0.42 * sc)}" fill="${T.timberStroke}" fill-opacity="0.75" />`).join("")}
      <!-- Waterproof SmartBoard + EPDM Tanking Line under Upper Bath 3 (by = 13.0..18.2) -->
      <line x1="${n(X(13.0))}" y1="${n(Y(13.58))}" x2="${n(X(18.2))}" y2="${n(Y(13.58))}" stroke="${T.waterStroke}" stroke-width="2.0" />

      <!-- Clamped Salvaged Twin Sandwich Teak Girders (ကပ်ကြေးရက်မ: 2×2.5"×8") at Grids 1, 2, Bath, 3, 4, 5 -->
      ${[0.5, 13.0, 18.2, 29.5, 40.0, 45.5].map(gx => `<rect x="${n(X(gx - 0.42))}" y="${n(Y(12.91))}" width="${n(0.84 * sc)}" height="${n(0.68 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.35" />`).join("")}

      <!-- Cut GF 9" Brick Masonry Walls (+2'-6" to +12'-11") & Lightweight UF Stucco SmartBoard Walls (+13'-6" to +23'-5") -->
      <rect x="${n(X(0))}" y="${n(Y(12.9))}" width="${n(0.75 * sc)}" height="${n(10.4 * sc)}" fill="url(#pat-masonry-cut)" stroke="${T.wallStroke}" stroke-width="1.5" />
      <rect x="${n(X(0.08))}" y="${n(Y(23.5))}" width="${n(0.55 * sc)}" height="${n(9.95 * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.35" />
      <rect x="${n(X(12.75))}" y="${n(Y(12.9))}" width="${n(0.5 * sc)}" height="${n(10.4 * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.2" />
      <rect x="${n(X(12.8))}" y="${n(Y(23.5))}" width="${n(0.4 * sc)}" height="${n(9.95 * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.15" />
      <rect x="${n(X(17.95))}" y="${n(Y(12.9))}" width="${n(0.5 * sc)}" height="${n(10.4 * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.2" />
      <rect x="${n(X(18.0))}" y="${n(Y(23.5))}" width="${n(0.4 * sc)}" height="${n(9.95 * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.15" />
      <rect x="${n(X(29.15))}" y="${n(Y(12.9))}" width="${n(0.7 * sc)}" height="${n(10.4 * sc)}" fill="url(#pat-masonry-cut)" stroke="${T.wallStroke}" stroke-width="1.4" />
      <rect x="${n(X(29.25))}" y="${n(Y(23.5))}" width="${n(0.5 * sc)}" height="${n(9.95 * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.25" />
      <!-- Front Balcony Cut Glass Door Wall at Grid 4 (by = 40.0, +13'-6" to +23'-6") -->
      <rect x="${n(X(39.72))}" y="${n(Y(23.5))}" width="${n(0.55 * sc)}" height="${n(2.0 * sc)}" fill="${T.wallFill}" stroke="${T.wallStroke}" stroke-width="1.3" />
      <rect x="${n(X(39.8))}" y="${n(Y(21.5))}" width="${n(0.4 * sc)}" height="${n(8.0 * sc)}" fill="${T.glassFill}" stroke="${T.wallStroke}" stroke-width="1.3" />

      <!-- Front Carport Continuous 2-Story 8"×8" Teak Post at Grid 5 (by = 45.5) on +2'-0" RC Pedestal + Railing -->
      <rect x="${n(X(45.1))}" y="${n(Y(12.5))}" width="${n(0.8 * sc)}" height="${n(10.5 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.3" />
      <rect x="${n(X(45.0))}" y="${n(Y(2.0))}" width="${n(1.0 * sc)}" height="${n(1.5 * sc)}" fill="url(#pat-concrete)" stroke="${T.wallStroke}" stroke-width="1.2" />
      <rect x="${n(X(45.1))}" y="${n(Y(23.5))}" width="${n(0.8 * sc)}" height="${n(10.0 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.3" />
      <!-- Balcony Railing (+13'-6" to +16'-8") -->
      <rect x="${n(X(45.75))}" y="${n(Y(16.7))}" width="${n(0.22 * sc)}" height="${n(3.2 * sc)}" fill="${T.wallStroke}" />
      <line x1="${n(X(40.2))}" y1="${n(Y(16.7))}" x2="${n(X(45.9))}" y2="${n(Y(16.7))}" stroke="${T.wallStroke}" stroke-width="1.5" />
    `;

    // 7. 22° Hip Roof Longitudinal Section (51'-0" Total Span: Rear Eave -2.5' -> Ridge 10.0'..36.0' @ +28'-6" -> Front Eave 48.5' @ +23'-6")
    svg += `
      <!-- Ceiling & Teak Eave Soffit Band at +23'-6" (by = -2.5 to 48.5) -->
      <rect x="${n(X(-2.5))}" y="${n(Y(23.6))}" width="${n(51.0 * sc)}" height="${n(0.45 * sc)}" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.4" />
      <!-- 22° Hip Roof Trapezoid Profile (+23'-6" Eave to +28'-6" Ridge, 5'-0" Rise!) -->
      <polygon points="${n(X(-2.5))},${n(Y(23.6))} ${n(X(10.0))},${n(Y(28.5))} ${n(X(36.0))},${n(Y(28.5))} ${n(X(48.5))},${n(Y(23.6))}"
        fill="url(#grad-roof)" fill-opacity="0.24" stroke="${T.wallStroke}" stroke-width="2.1" />
      <!-- Roof Truss / Rafter & King-Post Webbing -->
      ${[10.0, 16.5, 23.0, 29.5, 36.0].map(tx => `<line x1="${n(X(tx))}" y1="${n(Y(23.6))}" x2="${n(X(tx))}" y2="${n(Y(28.5))}" stroke="${T.timberStroke}" stroke-width="1.15" />`).join("")}
      <line x1="${n(X(-2.5))}" y1="${n(Y(23.6))}" x2="${n(X(10.0))}" y2="${n(Y(28.5))}" stroke="${T.timberStroke}" stroke-width="2.2" />
      <line x1="${n(X(48.5))}" y1="${n(Y(23.6))}" x2="${n(X(36.0))}" y2="${n(Y(28.5))}" stroke="${T.timberStroke}" stroke-width="2.2" />
    `;

    // 8. Room & Clear Ceiling Height Labels Inside Section Bays
    const fs = opts.compact ? 7.8 : 9.0;
    svg += `
      <text x="${n(X(6.8))}" y="${n(Y(8.2))}" text-anchor="middle" fill="${T.ink}" font-size="${fs}" font-weight="800">KITCHEN</text>
      <text x="${n(X(6.8))}" y="${n(Y(6.8))}" text-anchor="middle" fill="${T.dim}" font-size="${fs - 0.7}" font-weight="700" class="cad-mono">10'-4" CLEAR</text>

      <text x="${n(X(15.6))}" y="${n(Y(8.2))}" text-anchor="middle" fill="${T.ink}" font-size="${fs - 0.4}" font-weight="800">BATH 1</text>
      <text x="${n(X(23.8))}" y="${n(Y(11.4))}" text-anchor="middle" fill="${T.ink}" font-size="${fs - 0.4}" font-weight="800">N-S STAIR 18R</text>

      <text x="${n(X(37.5))}" y="${n(Y(7.5))}" text-anchor="middle" fill="${T.ink}" font-size="${fs}" font-weight="800">INTEGRATED CARPORT</text>
      <text x="${n(X(37.5))}" y="${n(Y(6.0))}" text-anchor="middle" fill="${T.accent}" font-size="${fs - 0.5}" font-weight="700" class="cad-mono">EL +0'-6" (11'-10" CLEAR)</text>

      <text x="${n(X(6.8))}" y="${n(Y(18.8))}" text-anchor="middle" fill="${T.ink}" font-size="${fs}" font-weight="800">BEDROOM 3</text>
      <text x="${n(X(6.8))}" y="${n(Y(17.4))}" text-anchor="middle" fill="${T.dim}" font-size="${fs - 0.7}" font-weight="700" class="cad-mono">9'-6" CLEAR</text>

      <text x="${n(X(15.6))}" y="${n(Y(18.8))}" text-anchor="middle" fill="${T.ink}" font-size="${fs - 0.4}" font-weight="800">BATH 3</text>
      <text x="${n(X(34.7))}" y="${n(Y(18.8))}" text-anchor="middle" fill="${T.ink}" font-size="${fs}" font-weight="800">BEDROOM 2</text>
      <text x="${n(X(43.0))}" y="${n(Y(18.8))}" text-anchor="middle" fill="${T.ink}" font-size="${fs - 0.7}" font-weight="800">BALCONY</text>

      <rect x="${n(X(12.2))}" y="${n(Y(26.7))}" width="${n(21.6 * sc)}" height="16" rx="3" fill="${T.cardBg}" fill-opacity="0.9" />
      <text x="${n(X(23.0))}" y="${n(Y(25.6))}" text-anchor="middle" fill="${T.accent}" font-size="${fs}" font-weight="800" class="cad-mono">22° STANDING-SEAM HIP ROOF (+5'-0" RISE)</text>
    `;

    // 9. Section Benchmarks & Dimension Chains
    if (opts.dims !== false) {
      const rEdge = X(50.2);
      svg += C.elevDatum(rEdge, Y(28.5), "+28'-6\"", "RIDGE PEAK", T, { side: "right", lineToX: X(36), accent: true });
      svg += C.elevDatum(rEdge, Y(23.5), "+23'-6\"", "EAVE LINE", T, { side: "right", lineToX: X(48.5) });
      svg += C.elevDatum(rEdge, Y(13.5), "+13'-6\"", "UPPER FFL", T, { side: "right", lineToX: X(46), accent: true });
      svg += C.elevDatum(rEdge, Y(2.5), "+2'-6\"", "GROUND FFL", T, { side: "right", lineToX: X(29.5), accent: true, yOffset: -11 });
      svg += C.elevDatum(rEdge, Y(0.0), "±0'-0\"", "SITE GRADE", T, { side: "right", lineToX: X(46), yOffset: 9 });
      svg += C.elevDatum(rEdge, Y(-5.0), "-5'-0\"", "FOOTING BASE", T, { side: "right", lineToX: X(48.2), accent: true, yOffset: 6 });

      // Left Vertical Height Breakdown Chain
      const lx = X(-5.0);
      svg += C.dimV(lx, Y(0), Y(-5.0), "5'-0\" FND", T, { bold: true });
      svg += C.dimV(lx, Y(2.5), Y(0), "2'-6\"", T);
      svg += C.dimV(lx, Y(13.5), Y(2.5), "11'-0\" GF", T, { bold: true });
      svg += C.dimV(lx, Y(23.5), Y(13.5), "10'-0\" UF", T, { bold: true });
      svg += C.dimV(lx, Y(28.5), Y(23.5), "5'-0\" ROOF", T, { bold: true });

      // Bottom Length Chain: 2'-6" Eave | 46'-0" Building | 2'-6" Eave = 51'-0" Roof
      svg += C.dimH(X(-2.5), X(0), Y(-6.8), "2'-6\"", T);
      svg += C.dimH(X(0), X(29.5), Y(-6.8), "29'-6\" ENCLOSED GF", T, { extY: Y(-5.0) });
      svg += C.dimH(X(29.5), X(46.0), Y(-6.8), "16'-6\" CARPORT", T, { extY: Y(-5.0) });
      svg += C.dimH(X(46.0), X(48.5), Y(-6.8), "2'-6\"", T);
      svg += C.dimH(X(0), X(46.0), Y(-9.1), "46'-0\" HOUSE FOOTPRINT (51'-0\" TOTAL ROOF SPAN)", T, { bold: true, fontSize: 10.5 });
    }

    svg += `</g>`;
    return svg;
  }

  /* ==========================================================================
     SHEET A-04: FRONT ELEVATION & LONGITUDINAL BUILDING HEIGHT SECTION
     ========================================================================== */
  function renderSheetA04(theme, layers) {
    const T = C.THEMES[theme] || C.THEMES.paper;

    // Place Front Elevation on Left (sc = 15.2 px/ft) and Longitudinal Section A-A on Bottom/Right!
    // Wait: let's check widths so BOTH fit side-by-side OR stacked cleanly in 1390 x 1180!
    // Let's check side-by-side vs top-and-bottom:
    // Front Elevation width = 34 ft * 14.5 = 493px + 130px benchmarks = 623px! Height = 36 ft * 14.5 = 522px!
    // Longitudinal Section width = 56 ft * 11.2 = 627px + 130px benchmarks = 757px! Height = 42 ft * 11.2 = 470px!
    // Look how awesome a split layout is:
    // - LEFT HALF (x = 155..620, sc = 15.6 px/ft): Large, dramatic FRONT (EAST) ARCHITECTURAL ELEVATION (yGrade = 610) + Facade Material Legend Box below it (y = 705..1160)!
    // - RIGHT HALF (x = 760..1360, sc = 10.2 px/ft): Large LONGITUDINAL CROSS-SECTION A–A (yGrade = 535) + COMPLETE FLOOR & ROOF HEIGHT SPECIFICATION MATRIX below it (y = 665..1160)!
    // Let's verify X coordinates so there is ZERO collision between Left Elevation right-dims and Right Section left-dims:
    // Left Elevation: ox = 152, sc = 13.8 -> X(0)=152, X(28)=538, rDim2 = X(32.2) = 152 + 444 = 596!
    // Right Section:  ox = 745, sc = 9.6 -> lx = X(-5.0) = 745 - 48 = 697! (101px clean gap between 596 and 697!!), and rEdge = X(50.2) = 745 + 482 = 1227, plus 110px right datum text = 1337 < 1410 title block!
    // ZERO OVERLAP GUARANTEED! Let's verify vertical range too:
    // Left Elevation: oyGrade = 595, sc = 13.8 -> Y(31.2) = 595 - 430 = 165; Y(-4.1) = 595 + 57 = 652!
    // Right Section:  oyGrade = 540, sc = 10.2 -> Y(33) = 540 - 336 = 204; Y(-9.1) = 540 + 93 = 633!

    const lowerCards = `
      <!-- Bottom-Left Card: Architectural Facade & Material Palette Key (y = 690..1175) -->
      <g transform="translate(52, 695)">
        <rect x="0" y="0" width="580" height="475" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
        <rect x="0" y="0" width="580" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="12" font-weight="800" letter-spacing="0.5">REFERENCE HOUSE FACADE MATERIALS &amp; ARCHITECTURAL DETAILS</text>

        <g transform="translate(20, 52)">
          <!-- Swatch 1: Standing Seam Roof -->
          <rect x="0" y="0" width="38" height="26" rx="3" fill="url(#grad-roof)" stroke="${T.wallStroke}" stroke-width="1.2" />
          <text x="52" y="11" fill="${T.ink}" font-size="10.8" font-weight="800">MATTE CHARCOAL STANDING-SEAM METAL HIP ROOF (22° PITCH)</text>
          <text x="52" y="25" fill="${T.inkMid}" font-size="9.6">16" wide concealed-clip panels, 1'-6" side eaves &amp; 2'-6" deep front/rear overhangs.</text>

          <!-- Swatch 2: Central Red-Brick Pier -->
          <rect x="0" y="44" width="38" height="26" rx="3" fill="url(#pat-brick)" stroke="${T.brickStroke}" stroke-width="1.2" />
          <text x="52" y="55" fill="${T.ink}" font-size="10.8" font-weight="800">EXPOSED TERRACOTTA RED-BRICK FEATURE PIER &amp; PLANTER</text>
          <text x="52" y="69" fill="${T.inkMid}" font-size="9.6">2'-0" × 2'-6" full-height brick spine (+0'-6" to +23'-6") anchoring the twin-bay symmetry.</text>

          <!-- Swatch 3: Teak Posts, Soffits & Vertical Louvers -->
          <rect x="0" y="88" width="38" height="26" rx="3" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.2" />
          <text x="52" y="99" fill="${T.ink}" font-size="10.8" font-weight="800">SALVAGED 8"×8" ANTIQUE TEAK POSTS, TWIN GIRDERS &amp; LOUVERS</text>
          <text x="52" y="113" fill="${T.inkMid}" font-size="9.6">18 sound 8"×8" yard posts on 14" RC pedestals + twin sandwich girders &amp; resawn louvers (Sheet T-01).</text>

          <!-- Swatch 4: Stucco & Black Metal -->
          <rect x="0" y="132" width="38" height="26" rx="3" fill="${T.porchFill}" stroke="${T.wallStroke}" stroke-width="1.2" />
          <text x="52" y="143" fill="${T.ink}" font-size="10.8" font-weight="800">WARM LIME-CEMENT STUCCO &amp; MATTE-BLACK HORIZONTAL RAILINGS</text>
          <text x="52" y="157" fill="${T.inkMid}" font-size="9.6">Breathable tropical off-white render paired with 3'-2" horizontal-rod black steel railings.</text>
        </g>

        <!-- Roof Pitch Triangle Geometry Diagram -->
        <g transform="translate(24, 250)">
          <rect x="0" y="0" width="532" height="202" rx="5" fill="${T.panelBg}" stroke="${T.borderSoft}" stroke-width="0.9" />
          <text x="16" y="22" fill="${T.accent}" font-size="10.5" font-weight="800">EXACT HIP ROOF SLOPE &amp; EAVE TRIGONOMETRY:</text>

          <polygon points="45,155 245,75 245,155" fill="${T.roofMid}" fill-opacity="0.22" stroke="${T.ink}" stroke-width="1.6" />
          <line x1="231" y1="155" x2="231" y2="141" stroke="${T.inkMid}" stroke-width="1" />
          <line x1="231" y1="141" x2="245" y2="141" stroke="${T.inkMid}" stroke-width="1" />
          <text x="86" y="149" fill="${T.accent}" font-size="11" font-weight="800" class="cad-mono">22.0°</text>
          <text x="145" y="176" text-anchor="middle" fill="${T.ink}" font-size="10" font-weight="700" class="cad-mono">HALF-SPAN = 12'-6" (25'-0" / 2)</text>
          <text x="255" y="120" fill="${T.accent}" font-size="10.5" font-weight="800" class="cad-mono">RISE = 5'-0"</text>

          <g transform="translate(335, 48)" font-size="9.8" fill="${T.inkMid}" class="cad-mono">
            <text x="0" y="0" fill="${T.ink}" font-weight="800">ROOF FORMULAS:</text>
            <text x="0" y="20">• Wall Width:   22'-0"</text>
            <text x="0" y="38">• Side Eaves:  + 3'-0" (2×1'-6")</text>
            <text x="0" y="56">• Total Span:   25'-0"</text>
            <text x="0" y="74">• Slope Ratio:  4.85 : 12 (22°)</text>
            <text x="0" y="92">• Rafter Len:   13'-5.6"</text>
            <text x="0" y="110" fill="${T.accent}" font-weight="700">• Ridge Peak:  +28'-6" EL</text>
          </g>
        </g>
      </g>

      <!-- Bottom-Right Card: Master Floor, Ceiling, Door & Roof Height Specification Table (y = 695..1175) -->
      <g transform="translate(658, 695)">
        <rect x="0" y="0" width="725" height="475" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.3" />
        <rect x="0" y="0" width="725" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="12" font-weight="800" letter-spacing="0.5">COMPLETE VERTICAL HEIGHTS &amp; LEVEL SPECIFICATION SCHEDULE</text>

        <g transform="translate(16, 52)" font-size="10">
          <text x="0" y="0" fill="${T.accent}" font-weight="800">BENCHMARK / ELEMENT</text>
          <text x="235" y="0" fill="${T.accent}" font-weight="800">ELEVATION (FROM ROAD)</text>
          <text x="415" y="0" fill="${T.accent}" font-weight="800">CLEAR / COMPONENT HEIGHT DETAIL</text>
          <line x1="0" y1="8" x2="692" y2="8" stroke="${T.border}" stroke-width="1.1" />

          ${[
            ["Footing Excavation Base", "EL -5'-0\" (-1.52 m)", "3\" PCC Bed + 15\"–18\" RC Pad Footing below Natural Grade"],
            ["Existing Front East Road", "EL ±0'-0\" (0.00 m)", "Reference Datum Benchmark at Front Gate Threshold"],
            ["Carport & Side Drain Walk", "EL +0'-6\" (+0.15 m)", "6\" Raised above Street Crown to Prevent Monsoon Backflow"],
            ["Ground Floor FFL & Porch", "EL +2'-6\" (+0.76 m)", "5 Concrete Risers × 6.0\" High (Matches Reference Photo)"],
            ["Ground Floor Window Sill / Head", "EL +5'-0\" / +9'-6\"", "2'-6\" Sill Height; 7'-0\" Standard Door/Window Head"],
            ["Main Double Teak Entry Door", "EL +2'-6\" to +10'-6\"", "8'-0\" Tall Statement Double Teak Entrance Door (D1)"],
            ["Ground Floor Clear Ceiling", "EL +12'-4\" / +12'-11\"", "Exposed Teak Twin Girders & 2\"×5\" Joists (11'-10\" in Carport)"],
            ["Upper (First) Floor FFL", "EL +13'-6\" (+4.11 m)", "100% Salvaged Teak Floor (18 N-S Risers × 7.33\" / 10\" Treads)"],
            ["Upper Balcony Railing Top", "EL +16'-8\" (+5.08 m)", "3'-2\" (38\") Safe Balustrade Height above Upper Floor"],
            ["Upper Balcony Glass Doors", "EL +13'-6\" to +21'-6\"", "8'-0\" Tall Glass Doors behind 8'-10\" Vertical Teak Louvers"],
            ["Upper Ceiling & Roof Eave", "EL +23'-6\" (+7.16 m)", "10'-0\" Upper Floor-to-Eave Height (9'-6\" Clear Ceiling)"],
            ["Hip Roof Central Ridge Peak", "EL +28'-6\" (+8.69 m)", "5'-0\" Roof Rise @ 22° Pitch • 28'-6\" Total Above Grade"]
          ].map((r, i) => {
            const ry = 28 + i * 33;
            const hi = i === 3 || i === 7 || i === 10 || i === 11;
            return `
              <rect x="-4" y="${ry - 16}" width="700" height="28" rx="2" fill="${hi ? T.accent : "transparent"}" fill-opacity="${hi ? 0.09 : 0}" />
              <text x="4" y="${ry}" fill="${T.ink}" font-weight="${hi ? 800 : 600}">${C.esc(r[0])}</text>
              <text x="235" y="${ry}" fill="${hi ? T.accent : T.dim}" font-weight="800" class="cad-mono">${C.esc(r[1])}</text>
              <text x="415" y="${ry}" fill="${T.inkMid}" font-size="9.4">${C.esc(r[2])}</text>
            `;
          }).join("")}
        </g>
      </g>
    `;

    const bodySvg = `
      <text x="52" y="54" fill="${T.ink}" font-size="15" font-weight="800" letter-spacing="0.6">FRONT (EAST) ELEVATION &amp; LONGITUDINAL SECTION A–A</text>
      <text x="52" y="73" fill="${T.inkMid}" font-size="10.8" font-weight="600">Complete Floor-to-Floor Heights, Plinth (+2'-6"), GF (11'-0"), UF (10'-0"), 22° Hip Roof (+5'-0") = +28'-6" Total Height</text>

      <!-- Left: Front Elevation -->
      <text x="162" y="128" fill="${T.accent}" font-size="12" font-weight="800" letter-spacing="0.6">1. FRONT (EAST) ARCHITECTURAL ELEVATION</text>
      ${drawFrontElevationGroup(162, 595, 13.6, T, { dims: true })}

      <!-- Right: Longitudinal Section A-A -->
      <text x="742" y="128" fill="${T.accent}" font-size="12" font-weight="800" letter-spacing="0.6">2. LONGITUDINAL CROSS-SECTION A–A (CARPORT, STAIR &amp; ROOMS)</text>
      ${drawLongitudinalSectionGroup(742, 548, 9.6, T, { dims: true })}

      ${lowerCards}
    `;

    const sidebarSvg = `
      ${C.sidebarTable(
        "KEY HEIGHT SUMMARY (QUICK REF)",
        ["LEVEL / ZONE", "HEIGHT", "DATUM EL"],
        [
          ["Footing Depth", "5'-0\" Deep", "-5'-0\""],
          ["Carport Slab", "6\" Above Rd", "+0'-6\""],
          ["Plinth Height", "2'-6\" (5 Steps)", "+2'-6\""],
          ["GF Floor-to-Floor", "11'-0\" Tall", "+13'-6\""],
          ["GF Clear Ceiling", "10'-4\" Clear", "+12'-10\""],
          ["Carport Clear", "11'-10\" Clear", "+12'-4\""],
          ["UF Floor-to-Eave", "10'-0\" Tall", "+23'-6\""],
          ["UF Clear Ceiling", "9'-6\" Clear", "+23'-0\""],
          ["Balcony Railing", "3'-2\" (38\")", "+16'-8\""],
          ["Hip Roof Rise", "5'-0\" (22°)", "+28'-6\""],
          ["Total Bldg Ht", "Grade to Peak", "28'-6\""],
          ["Total Struct Ht", "Ftg to Peak", "33'-6\""]
        ],
        [8, 128, 240],
        0,
        T,
        21
      )}

      ${C.sidebarTable(
        "FLOOR, COLUMN & WALL SYSTEM",
        ["ELEMENT", "STRUCTURE", "SPEC"],
        [
          ["14 Columns", "8\"×8\" Teak", "Zero RC Columns!"],
          ["Ground Slab", "4\" RC", "On 6\" Hardcore"],
          ["Upper Floor", "100% Teak", "Twin Girders+Joists"],
          ["GF Walls", "9\"/4.5\" Brick", "On PB1 Plinth Beam"],
          ["UF Walls", "SmartBoard", "Stucco Finish"],
          ["Hip Roof", "Teak Frame", "Standing-Seam 22°"]
        ],
        [8, 118, 212],
        312,
        T,
        21
      )}

      <g transform="translate(0, 498)">
        <rect x="0" y="0" width="326" height="120" rx="4" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="0.9" />
        <text x="12" y="20" fill="${T.accent}" font-size="10" font-weight="800">TROPICAL RAIN &amp; HEAT PROTECTION:</text>
        <text x="12" y="38" fill="${T.inkMid}" font-size="9.2">• +2'-6" elevated plinth protects all living rooms</text>
        <text x="20" y="52" fill="${T.inkMid}" font-size="9.2">against heavy monsoon street flooding &amp; dampness.</text>
        <text x="12" y="70" fill="${T.inkMid}" font-size="9.2">• 11'-0" GF &amp; 10'-0" UF heights promote stack-effect</text>
        <text x="20" y="84" fill="${T.inkMid}" font-size="9.2">cooling while keeping total height a graceful 28'-6".</text>
        <text x="12" y="102" fill="${T.inkMid}" font-size="9.2">• Vented attic air space under 22° metal hip roof.</text>
      </g>
    `;

    return C.renderSheetShell({
      sheetCode: "A-04",
      sheetTitle: "FRONT ELEVATION & HEIGHT SECTION",
      subtitle: "Plinth +2'-6\", GF 11'-0\", UF 10'-0\", 22° Hip Roof +5'-0\" = +28'-6\" Ridge",
      scaleLabel: "1/8\" = 1'-0\"",
      theme,
      layers,
      bodySvg,
      sidebarSvg
    });
  }

  /* ==========================================================================
     SHEET A-00: MASTER ALL-IN-ONE ARCHITECTURAL & STRUCTURAL DRAWING BOARD
     Monumental 2560 x 1820 Poster combining Site, Foundation, Ground Floor,
     Upper Floor, Front Elevation, Building Height Section & Footing Detail!
     ========================================================================== */
  function renderSheetA00(theme, layers) {
    const W = 2560;
    const H = 1820;
    const T = C.THEMES[theme] || C.THEMES.paper;
    const activeLayers = layers || { grid: true, dims: true, furn: true, fill: true };

    // Top Row (y = 95..1060): 4 Aligned Vertical Plans side by side!
    // Panel 1: SITE PLAN (86' x 28' @ sc = 8.4 -> w=235, h=722) at x=125..420
    // Panel 2: FOUNDATION PLAN (46' x 22' @ sc = 14.2 -> w=312, h=653) at x=620..980
    // Panel 3: GROUND FLOOR PLAN (46' x 22' @ sc = 14.2 -> w=312, h=653) at x=1215..1580
    // Panel 4: UPPER FLOOR PLAN (46' x 22' @ sc = 14.2 -> w=312, h=653) at x=1840..2205
    // Wait: let's check exact X spacing across 2560px width:
    //   Card 1 (Site Plan):       x = 42,   w = 525 (center ox = 195, oy = 185, sc = 8.2)
    //   Card 2 (Foundation Plan): x = 585,  w = 625 (ox = 775, oy = 215, sc = 14.0)
    //   Card 3 (Ground Floor):    x = 1228, w = 635 (ox = 1410, oy = 215, sc = 14.0)
    //   Card 4 (Upper Floor):     x = 1880, w = 638 (ox = 2055, oy = 215, sc = 14.0)
    //   Check right edge: 1880 + 638 = 2518 (leaves 42px right margin inside 2560! PERFECT SYMMETRY!)
    //
    // Bottom Row (y = 1068..1778, height = 710px):
    //   Card 5 (Front Elevation):         x = 42,   w = 760, h = 672 (ox = 185, oyGrade = 1595, sc = 13.5)
    //   Card 6 (Longitudinal Section AA): x = 820,  w = 885, h = 672 (ox = 945, oyGrade = 1545, sc = 10.6)
    //   Card 7 (Master Height/Area/Title):x = 1723, w = 795, h = 672 (Schedules, Footing Summary, Compass & Title Block!)

    const cardHeader = (x, y, w, h, badge, title, sub) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.5" />
      <rect x="${x}" y="${y}" width="${w}" height="38" rx="7" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1.1" />
      <rect x="${x + 10}" y="${y + 7}" width="52" height="24" rx="4" fill="${T.accent}" />
      <text x="${x + 36}" y="${y + 23}" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="800" class="cad-mono">${C.esc(badge)}</text>
      <text x="${x + 72}" y="${y + 20}" fill="${T.ink}" font-size="12.5" font-weight="800" letter-spacing="0.4">${C.esc(title)}</text>
      <text x="${x + 72}" y="${y + 33}" fill="${T.inkMid}" font-size="9.6" font-weight="600">${C.esc(sub)}</text>
    `;

    return `
      <svg class="cad-sheet-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
        ${C.buildDefsAndStyle(T, activeLayers)}
        <rect x="0" y="0" width="${W}" height="${H}" fill="${T.sheetBg}" />
        <rect x="20" y="20" width="${W - 40}" height="${H - 40}" fill="none" stroke="${T.border}" stroke-width="2.8" />
        <rect x="26" y="26" width="${W - 52}" height="${H - 52}" fill="none" stroke="${T.border}" stroke-width="0.95" />

        <!-- Top Master Banner -->
        <rect x="42" y="38" width="${W - 84}" height="48" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1.4" />
        <text x="62" y="68" fill="${T.ink}" font-size="18.5" font-weight="900" letter-spacing="0.6">TROPICAL TIMBER &amp; BRICK 2-STORY RESIDENCE — MASTER ARCHITECTURAL &amp; STRUCTURAL DRAWING PACKAGE</text>
        <text x="${W - 62}" y="67" text-anchor="end" fill="${T.accent}" font-size="13.5" font-weight="800" class="cad-mono">PLOT: 86'×28' | HOUSE: 46'×22' | SETBACKS: F 28' • B 12' • S 3' | HEIGHT: +28'-6"</text>

        <!-- ==================== TOP ROW: 4 COORDINATED PLANS ==================== -->
        <!-- 1. SITE & DRAINAGE PLAN -->
        ${cardHeader(42, 98, 525, 955, "A-01", "SITE & ROOF DRAINAGE PLAN", "86'-0\" × 28'-0\" East-Facing Plot • 42% Coverage")}
        ${P.drawSitePlanGroup(205, 206, 8.2, T, { dims: true, roadFt: 9 })}

        <!-- 2. FOUNDATION & COLUMN GRID PLAN -->
        ${cardHeader(585, 98, 625, 955, "S-01", "FOUNDATION & COLUMN GRID", "Pad Footings F1–F3 (-5'-0\"), Plinth Beams PB1")}
        ${P.drawFoundationGroup(782, 248, 14.0, T, { dims: true, compact: true })}

        <!-- 3. GROUND FLOOR PLAN -->
        ${cardHeader(1228, 98, 635, 955, "A-02", "GROUND FLOOR PLAN (+2'-6\")", "Carport (+0'-6\"), Porch, Living, Dining, Kitchen, 1BR")}
        ${P.drawGroundFloorGroup(1418, 266, 13.4, T, { dims: true, compact: true })}

        <!-- 4. UPPER FLOOR & ROOF OVERHANG PLAN -->
        ${cardHeader(1880, 98, 638, 955, "A-03", "UPPER FLOOR PLAN (+13'-6\")", "Twin Balconies, Master Suite, Bed 2 & 3, Shrine")}
        ${drawUpperFloorGroup(2066, 255, 13.8, T, { dims: true, compact: true })}

        <!-- ==================== BOTTOM ROW: ELEVATION, SECTION & MASTER SCHEDULES ==================== -->
        <!-- 5. FRONT (EAST) ARCHITECTURAL ELEVATION -->
        ${cardHeader(42, 1070, 760, 706, "A-04A", "FRONT (EAST) ARCHITECTURAL ELEVATION", "28'-0\" Frontage • Standing-Seam 22° Hip Roof, Red-Brick Pier, Teak Louvers & Carport")}
        ${drawFrontElevationGroup(208, 1658, 14.2, T, { dims: true })}

        <!-- 6. LONGITUDINAL BUILDING CROSS-SECTION A-A -->
        ${cardHeader(820, 1070, 885, 706, "A-04B", "LONGITUDINAL BUILDING SECTION A–A", "Footings (-5'-0\"), Plinth (+2'-6\"), GF (11'-0\"), UF (10'-0\"), Hip Roof (+5'-0\") = +28'-6\"")}
        ${drawLongitudinalSectionGroup(960, 1600, 11.4, T, { dims: true, compact: true })}

        <!-- 7. MASTER DATA, HEIGHT SCHEDULE, COMPASS & STAMP -->
        <g transform="translate(1723, 1070)">
          <rect x="0" y="0" width="795" height="706" rx="7" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1.5" />
          <rect x="0" y="0" width="795" height="38" rx="7" fill="${T.ink}" />
          <text x="18" y="24" fill="${T.sheetBg}" font-size="13" font-weight="800" letter-spacing="0.7">MASTER ARCHITECTURAL, STRUCTURAL &amp; VERTICAL HEIGHT SCHEDULES</text>

          <!-- Sub-Table A: Vertical Heights & Roof Details -->
          <g transform="translate(18, 54)">
            <rect x="0" y="0" width="465" height="352" rx="5" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="1" />
            <rect x="0" y="0" width="465" height="26" rx="5" fill="${T.accent}" fill-opacity="0.16" />
            <text x="12" y="17" fill="${T.accent}" font-size="10.8" font-weight="800">VERTICAL HEIGHTS &amp; ROOF DETAILS</text>
            ${[
              ["Footing Excavation Depth", "-5'-0\" below Road Grade", "F1: 4.5'×4.5' | F2: 5'×5' | F3: 5.5'×5.5'"],
              ["Existing Front Road Datum", "EL ±0'-0\"", "East Public Access Street"],
              ["Carport Paver Slab", "EL +0'-6\" (+6\" Rise)", "11'-10\" Clear Headroom below Beams"],
              ["Ground Floor FFL (Plinth)", "EL +2'-6\" (5 × 6\" Steps)", "Flood-Protected Main Living Level"],
              ["Ground Floor Height", "11'-0\" Floor-to-Floor", "10'-4\" Clear Ceiling | 8'-0\" Entry Door"],
              ["Upper (First) Floor FFL", "EL +13'-6\" (100% Teak)", "Twin Girders + 2\"×5\" Joists (18R × 7.33\")"],
              ["Balcony Railing & Louvers", "3'-2\" Rail (+16'-8\")", "8'-10\" Tall Vertical Teak Sun Louvers"],
              ["Upper Floor to Eave Line", "10'-0\" Floor-to-Eave", "EL +23'-6\" Soffit (9'-6\" Clear Ceiling)"],
              ["Standing-Seam Hip Roof", "22.0° Pitch (+5'-0\" Rise)", "25'-0\" × 51'-0\" (1'-6\" Side / 2'-6\" F&B)"],
              ["Total Ridge Peak Height", "EL +28'-6\" Above Grade", "33'-6\" Total from Footing Base to Peak"]
            ].map((row, idx) => {
              const ry = 45 + idx * 31;
              return `
                <text x="12" y="${ry}" fill="${T.ink}" font-size="10" font-weight="700">${C.esc(row[0])}</text>
                <text x="182" y="${ry}" fill="${T.accent}" font-size="9.8" font-weight="800" class="cad-mono">${C.esc(row[1])}</text>
                <text x="12" y="${ry + 12}" fill="${T.inkSoft}" font-size="8.7">${C.esc(row[2])}</text>
                <line x1="10" y1="${ry + 17}" x2="455" y2="${ry + 17}" stroke="${T.borderSoft}" stroke-width="0.45" stroke-opacity="0.6" />
              `;
            }).join("")}
          </g>

          <!-- Sub-Table B: Area & Setback Compliance + Compass Rose -->
          <g transform="translate(500, 54)">
            <rect x="0" y="0" width="277" height="205" rx="5" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="1" />
            <rect x="0" y="0" width="277" height="26" rx="5" fill="${T.accent}" fill-opacity="0.16" />
            <text x="12" y="17" fill="${T.accent}" font-size="10.5" font-weight="800">AREA &amp; SETBACK SUMMARY</text>
            ${[
              ["Plot Dimensions", "86'-0\" × 28'-0\" (2,408 sf)"],
              ["House Footprint", "46'-0\" × 22'-0\" (1,012 sf)"],
              ["Front / Back Yard", "28'-0\" Front / 12'-0\" Back"],
              ["Left / Right Sides", "3'-0\" Each (1'-6\" Eave)"],
              ["GF Conditioned", "770 sq ft + 242 Porch/Car"],
              ["UF Conditioned", "880 sq ft + 132 Balconies"],
              ["Total Built GFA", "2,024 sq ft (4BR / 3BA)"]
            ].map((r, idx) => `
              <text x="12" y="${44 + idx * 23}" fill="${T.inkMid}" font-size="9.5" font-weight="600">${C.esc(r[0])}:</text>
              <text x="266" y="${44 + idx * 23}" text-anchor="end" fill="${T.ink}" font-size="9.5" font-weight="800" class="cad-mono">${C.esc(r[1])}</text>
            `).join("")}

            <!-- Compass Rose Card -->
            <rect x="0" y="218" width="277" height="134" rx="5" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="1" />
            ${C.compassRose(78, 285, 36, T)}
            <text x="155" y="266" fill="${T.ink}" font-size="10" font-weight="800">TRUE ORIENTATION:</text>
            <text x="155" y="283" fill="${T.inkMid}" font-size="9.2">• Front Road: EAST</text>
            <text x="155" y="298" fill="${T.inkMid}" font-size="9.2">• Entry/Living: NORTH</text>
            <text x="155" y="313" fill="${T.inkMid}" font-size="9.2">• Carport/Wet: SOUTH</text>
            <text x="155" y="328" fill="${T.inkMid}" font-size="9.2">• Backyard: WEST</text>
          </g>

          <!-- Sub-Panel C: Compact Footing + Salvaged 8x8 Teak Summary (y = 422..580) -->
          <g transform="translate(18, 422)">
            <rect x="0" y="0" width="759" height="158" rx="5" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="1" />
            <text x="16" y="22" fill="${T.ink}" font-size="11" font-weight="800">100% SALVAGED 8"×8" TEAK COLUMNS, TEAK UPPER FLOOR &amp; TEAK ROOF SUMMARY (SHEET T-01):</text>
            <text x="16" y="42" fill="${T.inkMid}" font-size="9.5">• <tspan fill="${T.ink}" font-weight="700">15 RC Pad Footings (-5'-0") + 14 RC Pedestals:</tspan> F1×6 (4.5'×4.5'), F2×8 (5'×5'), F3×1 (5.5'×5.5' at Brick Pier B5) + PB1 Tie Beams.</text>
            <text x="16" y="61" fill="${T.inkMid}" font-size="9.5">• <tspan fill="${T.accent}" font-weight="800">ALL 14 Grid Columns = 8"×8" Salvaged Teak (Zero RC Columns!):</tspan> 6 continuous 2-story posts (TP-01..06 @ A5,C5,A4,C4,A3,C3) + 8 GF posts</text>
            <text x="24" y="77" fill="${T.inkMid}" font-size="9.5">(TP-07..14) + 8 UF posts (TP-15..18 halved = 8 × 9'-9") bolted w/ concealed steel H-splice collars; TP-19* resawn for 2" stair treads &amp; plugs.</text>
            <text x="16" y="96" fill="${T.inkMid}" font-size="9.5">• <tspan fill="${T.ink}" font-weight="700">100% Teak Upper Floor &amp; Roof:</tspan> Photo-2 Twin Girders + 2"×5" Joists + Teak Planks (SmartBoard+EPDM in Baths); Photo-3 Teak Hip-Roof Frame.</text>
            <g transform="translate(16, 124)">
              ${C.scaleBar(0, 0, 14.0, T, [0, 5, 10, 20])}
            </g>
          </g>

          <!-- Master Stamp Footer -->
          <g transform="translate(18, 594)">
            <rect x="0" y="0" width="759" height="94" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.6" />
            <rect x="615" y="0" width="144" height="94" rx="6" fill="${T.accent}" fill-opacity="0.16" />
            <line x1="615" y1="0" x2="615" y2="94" stroke="${T.border}" stroke-width="1.4" />
            <text x="20" y="26" fill="${T.accent}" font-size="10.5" font-weight="800" letter-spacing="1">COMPLETE ARCHITECTURAL &amp; STRUCTURAL MASTER SHEET</text>
            <text x="20" y="50" fill="${T.ink}" font-size="18" font-weight="900">46'-0" × 22'-0" RESIDENCE ON 86'-0" × 28'-0" PLOT</text>
            <text x="20" y="73" fill="${T.inkMid}" font-size="11" font-weight="600" class="cad-mono">SITE PLAN • FOUNDATION • GROUND FLOOR • UPPER FLOOR • ELEVATION • SECTION</text>
            <text x="687" y="28" text-anchor="middle" fill="${T.inkSoft}" font-size="10" font-weight="800">MASTER SHEET</text>
            <text x="687" y="68" text-anchor="middle" fill="${T.accent}" font-size="34" font-weight="900" class="cad-mono">A-00</text>
          </g>
        </g>
      </svg>
    `;
  }

  return {
    drawUpperFloorGroup,
    drawRoofFramingInset,
    drawFrontElevationGroup,
    drawLongitudinalSectionGroup,
    renderSheetA03,
    renderSheetA04,
    renderSheetA00
  };
})();
