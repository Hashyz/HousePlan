/* ============================================================================
   HOUSEPLAN WORKSTATION CONTROLLER — MWILLOW-INSPIRED UI/UX EDITION
   2D Vector CAD + 3D Orbit/X-Ray + Touch/Pinch + EN/မြန်မာ i18n + Notched Cards
   ============================================================================ */

(function () {
  const SHEET_META = {
    "A-00": {
      title: "Master All-in-One Architectural, Structural & Salvaged Teak Board",
      titleMm: "ပင်မဗိသုကာ၊ အုတ်မြစ် နှင့် ကျွန်းသစ်ဖွဲ့စည်းပုံ ပေါင်းစပ်ပုံစံချပ်ကြီး",
      fileSlug: "00_Master_All_In_One_Board",
      render: (t, l) => window.SHEETS_UPPER.renderSheetA00(t, l),
      w: 2560,
      h: 1820,
      exportScale: 2.0
    },
    "T-01": {
      title: "100% Salvaged 8\"×8\" Antique Teak Cut-Map, H-Splices, Floor & Roof Plan",
      titleMm: "၈\"×၈\" ကျွန်းတိုင် (၁၄) တိုင်၊ ကပ်ကြေးရက်မ၊ ဆင့် နှင့် အမိုးဒိုင်း/မြှား အသုံးပြုပုံ",
      fileSlug: "06_T01_Salvaged_Teak_Reuse_And_Joinery_Plan",
      render: (t, l) => window.SHEET_TEAK.renderSheetT01(t, l),
      w: 1800,
      h: 1240,
      exportScale: 2.0
    },
    "3D": {
      title: "Interactive 3D Architectural Massing & 14-Column Teak X-Ray Skeleton",
      titleMm: "3D အိမ်ပုံစံအပြည့်အစုံ နှင့် ကျွန်းတိုင် (၁၄) တိုင် X-Ray ဖွဲ့စည်းပုံ",
      fileSlug: "08_3D_Architectural_And_Teak_View",
      is3D: true,
      w: 1800,
      h: 1200,
      exportScale: 2.0
    },
    "A-01": {
      title: "Site, Setback & Roof Drainage Plan (86'-0\" × 28'-0\" East Plot)",
      titleMm: "မြေကွက်အနေအထား (၈၆' × ၂၈')၊ ခြံစည်းရိုးအကွာအဝေး နှင့် ရေနုတ်မြောင်းပုံစံ",
      fileSlug: "01_A01_Site_And_Drainage_Plan",
      render: (t, l) => window.SHEETS_PLAN.renderSheetA01(t, l),
      w: 1800,
      h: 1240,
      exportScale: 2.0
    },
    "S-01": {
      title: "Foundation, 15 Pad Footings & 14× 8\"×8\" Teak Pedestal Grid Plan",
      titleMm: "အုတ်မြစ်ဖောင်ဒေးရှင်း (၁၅) ကျင်း (-၅ ပေ) နှင့် ကျွန်းတိုင်ခုံ (၁၄) ခု ပုံစံ",
      fileSlug: "02_S01_Foundation_And_Grid_Plan",
      render: (t, l) => window.SHEETS_PLAN.renderSheetS01(t, l),
      w: 1800,
      h: 1240,
      exportScale: 2.0
    },
    "A-02": {
      title: "Ground Floor Plan — EL +2'-6\" Plinth / +0'-6\" Carport (46' × 22')",
      titleMm: "မြေညီထပ်အခန်းဖွဲ့ပုံစံ — ကြမ်းခင်းအမြင့် +၂'-၆\" နှင့် ကားဂိုဒေါင် +၀'-၆\"",
      fileSlug: "03_A02_Ground_Floor_Plan",
      render: (t, l) => window.SHEETS_PLAN.renderSheetA02(t, l),
      w: 1800,
      h: 1240,
      exportScale: 2.0
    },
    "A-03": {
      title: "Upper Floor Salvaged-Teak Plan — EL +13'-6\" & 22° Hip Roof Framing",
      titleMm: "အပေါ်ထပ် ကျွန်းကြမ်းခင်းအခန်းဖွဲ့ပုံစံ (+၁၃'-၆\") နှင့် ၂၂° လေးဘက်ချအမိုးပုံစံ",
      fileSlug: "04_A03_Upper_Floor_And_Roof_Plan",
      render: (t, l) => window.SHEETS_UPPER.renderSheetA03(t, l),
      w: 1800,
      h: 1240,
      exportScale: 2.0
    },
    "A-04": {
      title: "Front (East) Elevation & Longitudinal Building Height Section (+28'-6\")",
      titleMm: "အရှေ့ဘက်မျက်နှာစာပုံ နှင့် အဆောက်အအုံအမြင့်ပိုင်းဖြတ်ပုံ (ခေါင်အမြင့် +၂၈'-၆\")",
      fileSlug: "05_A04_Elevation_And_Height_Section",
      render: (t, l) => window.SHEETS_UPPER.renderSheetA04(t, l),
      w: 1800,
      h: 1240,
      exportScale: 2.0
    }
  };

  // Preserve headless export hooks
  window.CAD_SHEET_META = SHEET_META;
  window.renderSheetSvgString = function (sheetId, themeName, layersObj) {
    const entry = SHEET_META[sheetId] || SHEET_META["A-00"];
    if (entry.is3D) return "";
    return entry.render(themeName || "paper", layersObj || { grid: true, dims: true, furn: true, fill: true });
  };

  // All 10 Pre-Rendered Ultra-HD Gallery Cards
  const GALLERY_CARDS = [
    {
      idx: "01",
      code: "A-00",
      cat: "master3d",
      tint: "tint-terracotta",
      img: "exports/00_Master_All_In_One_Board.png",
      res: "5120 × 3640 px",
      titleEn: "Master All-in-One Board",
      titleMm: "ပင်မပေါင်းစပ်ဗိသုကာပုံစံချပ်ကြီး",
      subEn: "Site · Foundation · GF/UF Plans · Elevation & Section",
      subMm: "မြေကွက်၊ အုတ်မြစ်၊ အခန်းဖွဲ့ နှင့် အမြင့်ပိုင်းဖြတ်ပုံအစုံ",
      actionSheet: "A-00",
      actionTheme: "paper"
    },
    {
      idx: "02",
      code: "3D · EXT",
      cat: "master3d",
      tint: "tint-sky",
      img: "exports/08_3D_Architectural_Exterior_View.png",
      res: "3600 × 2400 px",
      titleEn: "3D Exterior Facade View",
      titleMm: "3D အပြင်ပိုင်းမျက်နှာစာမြင်ကွင်း",
      subEn: "Standing-Seam Hip Roof · Brick Pier · Frangipani Porch",
      subMm: "သံပြားအမိုး၊ အုတ်တိုင်မကြီး နှင့် တရုတ်စကားပင်ဝင်ပေါက်",
      actionSheet: "3D",
      actionPreset: "front"
    },
    {
      idx: "03",
      code: "3D · X-RAY",
      cat: "master3d",
      tint: "tint-teak",
      img: "exports/09_3D_XRay_Salvaged_Teak_Skeleton.png",
      res: "3600 × 2400 px",
      titleEn: "3D X-Ray Teak Skeleton",
      titleMm: "3D X-Ray ကျွန်းသစ်ဖွဲ့စည်းပုံအပြည့်",
      subEn: "All 14× 8\"×8\" Teak Columns · Full Joists & Roof Frame",
      subMm: "၈\"×၈\" ကျွန်းတိုင် (၁၄) တိုင်၊ ကပ်ကြေးရက်မ၊ ဆင့် နှင့် အမိုးဒိုင်း",
      actionSheet: "3D",
      actionPreset: "xray"
    },
    {
      idx: "04",
      code: "T-01",
      cat: "struct",
      tint: "tint-teak",
      img: "exports/06_T01_Salvaged_Teak_Reuse_And_Joinery_Plan.png",
      res: "3600 × 2480 px",
      titleEn: "100% Salvaged Teak Plan",
      titleMm: "ကျွန်းသစ်ဟောင်း ဖြတ်တောက်မှုနှင့် ဆက်နည်းပုံစံ",
      subEn: "18+1 Post Cut-Map · Steel H-Splice · Yard Storage Shed",
      subMm: "ကျွန်းတိုင် (၁၉) တိုင် ဖြတ်ပုံ၊ H-Splice ဆက်နည်း နှင့် ယာယီသစ်ရုံ",
      actionSheet: "T-01",
      actionTheme: "paper"
    },
    {
      idx: "05",
      code: "S-01",
      cat: "struct",
      tint: "tint-terracotta",
      img: "exports/02_S01_Foundation_And_Grid_Plan.png",
      res: "3600 × 2480 px",
      titleEn: "Foundation & 14-Post Grid",
      titleMm: "အုတ်မြစ်ဖောင်ဒေးရှင်း နှင့် ကျွန်းတိုင်ခုံပုံစံ",
      subEn: "15 RC Pad Footings (-5'-0\") · 14 Teak Pedestal U-Shoes",
      subMm: "RC ဖောင်ဒေးရှင်း (၁၅) ကျင်း နှင့် သံဖိနပ်ခုံအသေးစိတ်",
      actionSheet: "S-01",
      actionTheme: "paper"
    },
    {
      idx: "06",
      code: "A-01",
      cat: "arch",
      tint: "tint-mint",
      img: "exports/01_A01_Site_And_Drainage_Plan.png",
      res: "3600 × 2480 px",
      titleEn: "Site & Roof Drainage Plan",
      titleMm: "မြေကွက် နှင့် ရေနုတ်မြောင်းပုံစံ (၈၆' × ၂၈')",
      subEn: "28' Front · 12' Back · 3' Sides · Septic & Water Tank",
      subMm: "ရှေ့ ၂၈'၊ နောက် ၁၂'၊ ဘေး ၃' စီ နှင့် ရေကန်/မိလ္လာကန်နေရာ",
      actionSheet: "A-01",
      actionTheme: "paper"
    },
    {
      idx: "07",
      code: "A-02",
      cat: "arch",
      tint: "tint-terracotta",
      img: "exports/03_A02_Ground_Floor_Plan.png",
      res: "3600 × 2480 px",
      titleEn: "Ground Floor Plan (+2'-6\")",
      titleMm: "မြေညီထပ် အခန်းဖွဲ့ပုံစံ (+၂'-၆\")",
      subEn: "Carport · Porch · Great Room · Kitchen · Bath 1 & Guest BR",
      subMm: "ကားဂိုဒေါင်၊ ဧည့်ခန်း၊ ထမင်းစားခန်း၊ မီးဖို၊ ရေချိုးခန်း နှင့် အိပ်ခန်း (၁)",
      actionSheet: "A-02",
      actionTheme: "paper"
    },
    {
      idx: "08",
      code: "A-03",
      cat: "arch",
      tint: "tint-teak",
      img: "exports/04_A03_Upper_Floor_And_Roof_Plan.png",
      res: "3600 × 2480 px",
      titleEn: "Upper Teak Floor & Roof (+13'-6\")",
      titleMm: "အပေါ်ထပ် ကျွန်းကြမ်းခင်း နှင့် အမိုးပုံစံ (+၁၃'-၆\")",
      subEn: "Twin Balconies · Master Suite · Bed 2 & 3 · Shrine Lounge",
      subMm: "ဝရန်တာ (၂) ခု၊ မာစတာအိပ်ခန်း၊ အိပ်ခန်း (၂/၃) နှင့် ဘုရားခန်း",
      actionSheet: "A-03",
      actionTheme: "paper"
    },
    {
      idx: "09",
      code: "A-04",
      cat: "arch",
      tint: "tint-sky",
      img: "exports/05_A04_Elevation_And_Height_Section.png",
      res: "3600 × 2480 px",
      titleEn: "Front Elevation & Height Section",
      titleMm: "အရှေ့မျက်နှာစာ နှင့် အမြင့်ပိုင်းဖြတ်ပုံ (+၂၈'-၆\")",
      subEn: "Plinth +2'-6\" · GF 11' · UF 10' · 22° Roof +5' = +28'-6\"",
      subMm: "ဖိနပ် +၂'-၆\"၊ အောက်ထပ် ၁၁'၊ အပေါ်ထပ် ၁၀'၊ ခေါင် +၂၈'-၆\"",
      actionSheet: "A-04",
      actionTheme: "paper"
    },
    {
      idx: "10",
      code: "BLUEPRINT",
      cat: "master3d",
      tint: "tint-sky",
      img: "exports/07_Master_Board_Blueprint_Edition.png",
      res: "5120 × 3640 px",
      titleEn: "Master Blueprint Edition",
      titleMm: "ပင်မပုံစံချပ်ကြီး (Blueprint အပြာရောင်မူ)",
      subEn: "Classic Engineering Cyanotype Blueprint Poster",
      subMm: "အင်ဂျင်နီယာသုံး Blueprint စတိုင် ပုံစံချပ်အပြည့်အစုံ",
      actionSheet: "A-00",
      actionTheme: "blueprint"
    }
  ];

  // Bilingual UI Dictionary (EN | မြန်မာ)
  const I18N = {
    en: {
      nav_stage: "Drafting Stage",
      nav_sheets: "Drawing Sheets",
      nav_teak: "Teak Inventory",
      nav_specs: "Heights & Reference",
      cta_master: "Master Board",
      hero_badge: "14× 8\"×8\" Salvaged Antique Teak Columns · Zero Upper RC Slab",
      hero_title: "46' × 22' Tropical Modern Teak & Brick Residence",
      hero_sub: "Architectural plans, 15-footing RC foundation grid, 100% salvaged antique teak column & floor joinery, vertical roof heights (+28'-6\" ridge), and interactive 3D X-Ray structure.",
      btn_inspect_xray: "Inspect 3D Teak X-Ray",
      btn_download_view: "Download Active Sheet PNG",
      tab_a00: "Master",
      tab_3d: "3D X-Ray",
      tab_t01: "Teak Plan",
      tab_a01: "Site",
      tab_s01: "Foundation",
      tab_a02: "Ground",
      tab_a03: "Upper",
      tab_a04: "Heights",
      style_paper: "Paper",
      style_blueprint: "Blueprint",
      style_dark: "Dark CAD",
      btn_layers: "Layers",
      layers_heading: "Visible CAD Layers",
      layer_grid: "Structural Grid (A–C / 1–5)",
      layer_dims: "Dimensions & Level Datums",
      layer_furn: "Furniture, Fixtures & SUV",
      layer_fill: "Material & Hatch Fills",
      cam_presets: "3D Camera & Structure Mode:",
      preset_front: "Front Facade",
      preset_xray: "X-Ray: 14-Column Teak Skeleton",
      preset_roof: "Expose Teak Roof Carpentry",
      preset_aerial: "Aerial 3/4 Plot",
      preset_rear: "Backyard View",
      hint_3d: "Drag or touch to orbit 360° · Pinch or scroll to zoom",
      btn_fit: "Fit",
      gallery_title: "Ultra-HD CAD Drawing Sheets & 3D Renders",
      gallery_sub: "Pre-rendered 3600px – 5120px print-ready sheets. Load any sheet into the interactive stage or open the full-resolution PNG directly.",
      flt_all: "All Outputs",
      flt_3d: "Master & 3D",
      flt_arch: "Architectural",
      flt_struct: "Foundation & Teak",
      card_res_label: "Print Resolution",
      card_load_stage: "Open in Stage",
      teak_sec_title: "100% Salvaged Antique Teak Superstructure",
      teak_sec_sub: "Zero poured concrete superstructure columns and zero upper concrete slab—putting every dismantled 8\"×8\" post, floor girder, joist, plank, and roof rafter to work.",
      open_t01: "Open Sheet T-01 Cut-Map",
      tk_card1_t: "Continuous 2-Story Columns (တိုင်ရှည်)",
      tk_card1_p: "6 longest (~21') 8\"×8\" antique teak posts run unbroken from +2'-0\" / +2'-8\" RC pedestals to +23'-4\" roof wall-plates at Grids A5, C5 (5C), A4, C4, A3 & C3.",
      tk_card2_t: "8 Ground + 8 H-Spliced Upper Columns",
      tk_card2_p: "8 medium posts cut to 10'-4\" form GF columns B4..C1 (yielding 8 heavy offcuts for stair stringers, Door D1 & gates); 4 long 20' posts halved (8 × 9'-9\") bolt on top via 3/8\" steel H-splices.",
      tk_card3_t: "Full Teak Upper Floor (ကပ်ကြေးရက်မ + ဆင့်)",
      tk_card3_p: "Clamped Twin Sandwich Girders (2×2.5\"×8\"), 2\"×5\" joists @ 16\" c/c, and wide teak floorboards throughout. Upper Baths 2 & 3 use 3/4\" SmartBoard + 2-coat EPDM membrane + ceramic tile.",
      tk_card4_t: "Salvaged Teak Roof Frame (ဒိုင်း / မြှား / ထုပ်)",
      tk_card4_p: "Dismantled donor rafters, purlins, king-posts, and wall-plates frame the 25' × 51' 22° hip roof under 2\" foil insulation and new 24-gauge matte-charcoal standing-seam metal.",
      tbl_heights_title: "Plot Setbacks & Vertical Elevation Schedule",
      row_plot: "Plot & Footprint",
      row_setbacks: "Yard Setbacks",
      row_ftg: "15 RC Pad Footings (3×5 Grid)",
      row_carport: "East Road / Carport Pavers",
      row_gf: "Ground Floor Plinth FFL",
      row_uf: "Upper Floor Teak FFL",
      row_eave: "Upper Ceiling & Teak Eave Soffit",
      row_ridge: "22° Standing-Seam Hip Roof Peak",
      chip_target: "Target Exterior",
      cap_target_t: "Target Architectural Facade",
      cap_target_p: "Charcoal 22° standing-seam hip roof, full-height terracotta brick pier (B5), vertical teak sun louvers, left SUV carport & right Frangipani planter.",
      chip_donor: "Salvaged Teak Stock",
      cap_donor_t: "Dismantled Donor Teak House (In Yard)",
      cap_donor_p: "Supplies all 18+1 seasoned 8\"×8\" antique teak posts, clamped twin floor girders, 2\"×5\" joists, wide teak floorboards, and hip-roof rafters.",
      footer_note: "46'-0\" × 22'-0\" Two-Story Salvaged-Teak Residence on 86'-0\" × 28'-0\" East Plot",
      lb_download: "Download Ultra-HD PNG"
    },
    mm: {
      nav_stage: "CAD နှင့် 3D စတိတ်",
      nav_sheets: "ပုံစံချပ်များ",
      nav_teak: "ကျွန်းသစ်စာရင်း",
      nav_specs: "အမြင့်နှင့် နမူနာပုံ",
      cta_master: "ပင်မပုံစံချပ် PNG",
      hero_badge: "၈\"×၈\" ကျွန်းတိုင်ဟောင်း (၁၄) တိုင်အပြည့် · အပေါ်ထပ် ကွန်ကရစ်လောင်းရန်မလို",
      hero_title: "၄၆ ပေ × ၂၂ ပေ ခေတ်မီနှစ်ထပ် ကျွန်းနှင့်အုတ် ရောစပ်လူနေအိမ်",
      hero_sub: "၈၆' × ၂၈' မြေကွက်ပေါ်ရှိ အုတ်မြစ်ဖောင်ဒေးရှင်း (၁၅) ကျင်း၊ ၁၀၀% ကျွန်းသစ်ဟောင်းတိုင်/ကြမ်းခင်း/အမိုးဖွဲ့စည်းပုံ၊ အမြင့်ပိုင်းဖြတ်ပုံ (+၂၈'-၆\") နှင့် 3D X-Ray ပုံစံအပြည့်အစုံ။",
      btn_inspect_xray: "3D ကျွန်းသစ် X-Ray ကြည့်ရန်",
      btn_download_view: "လက်ရှိပုံစံချပ် PNG ဒေါင်းရန်",
      tab_a00: "ပင်မချပ်",
      tab_3d: "3D X-Ray",
      tab_t01: "ကျွန်းပုံစံ",
      tab_a01: "မြေကွက်",
      tab_s01: "အုတ်မြစ်",
      tab_a02: "မြေညီ",
      tab_a03: "အပေါ်ထပ်",
      tab_a04: "အမြင့်ပုံ",
      style_paper: "စက္ကူဖြူ",
      style_blueprint: "Blueprint",
      style_dark: "အနက်ရောင်",
      btn_layers: "အလွှာများ",
      layers_heading: "ပြသမည့် CAD အလွှာများ",
      layer_grid: "တိုင်ဝင်ရိုးမျဉ်းများ (A–C / 1–5)",
      layer_dims: "အတိုင်းအတာ နှင့် အမြင့်ညွှန်းများ",
      layer_furn: "ပရိဘောဂ နှင့် ကားပုံစံ",
      layer_fill: "အရောင် နှင့် သင်္ကေတကွက်များ",
      cam_presets: "3D မြင်ကွင်းရွေးချယ်ရန် -",
      preset_front: "ရှေ့မျက်နှာစာ",
      preset_xray: "X-Ray (ကျွန်းတိုင် ၁၄ တိုင် ဖွဲ့စည်းပုံ)",
      preset_roof: "ကျွန်းအမိုး ဒိုင်း/မြှား ဖွဲ့စည်းပုံ",
      preset_aerial: "အပေါ်စီး ၃/၄ မြင်ကွင်း",
      preset_rear: "နောက်ဘက်မြင်ကွင်း",
      hint_3d: "ဖိဆွဲ၍ 360° လှည့်ကြည့်ပါ · လက်နှစ်ချောင်းဖြင့် အနီးအဝေးချဲ့ပါ",
      btn_fit: "အံဝင်ခွင်ကျ",
      gallery_title: "Ultra-HD ပုံထွက်အကြည် CAD ပုံစံချပ်များ နှင့် 3D ပုံများ",
      gallery_sub: "ပရင့်ထုတ်ရန်အသင့် 3600px – 5120px ပုံစံချပ် (၁၀) ချပ်။ ကတ်တစ်ခုချင်းစီကို နှိပ်၍ စတိတ်ပေါ်တွင် ချဲ့ကြည့်နိုင်သလို PNG တိုက်ရိုက်ဒေါင်းနိုင်သည်။",
      flt_all: "အားလုံး",
      flt_3d: "ပင်မချပ် နှင့် 3D",
      flt_arch: "ဗိသုကာပုံစံများ",
      flt_struct: "အုတ်မြစ် နှင့် ကျွန်းသစ်",
      card_res_label: "ပုံထွက်အရည်အသွေး",
      card_load_stage: "စတိတ်တွင်ဖွင့်ရန်",
      teak_sec_title: "၁၀၀% ဖျက်သိမ်းပြီး ကျွန်းသစ်ဟောင်းဖြင့် တည်ဆောက်မှု",
      teak_sec_sub: "အပေါ်ထည်တွင် ကွန်ကရစ်တိုင် နှင့် ကွန်ကရစ်ကြမ်းခင်း လုံးဝလောင်းရန်မလိုဘဲ ဝယ်ယူထားသော အိမ်ဟောင်းမှ ၈\"×၈\" ကျွန်းတိုင်၊ ရက်မ၊ ဆင့်၊ ပျဉ် နှင့် အမိုးသစ်များကို အပြည့်အဝပြန်သုံးထားပါသည်။",
      open_t01: "T-01 ကျွန်းဖြတ်ပုံကြည့်ရန်",
      tk_card1_t: "နှစ်ထပ်ဆက်တိုက် တိုင်ရှည် (၆) တိုင် (TP-01..06)",
      tk_card1_p: "အရှည်ဆုံး (~၂၁ ပေ) ၈\"×၈\" ကျွန်းတိုင် (၆) တိုင်ကို A5, C5 (5C), A4, C4, A3, C3 တို့တွင် RC ဖိနပ်ခုံမှ အမိုးလျှောက်အထိ တိုင်ရှည်အဖြစ် တိုက်ရိုက်ထောင်ထားသည်။",
      tk_card2_t: "အောက်ထပ် (၈) တိုင် + H-Splice ဆက် အပေါ် (၈) တိုင်",
      tk_card2_p: "TP-07..14 (၈) တိုင်ကို ၁၀'-၄\" ဖြတ်၍ အောက်ထပ်ထောင်ပြီး ပိုထွက်သစ်တုံးများဖြင့် လှေကားပေါင်နှင့် တံခါးမကြီးဘောင်လုပ်မည်။ TP-15..18 (၄) တိုင်ကို ထက်ဝက်ဖြတ်၍ (၈ × ၉'-၉\") သံ H-Splice ဖြင့် အပေါ်ထပ်ဆက်မည်။",
      tk_card3_t: "အပေါ်ထပ် ကျွန်းကြမ်းခင်းအပြည့် (ကပ်ကြေးရက်မ + ဆင့်)",
      tk_card3_p: "အိမ်ဟောင်းပါ ကပ်ကြေးရက်မ (၂×၂.၅\"×၈\")၊ ၂\"×၅\" ဆင့် နှင့် ကျွန်းကြမ်းခင်းပျဉ်များကို အပြည့်ပြန်ခင်းထားသည်။ အပေါ်ထပ် ရေချိုးခန်း (၂) ခန်းတွင် SmartBoard + EPDM ရေလုံလွှာ + ကြွေပြားခင်းထားသည်။",
      tk_card4_t: "ကျွန်းအမိုး ဒိုင်း၊ မြှား၊ ထုပ် ဖွဲ့စည်းပုံ (၂၂° အမိုး)",
      tk_card4_p: "အိမ်ဟောင်းမှ ဒိုင်း၊ မြှား၊ ထုပ်၊ လျှောက် ကျွန်းသစ်များကို ၂၂° လေးဘက်ချအမိုးပြန်ဆင်ပြီး အပူခံလွှာနှင့် ခဲရောင် Standing-Seam သံပြားမိုးထားသည်။",
      tbl_heights_title: "ခြံအကွာအဝေး နှင့် အမြင့်ပေ အသေးစိတ်ဇယား",
      row_plot: "မြေကွက် နှင့် အိမ်အကျယ်",
      row_setbacks: "ခြံစည်းရိုးအကွာအဝေး",
      row_ftg: "RC အုတ်မြစ်ဖောင်ဒေးရှင်း (၁၅ ကျင်း)",
      row_carport: "ရှေ့လမ်းမ / ကားဂိုဒေါင်ကြမ်းခင်း",
      row_gf: "မြေညီထပ် ကြမ်းခင်းအမြင့် (Plinth FFL)",
      row_uf: "အပေါ်ထပ် ကျွန်းကြမ်းခင်းအမြင့်",
      row_eave: "အပေါ်ထပ်မျက်နှာကြက် / တံစက်မြိတ်",
      row_ridge: "၂၂° လေးဘက်ချအမိုး ခေါင်အမြင့်ဆုံး",
      chip_target: "တည်ဆောက်မည့် ဒီဇိုင်းပုံ",
      cap_target_t: "ရည်မှန်းထားသော ခေတ်မီအိမ်မျက်နှာစာ",
      cap_target_p: "ခဲရောင် Standing-Seam အမိုး၊ အလယ်အုတ်တိုင်မကြီး (B5)၊ ကျွန်းလေကာတန်း၊ ကားဂိုဒေါင် နှင့် တရုတ်စကားပင်အုတ်ဘောင်။",
      chip_donor: "ဝယ်ယူထားသော ကျွန်းအိမ်ဟောင်း",
      cap_donor_t: "ဖျက်သိမ်းစုဆောင်းထားသော ကျွန်းသစ်ဟောင်းများ",
      cap_donor_p: "၈\"×၈\" ကျွန်းတိုင်ကြီး (၁၈+၁) တိုင်၊ ကပ်ကြေးရက်မ၊ ဆင့်၊ ကြမ်းခင်းပျဉ် နှင့် အမိုးဒိုင်း/မြှား အားလုံးရရှိထားသော မူလအိမ်။",
      footer_note: "၈၆' × ၂၈' အရှေ့လှည့်မြေကွက်ပေါ်ရှိ ၄၆' × ၂၂' နှစ်ထပ်ကျွန်းနှင့်အုတ် လူနေအိမ်ပုံစံ",
      lb_download: "Ultra-HD PNG ဒေါင်းလုဒ်ဆွဲရန်"
    }
  };

  const PRESETS_3D = {
    front: { azimuthDeg: 108, elevDeg: 13, distance: 92, targetY: 47, zoom: 1.24, xrayTeak: false, showRoofSkin: true, showWalls: true },
    xray: { azimuthDeg: 118, elevDeg: 21, distance: 96, targetY: 42, zoom: 1.22, xrayTeak: true, showRoofSkin: false, showWalls: true, showFoundations: true },
    openroof: { azimuthDeg: 112, elevDeg: 23, distance: 95, targetY: 44, zoom: 1.20, xrayTeak: false, showRoofSkin: false, showWalls: true },
    aerial: { azimuthDeg: 124, elevDeg: 32, distance: 126, targetY: 44, zoom: 1.12, xrayTeak: false, showRoofSkin: true, showWalls: true },
    rear: { azimuthDeg: 295, elevDeg: 21, distance: 102, targetY: 34, zoom: 1.16, xrayTeak: false, showRoofSkin: true, showWalls: true }
  };

  const params = new URLSearchParams(window.location.search);
  const savedUiMode = (function () { try { return localStorage.getItem("hp_ui_mode"); } catch (_) { return null; } })();
  const savedLang = (function () { try { return localStorage.getItem("hp_lang"); } catch (_) { return null; } })();

  const state = {
    uiMode: (params.get("ui") || savedUiMode) === "dark" ? "dark" : "light",
    lang: (params.get("lang") || savedLang) === "mm" ? "mm" : "en",
    galleryFilter: "all",
    sheet: SHEET_META[params.get("sheet")] ? params.get("sheet") : "A-00",
    theme: window.CAD.THEMES[params.get("theme")] ? params.get("theme") : "paper",
    layers: { grid: true, dims: true, furn: true, fill: true },
    zoom: 1,
    panX: 0,
    panY: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    preset3D: params.get("preset") && PRESETS_3D[params.get("preset")] ? params.get("preset") : "front",
    cam3D: Object.assign({}, PRESETS_3D[params.get("preset")] || PRESETS_3D.front)
  };

  const stageShell = document.getElementById("stageSection");
  const stage = document.getElementById("cadStage");
  const canvas3D = document.getElementById("canvas3D");
  const hint3D = document.getElementById("hint3D");
  const bar3DPresets = document.getElementById("bar3DPresets");
  const zoomCluster2D = document.getElementById("zoomCluster2D");
  const cadLayersPanel = document.getElementById("cadLayersPanel");
  const layersPopover = document.getElementById("layersPopover");
  const btnToggleLayers = document.getElementById("btnToggleLayers");
  const viewport = document.getElementById("cadViewport");
  const topbarCode = document.getElementById("topbarCode");
  const topbarTitle = document.getElementById("topbarTitle");
  const zoomReadout = document.getElementById("zoomReadout");
  const exportStatus = document.getElementById("exportStatus");
  const btnExportSvg = document.getElementById("btnExportSvg");
  const sheetCardsGrid = document.getElementById("sheetCardsGrid");
  const imgLightbox = document.getElementById("imgLightbox");
  const lbCode = document.getElementById("lbCode");
  const lbTitle = document.getElementById("lbTitle");
  const lbImage = document.getElementById("lbImage");
  const lbDownloadBtn = document.getElementById("lbDownloadBtn");
  const btnBackToTop = document.getElementById("btnBackToTop");

  /* --------------------------------------------------------------------------
     1. UI LIGHT / DARK STUDIO THEME & BILINGUAL EN | မြန်မာ ENGINE
     -------------------------------------------------------------------------- */
  function applyUiMode(mode) {
    state.uiMode = mode === "dark" ? "dark" : "light";
    document.documentElement.classList.toggle("dark", state.uiMode === "dark");
    document.documentElement.classList.toggle("light", state.uiMode !== "dark");
    try { localStorage.setItem("hp_ui_mode", state.uiMode); } catch (_) {}
  }

  function applyLanguage(lang) {
    state.lang = lang === "mm" ? "mm" : "en";
    const dict = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".mw-lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    const meta = SHEET_META[state.sheet];
    if (meta) {
      topbarTitle.textContent = state.lang === "mm" ? meta.titleMm : meta.title;
    }
    renderGalleryCards();
    try { localStorage.setItem("hp_lang", state.lang); } catch (_) {}
  }

  /* --------------------------------------------------------------------------
     2. MWILLOW.STORE CONCAVE TOP-RIGHT NOTCHED SVG CARD PATH GENERATOR
     -------------------------------------------------------------------------- */
  function buildNotchedCardPath(W, H) {
    const r = 13;
    const pocketX = W - 44;
    const pocketY = 44;
    const cr = 9;
    if (W < 120 || H < 120) {
      return `M ${r},0.5 H ${W - r} A ${r},${r} 0 0 1 ${W - 0.5},${r} V ${H - r} A ${r},${r} 0 0 1 ${W - r},${H - 0.5} H ${r} A ${r},${r} 0 0 1 0.5,${H - r} V ${r} A ${r},${r} 0 0 1 ${r},0.5 Z`;
    }
    return [
      `M ${r},0.5`,
      `H ${pocketX - cr}`,
      `A ${cr},${cr} 0 0 1 ${pocketX},${cr + 0.5}`,
      `V ${pocketY - 17}`,
      `A 17,17 0 0 0 ${pocketX + 17},${pocketY}`,
      `H ${W - cr - 0.5}`,
      `A ${cr},${cr} 0 0 1 ${W - 0.5},${pocketY + cr}`,
      `V ${H - r}`,
      `A ${r},${r} 0 0 1 ${W - r},${H - 0.5}`,
      `H ${r}`,
      `A ${r},${r} 0 0 1 0.5,${H - r}`,
      `V ${r}`,
      `A ${r},${r} 0 0 1 ${r},0.5`,
      "Z"
    ].join(" ");
  }

  const cardResizeObserver = typeof ResizeObserver !== "undefined"
    ? new ResizeObserver(entries => {
        for (const entry of entries) {
          const card = entry.target;
          const svg = card.querySelector(".mw-folder-svg-bg");
          const path = svg && svg.querySelector("path");
          if (!svg || !path) continue;
          const w = Math.round(card.offsetWidth);
          const h = Math.round(card.offsetHeight);
          if (w > 0 && h > 0) {
            svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
            path.setAttribute("d", buildNotchedCardPath(w, h));
          }
        }
      })
    : null;

  function renderGalleryCards() {
    if (!sheetCardsGrid) return;
    const dict = I18N[state.lang];
    const items = GALLERY_CARDS.filter(c => state.galleryFilter === "all" || c.cat === state.galleryFilter);

    sheetCardsGrid.innerHTML = items.map(c => {
      const title = state.lang === "mm" ? c.titleMm : c.titleEn;
      const sub = state.lang === "mm" ? c.subMm : c.subEn;
      return `
        <article class="mw-folder-card" data-card-idx="${c.idx}">
          <svg class="mw-folder-svg-bg" viewBox="0 0 300 310" preserveAspectRatio="none" aria-hidden="true">
            <path d="${buildNotchedCardPath(300, 310)}"></path>
          </svg>

          <button type="button" class="mw-pocket-keycap" data-lightbox="${c.idx}" title="Inspect Full-Resolution PNG">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
          </button>

          <div class="mw-card-stage ${c.tint}" data-load-idx="${c.idx}">
            <span class="mw-card-badge mw-mono">
              <span class="mw-chip-dot"></span>
              <span>${c.idx} · ${c.code}</span>
            </span>
            <img src="${c.img}" alt="${title}" loading="lazy" />
          </div>

          <div class="mw-card-body">
            <h3 class="mw-card-title">${title}</h3>
            <p class="mw-card-sub">${sub}</p>

            <div class="mw-card-footer">
              <div class="mw-res-lockup">
                <span class="mw-res-label">${dict.card_res_label}</span>
                <span class="mw-res-val mw-mono">${c.res}</span>
              </div>

              <button type="button" class="mw-compact-pill" data-load-idx="${c.idx}">
                <span>${dict.card_load_stage}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    sheetCardsGrid.querySelectorAll(".mw-folder-card").forEach(card => {
      if (cardResizeObserver) cardResizeObserver.observe(card);
      const w = Math.round(card.offsetWidth) || 300;
      const h = Math.round(card.offsetHeight) || 310;
      const svg = card.querySelector(".mw-folder-svg-bg");
      const path = svg && svg.querySelector("path");
      if (svg && path) {
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        path.setAttribute("d", buildNotchedCardPath(w, h));
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. 2D VECTOR CAD & 3D VIEWPORT CONTROLLER
     -------------------------------------------------------------------------- */
  function applyTransform() {
    stage.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
    zoomReadout.textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function fitToViewport() {
    const meta = SHEET_META[state.sheet];
    if (!meta || meta.is3D) return;
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    if (!vw || !vh) return;
    const padX = vw < 640 ? 14 : 36;
    const padTop = 52;
    const padBot = 62;
    const scaleX = (vw - padX * 2) / meta.w;
    const scaleY = (vh - padTop - padBot) / meta.h;
    state.zoom = Math.max(0.14, Math.min(2.5, Math.min(scaleX, scaleY)));
    state.panX = Math.round((vw - meta.w * state.zoom) / 2);
    state.panY = Math.round(padTop + ((vh - padTop - padBot) - meta.h * state.zoom) / 2);
    applyTransform();
  }

  function render3DViewport() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const vw = viewport.clientWidth || 1280;
    const vh = viewport.clientHeight || 720;
    canvas3D.width = Math.round(vw * dpr);
    canvas3D.height = Math.round(vh * dpr);
    window.VIEWER_3D.renderToCanvas(canvas3D, state.cam3D, {
      theme: state.theme,
      xrayTeak: state.cam3D.xrayTeak,
      showRoofSkin: state.cam3D.showRoofSkin,
      showWalls: state.cam3D.showWalls,
      showFoundations: state.cam3D.showFoundations
    });
  }

  function renderActiveSheet(autoFit = false) {
    const meta = SHEET_META[state.sheet];
    topbarCode.textContent = state.sheet;
    topbarTitle.textContent = state.lang === "mm" ? meta.titleMm : meta.title;

    document.querySelectorAll(".sheet-btn").forEach(btn => {
      const isAct = btn.dataset.sheet === state.sheet;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    document.querySelectorAll(".theme-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.theme === state.theme);
    });

    const hudTopLeft = document.querySelector(".mw-hud-topleft");
    if (meta.is3D) {
      if (hudTopLeft) hudTopLeft.classList.add("hidden");
      stage.classList.add("hidden");
      canvas3D.classList.remove("hidden");
      hint3D.classList.remove("hidden");
      exportStatus.classList.add("hidden");
      bar3DPresets.classList.remove("hidden");
      zoomCluster2D.classList.add("hidden");
      cadLayersPanel.classList.add("hidden");
      btnExportSvg.classList.add("hidden");
      document.querySelectorAll(".preset-3d-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.preset === state.preset3D);
      });
      render3DViewport();
    } else {
      if (hudTopLeft) hudTopLeft.classList.remove("hidden");
      canvas3D.classList.add("hidden");
      hint3D.classList.add("hidden");
      exportStatus.classList.remove("hidden");
      bar3DPresets.classList.add("hidden");
      zoomCluster2D.classList.remove("hidden");
      cadLayersPanel.classList.remove("hidden");
      btnExportSvg.classList.remove("hidden");

      stage.classList.remove("hidden");
      stage.innerHTML = meta.render(state.theme, state.layers);
      if (autoFit) {
        fitToViewport();
      } else {
        applyTransform();
      }
    }
  }

  function activateSheet(sheetId, opts = {}) {
    const prevMeta = SHEET_META[state.sheet];
    const nextMeta = SHEET_META[sheetId] || SHEET_META["A-00"];
    state.sheet = SHEET_META[sheetId] ? sheetId : "A-00";
    if (opts.theme && window.CAD.THEMES[opts.theme]) {
      state.theme = opts.theme;
    }
    if (opts.preset && PRESETS_3D[opts.preset]) {
      state.preset3D = opts.preset;
      state.cam3D = Object.assign({}, PRESETS_3D[opts.preset]);
    }
    renderActiveSheet(opts.forceFit || prevMeta.w !== nextMeta.w || prevMeta.is3D !== nextMeta.is3D);
  }

  /* --------------------------------------------------------------------------
     4. INTERACTIVE CONTROLS, TOUCH/PINCH GESTURES & LIGHTBOX
     -------------------------------------------------------------------------- */
  document.querySelectorAll(".sheet-btn").forEach(btn => {
    btn.addEventListener("click", () => activateSheet(btn.dataset.sheet));
  });

  document.querySelectorAll("[data-jump-sheet]").forEach(btn => {
    btn.addEventListener("click", () => {
      activateSheet(btn.getAttribute("data-jump-sheet"), { forceFit: true });
      stageShell.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  document.getElementById("btnHeroXray").addEventListener("click", () => {
    activateSheet("3D", { preset: "xray", forceFit: true });
    stageShell.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelectorAll(".preset-3d-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.preset;
      state.preset3D = key;
      state.cam3D = Object.assign({}, PRESETS_3D[key]);
      document.querySelectorAll(".preset-3d-btn").forEach(b => b.classList.toggle("active", b.dataset.preset === key));
      render3DViewport();
    });
  });

  document.querySelectorAll(".theme-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.theme;
      renderActiveSheet(false);
    });
  });

  // UI Light/Dark Studio Toggle
  document.getElementById("btnUiTheme").addEventListener("click", () => {
    applyUiMode(state.uiMode === "dark" ? "light" : "dark");
  });

  // Bilingual EN | မြန်မာ Switch
  document.querySelectorAll(".mw-lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Layers Popover
  btnToggleLayers.addEventListener("click", e => {
    e.stopPropagation();
    const isHidden = layersPopover.classList.toggle("hidden");
    btnToggleLayers.setAttribute("aria-expanded", isHidden ? "false" : "true");
  });

  document.addEventListener("click", e => {
    if (!cadLayersPanel.contains(e.target)) {
      layersPopover.classList.add("hidden");
      btnToggleLayers.setAttribute("aria-expanded", "false");
    }
  });

  const bindLayer = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("change", () => {
      state.layers[key] = el.checked;
      if (!SHEET_META[state.sheet].is3D) renderActiveSheet(false);
    });
  };
  bindLayer("layerGrid", "grid");
  bindLayer("layerDims", "dims");
  bindLayer("layerFurn", "furn");
  bindLayer("layerFill", "fill");

  // Fullscreen Stage Toggle
  function toggleFullscreenStage() {
    stageShell.classList.toggle("is-fullscreen");
    document.body.style.overflow = stageShell.classList.contains("is-fullscreen") ? "hidden" : "";
    setTimeout(() => {
      if (SHEET_META[state.sheet].is3D) render3DViewport();
      else fitToViewport();
    }, 40);
  }
  document.getElementById("btnFullscreen").addEventListener("click", toggleFullscreenStage);

  // Gallery Filter Pills & Card Click Delegation
  document.querySelectorAll(".mw-filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.galleryFilter = btn.dataset.filter;
      document.querySelectorAll(".mw-filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      renderGalleryCards();
    });
  });

  function openLightbox(cardObj) {
    if (!cardObj) return;
    lbCode.textContent = cardObj.code;
    lbTitle.textContent = state.lang === "mm" ? cardObj.titleMm : cardObj.titleEn;
    lbImage.src = cardObj.img;
    lbDownloadBtn.href = cardObj.img;
    lbDownloadBtn.setAttribute("download", cardObj.img.split("/").pop());
    imgLightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    imgLightbox.classList.add("hidden");
    if (!stageShell.classList.contains("is-fullscreen")) {
      document.body.style.overflow = "";
    }
  }

  sheetCardsGrid.addEventListener("click", e => {
    const lbBtn = e.target.closest("[data-lightbox]");
    if (lbBtn) {
      const card = GALLERY_CARDS.find(c => c.idx === lbBtn.getAttribute("data-lightbox"));
      openLightbox(card);
      return;
    }
    const loadEl = e.target.closest("[data-load-idx]");
    if (loadEl) {
      const card = GALLERY_CARDS.find(c => c.idx === loadEl.getAttribute("data-load-idx"));
      if (!card) return;
      activateSheet(card.actionSheet, {
        theme: card.actionTheme,
        preset: card.actionPreset,
        forceFit: true
      });
      stageShell.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  document.getElementById("lbCloseBtn").addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);

  // Keyboard Shortcuts (F = Fullscreen, Esc = Close Modal/Fullscreen)
  window.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "Escape") {
      if (!imgLightbox.classList.contains("hidden")) closeLightbox();
      else if (stageShell.classList.contains("is-fullscreen")) toggleFullscreenStage();
      layersPopover.classList.add("hidden");
    } else if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey) {
      if (imgLightbox.classList.contains("hidden")) toggleFullscreenStage();
    }
  });

  // Top Nav Active Highlight & Back-to-Top Visibility
  window.addEventListener("scroll", () => {
    if (btnBackToTop) {
      btnBackToTop.classList.toggle("visible", window.scrollY > 420);
    }
  }, { passive: true });

  document.querySelectorAll(".mw-nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".mw-nav-tab").forEach(t => t.classList.toggle("active", t === tab));
    });
  });

  /* --------------------------------------------------------------------------
     5. DESKTOP MOUSE + MOBILE TOUCH PAN / PINCH-ZOOM / 3D ORBIT ENGINE
     -------------------------------------------------------------------------- */
  viewport.addEventListener("wheel", e => {
    e.preventDefault();
    if (SHEET_META[state.sheet].is3D) {
      const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
      state.cam3D.zoom = Math.max(0.45, Math.min(2.6, (state.cam3D.zoom || 1) * factor));
      render3DViewport();
      return;
    }
    const rect = viewport.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.13 : 1 / 1.13;
    const nextZoom = Math.max(0.14, Math.min(4.5, state.zoom * factor));
    const ratio = nextZoom / state.zoom;
    state.panX = mx - (mx - state.panX) * ratio;
    state.panY = my - (my - state.panY) * ratio;
    state.zoom = nextZoom;
    applyTransform();
  }, { passive: false });

  viewport.addEventListener("mousedown", e => {
    if (e.button !== 0 || e.target.closest(".mw-hud-dock")) return;
    state.dragging = true;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    viewport.classList.add("dragging");
  });

  window.addEventListener("mousemove", e => {
    if (!state.dragging) return;
    const dx = e.clientX - state.dragStartX;
    const dy = e.clientY - state.dragStartY;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;

    if (SHEET_META[state.sheet].is3D) {
      state.cam3D.azimuthDeg = (state.cam3D.azimuthDeg - dx * 0.42) % 360;
      state.cam3D.elevDeg = Math.max(4, Math.min(80, state.cam3D.elevDeg + dy * 0.32));
      render3DViewport();
    } else {
      state.panX += dx;
      state.panY += dy;
      applyTransform();
    }
  });

  window.addEventListener("mouseup", () => {
    if (state.dragging) {
      state.dragging = false;
      viewport.classList.remove("dragging");
    }
  });

  // Mobile / Tablet Touch: 1-Finger Pan / 3D Orbit + 2-Finger Pinch-Zoom
  let touchMode = null;
  let lastTouchX = 0;
  let lastTouchY = 0;
  let lastPinchDist = 0;

  viewport.addEventListener("touchstart", e => {
    if (e.target.closest(".mw-hud-dock")) return;
    if (e.touches.length === 1) {
      touchMode = "single";
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
      touchMode = "pinch";
      lastPinchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  }, { passive: true });

  viewport.addEventListener("touchmove", e => {
    if (!touchMode) return;
    e.preventDefault();
    const is3D = SHEET_META[state.sheet].is3D;

    if (touchMode === "single" && e.touches.length === 1) {
      const tx = e.touches[0].clientX;
      const ty = e.touches[0].clientY;
      const dx = tx - lastTouchX;
      const dy = ty - lastTouchY;
      lastTouchX = tx;
      lastTouchY = ty;

      if (is3D) {
        state.cam3D.azimuthDeg = (state.cam3D.azimuthDeg - dx * 0.45) % 360;
        state.cam3D.elevDeg = Math.max(4, Math.min(80, state.cam3D.elevDeg + dy * 0.34));
        render3DViewport();
      } else {
        state.panX += dx;
        state.panY += dy;
        applyTransform();
      }
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      if (lastPinchDist > 8) {
        const factor = dist / lastPinchDist;
        if (is3D) {
          state.cam3D.zoom = Math.max(0.45, Math.min(2.6, (state.cam3D.zoom || 1) * factor));
          render3DViewport();
        } else {
          const rect = viewport.getBoundingClientRect();
          const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
          const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
          const nextZoom = Math.max(0.14, Math.min(4.5, state.zoom * factor));
          const ratio = nextZoom / state.zoom;
          state.panX = midX - (midX - state.panX) * ratio;
          state.panY = midY - (midY - state.panY) * ratio;
          state.zoom = nextZoom;
          applyTransform();
        }
      }
      lastPinchDist = dist;
    }
  }, { passive: false });

  viewport.addEventListener("touchend", e => {
    if (e.touches.length === 0) touchMode = null;
    else if (e.touches.length === 1) {
      touchMode = "single";
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    }
  });

  const zoomAroundCenter = factor => {
    const cx = viewport.clientWidth / 2;
    const cy = viewport.clientHeight / 2;
    const nextZoom = Math.max(0.14, Math.min(4.5, state.zoom * factor));
    const ratio = nextZoom / state.zoom;
    state.panX = cx - (cx - state.panX) * ratio;
    state.panY = cy - (cy - state.panY) * ratio;
    state.zoom = nextZoom;
    applyTransform();
  };

  document.getElementById("btnZoomIn").addEventListener("click", () => zoomAroundCenter(1.2));
  document.getElementById("btnZoomOut").addEventListener("click", () => zoomAroundCenter(1 / 1.2));
  document.getElementById("btnZoomFit").addEventListener("click", () => fitToViewport());
  document.getElementById("btnZoomReset").addEventListener("click", () => {
    state.zoom = 1;
    const meta = SHEET_META[state.sheet];
    state.panX = Math.round((viewport.clientWidth - meta.w) / 2);
    state.panY = Math.round((viewport.clientHeight - meta.h) / 2);
    applyTransform();
  });

  window.addEventListener("resize", () => {
    if (SHEET_META[state.sheet].is3D) render3DViewport();
    else fitToViewport();
  });

  /* --------------------------------------------------------------------------
     6. ULTRA-HD PNG & VECTOR SVG EXPORT ENGINE
     -------------------------------------------------------------------------- */
  function triggerDownload(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function exportSheetAsPng(sheetId) {
    const meta = SHEET_META[sheetId];
    const outW = Math.round(meta.w * meta.exportScale);
    const outH = Math.round(meta.h * meta.exportScale);

    if (meta.is3D) {
      exportStatus.classList.remove("hidden");
      exportStatus.textContent = `Rendering ${outW}×${outH} Ultra-HD 3D PNG...`;
      const offCanvas = document.createElement("canvas");
      offCanvas.width = outW;
      offCanvas.height = outH;
      window.VIEWER_3D.renderToCanvas(offCanvas, state.cam3D, {
        theme: state.theme,
        xrayTeak: state.cam3D.xrayTeak,
        showRoofSkin: state.cam3D.showRoofSkin,
        showWalls: state.cam3D.showWalls,
        showFoundations: state.cam3D.showFoundations
      });
      offCanvas.toBlob(pngBlob => {
        if (!pngBlob) return;
        const url = URL.createObjectURL(pngBlob);
        const tag = state.cam3D.xrayTeak ? "XRay_Teak_Skeleton" : "Exterior_Massing";
        const filename = `08_3D_${tag}_${state.theme}.png`;
        triggerDownload(url, filename);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        exportStatus.textContent = `Saved ${filename} (${outW}×${outH}px)`;
      }, "image/png");
      return;
    }

    const svgString = meta.render(state.theme, state.layers).trim();
    exportStatus.textContent = `Rendering ${outW}×${outH} Ultra-HD PNG...`;

    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const blobUrl = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");
      const T = window.CAD.THEMES[state.theme] || window.CAD.THEMES.paper;
      ctx.fillStyle = T.sheetBg;
      ctx.fillRect(0, 0, outW, outH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, outW, outH);
      URL.revokeObjectURL(blobUrl);

      canvas.toBlob(pngBlob => {
        if (!pngBlob) return;
        const pngUrl = URL.createObjectURL(pngBlob);
        const filename = `${meta.fileSlug}_${state.theme}.png`;
        triggerDownload(pngUrl, filename);
        setTimeout(() => URL.revokeObjectURL(pngUrl), 5000);
        exportStatus.textContent = `Saved ${filename} (${outW}×${outH}px)`;
      }, "image/png");
    };
    img.src = blobUrl;
  }

  function exportCurrentSvg() {
    const meta = SHEET_META[state.sheet];
    if (meta.is3D) return;
    const svgString = meta.render(state.theme, state.layers).trim();
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const filename = `${meta.fileSlug}_${state.theme}.svg`;
    triggerDownload(url, filename);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    exportStatus.textContent = `Saved vector ${filename}`;
  }

  document.getElementById("btnExportPng").addEventListener("click", () => exportSheetAsPng(state.sheet));
  document.getElementById("btnDockExportPng").addEventListener("click", () => exportSheetAsPng(state.sheet));
  document.getElementById("btnExportMasterPng").addEventListener("click", () => exportSheetAsPng("A-00"));
  btnExportSvg.addEventListener("click", exportCurrentSvg);
  document.getElementById("btnPrintPdf").addEventListener("click", () => window.print());

  // Boot UI
  applyUiMode(state.uiMode);
  applyLanguage(state.lang);
  renderActiveSheet(true);
  setTimeout(() => {
    if (SHEET_META[state.sheet].is3D) render3DViewport();
    else fitToViewport();
  }, 80);
})();
