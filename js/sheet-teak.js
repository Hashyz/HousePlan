/* ============================================================================
   SHEET T-01: SALVAGED 8"×8" ANTIQUE TEAK INVENTORY, 14-COLUMN 2-STORY CUT-MAP,
               TWIN-GIRDER + H-SPLICE JOINERY & YARD STACKING LOGISTICS PLAN
   ============================================================================ */

window.SHEET_TEAK = (function () {
  const C = window.CAD;
  const n = C.n;

  // Complete 19-post inventory (18 sound 8"x8" posts + 1 damaged 8"x8" post -> ALL 14 Grid Columns × 2 Stories = ZERO RC Columns!)
  const POST_ALLOCATIONS = [
    { id: "TP-01", stockFt: 21.5, cutFt: 20.85, zone: "2-Story Continuous Column @ Grid A5 (Carport/Balc)", offcut: "End-Grain Trim (တိုင်ရှည်)" },
    { id: "TP-02", stockFt: 21.0, cutFt: 20.50, zone: "2-Story Continuous Column @ Grid C5 / 5C (Porch/Balc)", offcut: "End-Grain Trim (တိုင်ရှည်)" },
    { id: "TP-03", stockFt: 21.5, cutFt: 20.85, zone: "2-Story Continuous Column @ Grid A4 (Carport/Bed 2)", offcut: "End-Grain Trim (တိုင်ရှည်)" },
    { id: "TP-04", stockFt: 21.0, cutFt: 20.50, zone: "2-Story Continuous Column @ Grid C4 (Entry/Master)", offcut: "End-Grain Trim (တိုင်ရှည်)" },
    { id: "TP-05", stockFt: 21.0, cutFt: 20.50, zone: "2-Story Continuous Column @ Grid A3 (Carport/Stair)", offcut: "End-Grain Trim (တိုင်ရှည်)" },
    { id: "TP-06", stockFt: 21.0, cutFt: 20.50, zone: "2-Story Continuous Column @ Grid C3 (Living/Master)", offcut: "End-Grain Trim (တိုင်ရှည်)" },
    { id: "TP-07", stockFt: 17.5, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid B4 (Entry/Living Spine)", offcut: "7'-1\" → D1 Double Door Left 4\"×8\" Jamb" },
    { id: "TP-08", stockFt: 17.5, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid B3 (Stair/Living Portal)", offcut: "7'-1\" → D1 Double Door Right 4\"×8\" Jamb" },
    { id: "TP-09", stockFt: 17.0, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid A2 (Kitchen/Bath Spine)", offcut: "6'-8\" → Rip 2 × Lower N-S Stair Stringers" },
    { id: "TP-10", stockFt: 17.0, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid B2 (Dining/Bed 1 Center)", offcut: "6'-8\" → Rip 2 × Upper N-S Stair Stringers" },
    { id: "TP-11", stockFt: 17.0, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid C2 (North Garden Wall)", offcut: "6'-8\" → 11'-6\" Vehicle Gate Hinge Post" },
    { id: "TP-12", stockFt: 16.5, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid A1 (SW Kitchen Corner)", offcut: "6'-1\" → 4'-0\" Entry Gate Frame Posts" },
    { id: "TP-13", stockFt: 18.5, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid B1 (Rear Center Spine)", offcut: "8'-1\" → Carport Companion Post B5-W" },
    { id: "TP-14", stockFt: 17.5, cutFt: 10.35, zone: "GF 8\"×8\" Column @ Grid C1 (NW Bed 1 Corner)", offcut: "7'-1\" → Upstairs Shrine Honor Pillars (×2)" },
    { id: "TP-15", stockFt: 20.0, cutFt: 9.75, split2: true, zone: "HALVED (2×9'-9\"): UF Columns @ B4-UF & B3-UF", offcut: "H-Spliced atop TP-07 & TP-08 @ +13'-0\"" },
    { id: "TP-16", stockFt: 20.0, cutFt: 9.75, split2: true, zone: "HALVED (2×9'-9\"): UF Columns @ A2-UF & B2-UF", offcut: "H-Spliced atop TP-09 & TP-10 @ +13'-0\"" },
    { id: "TP-17", stockFt: 19.8, cutFt: 9.75, split2: true, zone: "HALVED (2×9'-9\"): UF Columns @ C2-UF & A1-UF", offcut: "H-Spliced atop TP-11 & TP-12 @ +13'-0\"" },
    { id: "TP-18", stockFt: 19.8, cutFt: 9.75, split2: true, zone: "HALVED (2×9'-9\"): UF Columns @ B1-UF & C1-UF", offcut: "H-Spliced atop TP-13 & TP-14 @ +13'-0\"" },
    { id: "TP-19*", stockFt: 17.0, cutFt: 11.5, damaged: true, zone: "DAMAGED POST: Resaw 18 × 2\" Stair Treads", offcut: "Matching-Grain Mortise Plugs (သပ်)" }
  ];

  /* --------------------------------------------------------------------------
     PANEL 1: VISUAL CUT-MAP OF ALL 19 (18 SOUND + 1 DAMAGED) 8"x8" TEAK POSTS
     -------------------------------------------------------------------------- */
  function drawPostCutMap(dx, dy, T) {
    const W = 724;
    const H = 562;
    const barX = 68;
    const scX = 14.0; // 21.5 ft * 14.0 = 301 px bar zone (x = 68..369), leaving x = 382..714 clear for assignment text!

    let ruler = "";
    for (const ft of [0, 5, 10, 15, 21]) {
      const rx = barX + ft * scX;
      ruler += `
        <line x1="${n(rx)}" y1="54" x2="${n(rx)}" y2="${H - 42}" stroke="${T.borderSoft}" stroke-width="0.6" stroke-dasharray="3 3" />
        <text x="${n(rx)}" y="49" text-anchor="middle" fill="${T.inkSoft}" font-size="8.8" font-weight="700" class="cad-mono">${ft}'</text>
      `;
    }

    let bars = "";
    POST_ALLOCATIONS.forEach((p, idx) => {
      const ry = 60 + idx * 24.3;
      const bh = 15.5;
      const totalW = p.stockFt * scX;

      bars += `<text x="14" y="${n(ry + 11.5)}" fill="${p.damaged ? T.grid : T.ink}" font-size="9.2" font-weight="800" class="cad-mono">${C.esc(p.id)}</text>`;

      if (p.damaged) {
        const badW = 5.5 * scX;
        const goodW = p.cutFt * scX;
        bars += `
          <rect x="${barX}" y="${n(ry)}" width="${n(badW)}" height="${bh}" rx="2" fill="${T.grid}" fill-opacity="0.24" stroke="${T.grid}" stroke-width="1.1" />
          <line x1="${barX}" y1="${n(ry)}" x2="${n(barX + badW)}" y2="${n(ry + bh)}" stroke="${T.grid}" stroke-width="1" />
          <line x1="${barX}" y1="${n(ry + bh)}" x2="${n(barX + badW)}" y2="${n(ry)}" stroke="${T.grid}" stroke-width="1" />
          <rect x="${n(barX + badW + 2)}" y="${n(ry)}" width="${n(goodW - 2)}" height="${bh}" rx="2" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.1" />
          <text x="${n(barX + badW + goodW / 2)}" y="${n(ry + 11)}" text-anchor="middle" fill="${T.ink}" font-size="7.8" font-weight="800" class="cad-mono">SALVAGE 11'-6" TREADS + PLUGS</text>
        `;
      } else if (p.split2) {
        // Halved 20' post yielding TWO 9'-9" Upper-Floor 8"x8" columns!
        const halfW = p.cutFt * scX;
        bars += `
          <rect x="${barX}" y="${n(ry)}" width="${n(halfW - 1.5)}" height="${bh}" rx="2" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.15" />
          <rect x="${n(barX + 5)}" y="${n(ry + 2.2)}" width="64" height="11" rx="1.5" fill="${T.cardBg}" fill-opacity="0.88" />
          <text x="${n(barX + 37)}" y="${n(ry + 10.6)}" text-anchor="middle" fill="${T.ink}" font-size="7.8" font-weight="800" class="cad-mono">9'-9" UF-A</text>

          <rect x="${n(barX + halfW + 1.5)}" y="${n(ry)}" width="${n(halfW - 1.5)}" height="${bh}" rx="2" fill="url(#pat-timber)" stroke="${T.accent}" stroke-width="1.25" />
          <rect x="${n(barX + halfW + 6.5)}" y="${n(ry + 2.2)}" width="64" height="11" rx="1.5" fill="${T.cardBg}" fill-opacity="0.88" />
          <text x="${n(barX + halfW + 38.5)}" y="${n(ry + 10.6)}" text-anchor="middle" fill="${T.accent}" font-size="7.8" font-weight="800" class="cad-mono">9'-9" UF-B</text>
        `;
      } else {
        const cutW = p.cutFt * scX;
        const offW = Math.max(0, totalW - cutW - 2.5);
        bars += `
          <!-- Primary Structural Column Cut -->
          <rect x="${barX}" y="${n(ry)}" width="${n(cutW)}" height="${bh}" rx="2" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.15" />
          <rect x="${n(barX + 4)}" y="${n(ry + 2.2)}" width="${n(Math.min(54, cutW - 8))}" height="11" rx="1.5" fill="${T.cardBg}" fill-opacity="0.88" />
          <text x="${n(barX + 31)}" y="${n(ry + 10.6)}" text-anchor="middle" fill="${T.ink}" font-size="7.9" font-weight="800" class="cad-mono">${C.fmtFtIn(p.cutFt)}</text>
          <!-- Heavy 8"x8" Offcut Reuse -->
          ${offW > 12 ? `
            <rect x="${n(barX + cutW + 2.5)}" y="${n(ry)}" width="${n(offW)}" height="${bh}" rx="2" fill="${T.timberLight}" stroke="${T.timberStroke}" stroke-width="0.9" stroke-dasharray="3 2" />
          ` : ""}
        `;
      }

      // Assignment text column
      bars += `
        <text x="380" y="${n(ry + 10)}" fill="${p.split2 ? T.accent : T.ink}" font-size="8.8" font-weight="700">${C.esc(p.zone)}</text>
        <text x="380" y="${n(ry + 19.5)}" fill="${T.inkSoft}" font-size="7.7">↳ ${C.esc(p.offcut)}</text>
      `;
    });

    return `
      <g transform="translate(${n(dx)}, ${n(dy)})">
        <rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.35" />
        <rect x="0" y="0" width="${W}" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="11.2" font-weight="800" letter-spacing="0.3">1/T-01: ALL 14 GRID COLUMNS FROM YOUR 18+1 SALVAGED 8"×8" TEAK POSTS (ZERO RC COLUMNS!)</text>
        ${ruler}
        ${bars}
        <!-- Legend Footer -->
        <g transform="translate(16, ${H - 22})" font-size="8.4" font-weight="700">
          <rect x="0" y="-9" width="15" height="10" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1" />
          <text x="20" y="0" fill="${T.ink}">8"×8" Column Cut (2-Story / GF / UF)</text>

          <rect x="202" y="-9" width="15" height="10" fill="${T.timberLight}" stroke="${T.timberStroke}" stroke-width="0.9" stroke-dasharray="3 2" />
          <text x="222" y="0" fill="${T.inkMid}">6'–8' Heavy Offcut (Stairs/Doors/Gates)</text>

          <rect x="424" y="-9" width="15" height="10" fill="${T.grid}" fill-opacity="0.25" stroke="${T.grid}" stroke-width="1" />
          <text x="444" y="0" fill="${T.grid}">TP-19 Defect Excised (18 Treads + Plugs)</text>
        </g>
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     PANEL 2: TWIN SANDWICH GIRDER (ကပ်ကြေးရက်မ) & STEEL H-SPLICE JOINERY DETAIL
     -------------------------------------------------------------------------- */
  function drawTwinGirderJoinery(dx, dy, T) {
    const W = 608;
    const H = 562;
    return `
      <g transform="translate(${n(dx)}, ${n(dy)})">
        <rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.35" />
        <rect x="0" y="0" width="${W}" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="11.1" font-weight="800" letter-spacing="0.3">2/T-01: TWIN GIRDER (ကပ်ကြေးရက်မ), H-SPLICE COLLAR &amp; TEAK FLOOR DETAIL</text>

        <!-- Left Graphic: Cross-Section of Upper Post + Steel H-Splice + Lower 8"x8" Post + Clamped Twin Girders + Joists -->
        <g transform="translate(26, 56)">
          <!-- Upper Floor Salvaged 8"x8" Column (TP-15A..18B) rising above +13'-6" -->
          <rect x="102" y="2" width="56" height="54" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.6" />

          <!-- Salvaged Wide Teak Floorboards (Left) & Bath SmartBoard + EPDM + Tile (Right) -->
          <rect x="12" y="42" width="90" height="12" fill="url(#pat-deck)" stroke="${T.timberStroke}" stroke-width="1.2" />
          <rect x="158" y="42" width="90" height="12" fill="url(#pat-tile)" stroke="${T.waterStroke}" stroke-width="1.2" />
          <line x1="158" y1="56" x2="248" y2="56" stroke="${T.waterStroke}" stroke-width="2.4" stroke-dasharray="6 2" />

          <!-- Salvaged 2"x5" Teak Floor Joist (ဆင့် @ 16" c/c) running perpendicular across Twin Girders -->
          <rect x="12" y="58" width="236" height="36" fill="${T.timberLight}" stroke="${T.timberStroke}" stroke-width="1.3" />

          <!-- Lower Ground-Floor 8"x8" Salvaged Teak Column (TP-07..14) -->
          <rect x="102" y="94" width="56" height="212" fill="url(#pat-timber)" stroke="${T.timberStroke}" stroke-width="1.7" />

          <!-- Concealed 3/8" Matte-Black Structural Steel H-Splice Sleeve joining GF & UF 8"x8" Posts! -->
          <rect x="99" y="28" width="62" height="126" fill="none" stroke="${T.roofDark}" stroke-width="3.2" />
          <line x1="99" y1="94" x2="161" y2="94" stroke="${T.accent}" stroke-width="2.0" stroke-dasharray="4 2" />
          <circle cx="116" cy="40" r="2.6" fill="${T.roofDark}" />
          <circle cx="144" cy="40" r="2.6" fill="${T.roofDark}" />
          <circle cx="116" cy="144" r="2.6" fill="${T.roofDark}" />
          <circle cx="144" cy="144" r="2.6" fill="${T.roofDark}" />

          <!-- Twin Salvaged 2.5"x8" Sandwich Girders (ကပ်ကြေးရက်မ) clamping Left & Right cheeks of 8"x8" Post! -->
          <rect x="78" y="94" width="24" height="62" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.6" />
          <rect x="158" y="94" width="24" height="62" fill="url(#pat-timber)" stroke="${T.wallStroke}" stroke-width="1.6" />
          <!-- X-diagonals indicating cut timber cross-section on Twin Girders -->
          <line x1="78" y1="94" x2="102" y2="156" stroke="${T.wallStroke}" stroke-width="0.9" />
          <line x1="102" y1="94" x2="78" y2="156" stroke="${T.wallStroke}" stroke-width="0.9" />
          <line x1="158" y1="94" x2="182" y2="156" stroke="${T.wallStroke}" stroke-width="0.9" />
          <line x1="182" y1="94" x2="158" y2="156" stroke="${T.wallStroke}" stroke-width="0.9" />

          <!-- 2 x 5/8" Ø Matte-Black Through-Bolts clamping Twin Girders + H-Splice + 8"x8" Post -->
          <line x1="70" y1="112" x2="190" y2="112" stroke="${T.roofDark}" stroke-width="3.0" />
          <line x1="70" y1="136" x2="190" y2="136" stroke="${T.roofDark}" stroke-width="3.0" />
          <rect x="71" y="106" width="7" height="12" fill="${T.roofDark}" />
          <rect x="182" y="106" width="7" height="12" fill="${T.roofDark}" />
          <rect x="71" y="130" width="7" height="12" fill="${T.roofDark}" />
          <rect x="182" y="130" width="7" height="12" fill="${T.roofDark}" />

          <!-- Dutchman / Butterfly Mortise Plug (သပ်) patched cleanly in middle of post shaft! -->
          <rect x="102" y="210" width="18" height="34" fill="${T.timberLight}" stroke="${T.accent}" stroke-width="1.4" />
          <text x="94" y="230" text-anchor="end" fill="${T.accent}" font-size="8.6" font-weight="800" class="cad-mono">PLUG (သပ်)</text>

          <!-- Dimension below 8"x8" post -->
          ${C.dimH(102, 158, 322, "8\" × 8\" TEAK", T, { extY: 306, bold: true, fontSize: 9.0 })}
          ${C.dimH(78, 182, 176, "12.5\" CLAMPED NODE", T, { extY: 156, fontSize: 8.6 })}
        </g>

        <!-- Right Callouts for Twin-Girder & H-Splice Detail -->
        <g transform="translate(288, 76)" fill="${T.ink}" font-size="9.4">
          <text x="0" y="0" font-weight="800" fill="${T.accent}">1. FULL-HOUSE TEAK FLOOR &amp; BATH TANKING:</text>
          <text x="8" y="15" fill="${T.inkMid}">• Wide salvaged teak floorboards across all dry rooms.</text>
          <text x="8" y="29" fill="${T.inkMid}">• Bath 2 &amp; 3: 3/4" SmartBoard + 2-coat EPDM membrane</text>
          <text x="8" y="43" fill="${T.inkMid}">  turned 8" up walls + tile (100% leak-proof!).</text>

          <text x="0" y="68" font-weight="800" fill="${T.accent}">2. PHOTO-2 JOISTS (ဆင့် @ 16" C/C):</text>
          <text x="8" y="83" fill="${T.inkMid}">• Donor house 2"×5" teak joists span 10'-6" across</text>
          <text x="8" y="97" fill="${T.inkMid}">  Grids A–B–C, left exposed &amp; oiled downstairs!</text>

          <text x="0" y="122" font-weight="800" fill="${T.accent}">3. TWIN GIRDERS (ရက်မ) &amp; STEEL H-SPLICE:</text>
          <text x="8" y="137" fill="${T.inkMid}">• Twin 2.5"×8" girders clamp all 14 teak columns.</text>
          <text x="8" y="151" fill="${T.inkMid}">• 8 spliced columns (B4,B3,A2..C1) bolt end-to-end</text>
          <text x="8" y="165" fill="${T.inkMid}">  inside 3/8" matte-black steel H-collars @ +13'-0".</text>

          <text x="0" y="190" font-weight="800" fill="${T.accent}">4. PHOTO-3 TEAK HIP ROOF (ဒိုင်း / မြှား / ထုပ်):</text>
          <text x="8" y="205" fill="${T.inkMid}">• Salvaged teak rafters, purlins, collar ties &amp; wall</text>
          <text x="8" y="219" fill="${T.inkMid}">  plates frame the 22° hip roof under metal panels.</text>
          <text x="8" y="233" fill="${T.inkMid}">• Old mortise holes plugged w/ TP-19 heartwood (သပ်).</text>
        </g>

        <!-- Bottom Box inside Panel 2: Complete Donor-House Photo-2 Floor & Photo-3 Roof Timber Mapping -->
        <g transform="translate(16, 396)">
          <rect x="0" y="0" width="576" height="150" rx="4" fill="${T.panelBg}" stroke="${T.borderSoft}" stroke-width="0.95" />
          <text x="12" y="20" fill="${T.ink}" font-size="10.1" font-weight="800">YOUR DISMANTLED FLOOR (PHOTO 2) &amp; ROOF (PHOTO 3) TIMBERS → 100% REUSE MAP:</text>
          ${[
            ["Twin Girders (ရက်မ)", "Photo 2 Sandwich Beams", "Full-House +13'-0\" Structural Floor Girders (Grids A–C / 1–5)"],
            ["Floor Joists (ဆင့်)", "Photo 2 (2\"×5\" @ 16\")", "Full 46'×22' Upper Floor Joists (Exposed Teak Ceilings Below!)"],
            ["Wide Floorboards (ပျဉ်)", "Photo 2 (~850+ sq ft)", "100% Upper Dry Rooms + Balconies + GF Guest Bed 1 + Door D1"],
            ["Roof Framing (ဒိုင်း/မြှား)", "Photo 3 Rafters/Purlins", "22° Hip Roof Rafters, Purlins, King-Posts (ထုပ်) & Wall-Plates"],
            ["Gable Planks (ပျဉ်ထောင်)", "Exterior Teak Boards", "Rip-Sawn into 1\"×4\" Eave Soffits & 1.5\"×3\" Balcony Sun Louvers"]
          ].map((r, i) => `
            <text x="12" y="${41 + i * 22}" fill="${T.accent}" font-size="9.0" font-weight="800">${C.esc(r[0])}</text>
            <text x="145" y="${41 + i * 22}" fill="${T.ink}" font-size="8.8" font-weight="700" class="cad-mono">${C.esc(r[1])}</text>
            <text x="276" y="${41 + i * 22}" fill="${T.inkMid}" font-size="8.9">${C.esc(r[2])}</text>
          `).join("")}
        </g>
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     PANEL 3: ON-SITE 86'x28' YARD TEAK STACKING & EXCAVATION STAGING PLAN
     -------------------------------------------------------------------------- */
  function drawYardStagingPlan(dx, dy, T) {
    const W = 1350;
    const H = 508;
    const px0 = 58;
    const py0 = 96;
    const sc = 9.0; // 86*9 = 774px wide, 28*9 = 252px tall

    return `
      <g transform="translate(${n(dx)}, ${n(dy)})">
        <rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="${T.cardBg}" stroke="${T.border}" stroke-width="1.35" />
        <rect x="0" y="0" width="${W}" height="32" rx="6" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1" />
        <text x="16" y="21" fill="${T.ink}" font-size="11.6" font-weight="800" letter-spacing="0.4">3/T-01: ON-SITE 86'×28' YARD TEAK STACKING SHED (USING OLD CGI SHEETS) &amp; EXCAVATION LOGISTICS</text>

        <!-- Horizontal 86' x 28' Lot (Left = West 12' Back, Middle = 46' House Excavation, Right = East 28' Front Yard) -->
        <rect x="${px0}" y="${py0}" width="${86 * sc}" height="${28 * sc}" fill="${T.lotGrass}" class="fill-zone" stroke="${T.border}" stroke-width="2" />

        <!-- Rear 12' Soil Stockpile Zone (x = 0..12') -->
        <rect x="${px0 + 4}" y="${py0 + 4}" width="${12 * sc - 8}" height="${28 * sc - 8}" fill="${T.earthFill}" stroke="${T.inkMid}" stroke-width="1" stroke-dasharray="5 3" />
        <text x="${px0 + 6 * sc}" y="${py0 + 13 * sc}" text-anchor="middle" fill="${T.ink}" font-size="9.2" font-weight="800">BACK 12' YARD</text>
        <text x="${px0 + 6 * sc}" y="${py0 + 15 * sc}" text-anchor="middle" fill="${T.inkMid}" font-size="8.2">Backfill Soil Stack</text>

        <!-- Middle 46' x 22' Foundation Excavation Zone (x = 12'..58', y = 3'..25') -->
        <rect x="${px0 + 12 * sc}" y="${py0 + 3 * sc}" width="${46 * sc}" height="${22 * sc}" fill="${T.footingFill}" fill-opacity="0.55" stroke="${T.footingStroke}" stroke-width="1.6" stroke-dasharray="7 3" />
        <text x="${px0 + 35 * sc}" y="${py0 + 13.2 * sc}" text-anchor="middle" fill="${T.footingStroke}" font-size="11" font-weight="800">PHASE 1: 46'-0" × 22'-0" FOOTINGS &amp; 14 RC PEDESTALS (-5'-0")</text>
        <text x="${px0 + 35 * sc}" y="${py0 + 15.4 * sc}" text-anchor="middle" fill="${T.inkMid}" font-size="9.2" class="cad-mono">Keep ALL salvaged teak ≥ 6'-0" clear of footing trenches &amp; wet concrete splash!</text>

        <!-- Front 28' Yard TOP HALF (North-East, x = 61'..84', y = 2'..14.5'): TEMPORARY SALVAGED TEAK STORAGE & CARPENTRY SHED! -->
        <rect x="${px0 + 61 * sc}" y="${py0 + 1.8 * sc}" width="${23 * sc}" height="${12.8 * sc}" rx="3" fill="url(#pat-timber)" fill-opacity="0.32" stroke="${T.accent}" stroke-width="2.0" />
        <!-- Stacked 18–21' 8x8 Teak Post Bars inside Shed on 4 rows of concrete blocks -->
        ${[3.6, 5.6, 7.6, 9.6].map(ryFt => `<line x1="${px0 + 62.5 * sc}" y1="${py0 + ryFt * sc}" x2="${px0 + 82.5 * sc}" y2="${py0 + ryFt * sc}" stroke="${T.timberStroke}" stroke-width="3.2" />`).join("")}
        ${[64, 69, 74, 79].map(bxFt => `<line x1="${px0 + bxFt * sc}" y1="${py0 + 2.6 * sc}" x2="${px0 + bxFt * sc}" y2="${py0 + 11.0 * sc}" stroke="${T.ink}" stroke-width="1.4" stroke-dasharray="2 2" />`).join("")}
        <rect x="${px0 + 62 * sc}" y="${py0 + 11.2 * sc}" width="${21 * sc}" height="24" rx="2" fill="${T.cardBg}" fill-opacity="0.92" />
        <text x="${px0 + 72.5 * sc}" y="${py0 + 12.6 * sc}" text-anchor="middle" fill="${T.accent}" font-size="9.2" font-weight="800">TEMP TEAK SHED (23' × 13')</text>
        <text x="${px0 + 72.5 * sc}" y="${py0 + 13.9 * sc}" text-anchor="middle" fill="${T.ink}" font-size="8.0" font-weight="700">Roofed w/ Old Donor CGI Sheets!</text>

        <!-- Front 28' Yard BOTTOM HALF (South-East Driveway Zone, x = 58'..86', y = 16'..27'): Clear Truck, Sand, Brick & Mixer Access -->
        <rect x="${px0 + 59 * sc}" y="${py0 + 16.2 * sc}" width="${26 * sc}" height="${10.2 * sc}" fill="${T.paverFill}" fill-opacity="0.5" stroke="${T.waterStroke}" stroke-width="1.3" stroke-dasharray="6 3" />
        <text x="${px0 + 72 * sc}" y="${py0 + 20.8 * sc}" text-anchor="middle" fill="${T.waterStroke}" font-size="9.8" font-weight="800">11'-6" CLEAR TRUCK &amp; MIXER LANE ← EAST ROAD</text>
        <text x="${px0 + 72 * sc}" y="${py0 + 22.8 * sc}" text-anchor="middle" fill="${T.inkMid}" font-size="8.2">Rebar, Sand, Brick &amp; SmartBoard Access (Zero Re-Handling)</text>

        <!-- East Road Strip on Right of Staging Plan -->
        <rect x="${px0 + 86 * sc + 3}" y="${py0 - 8}" width="32" height="${28 * sc + 16}" fill="${T.slabFill}" stroke="${T.borderSoft}" stroke-width="0.9" />
        <g transform="translate(${px0 + 86 * sc + 22}, ${py0 + 14 * sc}) rotate(-90)">
          <text x="0" y="0" text-anchor="middle" fill="${T.ink}" font-size="9.5" font-weight="800" letter-spacing="1">EAST FRONT ROAD</text>
        </g>

        <!-- Staging Dimensions -->
        ${C.dimH(px0, px0 + 12 * sc, py0 - 20, "12'-0\" BACK", T)}
        ${C.dimH(px0 + 12 * sc, px0 + 58 * sc, py0 - 20, "46'-0\" HOUSE EXCAVATION", T, { bold: true })}
        ${C.dimH(px0 + 58 * sc, px0 + 86 * sc, py0 - 20, "28'-0\" FRONT YARD (TEAK SHED + ACCESS)", T, { bold: true })}
        ${C.dimV(px0 - 22, py0, py0 + 28 * sc, "28'-0\" LOT", T, { bold: true })}

        <!-- Bottom Left Note under Plot -->
        <rect x="${px0}" y="${py0 + 28 * sc + 18}" width="${86 * sc}" height="118" rx="5" fill="${T.panelBg}" stroke="${T.borderSoft}" stroke-width="0.9" />
        <text x="${px0 + 14}" y="${py0 + 28 * sc + 38}" fill="${T.accent}" font-size="10.2" font-weight="800">HOW TO STACK YOUR 19 (8"×8") TEAK POSTS, FLOORING &amp; ROOF TIMBERS TODAY:</text>
        <text x="${px0 + 14}" y="${py0 + 28 * sc + 57}" fill="${T.inkMid}" font-size="9.4">1. <tspan fill="${T.ink}" font-weight="700">Elevate 12" Off Soil:</tspan> Set 4 level rows of concrete blocks spaced every 5'-0" in the North-East front yard corner so 18'–21' posts never bow or touch damp earth.</text>
        <text x="${px0 + 14}" y="${py0 + 28 * sc + 75}" fill="${T.inkMid}" font-size="9.4">2. <tspan fill="${T.ink}" font-weight="700">1"×1" Air Stickers &amp; End-Grain Seal:</tspan> Place 1" dry wood strips between layers of floorboards/joists/rafters for breeze; brush wax on freshly cut 8"×8" ends.</text>
        <text x="${px0 + 14}" y="${py0 + 28 * sc + 93}" fill="${T.inkMid}" font-size="9.3">3. <tspan fill="${T.ink}" font-weight="700">Reuse Old Donor CGI Roof Sheets:</tspan> Build a sloped rain roof over the stack using your dismantled zinc sheets (open sides—never wrap tight in plastic).</text>
        <text x="${px0 + 14}" y="${py0 + 28 * sc + 111}" fill="${T.inkMid}" font-size="9.0">4. <tspan fill="${T.ink}" font-weight="700">Fast 2-Story Erection:</tspan> Once the 14 RC pedestals cure, carpenters bolt all 14 teak columns, twin girders, joists &amp; roof rafters rapidly (no 28-day slab wait!).</text>

        <!-- Right Box inside Panel 3: 5-Step Antique Teak Prep & Milling Checklist (x = 886..1332) -->
        <g transform="translate(888, 52)">
          <rect x="0" y="0" width="442" height="436" rx="5" fill="${T.panelBg}" stroke="${T.border}" stroke-width="1.1" />
          <rect x="0" y="0" width="442" height="28" rx="5" fill="${T.ink}" />
          <text x="14" y="18" fill="${T.sheetBg}" font-size="10.4" font-weight="800" letter-spacing="0.5">5-STEP ANTIQUE TEAK RESTORATION WORKFLOW</text>

          <g transform="translate(16, 48)" font-size="9.6">
            <text x="0" y="0" fill="${T.accent}" font-weight="800">STEP 1 — SORT BY LENGTH &amp; DE-NAIL</text>
            <text x="0" y="16" fill="${T.inkMid}">Pull all old iron spikes &amp; bolts; reserve your 6 longest (~21')</text>
            <text x="0" y="30" fill="${T.inkMid}">posts as TP-01..06 (2-story) &amp; next 4 (~20') as TP-15..18 (halved).</text>

            <text x="0" y="58" fill="${T.accent}" font-weight="800">STEP 2 — WASH &amp; BORATE ANTI-BORER TREATMENT</text>
            <text x="0" y="74" fill="${T.inkMid}">Stiff-brush mud/moss, let dry 48 hrs, and brush 2 coats of deep-</text>
            <text x="0" y="88" fill="${T.inkMid}">penetrating Borate / Solignum clear preservative into all joints.</text>

            <text x="0" y="116" fill="${T.accent}" font-weight="800">STEP 3 — MORTISE PLUGGING (သပ်) FROM TP-19</text>
            <text x="0" y="132" fill="${T.inkMid}">Square old through-mortise pockets on exposed columns</text>
            <text x="0" y="146" fill="${T.inkMid}">and bond matching antique teak plugs from TP-19 w/ D4 PU glue.</text>

            <text x="0" y="174" fill="${T.accent}" font-weight="800">STEP 4 — LIGHT 4-SIDE SKIM PLANING (7.75" × 7.75")</text>
            <text x="0" y="190" fill="${T.inkMid}">Skim-plane just 1/8" per face to reveal golden-brown antique</text>
            <text x="0" y="204" fill="${T.inkMid}">heartwood while keeping full structural 8"×8" mass!</text>

            <text x="0" y="232" fill="${T.accent}" font-weight="800">STEP 5 — UV MARINE TEAK / TUNG OIL SEAL</text>
            <text x="0" y="248" fill="${T.inkMid}">Apply 3 coats matte UV Teak/Tung Oil (breathable satin finish);</text>
            <text x="0" y="262" fill="${T.inkMid}">seal all bottom/spliced end-grain w/ epoxy before bolting into</text>
            <text x="0" y="276" fill="${T.inkMid}">the 14 steel base U-shoes &amp; 8 steel H-splice collars.</text>

            <rect x="0" y="302" width="410" height="68" rx="4" fill="${T.cardBg}" stroke="${T.accent}" stroke-width="1" />
            <text x="12" y="322" fill="${T.ink}" font-size="10" font-weight="800">MASSIVE CONCRETE &amp; TIMBER SAVINGS:</text>
            <text x="12" y="340" fill="${T.accent}" font-size="9.5" font-weight="700" class="cad-mono">• Eliminates 14 RC Columns + Entire 1,012 sf Upper RC Slab!</text>
            <text x="12" y="356" fill="${T.inkMid}" font-size="9.2">• 100% of your dismantled posts, floor &amp; roof teak put to work!</text>
          </g>
        </g>
      </g>
    `;
  }

  /* --------------------------------------------------------------------------
     RENDER FULL SHEET T-01 (1800 x 1240)
     -------------------------------------------------------------------------- */
  function renderSheetT01(theme, layers) {
    const T = C.THEMES[theme] || C.THEMES.paper;

    const bodySvg = `
      <text x="48" y="50" fill="${T.ink}" font-size="15" font-weight="800" letter-spacing="0.6">100% SALVAGED TEAK STRUCTURE: 14-COLUMN CUT-MAP, FLOOR &amp; ROOF REUSE PLAN</text>
      <text x="48" y="68" fill="${T.inkMid}" font-size="10.6" font-weight="600">All 14 Grid Columns (A1–C5), Full Upper Floor (Photo-2 Girders/Joists/Planks) &amp; 22° Hip Roof (Photo-3 Rafters/Purlins) from Your Dismantled House</text>
      ${drawPostCutMap(48, 84, T)}
      ${drawTwinGirderJoinery(788, 84, T)}
      ${drawYardStagingPlan(48, 664, T)}
    `;

    const sidebarSvg = `
      ${C.sidebarTable(
        "19 TEAK POSTS → ALL 14 GRID COLUMNS",
        ["POSTS", "QTY", "2-STORY STRUCTURAL ROLE"],
        [
          ["TP-01..06", "6 Pcs", "6 Continuous 2-Story (A3–C5)"],
          ["TP-07..14", "8 Pcs", "8 GF Columns (B4,B3,A2..C1)"],
          ["↳ Offcuts", "(8×~7')", "Stair Stringers, D1 & Gates"],
          ["TP-15..18", "4 Pcs", "Halved → 8 UF Columns (9'-9\")"],
          ["TP-19*", "1 Pc", "Damaged → 18 Treads & Plugs"],
          ["TOTAL", "19 Pcs", "All 14 Grids × 2F = 0 RC Cols!"]
        ],
        [8, 84, 134],
        0,
        T,
        22
      )}

      ${C.sidebarTable(
        "PHOTO-2 FLOOR & PHOTO-3 ROOF COVERAGE",
        ["ZONE / ELEMENT", "AREA", "DONOR TEAK SOURCE"],
        [
          ["UF 3 Bedrooms+WIC", "484 sq ft", "Photo-2 Wide Planks"],
          ["UF Shrine & Hall", "218 sq ft", "Photo-2 Wide Planks"],
          ["Twin Balconies", "132 sq ft", "Photo-2 Gap Decking"],
          ["GF Guest Bed 1", "150 sq ft", "Photo-2 Planks on DPM"],
          ["UF Bath 2 & 3", "106 sq ft", "SmartBoard+EPDM+Tile"],
          ["22° Hip Roof", "1,275 sf", "Photo-3 Rafters/Purlins"]
        ],
        [8, 130, 198],
        204,
        T,
        21
      )}

      <g transform="translate(0, 408)">
        <rect x="0" y="0" width="326" height="206" rx="4" fill="${T.cardBg}" stroke="${T.borderSoft}" stroke-width="0.9" />
        <text x="12" y="20" fill="${T.accent}" font-size="10" font-weight="800">STEEL HARDWARE SHOPPING LIST (FOR TEAK):</text>
        <text x="12" y="39" fill="${T.inkMid}" font-size="9.1">• 14 × Matte-Black 3/8" Steel Base U-Shoes (7.75" ID)</text>
        <text x="20" y="53" fill="${T.inkMid}" font-size="9.1">bolted atop all 14 RC Pedestals (A1–C5).</text>
        <text x="12" y="71" fill="${T.inkMid}" font-size="9.1">• 8 × Concealed 3/8" Steel H-Splice Collars (14" tall)</text>
        <text x="20" y="85" fill="${T.inkMid}" font-size="9.1">joining GF posts TP-07..14 to UF posts TP-15A..18B.</text>
        <text x="12" y="103" fill="${T.inkMid}" font-size="9.1">• 64 × 5/8" Ø Black/Galv Hex Bolts (14" len) + 3"×3"</text>
        <text x="20" y="117" fill="${T.inkMid}" font-size="9.1">Square Washers for Twin Sandwich Girders &amp; Splices.</text>
        <text x="12" y="135" fill="${T.inkMid}" font-size="9.1">• 60 × Galvanized Joist Hurricane Ties (2"×5" Joists).</text>
        <text x="12" y="153" fill="${T.inkMid}" font-size="9.1">• 4 Sheets 3/4" SmartBoard + 2-Coat EPDM Waterproof</text>
        <text x="20" y="167" fill="${T.inkMid}" font-size="9.1">Membrane Kit (for upstairs Bath 2 &amp; Bath 3).</text>
        <text x="12" y="187" fill="${T.accent}" font-size="9.0" font-weight="700">• 5 L Borate Preservative + 15 L UV Marine Teak Oil.</text>
      </g>
    `;

    return C.renderSheetShell({
      sheetCode: "T-01",
      sheetTitle: "100% SALVAGED TEAK STRUCTURE PLAN",
      subtitle: "14-Column 2-Story Cut-Map, H-Splice Joinery, Floor/Roof Reuse & Yard Shed",
      scaleLabel: "AS SHOWN",
      theme,
      layers,
      bodySvg,
      sidebarSvg
    });
  }

  return {
    POST_ALLOCATIONS,
    renderSheetT01
  };
})();
