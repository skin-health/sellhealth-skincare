(function () {
  "use strict";

  function getLang() {
    var lang = (document.documentElement.lang || "").toLowerCase().slice(0, 2);
    if (["en", "es", "de", "fr"].indexOf(lang) !== -1) return lang;
    var path = window.location.pathname;
    if (path.indexOf("/es/") !== -1 || path === "/es" || path.indexOf("/es") === 0) return "es";
    if (path.indexOf("/de/") !== -1 || path === "/de" || path.indexOf("/de") === 0) return "de";
    if (path.indexOf("/fr/") !== -1 || path === "/fr" || path.indexOf("/fr") === 0) return "fr";
    return "en";
  }

  /* Matrix data is owned by matrix.js (single source of truth). */
  var MATRIX = window.DermAuditMatrix;
  var ORDER = MATRIX.ORDER;
  function getMatrix() { return MATRIX.getMatrix(); }

  /* ---------- REVIEWS DATA BY LANGUAGE (9 EN / 7 ES, DE, FR) ---------- */
  var PRODUCTS_BY_LANG = {
  "en": [
    {
      "key": "kollagen",
      "name": "Kollagen Intensiv™",
      "brand": "Skinception",
      "category": "Anti-Aging & Wrinkles",
      "active": "Syn-Coll® (Palmitoyl Tripeptide-5)",
      "img": "/img/optimized/kollagen_boxbottle_lg.webp",
      "width": 700,
      "height": 357,
      "score": 94,
      "verdict": "The manufacturer reports that Swiss Syn-Coll® accelerates collagen synthesis by 354% to smooth deep expression wrinkles.",
      "pros": [
        "Patented Swiss Syn-Coll® peptide technology",
        "90-Day Money-Back Guarantee",
        "Deep cellular hydration and lipid barrier support"
      ],
      "cons": [
        "Premium investment ($59.95 / jar)",
        "Official stock routes sell out quickly"
      ],
      "affiliateUrl": "https://www.kollagenintensiv.com/ct/282956",
      "reviewUrl": "/kollagen-intensiv-review.html",
      "price": "$59.95 / jar",
      "guarantee": "90-Day Guarantee"
    },
    {
      "key": "synevra",
      "name": "Synevra UltraLift™",
      "brand": "Synevra Clinical",
      "category": "Anti-Aging & Expression Lines",
      "active": "SYN-AKE® Dipeptide Complex",
      "img": "/img/optimized/synevra.webp",
      "width": 622,
      "height": 604,
      "score": 91,
      "verdict": "Targeted topical serum engineered with SYN-AKE dipeptide to smooth forehead furrows and dynamic expression creases.",
      "pros": [
        "Targets dynamic expression lines and forehead furrows",
        "SYN-AKE neuromuscular relaxation mechanism",
        "Fast-absorbing dual-action hydration"
      ],
      "cons": [
        "Requires twice-daily consistent application",
        "Single unit investment ($79.00 / unit)"
      ],
      "affiliateUrl": "https://fa90bat349vj5m8h47ps5z4k7l.hop.clickbank.net",
      "reviewUrl": "/synevra-ultralift-review.html",
      "price": "$79.00 / unit",
      "guarantee": "60-Day Guarantee"
    },
    {
      "key": "illuminatural",
      "name": "Illuminatural 6i™",
      "brand": "Skinception",
      "category": "Dark Spots & Brightening",
      "active": "Alpha-Arbutin & 5% Niacinamide",
      "img": "/img/optimized/illuminatural6i_icon001_600x600.webp",
      "width": 600,
      "height": 600,
      "score": 90,
      "verdict": "Formulated with 4 botanical actives to intercept tyrosinase and fade sun spots, melasma, and hyperpigmentation without toxic bleach.",
      "pros": [
        "Zero hydroquinone, mercury, steroids, or bleach",
        "Airless precision dispenser preserves active potency",
        "Dual-pathway tyrosinase inhibition"
      ],
      "cons": [
        "Melanin renewal cycles take 30 to 90 days",
        "Restock waitlists occur during peak demand"
      ],
      "affiliateUrl": "https://www.illuminatural6i.com/ct/282956",
      "reviewUrl": "/illuminatural-6i-review.html",
      "price": "$59.95 / bottle",
      "guarantee": "90-Day Guarantee"
    },
    {
      "key": "eyelasticity",
      "name": "Eyelasticity™",
      "brand": "Skinception",
      "category": "Eyes & Dark Circles",
      "active": "Eyeseryl® (Tetrapeptide-5) + Regu®-Age",
      "img": "/img/optimized/eyelasticity800.webp",
      "width": 798,
      "height": 800,
      "score": 89,
      "verdict": "Multi-peptide eye therapy; the manufacturer reports significant reduction in periorbital puffiness and dark circle chromophore accumulation within 28 days.",
      "pros": [
        "Targets vascular leakage and lymphatic micro-drainage",
        "Non-migrating gel safe for sensitive eye contours",
        "67-Day Money-Back Guarantee"
      ],
      "cons": [
        "Formulated specifically for the delicate periorbital zone",
        "Requires gentle patting rather than vigorous rubbing"
      ],
      "affiliateUrl": "https://www.naturalhealthsource.com/products/eyelasticity-age-defying-eye-therapy/?aid=282956",
      "reviewUrl": "/eyelasticity-review.html",
      "price": "$59.95 / bottle",
      "guarantee": "67-Day Guarantee"
    },
    {
      "key": "dermefface",
      "name": "Dermefface FX7®",
      "brand": "Skinception",
      "category": "Dermal Scar Remodeling",
      "active": "10.0% Symglucan® + Pro-Coll-One+",
      "img": "/img/optimized/dermafacereal.webp",
      "width": 419,
      "height": 747,
      "score": 92,
      "verdict": "Formulated with 10% Symglucan and Pro-Coll-One+; the manufacturer reports up to a 1,190% boost in Type I collagen synthesis to help flatten scars.",
      "pros": [
        "10% Symglucan biological turnover accelerator",
        "Effective on acne marks, surgery scars, and burns",
        "90-Day Money-Back Guarantee"
      ],
      "cons": [
        "Mature or keloid tissue requires 3 to 6 months patience",
        "Daily application discipline is essential"
      ],
      "affiliateUrl": "https://www.dermeffacefx7.com/ct/282956",
      "reviewUrl": "/dermefface-fx7-review.html",
      "price": "$59.95 / tube",
      "guarantee": "90-Day Guarantee"
    },
    {
      "key": "hydrossential",
      "name": "Hydrossential™",
      "brand": "Hydrossential",
      "category": "Botanical Hydration",
      "active": "Jojoba, Gotu Kola & Aloe",
      "img": "/img/optimized/hydrossential.webp",
      "width": 540,
      "height": 900,
      "score": 76,
      "verdict": "Lightweight 30 ml botanical serum pairing jojoba wax esters, gotu kola, green tea, and aloe vera; exact percentages are undisclosed in a proprietary blend.",
      "pros": [
        "Fast-absorbing 1 fl oz dropper serum with aloe, jojoba, gotu kola, and green tea",
        "Multi-bottle bundles drop price to $49/bottle with 60-day ClickBank guarantee",
        "Plant-based formula free of harsh synthetic bleach or parabens"
      ],
      "cons": [
        "Uses a proprietary blend — exact active percentages are not published online",
        "Witch hazel and herbal/citrus extracts can irritate sensitive or dry skin"
      ],
      "affiliateUrl": "https://21ac6covthykdn0bzbwe5hhh1d.hop.clickbank.net",
      "reviewUrl": "/hydrossential-review.html",
      "price": "$69.00 / bottle",
      "guarantee": "60-Day Guarantee"
    },
    {
      "key": "paulas-choice-bha",
      "name": "Paula's Choice 2% BHA",
      "brand": "Paula's Choice",
      "category": "BHA Pore Exfoliant",
      "active": "2% Salicylic Acid (pH 3.2–3.8)",
      "img": "/img/optimized/paulas-choice-bha-audit.webp",
      "width": 600,
      "height": 800,
      "score": 88,
      "verdict": "Fragrance-free 4 fl oz leave-on 2% salicylic acid exfoliant at pH 3.2–3.8; high transparency with clear layering limits.",
      "pros": [
        "Transparent 8-ingredient fragrance-free INCI at optimal free-acid pH",
        "Zero drying SD alcohol or essential oils",
        "Green tea leaf extract helps calm mild stinging"
      ],
      "cons": [
        "Glycol base leaves light slip; conflicts with same-night retinol/AHA",
        "Sold via Amazon retail without a 60–90 day direct manufacturer guarantee"
      ],
      "affiliateUrl": "https://www.amazon.com/dp/B00949CTQQ?tag=dermaudit-20",
      "reviewUrl": "/paulas-choice-2-bha-review.html",
      "price": "Amazon (paid link)",
      "guarantee": "Retail Return Policy"
    },
    {
      "key": "cerave-retinol",
      "name": "CeraVe Retinol Serum",
      "brand": "CeraVe",
      "category": "Encapsulated Retinol",
      "active": "Encapsulated Retinol + 3 Ceramides",
      "img": "/img/optimized/cerave-retinol-audit.webp",
      "width": 600,
      "height": 800,
      "score": 84,
      "verdict": "Barrier-buffered 1 fl oz encapsulated retinol serum built for gentle beginner tolerance; exact retinol dose is undisclosed.",
      "pros": [
        "Pairs MVE retinol with ceramides NP/AP/EOP, niacinamide, and hyaluronic acid",
        "Fragrance-free airless pump shields retinol from light and air",
        "Cholesterol and phytosphingosine support barrier recovery"
      ],
      "cons": [
        "Exact retinol percentage is undisclosed in the 37-ingredient INCI list",
        "Shea butter and silicones may feel heavy on very oily skin"
      ],
      "affiliateUrl": "https://www.amazon.com/dp/B07XJ7XWLW?tag=dermaudit-20",
      "reviewUrl": "/cerave-retinol-serum-review.html",
      "price": "Amazon (paid link)",
      "guarantee": "Retail Return Policy"
    },
    {
      "key": "timeless-vitamin-c",
      "name": "Timeless 20% Vitamin C + E Ferulic",
      "brand": "Timeless Skin Care",
      "category": "L-Ascorbic Acid Serum",
      "active": "20% L-Ascorbic Acid + Vit E & Ferulic",
      "img": "/img/optimized/timeless-vitamin-c-audit.webp",
      "width": 600,
      "height": 800,
      "score": 86,
      "verdict": "Fragrance-free 1 fl oz pure 20% L-ascorbic acid serum stabilized with vitamin E and ferulic acid; exact co-active percentages and pH are unpublished.",
      "pros": [
        "11-ingredient fragrance-free INCI with disclosed 20% L-ascorbic acid",
        "Opaque pump packaging limits light and air exposure",
        "Pairs vitamin E (alpha tocopherol) with ferulic acid stabilizer"
      ],
      "cons": [
        "Finished pH and Vit E/ferulic % unlisted; oxidizes within 3–6 months",
        "Sold via Amazon retail without a 60-day direct manufacturer guarantee"
      ],
      "affiliateUrl": "https://www.amazon.com/dp/B0036BI56G?tag=dermaudit-20",
      "reviewUrl": "/timeless-vitamin-c-review.html",
      "price": "Amazon (paid link)",
      "guarantee": "Retail Return Policy"
    }
  ],
  "es": [
    {
      "key": "kollagen",
      "name": "Kollagen Intensiv™",
      "brand": "Skinception",
      "category": "Antienvejecimiento y Arrugas",
      "active": "Syn-Coll® (Palmitoil Tripéptido-5)",
      "img": "/img/optimized/kollagen_boxbottle_lg.webp",
      "width": 700,
      "height": 357,
      "score": 94,
      "verdict": "El fabricante informa que el péptido suizo Syn-Coll® acelera la síntesis de colágeno un 354% para alisar arrugas profundas.",
      "pros": [
        "Aumento del +354% de colágeno con Syn-Coll® informado por el fabricante",
        "Funciona como crema hidratante de día y reparador nocturno",
        "Garantía de devolución de dinero de 90 días"
      ],
      "cons": [
        "Requiere de 30 a 84 días para la remodelación dérmica completa",
        "Inversión premium ($59.95 / tarro)"
      ],
      "affiliateUrl": "https://www.kollagenintensiv.com/ct/282956",
      "reviewUrl": "/es/kollagen-intensiv-review.html",
      "price": "$59.95 / tarro",
      "guarantee": "Garantía de 90 días"
    },
    {
      "key": "synevra",
      "name": "Synevra UltraLift™",
      "brand": "Synevra Clinical",
      "category": "Líneas de Expresión y Entrecejo",
      "active": "Complejo Dipéptido SYN-AKE®",
      "img": "/img/optimized/synevra.webp",
      "width": 622,
      "height": 604,
      "score": 91,
      "verdict": "Sérum tópico dirigido con dipéptido SYN-AKE® para relajar microcontracciones y suavizar surcos y patas de gallo.",
      "pros": [
        "El fabricante informa hasta un 82% menos de frecuencia de contracción",
        "Relajación neuromuscular focalizada en frente y patas de gallo",
        "Garantía oficial de reembolso de 60 días"
      ],
      "cons": [
        "Requiere aplicación diaria constante",
        "Inversión de $79.00 por unidad"
      ],
      "affiliateUrl": "https://fa90bat349vj5m8h47ps5z4k7l.hop.clickbank.net",
      "reviewUrl": "/es/synevra-ultralift-review.html",
      "price": "$79.00 / unidad",
      "guarantee": "Garantía de 60 días"
    },
    {
      "key": "illuminatural",
      "name": "Illuminatural 6i™",
      "brand": "Skinception",
      "category": "Manchas y Tono de Piel",
      "active": "Alfa-Arbutina y 5% Niacinamida",
      "img": "/img/optimized/illuminatural6i_icon001_600x600.webp",
      "width": 600,
      "height": 600,
      "score": 90,
      "verdict": "Diseñado con 4 activos botánicos para bloquear la tirosinasa y aclarar manchas solares y melasma sin lejías tóxicas.",
      "pros": [
        "4 aclaradores botánicos sinérgicos (cero hidroquinona o lejías)",
        "Dispensador hermético airless que protege la potencia activa",
        "Garantía total de devolución de 90 días"
      ],
      "cons": [
        "Ciclos de renovación de melanina tardan entre 30 y 90 días",
        "Es indispensable usar protector solar diario"
      ],
      "affiliateUrl": "https://www.illuminatural6i.com/ct/282956",
      "reviewUrl": "/es/illuminatural-6i-review.html",
      "price": "$59.95 / frasco",
      "guarantee": "Garantía de 90 días"
    },
    {
      "key": "eyelasticity",
      "name": "Eyelasticity™",
      "brand": "Skinception",
      "category": "Ojeras y Bolsas",
      "active": "Eyeseryl® (Tetrapéptido-5) + Regu®-Age",
      "img": "/img/optimized/eyelasticity800.webp",
      "width": 798,
      "height": 800,
      "score": 89,
      "verdict": "Terapia multipeptídica para el contorno de ojos; el fabricante informa reducción significativa de hinchazón periorbital y ojeras en 28 días.",
      "pros": [
        "Favorece el drenaje linfático y reduce la microcongestión",
        "Textura gel ligera no grasa segura para ojos sensibles",
        "Garantía de satisfacción de 67 días"
      ],
      "cons": [
        "Formulado exclusivamente para la zona periorbital delicada",
        "Requiere toques suaves con la yema del dedo, sin frotar"
      ],
      "affiliateUrl": "https://www.naturalhealthsource.com/products/eyelasticity-age-defying-eye-therapy/?aid=282956",
      "reviewUrl": "/es/eyelasticity-review.html",
      "price": "$59.95 / frasco",
      "guarantee": "Garantía de 67 días"
    },
    {
      "key": "dermefface",
      "name": "Dermefface FX7®",
      "brand": "Skinception",
      "category": "Remodelación de Cicatrices",
      "active": "10,0% Symglucan® + Pro-Coll-One+",
      "img": "/img/optimized/dermafacereal.webp",
      "width": 419,
      "height": 747,
      "score": 92,
      "verdict": "Formulado con Symglucan al 10% y Pro-Coll-One+; el fabricante informa un aumento del 1.190% en síntesis de colágeno para aplanar cicatrices.",
      "pros": [
        "Symglucan al 10% para acelerar la renovación celular biológica",
        "Eficaz en marcas de acné, cicatrices quirúrgicas y quemaduras",
        "Garantía de devolución de 90 días"
      ],
      "cons": [
        "Cicatrices maduras requieren entre 3 y 6 meses de constancia",
        "Esperar al cierre total de heridas antes de iniciar"
      ],
      "affiliateUrl": "https://www.dermeffacefx7.com/ct/282956",
      "reviewUrl": "/es/dermefface-fx7-review.html",
      "price": "$59.95 / tubo",
      "guarantee": "Garantía de 90 días"
    },
    {
      "key": "hydrossential",
      "name": "Hydrossential™",
      "brand": "Hydrossential",
      "category": "Hidratación Botánica",
      "active": "Jojoba, Gotu Kola y Aloe Vera",
      "img": "/img/optimized/hydrossential.webp",
      "width": 540,
      "height": 900,
      "score": 76,
      "verdict": "Sérum ligero de 30 ml con extractos de jojoba, aloe vera, gotu kola y té verde. Las proporciones exactas permanecen en una mezcla patentada.",
      "pros": [
        "Sérum ligero con gotero de 30 ml de rápida absorción",
        "Packs múltiples bajan el precio a $49 por frasco",
        "Fórmula vegetal sin blanqueadores sintéticos ni parabenos"
      ],
      "cons": [
        "Mezcla patentada sin porcentajes exactos en línea",
        "Hamamelis y extractos herbales pueden irritar pieles sensibles"
      ],
      "affiliateUrl": "https://21ac6covthykdn0bzbwe5hhh1d.hop.clickbank.net",
      "reviewUrl": "/es/hydrossential-review.html",
      "price": "$69.00 / frasco",
      "guarantee": "Garantía de 60 días"
    },
    {
      "key": "timeless-vitamin-c",
      "name": "Timeless 20% Vitamin C + E Ferulic",
      "brand": "Timeless Skin Care",
      "category": "Sérum de Ácido L-Ascórbico",
      "active": "20% Ácido L-Ascórbico + Vit E y Ferúlico",
      "img": "/img/optimized/timeless-vitamin-c-audit.webp",
      "width": 600,
      "height": 800,
      "score": 86,
      "verdict": "Sérum sin fragancia de 30 ml con 20% de ácido L-ascórbico estabilizado con vitamina E y ácido ferúlico; pH y co-activos sin porcentajes publicados.",
      "pros": [
        "INCI sin fragancia de 11 ingredientes con 20% de ácido L-ascórbico",
        "Envase opaco con bomba que reduce la exposición al aire y la luz",
        "Combina vitamina E (alfa-tocoferol) y ácido ferúlico"
      ],
      "cons": [
        "pH final y % de Vit E/ferúlico sin publicar; se oxida en 3–6 meses",
        "Vendido en Amazon sin garantía directa de 60 días del fabricante"
      ],
      "affiliateUrl": "https://www.amazon.com/dp/B0036BI56G?tag=dermaudit-20",
      "reviewUrl": "/es/timeless-vitamin-c-review.html",
      "price": "Amazon (enlace de pago)",
      "guarantee": "Política de Devoluciones"
    }
  ],
  "de": [
    {
      "key": "kollagen",
      "name": "Kollagen Intensiv™",
      "brand": "Skinception",
      "category": "Anti-Aging & Falten",
      "active": "Syn-Coll® (Palmitoyl Tripeptide-5)",
      "img": "/img/optimized/kollagen_boxbottle_lg.webp",
      "width": 700,
      "height": 357,
      "score": 94,
      "verdict": "Laut Hersteller steigert das Schweizer Syn-Coll®-Peptid die Kollagensynthese um 354%, um tiefe Mimikfalten zu glätten.",
      "pros": [
        "Vom Hersteller berichtet: Kollagenanstieg um 354% durch Syn-Coll®",
        "Dient als schützende Tagespflege und regenerative Nachtcreme",
        "Volle 90-Tage Geld-zurück-Garantie"
      ],
      "cons": [
        "Benötigt 30 bis 84 Tage für den zellulären Kollagenaufbau",
        "Premium-Investition ($59.95 / Tiegel)"
      ],
      "affiliateUrl": "https://www.kollagenintensiv.com/ct/282956",
      "reviewUrl": "/de/kollagen-intensiv-review.html",
      "price": "$59.95 / Tiegel",
      "guarantee": "90 Tage Garantie"
    },
    {
      "key": "synevra",
      "name": "Synevra UltraLift™",
      "brand": "Synevra Clinical",
      "category": "Mimikfalten & Stirnlinien",
      "active": "SYN-AKE® Dipeptid-Komplex",
      "img": "/img/optimized/synevra.webp",
      "width": 622,
      "height": 604,
      "score": 91,
      "verdict": "Gezieltes Serum mit SYN-AKE® zur Entspannung von Mikrokontraktionen und Glättung von Stirnfalten und Krähenfüßen.",
      "pros": [
        "Laut Hersteller bis zu 82% weniger Muskelkontraktionsfrequenz",
        "Neuromuskuläre Entspannung ohne Injektionsrisiken",
        "60-Tage Geld-zurück-Garantie"
      ],
      "cons": [
        "Regelmäßige tägliche Anwendung erforderlich",
        "Investition von $79.00 pro Einheit"
      ],
      "affiliateUrl": "https://fa90bat349vj5m8h47ps5z4k7l.hop.clickbank.net",
      "reviewUrl": "/de/synevra-ultralift-review.html",
      "price": "$79.00 / Einheit",
      "guarantee": "60 Tage Garantie"
    },
    {
      "key": "illuminatural",
      "name": "Illuminatural 6i™",
      "brand": "Skinception",
      "category": "Pigmentflecken & Aufhellung",
      "active": "Alpha-Arbutin & 5% Niacinamid",
      "img": "/img/optimized/illuminatural6i_icon001_600x600.webp",
      "width": 600,
      "height": 600,
      "score": 90,
      "verdict": "Formel mit 4 pflanzlichen Wirkstoffen zur Hemmung der Tyrosinase. Mildert Sonnenflecken und Melasma ohne Bleichmittel.",
      "pros": [
        "Botanische Aufheller ohne Hydrochinon, Quecksilber oder Bleichmittel",
        "Airless-Spender schützt lichtempfindliche Wirkstoffe",
        "90-Tage Geld-zurück-Garantie"
      ],
      "cons": [
        "Erneuerungszyklus der Haut benötigt 30 bis 90 Tage",
        "Tagsüber ist täglicher Sonnenschutz zwingend"
      ],
      "affiliateUrl": "https://www.illuminatural6i.com/ct/282956",
      "reviewUrl": "/de/illuminatural-6i-review.html",
      "price": "$59.95 / Flakon",
      "guarantee": "90 Tage Garantie"
    },
    {
      "key": "eyelasticity",
      "name": "Eyelasticity™",
      "brand": "Skinception",
      "category": "Augenringe & Schwellungen",
      "active": "Eyeseryl® (Tetrapeptid-5) + Regu®-Age",
      "img": "/img/optimized/eyelasticity800.webp",
      "width": 798,
      "height": 800,
      "score": 89,
      "verdict": "Multipeptid-Augenpflege; laut Hersteller deutliche Reduktion von Schwellungen und vaskulären Augenringen innerhalb von 28 Tagen.",
      "pros": [
        "Fördert den Mikrolymphtransport und stärkt Kapillaren",
        "Schnell einziehende Geltextur für die empfindliche Augenpartie",
        "67-Tage Geld-zurück-Garantie"
      ],
      "cons": [
        "Ausschließlich für die zarte Periorbitalzone formuliert",
        "Sanft einklopfen, nicht stark reiben"
      ],
      "affiliateUrl": "https://www.naturalhealthsource.com/products/eyelasticity-age-defying-eye-therapy/?aid=282956",
      "reviewUrl": "/de/eyelasticity-review.html",
      "price": "$59.95 / Flakon",
      "guarantee": "67 Tage Garantie"
    },
    {
      "key": "dermefface",
      "name": "Dermefface FX7®",
      "brand": "Skinception",
      "category": "Dermale Narbenreparatur",
      "active": "10,0% Symglucan® + Pro-Coll-One+",
      "img": "/img/optimized/dermafacereal.webp",
      "width": 419,
      "height": 747,
      "score": 92,
      "verdict": "Formuliert mit 10% Symglucan und Pro-Coll-One+; laut Hersteller bis zu +1.190% Kollagen Typ I zur Narbenglättung.",
      "pros": [
        "10% Symglucan als biologischer Zellerneuerungs-Beschleuniger",
        "Wirksam bei Aknenarben, Operationsnarben und Brandmalen",
        "90-Tage Geld-zurück-Garantie"
      ],
      "cons": [
        "Ältere Narben erfordern 3 bis 6 Monate kontinuierliche Pflege",
        "Erst nach vollständigem Wundverschluss anwenden"
      ],
      "affiliateUrl": "https://www.dermeffacefx7.com/ct/282956",
      "reviewUrl": "/de/dermefface-fx7-review.html",
      "price": "$59.95 / Tube",
      "guarantee": "90 Tage Garantie"
    },
    {
      "key": "hydrossential",
      "name": "Hydrossential™",
      "brand": "Hydrossential",
      "category": "Botanische Feuchtigkeit",
      "active": "Jojoba, Gotu Kola & Aloe Vera",
      "img": "/img/optimized/hydrossential.webp",
      "width": 540,
      "height": 900,
      "score": 76,
      "verdict": "Leichtes 30-ml-Serum mit Jojobaöl, Aloe Vera, Gotu Kola und Grüntee. Exakte Prozentanteile werden in einer geschützten Mischung nicht veröffentlicht.",
      "pros": [
        "Leichtes 30-ml-Pipettenserum, zieht schnell ein",
        "Mehrfachpakete senken den Preis auf $49 pro Flasche",
        "Pflanzliche Formel ohne synthetische Bleichmittel oder Parabene"
      ],
      "cons": [
        "Geschützte Mischung ohne exakte Prozentangaben online",
        "Zaubernuss & Kräuterextrakte können sensible Haut reizen"
      ],
      "affiliateUrl": "https://21ac6covthykdn0bzbwe5hhh1d.hop.clickbank.net",
      "reviewUrl": "/de/hydrossential-review.html",
      "price": "$69.00 / Flakon",
      "guarantee": "60 Tage Garantie"
    },
    {
      "key": "timeless-vitamin-c",
      "name": "Timeless 20% Vitamin C + E Ferulic",
      "brand": "Timeless Skin Care",
      "category": "L-Ascorbinsäure-Serum",
      "active": "20% L-Ascorbinsäure + Vit E & Ferulasäure",
      "img": "/img/optimized/timeless-vitamin-c-audit.webp",
      "width": 600,
      "height": 800,
      "score": 86,
      "verdict": "Parfümfreies 30-ml-Serum mit 20% L-Ascorbinsäure, Vitamin E und Ferulasäure; genauer End-pH und Co-Wirkstoffanteile sind nicht veröffentlicht.",
      "pros": [
        "Parfümfreie 11-Stoff-INCI mit deklarierten 20% L-Ascorbinsäure",
        "Lichtgeschützter Pumpspender bremst Oxidation durch Luft und UV",
        "Kombiniert Vitamin E (Alpha-Tocopherol) und Ferulasäure"
      ],
      "cons": [
        "End-pH und Vit-E/Ferulasäure-% fehlen; oxidiert in 3–6 Monaten",
        "Über Amazon ohne direkte 60-Tage-Herstellergarantie erhältlich"
      ],
      "affiliateUrl": "https://www.amazon.com/dp/B0036BI56G?tag=dermaudit-20",
      "reviewUrl": "/de/timeless-vitamin-c-review.html",
      "price": "Amazon (bezahlter Link)",
      "guarantee": "Händler-Rückgaberecht"
    }
  ],
  "fr": [
    {
      "key": "kollagen",
      "name": "Kollagen Intensiv™",
      "brand": "Skinception",
      "category": "Anti-Âge & Rides",
      "active": "Syn-Coll® (Palmitoyl Tripeptide-5)",
      "img": "/img/optimized/kollagen_boxbottle_lg.webp",
      "width": 700,
      "height": 357,
      "score": 94,
      "verdict": "Le fabricant rapporte que le peptide suisse Syn-Coll® stimule la synthèse de collagène de 354% pour estomper les rides profondes.",
      "pros": [
        "Hausse de +354% de collagène avec Syn-Coll® indiquée par le fabricant",
        "Soin complet hydratant de jour et régénérant de nuit",
        "Garantie satisfait ou remboursé de 90 jours"
      ],
      "cons": [
        "Exige 30 à 84 jours pour un renouvellement matriciel complet",
        "Investissement haut de gamme (59,95 $ / pot)"
      ],
      "affiliateUrl": "https://www.kollagenintensiv.com/ct/282956",
      "reviewUrl": "/fr/kollagen-intensiv-review.html",
      "price": "59,95 $ / pot",
      "guarantee": "Garantie de 90 jours"
    },
    {
      "key": "synevra",
      "name": "Synevra UltraLift™",
      "brand": "Synevra Clinical",
      "category": "Rides d'Expression & Front",
      "active": "Complexe Dipeptide SYN-AKE®",
      "img": "/img/optimized/synevra.webp",
      "width": 622,
      "height": 604,
      "score": 91,
      "verdict": "Sérum ciblé au dipeptide SYN-AKE® pour détendre les micro-contractions musculaires et lisser les sillons du front.",
      "pros": [
        "Le fabricant indique jusqu'à 82% de réduction des micro-contractions",
        "Relaxation neuromusculaire ciblée sans injections",
        "Garantie satisfait ou remboursé de 60 jours"
      ],
      "cons": [
        "Exige une régularité d'application quotidienne",
        "Tarif de 79,00 $ par unité"
      ],
      "affiliateUrl": "https://fa90bat349vj5m8h47ps5z4k7l.hop.clickbank.net",
      "reviewUrl": "/fr/synevra-ultralift-review.html",
      "price": "79,00 $ / unité",
      "guarantee": "Garantie de 60 jours"
    },
    {
      "key": "illuminatural",
      "name": "Illuminatural 6i™",
      "brand": "Skinception",
      "category": "Taches et Teint",
      "active": "Alpha-Arbutine & 5% Niacinamide",
      "img": "/img/optimized/illuminatural6i_icon001_600x600.webp",
      "width": 600,
      "height": 600,
      "score": 90,
      "verdict": "Formulé avec 4 actifs botaniques pour neutraliser la tyrosinase et éclaircir les taches sans agents décapants.",
      "pros": [
        "Actifs botaniques sans hydroquinone, mercure ni javel",
        "Flacon airless préservant l'activité antioxydante",
        "Garantie intégrale de remboursement de 90 jours"
      ],
      "cons": [
        "Le cycle cellulaire exige entre 30 et 90 jours",
        "Protection solaire quotidienne indispensable"
      ],
      "affiliateUrl": "https://www.illuminatural6i.com/ct/282956",
      "reviewUrl": "/fr/illuminatural-6i-review.html",
      "price": "59,95 $ / flacon",
      "guarantee": "Garantie de 90 jours"
    },
    {
      "key": "eyelasticity",
      "name": "Eyelasticity™",
      "brand": "Skinception",
      "category": "Cernes & Poches",
      "active": "Eyeseryl® (Tétrapeptide-5) + Regu®-Age",
      "img": "/img/optimized/eyelasticity800.webp",
      "width": 798,
      "height": 800,
      "score": 89,
      "verdict": "Soin contour des yeux multi-peptides ; le fabricant indique une réduction significative des poches liquidiennes et des cernes sombres en 28 jours.",
      "pros": [
        "Stimule le micro-drainage lymphatique péri-oculaire",
        "Gel non migrant sécuritaire pour les contours délicats",
        "Garantie satisfait ou remboursé de 67 jours"
      ],
      "cons": [
        "Spécifiquement formulé pour la zone péri-orbitaire fine",
        "Tapoter très délicatement sans frotter vigoureusement"
      ],
      "affiliateUrl": "https://www.naturalhealthsource.com/products/eyelasticity-age-defying-eye-therapy/?aid=282956",
      "reviewUrl": "/fr/eyelasticity-review.html",
      "price": "59,95 $ / flacon",
      "guarantee": "Garantie de 67 jours"
    },
    {
      "key": "dermefface",
      "name": "Dermefface FX7®",
      "brand": "Skinception",
      "category": "Remodelage des Cicatrices",
      "active": "10,0% Symglucan® + Pro-Coll-One+",
      "img": "/img/optimized/dermafacereal.webp",
      "width": 419,
      "height": 747,
      "score": 92,
      "verdict": "Formulé avec 10% de Symglucan et Pro-Coll-One+ ; le fabricant indique jusqu'à +1 190% de synthèse de collagène Type I.",
      "pros": [
        "10% de Symglucan pour accélérer le renouvellement cellulaire",
        "Efficace sur marques d'acné, cicatrices post-opératoires et brûlures",
        "Garantie de remboursement de 90 jours"
      ],
      "cons": [
        "Les tissus anciens exigent 3 à 6 mois de soin régulier",
        "Attendre la cicatrisation cutanée complète avant application"
      ],
      "affiliateUrl": "https://www.dermeffacefx7.com/ct/282956",
      "reviewUrl": "/fr/dermefface-fx7-review.html",
      "price": "59,95 $ / tube",
      "guarantee": "Garantie de 90 jours"
    },
    {
      "key": "hydrossential",
      "name": "Hydrossential™",
      "brand": "Hydrossential",
      "category": "Hydratation Botanique",
      "active": "Jojoba, Gotu Kola & Aloe Vera",
      "img": "/img/optimized/hydrossential.webp",
      "width": 540,
      "height": 900,
      "score": 76,
      "verdict": "Sérum léger de 30 ml à l'huile de jojoba, aloe vera, gotu kola et thé vert. Les pourcentages exacts restent non divulgués dans un mélange exclusif.",
      "pros": [
        "Sérum pipette léger de 30 ml à absorption rapide",
        "Les lots abaissent le prix à 49 $ par flacon",
        "Formule végétale sans agents décapants synthétiques ni parabènes"
      ],
      "cons": [
        "Mélange exclusif sans pourcentages exacts en ligne",
        "Hamamélis & extraits herbacés peuvent irriter les peaux sensibles"
      ],
      "affiliateUrl": "https://21ac6covthykdn0bzbwe5hhh1d.hop.clickbank.net",
      "reviewUrl": "/fr/hydrossential-review.html",
      "price": "69,00 $ / flacon",
      "guarantee": "Garantie de 60 jours"
    },
    {
      "key": "timeless-vitamin-c",
      "name": "Timeless 20% Vitamin C + E Ferulic",
      "brand": "Timeless Skin Care",
      "category": "Sérum à l'Acide L-Ascorbique",
      "active": "20% Acide L-Ascorbique + Vit E & Férulique",
      "img": "/img/optimized/timeless-vitamin-c-audit.webp",
      "width": 600,
      "height": 800,
      "score": 86,
      "verdict": "Sérum sans parfum de 30 ml à 20% d'acide L-ascorbique stabilisé avec vitamine E et acide férulique ; pH final et taux des co-actifs non divulgués.",
      "pros": [
        "INCI sans parfum de 11 ingrédients avec 20% d'acide L-ascorbique",
        "Flacon pompe opaque limitant l'exposition à l'air et à la lumière",
        "Associe vitamine E (alpha-tocophérol) et acide férulique"
      ],
      "cons": [
        "pH final et % Vit E/férulique non publiés ; s'oxyde en 3 à 6 mois",
        "Vendu sur Amazon sans garantie directe de 60 jours du fabricant"
      ],
      "affiliateUrl": "https://www.amazon.com/dp/B0036BI56G?tag=dermaudit-20",
      "reviewUrl": "/fr/timeless-vitamin-c-review.html",
      "price": "Amazon (lien rémunéré)",
      "guarantee": "Politique de retour"
    }
  ]
};

  /* ---------- BLOG POSTS DATA BY LANGUAGE (3 latest articles) ---------- */
  var POSTS_BY_LANG = {
  "en": [
    {
      "title": "How Your Skin Barrier Holds Water: Humectants vs. Oils",
      "category": "Barrier Science",
      "date": "Dec 7, 2026",
      "iso": "2026-12-07",
      "readTime": "6 min read",
      "excerpt": "Why harsh washes let water escape, why dry skin can still look oily, and how water-binding humectants pair with barrier oils.",
      "url": "/skin-barrier-water-loss.html"
    },
    {
      "title": "SYN-AKE vs Argireline: Expression Line Peptides Compared",
      "category": "Neuro-Peptides",
      "date": "Oct 10, 2026",
      "iso": "2026-10-10",
      "readTime": "7 min read",
      "excerpt": "In-depth clinical comparison of the Temple Viper venom mimic dipeptide vs acetyl hexapeptide-8 for relaxing dynamic forehead wrinkles.",
      "url": "/syn-ake-vs-argireline.html"
    },
    {
      "title": "Under-Eye Dark Circles & Microcirculation",
      "category": "Periorbital Science",
      "date": "Sep 26, 2026",
      "iso": "2026-09-26",
      "readTime": "6 min read",
      "excerpt": "How vascular leakage, biliverdin pigment accumulation, and sluggish lymphatic drainage create under-eye shadows, and the peptides that target them.",
      "url": "/blog-under-eye-circles-microcirculation.html"
    }
  ],
  "es": [
    {
      "title": "Cómo tu barrera cutánea retiene el agua: Humectantes vs. Aceites",
      "category": "Ciencia de Barrera",
      "date": "7 de diciembre de 2026",
      "iso": "2026-12-07",
      "readTime": "6 min de lectura",
      "excerpt": "Por qué los limpiadores fuertes dejan escapar el agua, por qué una piel seca puede brillar y cómo trabajan juntos humectantes y aceites.",
      "url": "/es/skin-barrier-water-loss.html"
    },
    {
      "title": "SYN-AKE frente a Argireline: Comparativa de péptidos para líneas de expresión",
      "category": "Neuropéptidos",
      "date": "10 de octubre de 2026",
      "iso": "2026-10-10",
      "readTime": "7 min de lectura",
      "excerpt": "Comparativa bioquímica en profundidad del dipéptido biomimético frente a Acetyl Hexapeptide-8 para relajar las arrugas dinámicas del rostro.",
      "url": "/es/syn-ake-vs-argireline.html"
    },
    {
      "title": "Ojeras y microcirculación periorbital: Tratamiento de congestión vascular",
      "category": "Ciencia Periorbital",
      "date": "26 de septiembre de 2026",
      "iso": "2026-09-26",
      "readTime": "6 min de lectura",
      "excerpt": "Cómo la permeabilidad vascular, acumulación de biliverdina y drenaje linfático deficiente provocan ojeras oscuras, y los péptidos que las atenúan.",
      "url": "/es/blog-under-eye-circles-microcirculation.html"
    }
  ],
  "de": [
    {
      "title": "Wie deine Hautbarriere Wasser hält: Feuchthaltemittel vs. Öle",
      "category": "Hautbarriere",
      "date": "7. Dezember 2026",
      "iso": "2026-12-07",
      "readTime": "6 Min. Lesezeit",
      "excerpt": "Warum scharfe Reiniger Wasser entweichen lassen, warum trockene Haut glänzen kann und wie Feuchthaltemittel mit Ölen wirken.",
      "url": "/de/skin-barrier-water-loss.html"
    },
    {
      "title": "SYN-AKE vs. Argireline: Mimikfalten-Peptide im klinischen Vergleich",
      "category": "Neuropeptide",
      "date": "10. Oktober 2026",
      "iso": "2026-10-10",
      "readTime": "7 Min. Lesezeit",
      "excerpt": "Biochemischer Vergleich zwischen dem biomimetischen Schlangengift-Dipeptid und Acetyl Hexapeptide-8 zur Entspannung dynamischer Stirnfalten.",
      "url": "/de/syn-ake-vs-argireline.html"
    },
    {
      "title": "Dunkle Augenringe & Mikrozirkulation: Vaskuläre und lymphatische Ursachen",
      "category": "Periorbitale Pflege",
      "date": "26. September 2026",
      "iso": "2026-09-26",
      "readTime": "6 Min. Lesezeit",
      "excerpt": "Wie Gefäßdurchlässigkeit, Biliverdin-Pigmente und träge Lymphdrainage periorbitale Schatten erzeugen und welche Peptide gezielt ansetzen.",
      "url": "/de/blog-under-eye-circles-microcirculation.html"
    }
  ],
  "fr": [
    {
      "title": "Comment la barrière cutanée retient l'eau : Humectants vs Huiles",
      "category": "Barrière Cutanée",
      "date": "7 décembre 2026",
      "iso": "2026-12-07",
      "readTime": "6 min de lecture",
      "excerpt": "Pourquoi les nettoyants forts laissent fuir l'eau, pourquoi une peau sèche brille et comment coopèrent humectants et huiles.",
      "url": "/fr/skin-barrier-water-loss.html"
    },
    {
      "title": "SYN-AKE vs Argireline : Comparatif des peptides pour rides d'expression",
      "category": "Neuropeptides",
      "date": "10 octobre 2026",
      "iso": "2026-10-10",
      "readTime": "7 min de lecture",
      "excerpt": "Analyse biochimique comparative détaillée entre le dipéptide biomimétique et l'Acétyl Hexapeptide-8 pour relâcher les tensions musculaires du visage.",
      "url": "/fr/syn-ake-vs-argireline.html"
    },
    {
      "title": "Cernes vasculaires et microcirculation : Résorption des pigments sanguins",
      "category": "Science Péri-Orbitaire",
      "date": "26 septembre 2026",
      "iso": "2026-09-26",
      "readTime": "6 min de lecture",
      "excerpt": "Origine des cernes péri-orbitaires : fuites capillaires, stagnation de biliverdine et drainage lymphatique, et les peptides ciblés.",
      "url": "/fr/blog-under-eye-circles-microcirculation.html"
    }
  ]
};

  var UI = {
    en: {
      viewOffer: "View Offer",
      review: "Review",
      readMore: "Read the article",
      empty: "Empty",
      initScan: "> initializing scan…",
      colon: ": ",
      scoreAria: "Score {s} out of 100",
      meterAria: "Score meter",
      noMatch: "No matching actives.",
      steps: [
        "Loading molecular profiles",
        "Comparing formulation pH windows",
        "Checking oxidation and barrier pathways",
        "Cross-referencing evidence grade"
      ],
      irritationLoad: "Irritation load",
      potencyRetained: "Potency retained",
      evidence: "Evidence: ",
      mechanism: "Mechanism",
      routineAdvice: "Routine advice",
      disclaimer: "General education only. Patch test first and consult a dermatologist for prescription or sensitive-skin routines.",
      awaitingInput: "> awaiting input. Select two actives or tap a cell to run check.",
      orderNote: "Reverse order changes the outcome:",
      swapHint: "Press Swap to compare.",
      reversePotency: "Potency",
      cellLabel: "{a} applied first, {b} applied second: {v}",
      nextSteps: "Next steps",
      openPlanner: "Build Routine in Planner",
      auditedFormulas: "View Audited Formulas",
      plannerHref: "/tools/routine-planner.html",
      reviewsHref: "/reviews/",
      catalogCount: "Showing {n} of {t} audited formulas",
      slideOf: "{i} of {t}",
      formulaOf: "Formula {i} of {t}",
      goToFormula: "Go to {name}",
      checkPrice: "Check Price",
      amazonPaidLink: "Amazon (paid link)",
      catalogBadges: {
        kollagen: "Anti-Aging",
        synevra: "Anti-Aging",
        illuminatural: "Brightening",
        eyelasticity: "Periorbital",
        dermefface: "Scar Care",
        hydrossential: "Hydration",
        "paulas-choice-bha": "BHA/AHA",
        "cerave-retinol": "Retinoids",
        "timeless-vitamin-c": "Vitamin C"
      }
    },
    es: {
      viewOffer: "Ver Oferta",
      review: "Análisis",
      readMore: "Leer el artículo",
      empty: "Vacío",
      initScan: "> iniciando análisis…",
      colon: ": ",
      scoreAria: "Puntuación {s} de 100",
      meterAria: "Medidor de puntuación",
      noMatch: "Sin activos coincidentes.",
      steps: [
        "Cargando perfiles moleculares",
        "Comparando ventanas de pH de formulación",
        "Verificando vías de oxidación y barrera",
        "Cruzando grados de evidencia científica"
      ],
      irritationLoad: "Carga de irritación",
      potencyRetained: "Potencia retenida",
      evidence: "Evidencia: ",
      mechanism: "Mecanismo",
      routineAdvice: "Consejo de rutina",
      disclaimer: "Solo para fines educativos. Realice una prueba de parche y consulte a un dermatólogo.",
      awaitingInput: "> esperando selección. Elige dos activos o toca una celda para analizar.",
      orderNote: "El orden inverso cambia el resultado:",
      swapHint: "Pulsa Intercambiar para comparar.",
      reversePotency: "Potencia",
      cellLabel: "{a} aplicado primero, {b} aplicado después: {v}",
      nextSteps: "Siguientes pasos",
      openPlanner: "Crear rutina en el planificador",
      auditedFormulas: "Ver fórmulas auditadas",
      plannerHref: "/es/tools/routine-planner.html",
      reviewsHref: "/es/reviews/",
      catalogCount: "Mostrando {n} de {t} fórmulas analizadas",
      slideOf: "{i} de {t}",
      formulaOf: "Fórmula {i} de {t}",
      goToFormula: "Ir a {name}",
      checkPrice: "Ver Precio",
      amazonPaidLink: "Amazon (enlace de pago)",
      catalogBadges: {
        kollagen: "Antiedad",
        synevra: "Antiedad",
        illuminatural: "Luminosidad",
        eyelasticity: "Periorbital",
        dermefface: "Cicatrices",
        hydrossential: "Hidratación",
        "timeless-vitamin-c": "Vitamina C"
      }
    },
    de: {
      viewOffer: "Angebot ansehen",
      review: "Testbericht",
      readMore: "Artikel lesen",
      empty: "Leer",
      initScan: "> Analyse wird gestartet…",
      colon: ": ",
      scoreAria: "Bewertung {s} von 100",
      meterAria: "Bewertungsanzeige",
      noMatch: "Keine passenden Wirkstoffe.",
      steps: [
        "Molekulare Profile laden",
        "pH-Fenster der Formulierung abgleichen",
        "Oxidations- und Barrierewege prüfen",
        "Evidenzgrade abgleichen"
      ],
      irritationLoad: "Irritationslast",
      potencyRetained: "Wirksamkeit erhalten",
      evidence: "Evidenz: ",
      mechanism: "Mechanismus",
      routineAdvice: "Routine-Empfehlung",
      disclaimer: "Nur zu Bildungszwecken. Führen Sie vorab einen Patch-Test durch.",
      awaitingInput: "> warte auf Eingabe. Wählen Sie zwei Wirkstoffe oder tippen Sie eine Zelle an.",
      orderNote: "Die umgekehrte Reihenfolge ändert das Ergebnis:",
      swapHint: "Zum Vergleichen „Tauschen“ drücken.",
      reversePotency: "Wirksamkeit",
      cellLabel: "{a} zuerst angewendet, {b} danach angewendet: {v}",
      nextSteps: "Nächste Schritte",
      openPlanner: "Routine im Planer erstellen",
      auditedFormulas: "Analysierte Formeln ansehen",
      plannerHref: "/de/tools/routine-planner.html",
      reviewsHref: "/de/reviews/",
      catalogCount: "{n} von {t} analysierten Formeln",
      slideOf: "{i} von {t}",
      formulaOf: "Formel {i} von {t}",
      goToFormula: "Zu {name} wechseln",
      checkPrice: "Preis ansehen",
      amazonPaidLink: "Amazon (bezahlter Link)",
      catalogBadges: {
        kollagen: "Anti-Aging",
        synevra: "Anti-Aging",
        illuminatural: "Aufhellung",
        eyelasticity: "Periorbital",
        dermefface: "Narbenpflege",
        hydrossential: "Feuchtigkeit",
        "timeless-vitamin-c": "Vitamin C"
      }
    },
    fr: {
      viewOffer: "Voir l'offre",
      review: "Avis",
      readMore: "Lire l'article",
      empty: "Vide",
      initScan: "> initialisation de l'analyse…",
      colon: " : ",
      scoreAria: "Note {s} sur 100",
      meterAria: "Indicateur de note",
      noMatch: "Aucun actif correspondant.",
      steps: [
        "Chargement des profils moléculaires",
        "Comparaison des fenêtres de pH",
        "Vérification des voies d'oxydation et de barrière",
        "Croisement des niveaux de preuve"
      ],
      irritationLoad: "Charge d'irritation",
      potencyRetained: "Efficacité préservée",
      evidence: "Niveau de preuve : ",
      mechanism: "Mécanisme",
      routineAdvice: "Conseil de routine",
      disclaimer: "À visée éducative uniquement. Effectuez un test cutané préalable.",
      awaitingInput: "> en attente de sélection. Choisissez deux actifs ou touchez une case pour analyser.",
      orderNote: "L'ordre inverse change le résultat :",
      swapHint: "Appuyez sur Inverser pour comparer.",
      reversePotency: "Efficacité",
      cellLabel: "{a} appliqué en premier, {b} appliqué ensuite : {v}",
      nextSteps: "Étapes suivantes",
      openPlanner: "Créer une routine dans le planificateur",
      auditedFormulas: "Consulter les formules auditées",
      plannerHref: "/fr/tools/routine-planner.html",
      reviewsHref: "/fr/reviews/",
      catalogCount: "{n} sur {t} formules auditées",
      slideOf: "{i} sur {t}",
      formulaOf: "Formule {i} sur {t}",
      goToFormula: "Aller à {name}",
      checkPrice: "Voir le prix",
      amazonPaidLink: "Amazon (lien rémunéré)",
      catalogBadges: {
        kollagen: "Anti-Âge",
        synevra: "Anti-Âge",
        illuminatural: "Éclat",
        eyelasticity: "Péri-orbitaire",
        dermefface: "Cicatrices",
        hydrossential: "Hydratation",
        "timeless-vitamin-c": "Vitamine C"
      }
    }
  };

  /* ---------- STATE ---------- */
  var activeA = null;
  var activeB = null;
  var busy = false;
  var hasResult = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(id) {
    return document.getElementById(id);
  }



  /* ---------- MATRIX INITIALIZATION ---------- */
  function renderChips() {
    var m = getMatrix();
    var ING = m.ING;

    var chipsA = $("chips-a");
    var chipsB = $("chips-b");

    if (chipsA) {
      chipsA.innerHTML = ORDER.map(function (k) {
        return '<button type="button" class="chip" data-k="' + k + '" data-slot="a" aria-pressed="false" title="' + ING[k].c + '">' + ING[k].n + '</button>';
      }).join("");
    }

    if (chipsB) {
      chipsB.innerHTML = ORDER.map(function (k) {
        return '<button type="button" class="chip" data-k="' + k + '" data-slot="b" aria-pressed="false" title="' + ING[k].c + '">' + ING[k].n + '</button>';
      }).join("");
    }
  }

  /* The grid is a button group, not an ARIA table. Every cell button
     carries a full order-aware label, so no row/column roles are needed. */
  function renderGrid() {
    var grid = $("grid");
    if (!grid) return;

    var m = getMatrix();
    var ING = m.ING;
    var VERD = m.VERD;
    var ui = UI[getLang()] || UI.en;

    var html = '<div class="h" aria-hidden="true"></div>';
    ORDER.forEach(function (k) {
      html += '<div class="h" aria-hidden="true">' + k + '</div>';
    });
    ORDER.forEach(function (r) {
      html += '<div class="h rh" aria-hidden="true">' + r + '</div>';
      ORDER.forEach(function (c) {
        if (r === c) {
          html += '<div class="cell self" aria-hidden="true"></div>';
          return;
        }
        var rec = MATRIX.lookup(r, c);
        var v = rec.verdict;
        var label = ui.cellLabel.replace("{a}", ING[r].n).replace("{b}", ING[c].n).replace("{v}", VERD[v]);
        html += '<button type="button" class="cell ' + v + '" data-a="' + r + '" data-b="' + c + '" tabindex="-1" aria-label="' + label + '">' +
          (v === "s" ? "+" : v === "c" ? "!" : "•") + '</button>';
      });
    });
    grid.innerHTML = html;
    /* Roving tabindex: the grid is ONE tab stop. Arrow keys move inside it. */
    var first = grid.querySelector(".cell:not(.self)");
    if (first) first.setAttribute("tabindex", "0");
  }

  function updateUI() {
    var m = getMatrix();
    var ING = m.ING;
    var curLang = getLang();
    var ui = UI[curLang] || UI.en;

    var slotA = $("slot-a");
    var slotB = $("slot-b");
    var runBtn = $("run-btn");
    var swapBtn = $("swap-btn");
    var clearBtn = $("clear-btn");
    var count = $("count");

    if (slotA) {
      slotA.classList.toggle("on", !!activeA);
      var strongA = slotA.querySelector("strong");
      if (strongA) strongA.textContent = activeA ? ING[activeA].n : ui.empty;
    }

    if (slotB) {
      slotB.classList.toggle("on", !!activeB);
      var strongB = slotB.querySelector("strong");
      if (strongB) strongB.textContent = activeB ? ING[activeB].n : ui.empty;
    }

    /* Pressed state mirrors slot content. A chip is disabled while a scan
       runs, or when its active already occupies the opposite slot. */
    document.querySelectorAll("#chips-a .chip").forEach(function (c) {
      c.setAttribute("aria-pressed", String(c.dataset.k === activeA));
      c.disabled = busy || c.dataset.k === activeB;
    });
    document.querySelectorAll("#chips-b .chip").forEach(function (c) {
      c.setAttribute("aria-pressed", String(c.dataset.k === activeB));
      c.disabled = busy || c.dataset.k === activeA;
    });

    document.querySelectorAll(".cell.sel").forEach(function (c) {
      c.classList.remove("sel");
    });
    if (activeA && activeB) {
      document.querySelectorAll(".cell:not(.self)").forEach(function (c) {
        if (c.dataset.a === activeA && c.dataset.b === activeB) {
          c.classList.add("sel");
        }
      });
    }

    if (count) {
      var n = (activeA ? 1 : 0) + (activeB ? 1 : 0);
      count.textContent = n + " / 2";
    }

    var canRun = !!(activeA && activeB && activeA !== activeB && !busy);
    if (runBtn) runBtn.disabled = !canRun;
    if (swapBtn) swapBtn.disabled = !canRun;
    if (clearBtn) clearBtn.disabled = busy;
  }

  function setSlot(slot, activeKey) {
    if (busy) return;
    /* Duplicate pairings are invalid: an active never interacts with itself. */
    if (slot === "a" && activeKey === activeB) return;
    if (slot === "b" && activeKey === activeA) return;
    if (slot === "a") {
      activeA = (activeA === activeKey) ? null : activeKey;
    } else {
      activeB = (activeB === activeKey) ? null : activeKey;
    }
    updateUI();
  }

  function runCheck() {
    if (!activeA || !activeB || activeA === activeB || busy) return;
    busy = true;
    updateUI();

    var out = $("output");
    if (!out) {
      busy = false;
      return;
    }
    out.removeAttribute("hidden");

    var curLang = getLang();
    var ui = UI[curLang] || UI.en;
    var m = getMatrix();
    var ING = m.ING;

    var a = activeA;
    var b = activeB;
    var steps = [
      ui.steps[0] + ui.colon + ING[a].n + " → " + ING[b].n,
      ui.steps[1],
      ui.steps[2],
      ui.steps[3]
    ];

    out.innerHTML = '<div class="scan"><p>' + ui.initScan + '</p><div class="bar"><i id="bi"></i></div><div id="log"></div></div>';
    var i = 0;
    var gap = reduce ? 0 : 350;

    function tick() {
      if (i < steps.length) {
        var p = document.createElement("p");
        p.textContent = "> " + steps[i];
        var log = $("log");
        if (log) log.appendChild(p);
        var bi = $("bi");
        if (bi) bi.style.width = ((i + 1) / steps.length * 100) + "%";
        i++;
        setTimeout(tick, gap);
      } else {
        busy = false;
        renderResult(a, b);
        updateUI();
      }
    }
    tick();
  }

  function meter(label, val, max, color, suffix) {
    return '<div class="metric"><div><span>' + label + '</span><span>' + val + suffix + '</span></div>' +
      '<div class="m"><i style="width:0;background:' + color + ';box-shadow:0 0 10px ' + color + '" data-w="' + (val / max * 100) + '"></i></div></div>';
  }

  function renderResult(a, b) {
    var out = $("output");
    if (!out) return;
    hasResult = true;

    var curLang = getLang();
    var ui = UI[curLang] || UI.en;
    var m = getMatrix();
    var ING = m.ING;
    var VERD = m.VERD;

    var rec = MATRIX.lookup(a, b);
    if (!rec) return;

    var v = rec.verdict;
    var irCol = rec.irritation >= 7 ? "var(--bad)" : rec.irritation >= 4 ? "var(--warn)" : "var(--safe)";
    var poCol = rec.potency < 60 ? "var(--bad)" : rec.potency < 85 ? "var(--warn)" : "var(--safe)";

    var reverseNoteHtml = "";
    if (rec.reversedDiffers && rec.reverse) {
      var rev = rec.reverse;
      var revV = rev.verdict;
      var revBadge = (revV === "s" ? "✔" : revV === "c" ? "⚠" : "●") + " " + (VERD[revV] || revV);
      reverseNoteHtml = '<div class="order-diff">' +
        '<strong>' + ui.orderNote + '</strong> ' +
        ING[b].n + ' → ' + ING[a].n + ' (' + revBadge + ', ' + ui.reversePotency + ui.colon + rev.potency + '%). ' +
        '<span class="ev">' + ui.swapHint + '</span>' +
        '</div>';
    }

    var actionsHtml = '<div class="out-actions">' +
      '<div class="out-actions-head"><i class="fa-solid fa-layer-group" aria-hidden="true"></i><span>' + ui.nextSteps + '</span></div>' +
      '<div class="out-actions-btns">' +
      '<a href="' + ui.plannerHref + '" class="btn btn-out"><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i>' + ui.openPlanner + '</a>' +
      '<a href="' + ui.reviewsHref + '" class="btn btn-out sec"><i class="fa-solid fa-list-check" aria-hidden="true"></i>' + ui.auditedFormulas + '</a>' +
      '</div></div>';

    out.innerHTML = '<div class="res"><div>' +
      '<span class="badge ' + v + '">' + (v === "s" ? "✔" : v === "c" ? "⚠" : "●") + " " + VERD[v] + '</span>' +
      '<div class="pair">' + ING[a].n + ' → ' + ING[b].n + '</div>' +
      meter(ui.irritationLoad, rec.irritation, 10, irCol, "/10") +
      meter(ui.potencyRetained, rec.potency, 100, poCol, "%") +
      '<p class="ev">' + ui.evidence + rec.evidence + '</p></div><div>' +
      '<div class="blk"><h3 class="lbl">' + ui.mechanism + '</h3><p>' + rec.mechanism + '</p></div>' +
      '<div class="blk"><h3 class="lbl">' + ui.routineAdvice + '</h3><p><span class="sched">' + rec.schedule + '</span> ' + rec.advice + '</p></div>' +
      reverseNoteHtml +
      '<p class="ev">' + ui.disclaimer + '</p></div>' +
      actionsHtml +
      '</div>';

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.querySelectorAll("#output .m i").forEach(function (e) {
          e.style.width = e.dataset.w + "%";
        });
      });
    });

    out.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: window.innerWidth <= 768 ? "start" : "nearest" });
  }

  function initMatrixEvents() {
    var chipsA = $("chips-a");
    if (chipsA) {
      chipsA.addEventListener("click", function (e) {
        var c = e.target.closest(".chip");
        if (c && !c.disabled) setSlot("a", c.dataset.k);
      });
    }

    var chipsB = $("chips-b");
    if (chipsB) {
      chipsB.addEventListener("click", function (e) {
        var c = e.target.closest(".chip");
        if (c && !c.disabled) setSlot("b", c.dataset.k);
      });
    }

    /* Per-slot filter inputs with Unicode diacritic folding. */
    function norm(s) {
      return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }
    var ING = getMatrix().ING;
    var filterUi = UI[getLang()] || UI.en;
    [["filter-a", "chips-a"], ["filter-b", "chips-b"]].forEach(function (pair) {
      var inp = $(pair[0]);
      var box = $(pair[1]);
      if (!inp || !box) return;
      var emptyMsg = document.createElement("span");
      emptyMsg.className = "idle";
      emptyMsg.hidden = true;
      emptyMsg.textContent = filterUi.noMatch;
      box.appendChild(emptyMsg);
      inp.addEventListener("input", function () {
        var q = norm(this.value.trim());
        var shown = 0;
        box.querySelectorAll(".chip").forEach(function (c) {
          var k = c.dataset.k;
          var hay = norm(k + " " + ING[k].n + " " + ING[k].c);
          var hide = q !== "" && hay.indexOf(q) === -1;
          c.hidden = hide;
          if (!hide) shown++;
        });
        emptyMsg.hidden = shown > 0;
      });
    });

    var grid = $("grid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var cell = e.target.closest(".cell:not(.self)");
        if (!cell || busy) return;
        activeA = cell.dataset.a;
        activeB = cell.dataset.b;
        updateUI();
        runCheck();
      });

      /* Arrow-key navigation over the 7x7 matrix. Self cells are skipped.
         Enter and Space activate the native button. */
      grid.addEventListener("keydown", function (e) {
        var cell = e.target.closest(".cell:not(.self)");
        if (!cell) return;
        var keys = ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"];
        if (keys.indexOf(e.key) === -1) return;
        e.preventDefault();

        var rows = ORDER, cols = ORDER;
        var r = rows.indexOf(cell.dataset.a);
        var c = cols.indexOf(cell.dataset.b);
        var step = 0;

        if (e.key === "ArrowRight") step = 1;
        else if (e.key === "ArrowLeft") step = -1;
        else if (e.key === "ArrowDown") step = 7;
        else if (e.key === "ArrowUp") step = -7;

        if (e.key === "Home") {
          c = (r === 0) ? 1 : 0;
        } else if (e.key === "End") {
          c = (r === 6) ? 5 : 6;
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          var dc = (e.key === "ArrowRight") ? 1 : -1;
          var nc = c + dc;
          if (nc === r) nc += dc;
          if (nc < 0 || nc > 6) return;
          c = nc;
        } else {
          var dr = (e.key === "ArrowDown") ? 1 : -1;
          var nr = r + dr;
          if (nr === c) nr += dr;
          if (nr < 0 || nr > 6) return;
          r = nr;
        }

        if (r === c) return;
        var target = grid.querySelector('.cell[data-a="' + rows[r] + '"][data-b="' + cols[c] + '"]');
        if (!target) return;
        var all = grid.querySelectorAll(".cell:not(.self)");
        Array.prototype.forEach.call(all, function (n) { n.setAttribute("tabindex", "-1"); });
        target.setAttribute("tabindex", "0");
        target.focus();
      });
    }

    var runBtn = $("run-btn");
    if (runBtn) runBtn.addEventListener("click", runCheck);

    var swapBtn = $("swap-btn");
    if (swapBtn) {
      swapBtn.addEventListener("click", function () {
        if (!activeA || !activeB || busy) return;
        var tmp = activeA;
        activeA = activeB;
        activeB = tmp;
        updateUI();
        /* Re-render only when a scan already produced a result. Swap never
           reveals an uncalculated outcome. */
        if (hasResult) {
          renderResult(activeA, activeB);
        }
      });
    }

    var clearBtn = $("clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (busy) return;
        activeA = null;
        activeB = null;
        hasResult = false;
        updateUI();
        var ui = UI[getLang()] || UI.en;
        var out = $("output");
        if (out) {
          out.innerHTML = '<p class="idle">' + ui.awaitingInput + '</p>';
          out.setAttribute("hidden", "");
        }
      });
    }
  }

  /* ---------- RENDER REVIEWS (fallback when static grid is empty) ---------- */
  function normText(s) {
    return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function dedupeProducts(list) {
    if (!Array.isArray(list)) return [];
    var seenIds = Object.create(null);
    var seenAsins = Object.create(null);
    var seenNames = Object.create(null);
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (!item || typeof item !== "object") continue;
      var idKey = normText(item.id || item.slug || "");
      var asinKey = item.asin ? String(item.asin).trim().toUpperCase() : "";
      var nameKey = normText(item.name || "");
      if (!idKey || !nameKey) continue;
      if (seenIds[idKey] || (asinKey && seenAsins[asinKey]) || seenNames[nameKey]) continue;
      seenIds[idKey] = true;
      if (asinKey) seenAsins[asinKey] = true;
      seenNames[nameKey] = true;
      out.push(item);
    }
    return out;
  }

  function updateCatalogCounts(total) {
    document.querySelectorAll("[data-catalog-count]").forEach(function (el) {
      el.textContent = String(total);
    });
  }

  var CATALOG_BADGE_META = {
    kollagen: { icon: "fa-dna", color: "#cfa9ff", tone: "violet", tag: "anti-aging" },
    synevra: { icon: "fa-wand-magic-sparkles", color: "#cfa9ff", tone: "violet", tag: "anti-aging" },
    illuminatural: { icon: "fa-sun", color: "#ffb13b", tone: "amber", tag: "brightening" },
    eyelasticity: { icon: "fa-eye", color: "#4fdcff", tone: "cyan", tag: "eyes" },
    dermefface: { icon: "fa-bandage", color: "#37f5b0", tone: "emerald", tag: "scar-care" },
    hydrossential: { icon: "fa-droplet", color: "#4fdcff", tone: "cyan", tag: "hydration" },
    "paulas-choice-bha": { icon: "fa-flask", color: "#4fdcff", tone: "cyan", tag: "bha-aha" },
    "cerave-retinol": { icon: "fa-vial", color: "#cfa9ff", tone: "violet", tag: "retinoids" },
    "timeless-vitamin-c": { icon: "fa-sun", color: "#ffb13b", tone: "amber", tag: "brightening" }
  };

  function mapFallbackProducts(curLang) {
    var lang = curLang || getLang();
    var src = PRODUCTS_BY_LANG[lang] || PRODUCTS_BY_LANG.en || [];
    var ui = UI[lang] || UI.en;
    var badges = ui.catalogBadges || UI.en.catalogBadges || {};
    return src.map(function (p) {
      var isAmazon = (p.price || "").toLowerCase().indexOf("amazon") !== -1 || (p.affiliateUrl || "").indexOf("amazon.com/dp/") !== -1;
      var meta = CATALOG_BADGE_META[p.key] || { icon: "fa-dna", color: "#cfa9ff", tone: "violet", tag: "anti-aging" };
      var tags = [meta.tag];
      if (p.key === "cerave-retinol") tags.unshift("anti-aging");
      if (p.key === "timeless-vitamin-c") tags.push("antioxidants");
      return {
        id: p.key,
        slug: p.key,
        asin: isAmazon ? p.key.toUpperCase() : null,
        name: p.name,
        brand: p.brand,
        category: p.category,
        score: p.score,
        key_active: p.active,
        guarantee_or_policy: p.guarantee,
        pro: (p.pros && p.pros[0]) || "",
        con: (p.cons && p.cons[0]) || "",
        summary: p.verdict,
        price_display: p.price,
        source_type: isAmazon ? "amazon" : "direct",
        affiliate_url: p.affiliateUrl,
        review_url: p.reviewUrl,
        filter_tags: tags,
        visual_badge_config: {
          icon: meta.icon,
          color: meta.color,
          tone: meta.tone,
          label: badges[p.key] || p.category
        }
      };
    });
  }

  function buildCatalogCard(p, index, total, curLang) {
    var ui = UI[curLang || getLang()] || UI.en;
    var badge = p.visual_badge_config || {};
    var tone = badge.tone || "violet";
    var icon = badge.icon || "fa-flask";
    var badgeLabel = badge.label || p.category || "Formula";
    var isAmazon = p.source_type === "amazon";
    var ctaLabel = isAmazon ? (ui.checkPrice || "Check Price") : ui.viewOffer;
    var amazonLabel = ui.amazonPaidLink || "Amazon (paid link)";
    var secondTag = isAmazon
      ? '<span class="tag tag-amazon">' + escHtml(amazonLabel) + '</span>'
      : '<span class="tag">' + escHtml(p.guarantee_or_policy) + '</span>';
    var score = Number(p.score) || 0;
    var slideAria = (ui.slideOf || "{i} of {t}").replace("{i}", index + 1).replace("{t}", total);

    return '<article class="glass rev catalog-card" role="group" aria-roledescription="slide" aria-label="' +
      escHtml(slideAria) + '" data-product-id="' + escHtml(p.id) + '">' +
      '<span class="cat-badge" data-tone="' + escHtml(tone) + '"><i class="fa-solid ' + escHtml(icon) + '" aria-hidden="true"></i><span>' + escHtml(badgeLabel) + '</span></span>' +
      '<div class="top">' +
      '<div>' +
      '<h3>' + escHtml(p.name) + '</h3>' +
      '<div class="brandn">' + escHtml(p.brand) + ' · ' + escHtml(p.category) + '</div>' +
      '</div>' +
      '<div class="score" aria-label="' + escHtml(ui.scoreAria.replace("{s}", score)) + '">' + escHtml(score) + '<small>/100</small></div>' +
      '</div>' +
      '<div class="m" role="img" aria-label="' + escHtml(ui.meterAria) + '"><i style="width:' + escHtml(score) + '%;background:linear-gradient(90deg,var(--violet),var(--sci));box-shadow:0 0 10px var(--sci)"></i></div>' +
      '<div class="tags"><span class="tag">' + escHtml(p.key_active) + '</span> ' + secondTag + '</div>' +
      '<div class="pc">' +
      '<span><b class="p">+</b> ' + escHtml(p.pro) + '</span> ' +
      '<span><b class="q">−</b> ' + escHtml(p.con) + '</span>' +
      '</div>' +
      '<p class="verdict">' + escHtml(p.summary) + '</p>' +
      '<div class="rev-actions">' +
      '<a class="btn affiliate-link" href="' + escHtml(p.affiliate_url) + '" rel="noopener nofollow sponsored" target="_blank" data-product="' + escHtml(p.id) + '" data-placement="home-card">' + escHtml(ctaLabel) + ' <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' +
      '<a class="btn ghost" href="' + escHtml(p.review_url) + '">' + escHtml(ui.review) + '</a>' +
      '</div>' +
      '<div class="price">' + escHtml(p.price_display) + ' · ' + escHtml(p.guarantee_or_policy) + '</div>' +
      '</article>';
  }

  function initCatalog() {
    var carousel = $("catalog-carousel");
    var track = $("reviews-grid");
    if (!carousel || !track || !track.classList.contains("catalog-track")) return;

    var curLang = getLang();
    var ui = UI[curLang] || UI.en;

    var searchInput = $("catalog-search");
    var clearSearchBtn = $("catalog-clear");
    var countEl = $("catalog-count");
    var prevBtn = $("catalog-prev");
    var nextBtn = $("catalog-next");
    var emptyEl = $("catalog-empty");
    var resetBtn = $("catalog-reset");
    var dotsEl = $("catalog-dots");
    var statusEl = $("catalog-slide-status");
    var chipGroup = document.querySelector(".catalog-chips");

    var allProducts = [];
    var filteredProducts = [];
    var query = "";
    var activeFilter = "all";
    var settledIdx = -1;
    var userScrolled = false;
    var rafPending = false;
    var scrollDebounce = null;
    var edgeObserver = null;
    var suppressClick = false;
    var supportsScrollTimeline = typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline", "scroll()");
    var supportsScrollEnd = "onscrollend" in window;

    function getStride() {
      var card = track.querySelector(".catalog-card");
      if (!card) return Math.max(280, track.clientWidth * 0.8);
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.columnGap || style.gap || "20") || 20;
      return card.offsetWidth + gap;
    }

    function getActiveCardIndex() {
      var cards = track.querySelectorAll(".catalog-card");
      if (!cards.length) return 0;
      var sl = track.scrollLeft;
      var bestIdx = 0;
      var bestDist = Infinity;
      for (var i = 0; i < cards.length; i++) {
        var d = Math.abs(cards[i].offsetLeft - sl);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      return bestIdx;
    }

    function syncScrollControls() {
      var cards = track.querySelectorAll(".catalog-card");
      var maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      var atStart = track.scrollLeft <= 2;
      var atEnd = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;

      if (prevBtn && nextBtn) {
        var prevWasFocused = document.activeElement === prevBtn;
        var nextWasFocused = document.activeElement === nextBtn;
        prevBtn.disabled = atStart;
        nextBtn.disabled = atEnd;
        if (prevWasFocused && prevBtn.disabled && !nextBtn.disabled) {
          nextBtn.focus();
        } else if (nextWasFocused && nextBtn.disabled && !prevBtn.disabled) {
          prevBtn.focus();
        }
      }

      if (dotsEl && cards.length) {
        var activeIdx = getActiveCardIndex();
        var dots = dotsEl.querySelectorAll(".catalog-dot");
        for (var i = 0; i < dots.length; i++) {
          if (i === activeIdx) {
            dots[i].setAttribute("aria-current", "true");
          } else {
            dots[i].removeAttribute("aria-current");
          }
        }
      }
    }

    function handleScrollSettled() {
      syncScrollControls();
      var cards = track.querySelectorAll(".catalog-card");
      if (!cards.length) return;
      var idx = getActiveCardIndex();
      if (userScrolled && idx !== settledIdx && statusEl) {
        statusEl.textContent = (ui.formulaOf || "Formula {i} of {t}").replace("{i}", idx + 1).replace("{t}", cards.length);
      }
      settledIdx = idx;
    }

    function setupEdgeFadeFallback() {
      if (edgeObserver) {
        edgeObserver.disconnect();
        edgeObserver = null;
      }
      if (supportsScrollTimeline || typeof IntersectionObserver === "undefined") return;
      var cards = track.querySelectorAll(".catalog-card");
      if (cards.length < 2) {
        track.classList.remove("more-start", "more-end");
        return;
      }
      var first = cards[0];
      var last = cards[cards.length - 1];
      edgeObserver = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          var entry = entries[i];
          if (entry.target === first) {
            track.classList.toggle("more-start", entry.intersectionRatio < 1);
          } else if (entry.target === last) {
            track.classList.toggle("more-end", entry.intersectionRatio < 1);
          }
        }
      }, { root: track, threshold: 1, rootMargin: "1px" });
      edgeObserver.observe(first);
      edgeObserver.observe(last);
    }

    function buildDots(list) {
      if (!dotsEl) return;
      if (list.length <= 1) {
        dotsEl.innerHTML = "";
        dotsEl.hidden = true;
        return;
      }
      dotsEl.hidden = false;
      dotsEl.innerHTML = list.map(function (p, i) {
        return '<button type="button" class="catalog-dot" data-slide-index="' + i + '" aria-label="' + escHtml((ui.goToFormula || "Go to {name}").replace("{name}", p.name)) + '"></button>';
      }).join("");
    }

    function matchesFilter(p, filter) {
      if (!filter || filter === "all") return true;
      if (filter === "amazon") return p.source_type === "amazon";
      if (filter === "direct") return p.source_type === "direct";
      if (Array.isArray(p.filter_tags) && p.filter_tags.indexOf(filter) !== -1) return true;
      var badge = p.visual_badge_config && p.visual_badge_config.label ? p.visual_badge_config.label : "";
      var hay = normText((p.category || "") + " " + (p.key_active || "") + " " + badge);
      return hay.indexOf(normText(filter).replace(/-/g, " ")) !== -1;
    }

    function matchesQuery(p, q) {
      if (!q) return true;
      var badge = p.visual_badge_config && p.visual_badge_config.label ? p.visual_badge_config.label : "";
      var hay = normText([p.name, p.brand, p.category, p.key_active, badge].join(" "));
      var tokens = q.split(/\s+/);
      for (var i = 0; i < tokens.length; i++) {
        if (tokens[i] && hay.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    }

    function renderCatalog() {
      var q = normText(query.trim());
      filteredProducts = allProducts.filter(function (p) {
        return matchesFilter(p, activeFilter) && matchesQuery(p, q);
      });

      if (countEl) {
        countEl.textContent = (ui.catalogCount || "Showing {n} of {t} audited formulas")
          .replace("{n}", filteredProducts.length)
          .replace("{t}", allProducts.length);
      }
      if (clearSearchBtn) {
        clearSearchBtn.hidden = query.length === 0;
      }

      if (filteredProducts.length === 0) {
        track.innerHTML = "";
        track.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
      } else {
        track.hidden = false;
        if (emptyEl) emptyEl.hidden = true;
        track.innerHTML = filteredProducts.map(function (p, i) {
          return buildCatalogCard(p, i, filteredProducts.length, curLang);
        }).join("");
      }

      track.scrollLeft = 0;
      userScrolled = false;
      settledIdx = 0;
      if (statusEl) statusEl.textContent = "";

      buildDots(filteredProducts);
      setupEdgeFadeFallback();
      requestAnimationFrame(syncScrollControls);
    }

    function scrollByStep(dir) {
      userScrolled = true;
      var stride = getStride();
      track.scrollBy({ left: dir * stride, behavior: reduce ? "auto" : "smooth" });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        query = this.value;
        renderCatalog();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", function () {
        query = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        renderCatalog();
      });
    }

    if (chipGroup) {
      chipGroup.addEventListener("click", function (e) {
        var chip = e.target.closest(".catalog-chip");
        if (!chip) return;
        activeFilter = chip.dataset.filter || "all";
        chipGroup.querySelectorAll(".catalog-chip").forEach(function (btn) {
          btn.setAttribute("aria-pressed", String(btn === chip));
        });
        renderCatalog();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        query = "";
        activeFilter = "all";
        if (searchInput) searchInput.value = "";
        if (chipGroup) {
          chipGroup.querySelectorAll(".catalog-chip").forEach(function (btn) {
            btn.setAttribute("aria-pressed", String(btn.dataset.filter === "all"));
          });
        }
        renderCatalog();
        if (searchInput) searchInput.focus();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () { scrollByStep(-1); });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () { scrollByStep(1); });
    }

    if (dotsEl) {
      dotsEl.addEventListener("click", function (e) {
        var dot = e.target.closest(".catalog-dot");
        if (!dot) return;
        var idx = parseInt(dot.dataset.slideIndex, 10);
        var cards = track.querySelectorAll(".catalog-card");
        if (!cards[idx]) return;
        userScrolled = true;
        track.scrollTo({ left: cards[idx].offsetLeft, behavior: reduce ? "auto" : "smooth" });
      });
    }

    track.addEventListener("keydown", function (e) {
      if (e.target !== track) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollByStep(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollByStep(-1);
      }
    });

    track.addEventListener("scroll", function () {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(function () {
          rafPending = false;
          syncScrollControls();
        });
      }
      if (!supportsScrollEnd) {
        clearTimeout(scrollDebounce);
        scrollDebounce = setTimeout(handleScrollSettled, 150);
      }
    }, { passive: true });

    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleScrollSettled);
    }

    window.addEventListener("resize", function () {
      requestAnimationFrame(syncScrollControls);
    }, { passive: true });

    /* Subtle mouse drag-to-scroll without blocking links/buttons or touch scroll. */
    var dragActive = false;
    var dragMoved = false;
    var dragStartX = 0;
    var dragStartScroll = 0;

    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest && e.target.closest("a, button, input")) return;
      dragActive = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartScroll = track.scrollLeft;
    });

    window.addEventListener("pointermove", function (e) {
      if (!dragActive) return;
      var dx = e.clientX - dragStartX;
      if (!dragMoved && Math.abs(dx) > 6) {
        dragMoved = true;
        userScrolled = true;
        track.classList.add("is-dragging");
      }
      if (dragMoved) {
        track.scrollLeft = dragStartScroll - dx;
      }
    });

    function endDrag() {
      if (!dragActive) return;
      if (dragMoved) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 0);
      }
      dragActive = false;
      dragMoved = false;
      track.classList.remove("is-dragging");
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    track.addEventListener("click", function (e) {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    /* Shift+Wheel horizontal scroll; normal vertical wheel keeps scrolling the page. */
    track.addEventListener("wheel", function (e) {
      if (e.shiftKey && Math.abs(e.deltaY) > 0) {
        e.preventDefault();
        userScrolled = true;
        track.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    var defaultSource = curLang === "en" ? "/data/products.json" : "/data/products-" + curLang + ".json";
    var sourceUrl = track.getAttribute("data-source") || defaultSource;
    if (typeof window.fetch === "function") {
      fetch(sourceUrl)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (data) {
          allProducts = dedupeProducts(data);
          if (!allProducts.length) allProducts = dedupeProducts(mapFallbackProducts(curLang));
          updateCatalogCounts(allProducts.length);
          renderCatalog();
        })
        .catch(function () {
          allProducts = dedupeProducts(mapFallbackProducts(curLang));
          updateCatalogCounts(allProducts.length);
          renderCatalog();
        });
    } else {
      allProducts = dedupeProducts(mapFallbackProducts(curLang));
      updateCatalogCounts(allProducts.length);
      renderCatalog();
    }
  }

  function renderReviews() {
    var grid = $("reviews-grid");
    if (!grid) return;
    if (grid.classList.contains("catalog-track")) return;
    if (grid.querySelector("article.rev")) return;

    var curLang = getLang();
    var list = PRODUCTS_BY_LANG[curLang] || PRODUCTS_BY_LANG.en;
    var ui = UI[curLang] || UI.en;

    var html = list.map(function (p) {
      return '<article class="glass rev">' +
        '<div class="top">' +
        '<div>' +
        '<h3>' + p.name + '</h3>' +
        '<div class="brandn">' + p.brand + ' · ' + p.category + '</div>' +
        '</div>' +
        '<div class="score" aria-label="' + ui.scoreAria.replace("{s}", p.score) + '">' + p.score + '<small>/100</small></div>' +
        '</div>' +
        '<div class="m" role="img" aria-label="' + ui.meterAria + '"><i style="width:' + p.score + '%;background:linear-gradient(90deg,var(--violet),var(--sci));box-shadow:0 0 10px var(--sci)"></i></div>' +
        '<div class="tags"><span class="tag">' + p.active + '</span> <span class="tag">' + p.guarantee + '</span></div>' +
        '<div class="pc">' +
        '<span><b class="p">+</b> ' + p.pros[0] + '</span> ' +
        '<span><b class="q">−</b> ' + p.cons[0] + '</span>' +
        '</div>' +
        '<p class="verdict">' + p.verdict + '</p>' +
        '<div class="rev-actions">' +
        '<a class="btn affiliate-link" href="' + p.affiliateUrl + '" rel="noopener nofollow sponsored" target="_blank" data-product="' + p.key + '" data-placement="home-card">' + ui.viewOffer + ' <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' +
        '<a class="btn ghost" href="' + p.reviewUrl + '">' + ui.review + '</a>' +
        '</div>' +
        '<div class="price">' + p.price + ' · ' + p.guarantee + '</div>' +
        '</article>';
    }).join("");

    grid.innerHTML = html;
  }

  /* ---------- RENDER BLOG (3 latest articles) ---------- */
  function renderBlog() {
    var grid = $("blog-grid");
    if (!grid) return;
    if (grid.querySelector("article.post")) return;

    var curLang = getLang();
    var list = POSTS_BY_LANG[curLang] || POSTS_BY_LANG.en;
    var ui = UI[curLang] || UI.en;

    var html = list.map(function (p) {
      return '<article class="glass post">' +
        '<div class="meta">' +
        '<span class="cat">' + p.category + '</span> ' +
        '<time datetime="' + p.iso + '"><span>' + p.date + '</span></time> ' +
        '<span>' + p.readTime + '</span>' +
        '</div>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.excerpt + '</p>' +
        '<a class="more" href="' + p.url + '" aria-label="' + ui.readMore + ui.colon + p.title + '">' + ui.readMore + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
        '</article>';
    }).join("");

    grid.innerHTML = html;
  }

  /* Spotlight, tilt, telemetry clock, and language switcher live in app.js (single owner). */

  /* ---------- INITIALIZATION ---------- */
  function updateMatrixCounts() {
    if (!MATRIX || !MATRIX.stats) return;
    var st = MATRIX.stats();
    document.querySelectorAll('[data-matrix-count="ordered"]').forEach(function (el) {
      el.textContent = String(st.ordered);
    });
  }

  function resolveActiveCode(val) {
    if (!val) return null;
    var v = val.trim().toUpperCase();
    if (ORDER.indexOf(v) !== -1) return v;
    var slugMap = {
      "RETINOL": "RET",
      "L-ASCORBIC-ACID": "VC",
      "VITAMIN-C": "VC",
      "NIACINAMIDE": "NIA",
      "SALICYLIC-ACID": "BHA",
      "BHA": "BHA",
      "GLYCOLIC-ACID": "AHA",
      "AHA": "AHA",
      "BENZOYL-PEROXIDE": "BPO",
      "BPO": "BPO",
      "PEPTIDES": "PEP"
    };
    return slugMap[v] || null;
  }

  function applyQueryParams() {
    if (!window.location.search || typeof URLSearchParams === "undefined") return;
    var params = new URLSearchParams(window.location.search);
    var aCode = resolveActiveCode(params.get("a") || params.get("actives"));
    var bCode = resolveActiveCode(params.get("b"));
    if (aCode) activeA = aCode;
    if (bCode && bCode !== activeA) activeB = bCode;
    if (aCode || bCode) {
      updateUI();
      if (activeA && activeB && activeA !== activeB) {
        runCheck();
      }
    }
  }

  /* ---------- INITIALIZATION ---------- */
  function init() {
    updateMatrixCounts();
    renderChips();
    renderGrid();
    initMatrixEvents();
    initCatalog();
    renderReviews();
    renderBlog();
    applyQueryParams();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
