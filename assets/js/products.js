/**
 * Yorker Tools Centre - Complete Product Catalog
 * Total Products: 308 (15 Featured + 293 synced from yorkertoolscentre.com)
 */
const PRODUCTS = [
  {
    "id": 1,
    "name": "Yorker 10mm Electric Drill (L+R)",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 1450,
    "mrp": 2100,
    "image": "assets/images/prod-drill-10mm.jpg",
    "rating": 4.8,
    "reviews": 132,
    "badge": "Top Seller",
    "quickSpecs": [
      "450W Motor",
      "10mm Chuck",
      "2600 RPM",
      "L+R Reverse"
    ],
    "specs": {
      "Chuck Size": "10 mm Keyed Steel Chuck",
      "Power Input": "450W 100% Pure Copper Motor",
      "Rotation": "Forward & Reverse Selector (L+R)",
      "No-Load Speed": "0 - 2,600 RPM Variable",
      "Drilling Capacity": "Steel: 10mm | Wood: 20mm"
    },
    "description": "Compact 10mm reversible electric drill with variable speed trigger and lock-on switch, built for rigorous daily workshop, furniture making, and fabrication jobs."
  },
  {
    "id": 2,
    "name": "Yorker Angle Grinder FC-6100 (Googly Series)",
    "brand": "Yorker",
    "series": "Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 1850,
    "mrp": 2600,
    "image": "assets/images/prod-grinder-6100.jpg",
    "rating": 4.9,
    "reviews": 215,
    "badge": "Googly Series",
    "quickSpecs": [
      "850W Power",
      "100mm Disc",
      "11000 RPM",
      "Slim Body"
    ],
    "specs": {
      "Wheel Diameter": "100 mm (4 Inch)",
      "Motor Capacity": "850W High-Speed Copper Armature",
      "No-Load Speed": "11,000 RPM",
      "Spindle Thread": "M10 Standard",
      "Body Design": "Ultra-Slim Ergonomic Barrel Grip"
    },
    "description": "The famous Yorker Googly Series 4-inch angle grinder engineered for fast metal cutting, structural weld grinding, and masonry profiling."
  },
  {
    "id": 3,
    "name": "Yorker Angle Grinder AG-125 (Gold Series)",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 2350,
    "mrp": 3200,
    "image": "assets/images/prod-grinder-ag125.jpg",
    "rating": 4.9,
    "reviews": 94,
    "badge": "Gold Series",
    "quickSpecs": [
      "1050W Heavy",
      "125mm Disc",
      "Continuous Duty",
      "Rear Toggle"
    ],
    "specs": {
      "Wheel Diameter": "125 mm (5 Inch)",
      "Rated Power": "1050 Watts Industrial Grade",
      "Armature": "100% Epoxy Coated Heavy Armature",
      "Switch Type": "Rear Dust-Sealed Toggle Switch",
      "Duty Cycle": "Heavy-Duty Continuous Workshop Use"
    },
    "description": "Heavy-duty 125mm 1050W grinder from Yorker Gold Series designed for structural steel cutting, pipe fabrication, and masonry profiling."
  },
  {
    "id": 4,
    "name": "Yorker Cordless Drill YK-DR21V Li-Ion Kit",
    "brand": "Yorker",
    "series": "Cordless Series",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools",
      "cordless"
    ],
    "price": 3600,
    "mrp": 4900,
    "image": "assets/images/prod-cordless-drill-21v.jpg",
    "rating": 4.8,
    "reviews": 88,
    "badge": "21V Li-Ion",
    "quickSpecs": [
      "21V Li-Ion",
      "42 N.m Torque",
      "2-Speed Gear",
      "Auto-Lock"
    ],
    "specs": {
      "Battery": "21V 2.0Ah High Drain Li-ion",
      "Torque Settings": "18 + 1 Torque Clutch",
      "Max Torque": "42 N.m",
      "Chuck": "10mm Keyless Auto-Lock Chuck",
      "Gears": "2-Speed Mechanical All-Metal Gearbox"
    },
    "description": "Multi-purpose 21V cordless drill/driver with LED work light, dual-speed gearing, and ergonomic rubberized balance grip for on-site mobility."
  },
  {
    "id": 5,
    "name": "Yorker Cordless Brushless Power Wrench",
    "brand": "Yorker",
    "series": "Cordless Series",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools",
      "cordless"
    ],
    "price": 4250,
    "mrp": 5800,
    "image": "assets/images/prod-cordless-wrench.png",
    "rating": 4.9,
    "reviews": 73,
    "badge": "Brushless",
    "quickSpecs": [
      "Brushless",
      "380 N.m",
      "1/2\" Anvil",
      "Auto-Brake"
    ],
    "specs": {
      "Drive": "1/2 Inch Square Anvil",
      "Motor": "Brushless Heavy Duty Motor",
      "Max Torque": "380 N.m High Impact",
      "Impact Rate": "0 - 3,300 BPM",
      "Reverse Stop": "Intelligent Auto-Brake Reverse Protection"
    },
    "description": "High-torque brushless cordless impact wrench engineered for scaffolders, automobile workshops, and structural bolt tightening."
  },
  {
    "id": 6,
    "name": "Yorker Cordless Angle Grinder 21V",
    "brand": "Yorker",
    "series": "Cordless Series",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools",
      "cordless"
    ],
    "price": 3950,
    "mrp": 5400,
    "image": "assets/images/prod-cordless-grinder.png",
    "rating": 4.7,
    "reviews": 62,
    "badge": "Cordless Pro",
    "quickSpecs": [
      "21V Wireless",
      "100mm Disc",
      "8500 RPM",
      "Soft-Start"
    ],
    "specs": {
      "Disc Diameter": "100 mm (4 Inch)",
      "Battery Type": "21V Li-Ion Interchangeable",
      "Speed": "8,500 RPM",
      "Safety": "Overload & Soft-Start Protection"
    },
    "description": "Cordless liberty on the job site with Yorker 21V cordless grinder. Ideal for quick cuts on roofs, scaffolding, and remote job sites."
  },
  {
    "id": 7,
    "name": "Yorker Cordless Blower YK-BL21V",
    "brand": "Yorker",
    "series": "Cordless Series",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools",
      "cordless"
    ],
    "price": 2150,
    "mrp": 2900,
    "image": "assets/images/prod-cordless-blower.png",
    "rating": 4.6,
    "reviews": 51,
    "badge": "High Velocity",
    "quickSpecs": [
      "21V Power",
      "2.8 m³/min",
      "Flexible Rubber",
      "1.4 kg Light"
    ],
    "specs": {
      "Voltage": "21V Li-Ion",
      "Air Volume": "2.8 m³/min High Flow",
      "Nozzle": "Flexible Rubber Extension Nozzle",
      "Weight": "1.4 kg Ultra-Lightweight"
    },
    "description": "Fast job-site dust clearing, workshop cleanups, and machinery maintenance with compact high-velocity airflow."
  },
  {
    "id": 8,
    "name": "Yorker Tile Vibration Machine YK-TTV-12/21V",
    "brand": "Yorker",
    "series": "Cordless Series",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools",
      "cordless"
    ],
    "price": 2800,
    "mrp": 3900,
    "image": "assets/images/prod-tile-vibrator.png",
    "rating": 4.9,
    "reviews": 110,
    "badge": "Tiling Pro",
    "quickSpecs": [
      "50 kg Suction",
      "10,000 VPM",
      "6 Speed Gears",
      "130mm Cup"
    ],
    "specs": {
      "Suction Cup": "130 mm Strong Rubber Suction Plate",
      "Adsorption Capacity": "50 kg Lifting Load",
      "Vibration Frequency": "0 - 10,000 VPM (6 Adjustable Gears)",
      "Application": "Wall Tiles, Floor Tiles & Granite Slabs"
    },
    "description": "Professional cordless tiler suction and vibrator machine ensuring hollow-free tile adhesion and rapid leveling."
  },
  {
    "id": 9,
    "name": "Yorker Zirconia Flap Disc 100mm (Pack of 10)",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "flap-disc"
    ],
    "price": 650,
    "mrp": 900,
    "image": "assets/images/prod-flap-disc.png",
    "rating": 4.8,
    "reviews": 178,
    "badge": "Zirconia Grain",
    "quickSpecs": [
      "100x16 mm",
      "Grit 60/80",
      "13700 RPM",
      "Pack of 10"
    ],
    "specs": {
      "Size": "100 x 16 mm (4 Inch)",
      "Grit": "Grit 60 / 80 High Density Zirconia Alumina",
      "Backing": "Reinforced Fiberglass Mesh",
      "Max Speed": "13,700 RPM"
    },
    "description": "Premium self-sharpening abrasive grains for smooth weld removal, rust scraping, and metal surface finishing."
  },
  {
    "id": 10,
    "name": "Yorker Felt Buff Wool Polishing Pad 4 Inch",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "polishing-pad"
    ],
    "price": 120,
    "mrp": 180,
    "image": "assets/images/prod-felt-buff.jpg",
    "rating": 4.7,
    "reviews": 84,
    "badge": "Mirror Polish",
    "quickSpecs": [
      "100% Pure Wool",
      "100mm Disc",
      "Mirror Finish",
      "High Density"
    ],
    "specs": {
      "Material": "100% Compressed Australian Wool",
      "Diameter": "100 mm",
      "Bore": "16 mm Standard",
      "Application": "Stainless Steel Mirror Polishing & Marble"
    },
    "description": "Dense compressed pure wool buffing wheel designed to yield high-gloss mirror finish when used with green or white compound bars."
  },
  {
    "id": 11,
    "name": "Yorker Cocktail Saw Noki Ari Hand Saw",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "hand-saw"
    ],
    "price": 380,
    "mrp": 550,
    "image": "assets/images/prod-cocktail-saw.png",
    "rating": 4.8,
    "reviews": 95,
    "badge": "SK-5 Steel",
    "quickSpecs": [
      "SK-5 Steel",
      "Triple Edge",
      "250mm Blade",
      "TPR Grip"
    ],
    "specs": {
      "Blade Material": "SK-5 High Carbon Japanese Steel",
      "Teeth": "Triple Edge Induction Hardened",
      "Handle": "Slip-Resistant Ergonomic TPR Grip",
      "Blade Length": "250 mm"
    },
    "description": "Razor sharp cocktail saw for rapid flush cutting, branch pruning, PVC pipe cutting, and fine joinery woodwork."
  },
  {
    "id": 12,
    "name": "Yorker Premium Garden Tool Set (4 Pcs)",
    "brand": "Yorker",
    "series": "Garden Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "hand-tools",
      "gardening"
    ],
    "price": 850,
    "mrp": 1200,
    "image": "assets/images/prod-garden-set.png",
    "rating": 4.9,
    "reviews": 140,
    "badge": "Complete Kit",
    "quickSpecs": [
      "4 Pc Tools",
      "Rust-Proof",
      "Soft Grip",
      "1 Yr Warranty"
    ],
    "specs": {
      "Included": "Trowel, Transplanter, Cultivator & Weeder",
      "Material": "Heavy Gauge Rust-Proof Coated Steel",
      "Handles": "Comfort Ergonomic Soft Rubber",
      "Warranty": "1 Year Yorker Guarantee"
    },
    "description": "Complete 4-piece garden care kit designed for nursery work, soil loosening, transplantation, and weeding."
  },
  {
    "id": 13,
    "name": "Yorker Flower Cutter Eco Garden Pruner",
    "brand": "Yorker",
    "series": "Garden Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "hand-tools",
      "gardening"
    ],
    "price": 290,
    "mrp": 420,
    "image": "assets/images/prod-flower-cutter.png",
    "rating": 4.7,
    "reviews": 67,
    "badge": "Eco Series",
    "quickSpecs": [
      "Stainless Steel",
      "Safety Lock",
      "Volute Spring",
      "Clean Cut"
    ],
    "specs": {
      "Blade": "Stainless Steel Bypass Blades",
      "Lock": "Single Hand Safety Thumb Lock",
      "Spring": "High Tensile Volute Spring"
    },
    "description": "Effortless clean pruning for rose bushes, bonsai, floral stems, and nursery shrubs without bruising the plant."
  },
  {
    "id": 14,
    "name": "Yorker Aluminium Spirit Level (Pro Series Magnetic) 24\"",
    "brand": "Yorker",
    "series": "Aluminium Spirit Level",
    "category": "spirit-level",
    "categorySlugs": [
      "measuring-tools",
      "spirit-level",
      "aluminium-spirit-level"
    ],
    "price": 590,
    "mrp": 850,
    "image": "assets/images/prod-spirit-level-pro.png",
    "rating": 4.9,
    "reviews": 123,
    "badge": "Pro Magnetic",
    "quickSpecs": [
      "600mm / 24\"",
      "Rare-Earth Magnets",
      "0.5mm/m Acc.",
      "3 Vials"
    ],
    "specs": {
      "Length": "600 mm (24 Inch)",
      "Magnets": "Milled Bottom with Powerful Rare-Earth Magnets",
      "Accuracy": "0.5 mm/m High Precision Shockproof Vials",
      "Vials": "Horizontal, Vertical & 45 Degree"
    },
    "description": "Heavy-duty extruded aluminum frame spirit level with magnetic V-groove base for pipefitters, masons, and interior fabricators."
  },
  {
    "id": 15,
    "name": "Yorker High Performance Carbon Brushes (Set of 10)",
    "brand": "Yorker",
    "series": "Spares & Armatures",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 220,
    "mrp": 350,
    "image": "assets/images/prod-carbon-brush.jpg",
    "rating": 4.8,
    "reviews": 205,
    "badge": "OEM Spares",
    "quickSpecs": [
      "Low Spark",
      "Electrolytic Graphite",
      "Set of 10",
      "Universal"
    ],
    "specs": {
      "Grade": "High Density Electrolytic Graphite",
      "Copper Wire": "High-Flex Pure Copper Shunt with Spring",
      "Compatibility": "Angle Grinders, Marble Cutters, Drills"
    },
    "description": "Ultra-low spark, long-life carbon brushes protecting armatures and commutators from excessive heat wear."
  },
  {
    "id": 8075,
    "name": "Diamond Files Half Round",
    "brand": "Yorker",
    "series": "File",
    "category": "handtools",
    "categorySlugs": [
      "file",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8075.png",
    "rating": 4.9,
    "reviews": 179,
    "badge": "File",
    "quickSpecs": [
      "Code: 9358",
      "Diamond File – H…",
      "3×140×5",
      "4 Variants"
    ],
    "specs": {
      "Product Code": "9358",
      "Brand": "Yorker",
      "Variant": "Diamond File – Half Round",
      "Size": "3×140×5",
      "Pack Qty": "200",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Size",
        "Pack Qty"
      ],
      "rows": [
        [
          "9358",
          "Yorker",
          "Diamond File – Half Round",
          "3×140×5",
          "200"
        ],
        [
          "9358",
          "Yorker",
          "Diamond File – Half Round",
          "3×140×0",
          "200"
        ],
        [
          "9358",
          "Yorker",
          "Diamond File – Half Round",
          "4×160×5",
          "200"
        ],
        [
          "9358",
          "Yorker",
          "Diamond File – Half Round",
          "5×180×5",
          "200"
        ]
      ]
    },
    "description": "Genuine Diamond Files Half Round from Yorker Tools Centre (File). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/diamond-files-half-round/"
  },
  {
    "id": 8073,
    "name": "Hand File Set",
    "brand": "Yorker",
    "series": "File",
    "category": "handtools",
    "categorySlugs": [
      "file",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8073.png",
    "rating": 4.7,
    "reviews": 177,
    "badge": "File",
    "quickSpecs": [
      "Code: 9357",
      "Bastard",
      "6”",
      "7 Variants"
    ],
    "specs": {
      "Product Code": "9357",
      "Brand": "Yorker",
      "Variant": "Bastard",
      "Size": "6”",
      "Pack Qty": "120",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Size",
        "Pack Qty"
      ],
      "rows": [
        [
          "9357",
          "Yorker",
          "Bastard",
          "6”",
          "120"
        ],
        [
          "9357",
          "Yorker",
          "Bastard",
          "8”",
          "120"
        ],
        [
          "9357",
          "Yorker",
          "Bastard",
          "10”",
          "120"
        ],
        [
          "9357",
          "Yorker",
          "Bastard",
          "12”",
          "60"
        ],
        [
          "9357",
          "Yorker",
          "Half Round",
          "8”",
          "120"
        ],
        [
          "9357",
          "Yorker",
          "Half Round",
          "10”",
          "120"
        ],
        [
          "9357",
          "Yorker",
          "Half Round",
          "12”",
          "60"
        ]
      ]
    },
    "description": "Genuine Hand File Set from Yorker Tools Centre (File). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hand-file-set/"
  },
  {
    "id": 8069,
    "name": "Professional Hand Files",
    "brand": "Yorker",
    "series": "File",
    "category": "handtools",
    "categorySlugs": [
      "file",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8069.png",
    "rating": 4.7,
    "reviews": 173,
    "badge": "File",
    "quickSpecs": [
      "Code: 9356",
      "Bastard",
      "6”",
      "11 Variants"
    ],
    "specs": {
      "Product Code": "9356",
      "Brand": "Yorker",
      "Variant": "Bastard",
      "Size": "6”",
      "Pack Qty": "480",
      "Available Variants": "11 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Size",
        "Pack Qty"
      ],
      "rows": [
        [
          "9356",
          "Yorker",
          "Bastard",
          "6”",
          "480"
        ],
        [
          "9356",
          "Yorker",
          "Bastard",
          "8”",
          "240"
        ],
        [
          "9356",
          "Yorker",
          "Bastard",
          "10”",
          "120"
        ],
        [
          "9356",
          "Yorker",
          "Bastard",
          "12”",
          "60"
        ],
        [
          "9356",
          "Yorker",
          "Half Round",
          "6”",
          "480"
        ],
        [
          "9356",
          "Yorker",
          "Half Round",
          "8”",
          "240"
        ],
        [
          "9356",
          "Yorker",
          "Half Round",
          "10”",
          "120"
        ],
        [
          "9356",
          "Yorker",
          "Half Round",
          "12”",
          "60"
        ],
        [
          "9356",
          "Yorker",
          "Wood Rasp",
          "8”",
          "240"
        ],
        [
          "9356",
          "Yorker",
          "Wood Rasp",
          "10”",
          "120"
        ],
        [
          "9356",
          "Yorker",
          "Wood Rasp",
          "12”",
          "60"
        ]
      ]
    },
    "description": "Genuine Professional Hand Files from Yorker Tools Centre (File). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-hand-files/"
  },
  {
    "id": 8061,
    "name": "Hand Riveter Professional",
    "brand": "Yorker",
    "series": "Hand Riveter",
    "category": "handtools",
    "categorySlugs": [
      "hand-riveter",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8061-hand-riveter.png",
    "rating": 4.7,
    "reviews": 165,
    "badge": "Hand Riveter",
    "quickSpecs": [
      "Code: 9355",
      "10.5”",
      "Pack: 40",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9355",
      "Brand": "Yorker",
      "Size": "10.5”",
      "Pack Qty": "40",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Size",
        "Pack Qty"
      ],
      "rows": [
        [
          "9355",
          "Yorker",
          "10.5”",
          "40"
        ],
        [
          "9355",
          "Yorker",
          "17”",
          "20"
        ]
      ]
    },
    "description": "Genuine Hand Riveter Professional from Yorker Tools Centre (Hand Riveter). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hand-riveter-professional/"
  },
  {
    "id": 8060,
    "name": "Pipe Wrench Heavy Duty (9354)",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "pipe-wrench"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8060-pipe-wrench.png",
    "rating": 4.6,
    "reviews": 164,
    "badge": "Hand Tools",
    "quickSpecs": [
      "9354 Series",
      "10\" to 24\"",
      "Drop Forged",
      "5 Sizes"
    ],
    "specs": {
      "Product Code": "9354",
      "Brand": "Yorker",
      "Size": "10”",
      "Pack Qty": "48",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Size",
        "Pack Qty"
      ],
      "rows": [
        [
          "9354",
          "Yorker",
          "10”",
          "48"
        ],
        [
          "9354",
          "Yorker",
          "12”",
          "36"
        ],
        [
          "9354",
          "Yorker",
          "14”",
          "24"
        ],
        [
          "9354",
          "Yorker",
          "18”",
          "16"
        ],
        [
          "9354",
          "Yorker",
          "24”",
          "8"
        ]
      ]
    },
    "description": "Genuine Pip Wrench from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pip-wrench/"
  },
  {
    "id": 8059,
    "name": "WATER PUMP PLIER",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "water-pump-plier"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8059-water-pump-plier.png",
    "rating": 4.9,
    "reviews": 163,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9352",
      "Hardened & Tempe…",
      "Pack: 90"
    ],
    "specs": {
      "Product Code": "9352",
      "Brand": "Yorker",
      "Variant": "Hardened & Tempered",
      "Pack Qty": "90"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Pack Qty"
      ],
      "rows": [
        [
          "9352",
          "Yorker",
          "Hardened & Tempered",
          "90"
        ]
      ]
    },
    "description": "Genuine WATER PUMP PLIER from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/water-pump-plier/"
  },
  {
    "id": 8058,
    "name": "HACKSAW FRAME",
    "brand": "Yorker",
    "series": "Hacksaw Frame",
    "category": "handtools",
    "categorySlugs": [
      "hacksaw-frame",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8058-hacksaw-frame.png",
    "rating": 4.8,
    "reviews": 162,
    "badge": "Hacksaw Frame",
    "quickSpecs": [
      "Code: 9351",
      "12” (4500 RPM)",
      "Pack: 90"
    ],
    "specs": {
      "Product Code": "9351",
      "Brand": "Yorker",
      "Variant": "12” (4500 RPM)",
      "Pack Qty": "90"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Pack Qty"
      ],
      "rows": [
        [
          "9351",
          "Yorker",
          "12” (4500 RPM)",
          "90"
        ]
      ]
    },
    "description": "Genuine HACKSAW FRAME from Yorker Tools Centre (Hacksaw Frame). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hacksaw-frame/"
  },
  {
    "id": 8057,
    "name": "Yorker Bolt Cutter",
    "brand": "Yorker",
    "series": "Bolt Cutter",
    "category": "handtools",
    "categorySlugs": [
      "bolt-cutter",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8057-bolt-cutter.png",
    "rating": 4.7,
    "reviews": 161,
    "badge": "Bolt Cutter",
    "quickSpecs": [
      "Code: 9350",
      "Pro 8” / 200mm",
      "Pack: 60",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9350",
      "Brand": "Yorker",
      "Variant": "Pro 8” / 200mm",
      "Pack Qty": "60",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Pack Qty"
      ],
      "rows": [
        [
          "9350",
          "Yorker",
          "Pro 8” / 200mm",
          "60"
        ],
        [
          "9350",
          "Yorker",
          "YK-BC200M",
          "100"
        ]
      ]
    },
    "description": "Genuine Yorker Bolt Cutter from Yorker Tools Centre (Bolt Cutter). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-bolt-cutter/"
  },
  {
    "id": 8055,
    "name": "Sunmica Cutter",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "sunmica-cutter"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8055-sunmica-cutter.png",
    "rating": 4.9,
    "reviews": 159,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9349",
      "Glass Cutter – M…",
      "Pack: 1000",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9349",
      "Brand": "Yorker",
      "Variant": "Glass Cutter – Medium Quality",
      "Pack Qty": "1000",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Pack Qty"
      ],
      "rows": [
        [
          "9349",
          "Yorker",
          "Glass Cutter – Medium Quality",
          "1000"
        ],
        [
          "9349",
          "Yorker",
          "Sunmica Cutter – Medium Quality",
          "1000"
        ]
      ]
    },
    "description": "Genuine Sunmica Cutter from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/sunmica-cutter/"
  },
  {
    "id": 8054,
    "name": "Glass Cutter",
    "brand": "Yorker",
    "series": "Glass Cutter",
    "category": "handtools",
    "categorySlugs": [
      "glass-cutter",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8054.png",
    "rating": 4.8,
    "reviews": 158,
    "badge": "Glass Cutter",
    "quickSpecs": [
      "Code: 9346",
      "Dwall Glass Cutter",
      "Pack: 500",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9346",
      "Brand": "Yorker",
      "Variant": "Dwall Glass Cutter",
      "Pack Qty": "500",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Pack Qty"
      ],
      "rows": [
        [
          "9346",
          "Yorker",
          "Dwall Glass Cutter",
          "500"
        ],
        [
          "9347",
          "Yorker",
          "Transparency – Single Pcs. Blister Packing",
          "200"
        ],
        [
          "9048",
          "Yorker",
          "Colour Aluminium Body",
          "200"
        ]
      ]
    },
    "description": "Genuine Glass Cutter from Yorker Tools Centre (Glass Cutter). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/glass-cutter/"
  },
  {
    "id": 8053,
    "name": "Wooden Chisel",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "wooden-chisel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8053.png",
    "rating": 4.7,
    "reviews": 157,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9345",
      "1/2″",
      "Pack: 72",
      "5 Variants"
    ],
    "specs": {
      "Product Code": "9345",
      "Brand": "Yorker",
      "Size": "1/2″",
      "Pack Qty": "72",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Size",
        "Pack Qty"
      ],
      "rows": [
        [
          "9345",
          "Yorker",
          "1/2″",
          "72"
        ],
        [
          "9345",
          "Yorker",
          "3/4″",
          "72"
        ],
        [
          "9345",
          "Yorker",
          "1″",
          "72"
        ],
        [
          "9345",
          "Yorker",
          "1 1/4″",
          "72"
        ],
        [
          "9345",
          "Yorker",
          "1 1/2″",
          "72"
        ]
      ]
    },
    "description": "Genuine Wooden Chisel from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/wooden-chisel/"
  },
  {
    "id": 8052,
    "name": "PVC Pipe Cutter",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "pvc-pipe-cutter"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8052.png",
    "rating": 4.6,
    "reviews": 156,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9344",
      "Pipe Cutter Eco",
      "Pack: 50",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9344",
      "Brand": "Yorker",
      "Variant": "Pipe Cutter Eco",
      "Pack Qty": "50",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Variant",
        "Pack Qty"
      ],
      "rows": [
        [
          "9344",
          "Yorker",
          "Pipe Cutter Eco",
          "50"
        ],
        [
          "9344",
          "Yorker",
          "Pipe Cutter Yorker",
          "50"
        ]
      ]
    },
    "description": "Genuine PVC Pipe Cutter from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pvc-pipe-cutter/"
  },
  {
    "id": 8050,
    "name": "Masonry Saw",
    "brand": "Yorker",
    "series": "Hand Saw",
    "category": "handtools",
    "categorySlugs": [
      "hand-saw",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8050.png",
    "rating": 4.8,
    "reviews": 154,
    "badge": "Hand Saw",
    "quickSpecs": [
      "Code: 9342",
      "24”",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9342",
      "Brand": "Yorker",
      "Size": "24”",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Size"
      ],
      "rows": [
        [
          "9342",
          "Yorker",
          "24”"
        ],
        [
          "9342",
          "Yorker",
          "30”"
        ]
      ]
    },
    "description": "Genuine Masonry Saw from Yorker Tools Centre (Hand Saw). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/masonry-saw/"
  },
  {
    "id": 8048,
    "name": "Hand Saw",
    "brand": "Yorker",
    "series": "Hand Saw",
    "category": "handtools",
    "categorySlugs": [
      "hand-saw",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-8048.png",
    "rating": 4.6,
    "reviews": 152,
    "badge": "Hand Saw",
    "quickSpecs": [
      "Code: 9341",
      "16”",
      "Pack: 72",
      "4 Variants"
    ],
    "specs": {
      "Product Code": "9341",
      "Brand": "Yorker",
      "Size": "16”",
      "Pack Qty": "72",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Size",
        "Pack Qty"
      ],
      "rows": [
        [
          "9341",
          "Yorker",
          "16”",
          "72"
        ],
        [
          "9341",
          "Yorker",
          "18”",
          "72"
        ],
        [
          "9341",
          "Yorker",
          "20”",
          "100"
        ],
        [
          "9341",
          "Yorker",
          "24”",
          "100"
        ]
      ]
    },
    "description": "When you are looking to Buy Hand Saw Online in Delhi, finding a trusted supplier that offers both quality and reliability is essential. Yorker Tools Centre has built a strong reputation for delivering premium-grade hand tools that meet the needs of professionals, carpenters, and DIY enthusiasts. With a commitment to durability and performance, the brand...",
    "permalink": "https://yorkertoolscentre.com/product/hand-saw/"
  },
  {
    "id": 7981,
    "name": "D Wall Cut of f Wheel",
    "brand": "Yorker",
    "series": "D-wall",
    "category": "other-brands",
    "categorySlugs": [
      "d-wall",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7981.png",
    "rating": 4.7,
    "reviews": 85,
    "badge": "D-wall",
    "quickSpecs": [
      "Code: 9209",
      "4”",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9209",
      "Product Name": "D Wall Cut Off Wheel",
      "Brand": "Yorker",
      "Variant": "4”",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9209",
          "D Wall Cut Off Wheel",
          "Yorker",
          "4”"
        ],
        [
          "9209",
          "D Wall Cut Off Wheel",
          "Yorker",
          "4”"
        ],
        [
          "9209",
          "D Wall Cut Off Wheel",
          "Yorker",
          "4”"
        ]
      ]
    },
    "description": "Genuine D Wall Cut of f Wheel from Yorker Tools Centre (D-wall). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/d-wall-cut-of-f-wheel/"
  },
  {
    "id": 7980,
    "name": "Dwall Grinding Wheel",
    "brand": "Yorker",
    "series": "D-wall",
    "category": "other-brands",
    "categorySlugs": [
      "d-wall",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7980.png",
    "rating": 4.6,
    "reviews": 84,
    "badge": "D-wall",
    "quickSpecs": [
      "D-wall",
      "Yorker Genuine",
      "Factory Direct"
    ],
    "specs": {
      "Category": "D-wall, Other Brands",
      "Brand": "Yorker Tools Centre",
      "Supply": "Pan-India Wholesale & Retail"
    },
    "specTable": null,
    "description": "Genuine Dwall Grinding Wheel from Yorker Tools Centre (D-wall). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/dwall-grinding-wheel/"
  },
  {
    "id": 7979,
    "name": "Dwall Super Thin Turbo",
    "brand": "Yorker",
    "series": "D-wall",
    "category": "other-brands",
    "categorySlugs": [
      "d-wall",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7979.png",
    "rating": 4.9,
    "reviews": 83,
    "badge": "D-wall",
    "quickSpecs": [
      "Code: 9207",
      "4” Turbo",
      "Pack: 300 Pcs"
    ],
    "specs": {
      "Product Code": "9207",
      "Product Name": "Dwall Super Thin Turbo",
      "Brand": "Yorker",
      "Variant": "4” Turbo",
      "Packing": "300 Pcs"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant",
        "Packing"
      ],
      "rows": [
        [
          "9207",
          "Dwall Super Thin Turbo",
          "Yorker",
          "4” Turbo",
          "300 Pcs"
        ]
      ]
    },
    "description": "Genuine Dwall Super Thin Turbo from Yorker Tools Centre (D-wall). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/dwall-super-thin-turbo/"
  },
  {
    "id": 7977,
    "name": "Dwall Marble Blade",
    "brand": "Yorker",
    "series": "D-wall",
    "category": "other-brands",
    "categorySlugs": [
      "d-wall",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7977.png",
    "rating": 4.7,
    "reviews": 81,
    "badge": "D-wall",
    "quickSpecs": [
      "Code: 9206",
      "4 × 9T, Rim",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9206",
      "Product Name": "Dwall Marble Blade",
      "Brand": "Yorker",
      "Variant": "4 × 9T, Rim",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9206",
          "Dwall Marble Blade",
          "Yorker",
          "4 × 9T, Rim"
        ],
        [
          "9206",
          "Dwall Marble Blade",
          "Yorker",
          "5 × 9T"
        ]
      ]
    },
    "description": "Genuine Dwall Marble Blade from Yorker Tools Centre (D-wall). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/dwall-marble-blade/"
  },
  {
    "id": 7959,
    "name": "Gentleman Cut Off Wheel",
    "brand": "Yorker",
    "series": "Gentleman",
    "category": "other-brands",
    "categorySlugs": [
      "gentleman",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7959.png",
    "rating": 4.9,
    "reviews": 63,
    "badge": "Gentleman",
    "quickSpecs": [
      "Code: 9204",
      "4” Gentleman Bla…",
      "5 Variants"
    ],
    "specs": {
      "Product Code": "9204",
      "Product Name": "Gentleman Cut Off Wheel",
      "Brand": "Yorker",
      "Variant": "4” Gentleman Black D/Net",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant",
        "Packing"
      ],
      "rows": [
        [
          "9204",
          "Gentleman Cut Off Wheel",
          "Yorker",
          "4” Gentleman Black D/Net",
          ""
        ],
        [
          "9204",
          "Gentleman Cut Off Wheel",
          "Yorker",
          "4” Gentleman Brown D/Net",
          ""
        ],
        [
          "9204",
          "Gentleman Cut Off Wheel",
          "Yorker",
          "4” Gentleman Green D/Net",
          ""
        ],
        [
          "9204",
          "Gentleman Cut Off Wheel",
          "Yorker",
          "14” Gentleman Brown D/Net",
          "50 Pcs"
        ],
        [
          "9204",
          "Gentleman Cut Off Wheel",
          "Yorker",
          "14” Gentleman Green D/Net",
          "50 Pcs"
        ]
      ]
    },
    "description": "Genuine Gentleman Cut Off Wheel from Yorker Tools Centre (Gentleman). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/gentleman-cut-off-wheel/"
  },
  {
    "id": 7958,
    "name": "Gentleman Fiber Disc 125mm",
    "brand": "Yorker",
    "series": "Gentleman",
    "category": "other-brands",
    "categorySlugs": [
      "gentleman",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7958.png",
    "rating": 4.8,
    "reviews": 62,
    "badge": "Gentleman",
    "quickSpecs": [
      "Code: 9202",
      "Grit – 36",
      "5 Variants"
    ],
    "specs": {
      "Product Code": "9202",
      "Product Name": "Gentleman Fiber Disc 125mm",
      "Brand": "Yorker",
      "Variant": "Grit – 36",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9202",
          "Gentleman Fiber Disc 125mm",
          "Yorker",
          "Grit – 36"
        ],
        [
          "9202",
          "Gentleman Fiber Disc 125mm",
          "Yorker",
          "Grit – 60"
        ],
        [
          "9202",
          "Gentleman Fiber Disc 125mm",
          "Yorker",
          "Grit – 80"
        ],
        [
          "9202",
          "Gentleman Fiber Disc 125mm",
          "Yorker",
          "Grit – 100"
        ],
        [
          "9202",
          "Gentleman Fiber Disc 125mm",
          "Yorker",
          "Grit – 120"
        ]
      ]
    },
    "description": "Genuine Gentleman Fiber Disc 125mm from Yorker Tools Centre (Gentleman). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/gentleman-fiber-disc-125mm/"
  },
  {
    "id": 7957,
    "name": "Gentleman Grinding Wheel",
    "brand": "Yorker",
    "series": "Gentleman",
    "category": "other-brands",
    "categorySlugs": [
      "gentleman",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7957.png",
    "rating": 4.7,
    "reviews": 61,
    "badge": "Gentleman",
    "quickSpecs": [
      "Code: 9203",
      "4” × 6mm Black",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9203",
      "Product Name": "Gentleman Grinding Wheel",
      "Brand": "Yorker",
      "Variant": "4” × 6mm Black",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9203",
          "Gentleman Grinding Wheel",
          "Yorker",
          "4” × 6mm Black"
        ],
        [
          "9203",
          "Gentleman Grinding Wheel",
          "Yorker",
          "4” × 6mm Green"
        ]
      ]
    },
    "description": "Genuine Gentleman Grinding Wheel from Yorker Tools Centre (Gentleman). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/gentleman-grinding-wheel/"
  },
  {
    "id": 7956,
    "name": "Gentleman Eco Saw blade",
    "brand": "Yorker",
    "series": "Gentleman",
    "category": "other-brands",
    "categorySlugs": [
      "gentleman",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7956.png",
    "rating": 4.6,
    "reviews": 60,
    "badge": "Gentleman",
    "quickSpecs": [
      "Code: 9205",
      "4 × 30T",
      "4 Variants"
    ],
    "specs": {
      "Product Code": "9205",
      "Product Name": "Gentleman Eco Saw Blade",
      "Brand": "Yorker",
      "Variant": "4 × 30T",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9205",
          "Gentleman Eco Saw Blade",
          "Yorker",
          "4 × 30T"
        ],
        [
          "9205",
          "Gentleman Eco Saw Blade",
          "Yorker",
          "5 × 30T"
        ],
        [
          "9205",
          "Gentleman Eco Saw Blade",
          "Yorker",
          "5 × 40T"
        ],
        [
          "9205",
          "Gentleman Eco Saw Blade",
          "Yorker",
          "4 × 40T"
        ]
      ]
    },
    "description": "Genuine Gentleman Eco Saw blade from Yorker Tools Centre (Gentleman). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/gentleman-eco-saw-blade/"
  },
  {
    "id": 7952,
    "name": "3rd Eye Cut Off Wheel",
    "brand": "Yorker",
    "series": "3rd Eye",
    "category": "other-brands",
    "categorySlugs": [
      "3rd-eye",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7952.png",
    "rating": 4.6,
    "reviews": 56,
    "badge": "3rd Eye",
    "quickSpecs": [
      "Code: 9201",
      "4” 3rd Eye Black…",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9201",
      "Product Name": "3rd Eye Cut Off Wheel",
      "Brand": "Yorker",
      "Variant": "4” 3rd Eye Black D/Net",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9201",
          "3rd Eye Cut Off Wheel",
          "Yorker",
          "4” 3rd Eye Black D/Net"
        ],
        [
          "9201",
          "3rd Eye Cut Off Wheel",
          "Yorker",
          "4” 3rd Eye Brown D/Net"
        ],
        [
          "9201",
          "3rd Eye Cut Off Wheel",
          "Yorker",
          "4” 3rd Eye Green D/Net"
        ]
      ]
    },
    "description": "Genuine 3rd Eye Cut Off Wheel from Yorker Tools Centre (3rd Eye). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/3rd-eye-cut-off-wheel/"
  },
  {
    "id": 7942,
    "name": "Snick Eco Diamond Saw Blade",
    "brand": "Yorker",
    "series": "Other Brands",
    "category": "other-brands",
    "categorySlugs": [
      "other-brand",
      "snick"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7942.png",
    "rating": 4.8,
    "reviews": 46,
    "badge": "Other Brands",
    "quickSpecs": [
      "Code: 9102",
      "4 × 9T"
    ],
    "specs": {
      "Product Code": "9102",
      "Product Name": "Snick Eco Diamond Saw Blade",
      "Brand": "Yorker",
      "Variant": "4 × 9T"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9102",
          "Snick Eco Diamond Saw Blade",
          "Yorker",
          "4 × 9T"
        ]
      ]
    },
    "description": "Genuine Snick Eco Diamond Saw Blade from Yorker Tools Centre (Other Brands). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/snick-eco-diamond-saw-blade/"
  },
  {
    "id": 7943,
    "name": "Snick Cutting Wheel ( 50 Pcs.Tin Box Packing )",
    "brand": "Yorker",
    "series": "Other Brands",
    "category": "other-brands",
    "categorySlugs": [
      "other-brand",
      "snick"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7943.png",
    "rating": 4.9,
    "reviews": 47,
    "badge": "Other Brands",
    "quickSpecs": [
      "Code: 9103",
      "4” Snick Brown",
      "Pack: 50 Pcs Tin Box Packing"
    ],
    "specs": {
      "Product Code": "9103",
      "Product Name": "Snick Cutting Wheel",
      "Brand": "Yorker",
      "Variant": "4” Snick Brown",
      "Packing": "50 Pcs Tin Box Packing"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant",
        "Packing"
      ],
      "rows": [
        [
          "9103",
          "Snick Cutting Wheel",
          "Yorker",
          "4” Snick Brown",
          "50 Pcs Tin Box Packing"
        ]
      ]
    },
    "description": "–",
    "permalink": "https://yorkertoolscentre.com/product/snick-cutting-wheel-50-pcs-tin-box-packing/"
  },
  {
    "id": 7941,
    "name": "Snick Super Thin Turbo",
    "brand": "Yorker",
    "series": "Other Brands",
    "category": "other-brands",
    "categorySlugs": [
      "other-brand",
      "snick"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7941.png",
    "rating": 4.7,
    "reviews": 45,
    "badge": "Other Brands",
    "quickSpecs": [
      "Code: 9101",
      "4” Turbo (Hot Pr…"
    ],
    "specs": {
      "Product Code": "9101",
      "Product Name": "Snick Super Thin Turbo",
      "Brand": "Yorker",
      "Variant": "4” Turbo (Hot Pressed)"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9101",
          "Snick Super Thin Turbo",
          "Yorker",
          "4” Turbo (Hot Pressed)"
        ]
      ]
    },
    "description": "Genuine Snick Super Thin Turbo from Yorker Tools Centre (Other Brands). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/snick-super-thin-turbo/"
  },
  {
    "id": 7940,
    "name": "Snick Thin Kerf",
    "brand": "Yorker",
    "series": "Other Brands",
    "category": "other-brands",
    "categorySlugs": [
      "other-brand",
      "snick"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7940.png",
    "rating": 4.6,
    "reviews": 44,
    "badge": "Other Brands",
    "quickSpecs": [
      "4 × 30T",
      "4 Variants"
    ],
    "specs": {
      "Product Name": "Snick Thin Kerf",
      "Brand": "Yorker",
      "Variant": "4 × 30T",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "Snick Thin Kerf",
          "Yorker",
          "4 × 30T"
        ],
        [
          "Snick Thin Kerf",
          "Yorker",
          "4 × 40T"
        ],
        [
          "Snick Thin Kerf",
          "Yorker",
          "5 × 30T"
        ],
        [
          "Snick Thin Kerf",
          "Yorker",
          "5 × 40T"
        ]
      ]
    },
    "description": "Genuine Snick Thin Kerf from Yorker Tools Centre (Other Brands). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/snick-thin-kerf/"
  },
  {
    "id": 7939,
    "name": "Googly TCT Blade",
    "brand": "Yorker",
    "series": "Googly",
    "category": "other-brands",
    "categorySlugs": [
      "googly",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7939.png",
    "rating": 4.9,
    "reviews": 43,
    "badge": "Googly Series",
    "quickSpecs": [
      "Code: 9001",
      "5 × 30T",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9001",
      "Product Name": "Googly TCT Blade",
      "Brand": "Yorker",
      "Variant": "5 × 30T",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9001",
          "Googly TCT Blade",
          "Yorker",
          "5 × 30T"
        ],
        [
          "9001",
          "Googly TCT Blade",
          "Yorker",
          "4 × 30T"
        ]
      ]
    },
    "description": "Genuine Googly TCT Blade from Yorker Tools Centre (Googly). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/googly-tct-blade/"
  },
  {
    "id": 7938,
    "name": "Googly Cut Off Wheel",
    "brand": "Yorker",
    "series": "Googly",
    "category": "other-brands",
    "categorySlugs": [
      "googly",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7938.png",
    "rating": 4.8,
    "reviews": 42,
    "badge": "Googly Series",
    "quickSpecs": [
      "Code: 9002",
      "4” Googly (Brown…",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9002",
      "Product Name": "Googly Cut Off Wheel",
      "Brand": "Yorker",
      "Variant": "4” Googly (Brown) D/Net",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant"
      ],
      "rows": [
        [
          "9002",
          "Googly Cut Off Wheel",
          "Yorker",
          "4” Googly (Brown) D/Net"
        ],
        [
          "9002",
          "Googly Cut Off Wheel",
          "Yorker",
          "4” Googly (Green) D/Net"
        ],
        [
          "9002",
          "Googly Cut Off Wheel",
          "Yorker",
          "4” Googly (Black) D/Net"
        ]
      ]
    },
    "description": "Genuine Googly Cut Off Wheel from Yorker Tools Centre (Googly). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/googly-cut-off-wheel/"
  },
  {
    "id": 7924,
    "name": "Googly Marble Blade",
    "brand": "Yorker",
    "series": "Googly",
    "category": "other-brands",
    "categorySlugs": [
      "googly",
      "other-brand"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7924.png",
    "rating": 4.6,
    "reviews": 28,
    "badge": "Googly Series",
    "quickSpecs": [
      "Code: 9001",
      "5 × 9T",
      "New Arrival",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9001",
      "Product Name": "Googly Marble Blade",
      "Brand": "Yorker",
      "Variant": "5 × 9T",
      "Remark": "New Arrival",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Variant",
        "Remark"
      ],
      "rows": [
        [
          "9001",
          "Googly Marble Blade",
          "Yorker",
          "5 × 9T",
          "New Arrival"
        ],
        [
          "9001",
          "Googly Marble Blade",
          "Yorker",
          "4 × 9T",
          "New Arrival"
        ]
      ]
    },
    "description": "Genuine Googly Marble Blade from Yorker Tools Centre (Googly). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/googly-marble-blade/"
  },
  {
    "id": 7916,
    "name": "Pointed Chisel Yorker",
    "brand": "Yorker",
    "series": "Chisels",
    "category": "accessories",
    "categorySlugs": [
      "chisels",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7916.png",
    "rating": 4.6,
    "reviews": 200,
    "badge": "Chisels",
    "quickSpecs": [
      "8028",
      "14 × 250 Point",
      "Pack: 100 Pcs",
      "12 Variants"
    ],
    "specs": {
      "Item Code": "8028",
      "Brand": "Yorker",
      "Size / Variant": "14 × 250 Point",
      "Packing": "100 Pcs",
      "Available Variants": "12 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Brand",
        "Size / Variant",
        "Packing"
      ],
      "rows": [
        [
          "8028",
          "Yorker",
          "14 × 250 Point",
          "100 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "14 × 250 Flat",
          "100 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "17 × 280 Flat",
          "50 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "17 × 280 Point",
          "50 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "18 × 450 Point",
          "25 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "18 × 450 Flat",
          "25 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "18 × 450 × 75 Flat",
          "25 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "18 × 300 × 75",
          "50 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "18 × 400 Point",
          "50 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "18 × 600 Point",
          "50 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "30 × 400 Point (Actual Size 30×360)",
          "50 Pcs"
        ],
        [
          "8028",
          "Yorker",
          "30 × 400 Point (Full Size)",
          "25 Pcs"
        ]
      ]
    },
    "description": "Genuine Pointed Chisel Yorker from Yorker Tools Centre (Chisels). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pointed-chisel-yorker-2/"
  },
  {
    "id": 7809,
    "name": "Gentleman Eco HSS Drill Bits",
    "brand": "Yorker",
    "series": "Drill Bits",
    "category": "accessories",
    "categorySlugs": [
      "drill-bits",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7809.png",
    "rating": 4.7,
    "reviews": 93,
    "badge": "Drill Bits",
    "quickSpecs": [
      "Code: 3006",
      "7/64",
      "2.78",
      "12 Variants"
    ],
    "specs": {
      "Model": "3006",
      "Brand": "Yorker",
      "Size (Inch)": "7/64",
      "Size (MM)": "2.78",
      "Packing": "30 Pkt",
      "Available Variants": "12 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Brand",
        "Size (Inch)",
        "Size (MM)",
        "Packing"
      ],
      "rows": [
        [
          "3006",
          "Yorker",
          "7/64",
          "2.78",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "1/8",
          "3.17",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "9/64",
          "3.57",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "5/32",
          "3.97",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "3/16",
          "4.76",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "7/32",
          "5.56",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "1/4",
          "6.35",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "9/32",
          "7.14",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "5/16",
          "7.94",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "3/8",
          "9.52",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "7/16",
          "11.11",
          "30 Pkt"
        ],
        [
          "3006",
          "Yorker",
          "1/2",
          "12.70",
          "30 Pkt"
        ]
      ]
    },
    "description": "Genuine Gentleman Eco HSS Drill Bits from Yorker Tools Centre (Drill Bits). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/gentleman-eco-hss-drill-bits/"
  },
  {
    "id": 7808,
    "name": "Yorker Drill Bits 4241",
    "brand": "Yorker",
    "series": "Drill Bits",
    "category": "accessories",
    "categorySlugs": [
      "drill-bits",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7808.png",
    "rating": 4.6,
    "reviews": 92,
    "badge": "Drill Bits",
    "quickSpecs": [
      "3/32",
      "2.38",
      "Pack: 400 Pkt",
      "13 Variants"
    ],
    "specs": {
      "Brand": "Yorker",
      "Size (Inch)": "3/32",
      "Size (MM)": "2.38",
      "Packing": "400 Pkt",
      "Available Variants": "13 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Size (Inch)",
        "Size (MM)",
        "Packing"
      ],
      "rows": [
        [
          "Yorker",
          "3/32",
          "2.38",
          "400 Pkt"
        ],
        [
          "Yorker",
          "7/64",
          "2.78",
          "400 Pkt"
        ],
        [
          "Yorker",
          "1/8",
          "3.17",
          "400 Pkt"
        ],
        [
          "Yorker",
          "9/64",
          "3.57",
          "400 Pkt"
        ],
        [
          "Yorker",
          "5/32",
          "3.97",
          "200 Pkt"
        ],
        [
          "Yorker",
          "3/16",
          "4.76",
          "200 Pkt"
        ],
        [
          "Yorker",
          "7/32",
          "5.56",
          "200 Pkt"
        ],
        [
          "Yorker",
          "1/4",
          "6.35",
          "200 Pkt"
        ],
        [
          "Yorker",
          "9/32",
          "7.14",
          "50 Pkt"
        ],
        [
          "Yorker",
          "5/16",
          "7.94",
          "50 Pkt"
        ],
        [
          "Yorker",
          "3/8",
          "9.52",
          "50 Pkt"
        ],
        [
          "Yorker",
          "7/16",
          "11.11",
          "50 Pkt"
        ],
        [
          "Yorker",
          "1/2",
          "12.70",
          "50 Pkt"
        ]
      ]
    },
    "description": "Genuine Yorker Drill Bits 4241 from Yorker Tools Centre (Drill Bits). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-drill-bits-4241/"
  },
  {
    "id": 7807,
    "name": "4pcs Masonary Drill Bit Set",
    "brand": "Yorker",
    "series": "Masonary Drill Bits",
    "category": "accessories",
    "categorySlugs": [
      "masonary-drill-bits",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7807.png",
    "rating": 4.9,
    "reviews": 91,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "1/4",
      "6.35",
      "4 Variants"
    ],
    "specs": {
      "Brand": "Yorker",
      "Product Name": "Drill Bit Set",
      "Size (Inch)": "1/4",
      "Size (MM)": "6.35",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Product Name",
        "Size (Inch)",
        "Size (MM)"
      ],
      "rows": [
        [
          "Yorker",
          "Drill Bit Set",
          "1/4",
          "6.35"
        ],
        [
          "Yorker",
          "Drill Bit Set",
          "3/16",
          "4.76"
        ],
        [
          "Yorker",
          "Drill Bit Set",
          "5/16",
          "7.94"
        ],
        [
          "Yorker",
          "Drill Bit Set",
          "3/8",
          "9.52"
        ]
      ]
    },
    "description": "Genuine 4pcs Masonary Drill Bit Set from Yorker Tools Centre (Masonary Drill Bits). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/4pcs-masonary-drill-bit-set/"
  },
  {
    "id": 7806,
    "name": "Masonary Drill Bits",
    "brand": "Yorker",
    "series": "Masonary Drill Bits",
    "category": "accessories",
    "categorySlugs": [
      "masonary-drill-bits",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7806.png",
    "rating": 4.8,
    "reviews": 90,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "1/8",
      "3.17",
      "Pack: 1000 Pcs",
      "6 Variants"
    ],
    "specs": {
      "Brand": "Yorker",
      "Size (Inch)": "1/8",
      "Size (MM)": "3.17",
      "Packing": "1000 Pcs",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Size (Inch)",
        "Size (MM)",
        "Packing"
      ],
      "rows": [
        [
          "Yorker",
          "1/8",
          "3.17",
          "1000 Pcs"
        ],
        [
          "Yorker",
          "3/16",
          "4.76",
          "1000 Pcs"
        ],
        [
          "Yorker",
          "1/4",
          "6.35",
          "1000 Pcs"
        ],
        [
          "Yorker",
          "5/16",
          "7.94",
          "500 Pcs"
        ],
        [
          "Yorker",
          "3/8",
          "9.52",
          "500 Pcs"
        ],
        [
          "Yorker",
          "1/2",
          "12.70",
          "250 Pcs"
        ]
      ]
    },
    "description": "Genuine Masonary Drill Bits from Yorker Tools Centre (Masonary Drill Bits). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/masonary-drill-bits/"
  },
  {
    "id": 7790,
    "name": "Step Drill Bit (CHINA)",
    "brand": "Yorker",
    "series": "SDS Drill Bits & Chisels",
    "category": "accessories",
    "categorySlugs": [
      "sds-drill-bits-chisels",
      "step-drill-bit"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7790.png",
    "rating": 4.8,
    "reviews": 74,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "12 mm",
      "Pack: 200 Pcs",
      "3 Variants"
    ],
    "specs": {
      "Brand": "China",
      "Product Name": "Step Drill Bit (China)",
      "Size (MM)": "12 mm",
      "Packing": "200 Pcs",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Product Name",
        "Size (MM)",
        "Packing"
      ],
      "rows": [
        [
          "China",
          "Step Drill Bit (China)",
          "12 mm",
          "200 Pcs"
        ],
        [
          "China",
          "Step Drill Bit (China)",
          "20 mm",
          "100 Pcs"
        ],
        [
          "China",
          "Step Drill Bit (China)",
          "32 mm",
          "100 Pcs"
        ]
      ]
    },
    "description": "Genuine Step Drill Bit (CHINA) from Yorker Tools Centre (SDS Drill Bits & Chisels). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/step-drill-bit-china/"
  },
  {
    "id": 7789,
    "name": "Yorker Step Drill Bit",
    "brand": "Yorker",
    "series": "SDS Drill Bits & Chisels",
    "category": "accessories",
    "categorySlugs": [
      "sds-drill-bits-chisels",
      "step-drill-bit"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7789.png",
    "rating": 4.7,
    "reviews": 73,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Code: 3009",
      "12 mm",
      "Pack: 200 Pcs",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "3009",
      "Brand": "Yorker",
      "Product Name": "Yorker Step Drill Bit",
      "Size (MM)": "12 mm",
      "Packing": "200 Pcs",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Product Name",
        "Size (MM)",
        "Packing"
      ],
      "rows": [
        [
          "3009",
          "Yorker",
          "Yorker Step Drill Bit",
          "12 mm",
          "200 Pcs"
        ],
        [
          "3009",
          "Yorker",
          "Yorker Step Drill Bit",
          "20 mm",
          "100 Pcs"
        ],
        [
          "3009",
          "Yorker",
          "Yorker Step Drill Bit",
          "32 mm",
          "50 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Step Drill Bit from Yorker Tools Centre (SDS Drill Bits & Chisels). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-step-drill-bit/"
  },
  {
    "id": 7788,
    "name": "Professional HSS Drill Bits Jobber Series 4341",
    "brand": "Yorker",
    "series": "Drill Bits",
    "category": "accessories",
    "categorySlugs": [
      "drill-bits",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7788.png",
    "rating": 4.6,
    "reviews": 72,
    "badge": "Drill Bits",
    "quickSpecs": [
      "Code: 3008",
      "3/32",
      "2.38",
      "13 Variants"
    ],
    "specs": {
      "Product Code": "3008",
      "Brand": "Yorker",
      "Product Name": "Professional HSS Drill Bits Jobber Series 4341",
      "Size (Inch)": "3/32",
      "Size (MM)": "2.38",
      "Available Variants": "13 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Product Name",
        "Size (Inch)",
        "Size (MM)"
      ],
      "rows": [
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "3/32",
          "2.38"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "7/64",
          "2.78"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "1/8",
          "3.17"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "9/64",
          "3.57"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "5/32",
          "3.97"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "3/16",
          "4.76"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "7/32",
          "5.56"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "1/4",
          "6.35"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "9/32",
          "7.14"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "5/16",
          "7.94"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "3/8",
          "9.52"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "7/16",
          "11.11"
        ],
        [
          "3008",
          "Yorker",
          "Professional HSS Drill Bits Jobber Series 4341",
          "1/2",
          "12.70"
        ]
      ]
    },
    "description": "Genuine Professional HSS Drill Bits Jobber Series 4341 from Yorker Tools Centre (Drill Bits). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-hss-drill-bits-jobber-series-4341/"
  },
  {
    "id": 7787,
    "name": "Professional HSS Drill Bits Stub Series 4341",
    "brand": "Yorker",
    "series": "Drill Bits",
    "category": "accessories",
    "categorySlugs": [
      "drill-bits",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7787.png",
    "rating": 4.9,
    "reviews": 71,
    "badge": "Drill Bits",
    "quickSpecs": [
      "Code: 3007",
      "3/32",
      "2.38",
      "13 Variants"
    ],
    "specs": {
      "Product Code": "3007",
      "Brand": "Yorker",
      "Product Name": "Professional HSS Drill Bits Stub Series 4341",
      "Size (Inch)": "3/32",
      "Size (MM)": "2.38",
      "Available Variants": "13 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Product Name",
        "Size (Inch)",
        "Size (MM)"
      ],
      "rows": [
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "3/32",
          "2.38"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "7/64",
          "2.78"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "1/8",
          "3.17"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "9/64",
          "3.57"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "5/32",
          "3.97"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "3/16",
          "4.76"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "7/32",
          "5.56"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "1/4",
          "6.35"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "9/32",
          "7.14"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "5/16",
          "7.94"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "3/8",
          "9.52"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "7/16",
          "11.11"
        ],
        [
          "3007",
          "Yorker",
          "Professional HSS Drill Bits Stub Series 4341",
          "1/2",
          "12.70"
        ]
      ]
    },
    "description": "Genuine Professional HSS Drill Bits Stub Series 4341 from Yorker Tools Centre (Drill Bits). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-hss-drill-bits-stub-series-4341/"
  },
  {
    "id": 7782,
    "name": "Hammer Bit Yorker Tube Packing",
    "brand": "Yorker",
    "series": "Hammer Dill",
    "category": "accessories",
    "categorySlugs": [
      "hammer-dill",
      "sds-drill-bits-chisels"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7782.png",
    "rating": 4.8,
    "reviews": 66,
    "badge": "Hammer Dill",
    "quickSpecs": [
      "3001",
      "Hammer Bit",
      "4 × 110",
      "62 Variants"
    ],
    "specs": {
      "Product Model No.": "3001",
      "Brand": "Yorker",
      "Product Description": "Hammer Bit",
      "Size (mm)": "4 × 110",
      "Packing": "500 Pcs",
      "Available Variants": "62 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Brand",
        "Product Description",
        "Size (mm)",
        "Packing"
      ],
      "rows": [
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "4 × 110",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "5 × 110",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "5 × 160",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "6 × 110",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "6 × 160",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "6 × 210",
          "300 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "6 × 260",
          "300 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "6 × 310",
          "200 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "6.5 × 110",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "6.5 × 160",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "8 × 110",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "8 × 160",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "8 × 210",
          "300 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "8 × 260",
          "300 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "8 × 310",
          "200 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "10 × 110",
          "500 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "10 × 160",
          "400 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "10 × 210",
          "250 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "10 × 260",
          "250 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "10 × 310",
          "200 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "10 × 350",
          "100 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "10 × 360",
          "100 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "12 × 160",
          "400 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "12 × 210",
          "300 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "12 × 260",
          "200 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "12 × 310",
          "200 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "12 × 360",
          "100 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "12 × 450",
          "100 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "13 × 260",
          "200 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "14 × 160",
          "250 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "14 × 210",
          "100 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "14 × 260",
          "125 Pcs"
        ],
        [
          "3001",
          "Yorker",
          "Hammer Bit",
          "14 × 310",
          "200 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "14 × 260",
          "125 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "14 × 310",
          "200 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "14 × 350",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "14 × 360",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "14 × 450",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "16 × 160",
          "250 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "16 × 210",
          "200 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "16 × 260",
          "200 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "16 × 310",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "16 × 350",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "16 × 360",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "16 × 450",
          "50 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "18 × 160",
          "125 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "18 × 210",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "18 × 260",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "18 × 310",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "18 × 360",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "18 × 450",
          "50 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "20 × 160",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "20 × 210",
          "100 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "20 × 260",
          "50 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "20 × 310",
          "50 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "20 × 350",
          "50 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "20 × 360",
          "50 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "20 × 450",
          "50 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "22 × 310",
          "25 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "25 × 310",
          "40 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "25 × 350",
          "25 Pcs"
        ],
        [
          "3002",
          "Yorker",
          "Hammer Bit",
          "25 × 450",
          "25 Pcs"
        ]
      ]
    },
    "description": "Genuine Hammer Bit Yorker Tube Packing from Yorker Tools Centre (Hammer Dill). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hammer-bit-yorker-tube-packing-2/"
  },
  {
    "id": 7765,
    "name": "Safety Work Gloves Pu Coated",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7765.png",
    "rating": 4.7,
    "reviews": 49,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "40.60 gm",
      "Blue + Black",
      "Pack: 600 Pcs",
      "4 Variants"
    ],
    "specs": {
      "Weight": "40.60 gm",
      "Color Combination": "Blue + Black",
      "Quantity": "600 Pcs",
      "Brand": "Yorker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Weight",
        "Color Combination",
        "Quantity",
        "Brand"
      ],
      "rows": [
        [
          "40.60 gm",
          "Blue + Black",
          "600 Pcs",
          "Yorker"
        ],
        [
          "45 gm",
          "Green + Yellow",
          "600 Pcs",
          "Yorker"
        ],
        [
          "32.50 gm",
          "Grey + White",
          "600 Pcs",
          "Yorker"
        ],
        [
          "75 gm",
          "Orange + Yellow",
          "600 Pcs",
          "Yorker"
        ]
      ]
    },
    "description": "Genuine Safety Work Gloves Pu Coated from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/safety-work-gloves-pu-coated/"
  },
  {
    "id": 7764,
    "name": "Cocktail Saw Noki Ari",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7764.png",
    "rating": 4.6,
    "reviews": 48,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Garden Tools",
      "230 mm",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Product Category": "Garden Tools",
      "Product Name": "Cocktail Saw Noki Ari",
      "Size": "230 mm",
      "Brand": "Yorker",
      "Quantity": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Product Category",
        "Product Name",
        "Size",
        "Brand",
        "Quantity"
      ],
      "rows": [
        [
          "Garden Tools",
          "Cocktail Saw Noki Ari",
          "230 mm",
          "Yorker",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Cocktail Saw Noki Ari from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cocktail-saw-noki-ari/"
  },
  {
    "id": 7763,
    "name": "Yorker Pro Pruning Saw",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7763.png",
    "rating": 4.9,
    "reviews": 47,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Garden Tools",
      "500 mm",
      "Pack: 100 Pcs",
      "2 Variants"
    ],
    "specs": {
      "Product Category": "Garden Tools",
      "Product Name": "Yorker Pro Pruning Saw",
      "Size": "500 mm",
      "Brand": "Yorker",
      "Quantity": "100 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Category",
        "Product Name",
        "Size",
        "Brand",
        "Quantity"
      ],
      "rows": [
        [
          "Garden Tools",
          "Yorker Pro Pruning Saw",
          "500 mm",
          "Yorker",
          "100 Pcs"
        ],
        [
          "Garden Tools",
          "Yorker Pro Pruning Saw",
          "270 mm",
          "Yorker",
          "120 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Pro Pruning Saw from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-pruning-saw/"
  },
  {
    "id": 7759,
    "name": "Garden Tool Set",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7759.png",
    "rating": 4.9,
    "reviews": 43,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Set",
      "Pack: 100 Pcs"
    ],
    "specs": {
      "Product Category": "Set",
      "Product Name": "3 Pcs Set Item",
      "Brand": "Yorker",
      "Quantity": "100 Pcs"
    },
    "specTable": {
      "headers": [
        "Product Category",
        "Product Name",
        "Brand",
        "Quantity"
      ],
      "rows": [
        [
          "Set",
          "3 Pcs Set Item",
          "Yorker",
          "100 Pcs"
        ]
      ]
    },
    "description": "Genuine Garden Tool Set from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/garden-tool-set/"
  },
  {
    "id": 7758,
    "name": "Professional GARDEN SAW",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7758.png",
    "rating": 4.8,
    "reviews": 42,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Garden Tools",
      "Pack: 60 Pcs"
    ],
    "specs": {
      "Product Category": "Garden Tools",
      "Product Name": "Professional Garden Saw (Folding Saw)",
      "Brand": "Yorker",
      "Quantity": "60 Pcs"
    },
    "specTable": {
      "headers": [
        "Product Category",
        "Product Name",
        "Brand",
        "Quantity"
      ],
      "rows": [
        [
          "Garden Tools",
          "Professional Garden Saw (Folding Saw)",
          "Yorker",
          "60 Pcs"
        ]
      ]
    },
    "description": "Genuine Professional GARDEN SAW from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-garden-saw/"
  },
  {
    "id": 7675,
    "name": "Yorker Irani Cutter",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "tin-snip"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7675.png",
    "rating": 4.9,
    "reviews": 139,
    "badge": "Hand Tools",
    "quickSpecs": [
      "10 inch",
      "Code: 9337"
    ],
    "specs": {
      "Product Name": "Yorker Irani Cutter",
      "Size": "10 inch",
      "Brand": "Yorker",
      "Model": "9337"
    },
    "specTable": {
      "headers": [
        "Product Name",
        "Size",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "Yorker Irani Cutter",
          "10 inch",
          "Yorker",
          "9337"
        ]
      ]
    },
    "description": "Genuine Yorker Irani Cutter from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-irani-cutter/"
  },
  {
    "id": 7670,
    "name": "Hammer",
    "brand": "Yorker",
    "series": "Hammer",
    "category": "handtools",
    "categorySlugs": [
      "hammer",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7670.png",
    "rating": 4.8,
    "reviews": 134,
    "badge": "Hammer",
    "quickSpecs": [
      "Hammer",
      "450 GM",
      "16 OZ Claw Yello…",
      "4 Variants"
    ],
    "specs": {
      "Product Type": "Hammer",
      "Weight": "450 GM",
      "Variant": "16 OZ Claw Yellow Black",
      "Brand": "Yorker",
      "Model": "9331",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Type",
        "Weight",
        "Variant",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "Hammer",
          "450 GM",
          "16 OZ Claw Yellow Black",
          "Yorker",
          "9331"
        ],
        [
          "Hammer",
          "250 GM",
          "8 OZ Claw Yellow Black",
          "Yorker",
          "9331"
        ],
        [
          "Hammer",
          "250 GM",
          "Stubby Yellow Black",
          "Yorker",
          "9331"
        ],
        [
          "Hammer",
          "200 GM",
          "Machinist Yellow Black",
          "Yorker",
          "9331"
        ]
      ]
    },
    "description": "Genuine Hammer from Yorker Tools Centre (Hammer). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hammer/"
  },
  {
    "id": 7665,
    "name": "Wooden Handle Hammer",
    "brand": "Yorker",
    "series": "Hammer",
    "category": "handtools",
    "categorySlugs": [
      "hammer",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7665.png",
    "rating": 4.7,
    "reviews": 129,
    "badge": "Hammer",
    "quickSpecs": [
      "200 gm",
      "Pack: 160 Pcs",
      "Code: 9332",
      "3 Variants"
    ],
    "specs": {
      "Weight": "200 gm",
      "Packing": "160 Pcs",
      "Brand": "Yorker",
      "Model": "9332",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Weight",
        "Packing",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "200 gm",
          "160 Pcs",
          "Yorker",
          "9332"
        ],
        [
          "300 gm",
          "120 Pcs",
          "Yorker",
          "9332"
        ],
        [
          "500 gm",
          "80 Pcs",
          "Yorker",
          "9332"
        ]
      ]
    },
    "description": "Genuine Wooden Handle Hammer from Yorker Tools Centre (Hammer). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/wooden-handle-hammer/"
  },
  {
    "id": 7663,
    "name": "Yorker Fischer Gun",
    "brand": "Yorker",
    "series": "Fischer Gun",
    "category": "handtools",
    "categorySlugs": [
      "fischer-gun",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7663.png",
    "rating": 4.9,
    "reviews": 127,
    "badge": "Fischer Gun",
    "quickSpecs": [
      "Fischer Caulking…",
      "Pack: 24 Pcs",
      "Code: 9323"
    ],
    "specs": {
      "Variant": "Fischer Caulking Gun",
      "Packing": "24 Pcs",
      "Brand": "Yorker",
      "Model": "9323"
    },
    "specTable": {
      "headers": [
        "Variant",
        "Packing",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "Fischer Caulking Gun",
          "24 Pcs",
          "Yorker",
          "9323"
        ]
      ]
    },
    "description": "Genuine Yorker Fischer Gun from Yorker Tools Centre (Fischer Gun). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-fischer-gun/"
  },
  {
    "id": 7660,
    "name": "Yorker Grease Gun",
    "brand": "Yorker",
    "series": "Grease Gun",
    "category": "handtools",
    "categorySlugs": [
      "grease-gun",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7660.png",
    "rating": 4.6,
    "reviews": 124,
    "badge": "Grease Gun",
    "quickSpecs": [
      "Lever Grease Gun",
      "Code: 9322"
    ],
    "specs": {
      "Variant": "Lever Grease Gun",
      "Brand": "Yorker",
      "Model": "9322"
    },
    "specTable": {
      "headers": [
        "Variant",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "Lever Grease Gun",
          "Yorker",
          "9322"
        ]
      ]
    },
    "description": "Genuine Yorker Grease Gun from Yorker Tools Centre (Grease Gun). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-grease-gun/"
  },
  {
    "id": 7655,
    "name": "PVC Hammer",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "pvc-hammer"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7655.png",
    "rating": 4.9,
    "reviews": 119,
    "badge": "Hand Tools",
    "quickSpecs": [
      "320 gm",
      "Pack: 80 Pcs",
      "Code: 9330",
      "4 Variants"
    ],
    "specs": {
      "Weight": "320 gm",
      "Packing": "80 Pcs",
      "Brand": "Yorker",
      "Model": "9330",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Weight",
        "Packing",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "320 gm",
          "80 Pcs",
          "Yorker",
          "9330"
        ],
        [
          "380 gm",
          "70 Pcs",
          "Yorker",
          "9330"
        ],
        [
          "480 gm",
          "60 Pcs",
          "Yorker",
          "9330"
        ],
        [
          "610 gm",
          "50 Pcs",
          "Yorker",
          "9330"
        ]
      ]
    },
    "description": "Yorker Tools Centre is a trusted name when it comes to choosing a reliable PVC Hammer Manufacturer in Delhi. Known for delivering high-quality tools, we specialize in manufacturing PVC hammers that are durable, efficient, and suitable for a wide range of industrial and domestic applications. Our commitment to precision and performance has made us a...",
    "permalink": "https://yorkertoolscentre.com/product/pvc-hammer/"
  },
  {
    "id": 7651,
    "name": "Yorker Glue Gun",
    "brand": "Yorker",
    "series": "Glue Gun",
    "category": "handtools",
    "categorySlugs": [
      "glue-gun",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7651.png",
    "rating": 4.9,
    "reviews": 115,
    "badge": "Glue Gun",
    "quickSpecs": [
      "9”",
      "Dual Purpose Gun",
      "Pack: 40 Pcs"
    ],
    "specs": {
      "Size": "9”",
      "Variant": "Dual Purpose Gun",
      "Packing": "40 Pcs",
      "Brand": "Yorker",
      "Model": "9329"
    },
    "specTable": {
      "headers": [
        "Size",
        "Variant",
        "Packing",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "9”",
          "Dual Purpose Gun",
          "40 Pcs",
          "Yorker",
          "9329"
        ]
      ]
    },
    "description": "Genuine Yorker Glue Gun from Yorker Tools Centre (Glue Gun). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-glue-gun/"
  },
  {
    "id": 7649,
    "name": "Yorker Pvc Caulking Gun",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "silicon-gun"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7649.png",
    "rating": 4.7,
    "reviews": 113,
    "badge": "Hand Tools",
    "quickSpecs": [
      "PVC Eco Gun",
      "Pack: 50 Pcs",
      "2 Variants"
    ],
    "specs": {
      "Variant": "PVC Eco Gun",
      "Packing": "50 Pcs",
      "Brand": "Yorker",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Variant",
        "Packing",
        "Brand"
      ],
      "rows": [
        [
          "PVC Eco Gun",
          "50 Pcs",
          "Yorker"
        ],
        [
          "PVC Yorker Gun",
          "48 Pcs",
          "Yorker"
        ]
      ]
    },
    "description": "Genuine Yorker Pvc Caulking Gun from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pvc-caulking-gun/"
  },
  {
    "id": 7645,
    "name": "Silicon Gun",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "silicon-gun"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7645.png",
    "rating": 4.7,
    "reviews": 109,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Eco Series",
      "Medium",
      "Pack: 36 Pcs",
      "4 Variants"
    ],
    "specs": {
      "Type / Series": "Eco Series",
      "Category": "Medium",
      "Packing": "36 Pcs",
      "Model": "9324",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Type / Series",
        "Category",
        "Packing",
        "Model"
      ],
      "rows": [
        [
          "Eco Series",
          "Medium",
          "36 Pcs",
          "9324"
        ],
        [
          "Yorker Series",
          "Heavy",
          "36 Pcs",
          "9325"
        ],
        [
          "Yorker Gold (Without Box)",
          "Heavy",
          "32 Pcs",
          "9326"
        ],
        [
          "Premium Series",
          "Heavy",
          "32 Pcs",
          "9327"
        ]
      ]
    },
    "description": "Yorker Tools Centre is a well-known name when it comes to choosing a reliable Silicon Gun Manufacturer in Delhi. With years of expertise in the tools industry, we provide high-performance silicon guns that are widely used in construction, sealing, glazing, and repair applications. Our commitment to quality and precision makes us a preferred Silicon Gun...",
    "permalink": "https://yorkertoolscentre.com/product/silicon-gun/"
  },
  {
    "id": 7638,
    "name": "Tin Snip",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "tin-snip"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7638.png",
    "rating": 4.8,
    "reviews": 102,
    "badge": "Hand Tools",
    "quickSpecs": [
      "10”",
      "Yorker Eco",
      "CRV",
      "3 Variants"
    ],
    "specs": {
      "Size": "10”",
      "Variant": "Yorker Eco",
      "Material": "CRV",
      "Packing": "60 Pcs",
      "Model": "9334",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size",
        "Variant",
        "Material",
        "Packing",
        "Model"
      ],
      "rows": [
        [
          "10”",
          "Yorker Eco",
          "CRV",
          "60 Pcs",
          "9334"
        ],
        [
          "10”",
          "Yorker Gold",
          "CRV",
          "60 Pcs",
          "9335"
        ],
        [
          "10”",
          "Yorker Professional",
          "CRV",
          "60 Pcs",
          "9336"
        ]
      ]
    },
    "description": "Genuine Tin Snip from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/7638/"
  },
  {
    "id": 7635,
    "name": "PRO Combination Plier (Multicolour)",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "plier"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7635.png",
    "rating": 4.9,
    "reviews": 99,
    "badge": "Hand Tools",
    "quickSpecs": [
      "8”",
      "Multicolor",
      "Pack: 180 Pcs"
    ],
    "specs": {
      "Size": "8”",
      "Color": "Multicolor",
      "Packing": "180 Pcs",
      "Brand": "Yorker",
      "Model": "9340"
    },
    "specTable": {
      "headers": [
        "Size",
        "Color",
        "Packing",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "8”",
          "Multicolor",
          "180 Pcs",
          "Yorker",
          "9340"
        ]
      ]
    },
    "description": "Genuine PRO Combination Plier (Multicolour) from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-combination-plier-multicolour/"
  },
  {
    "id": 7632,
    "name": "Combination Plier Yorker",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "plier"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7632.jpg",
    "rating": 4.6,
    "reviews": 96,
    "badge": "Hand Tools",
    "quickSpecs": [
      "8”",
      "Standard",
      "144 Pcs",
      "2 Variants"
    ],
    "specs": {
      "Size": "8”",
      "Variant": "Standard",
      "Packing Options": "144 Pcs",
      "Brand": "Yorker",
      "Model": "9339",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size",
        "Variant",
        "Packing Options",
        "Brand",
        "Model"
      ],
      "rows": [
        [
          "8”",
          "Standard",
          "144 Pcs",
          "Yorker",
          "9339"
        ],
        [
          "8”",
          "Gold",
          "150 Pcs",
          "Yorker",
          "9339"
        ]
      ]
    },
    "description": "Genuine Combination Plier Yorker from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/combination-plier-yorker/"
  },
  {
    "id": 7631,
    "name": "Hammering Screwdriver",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7631.jpg",
    "rating": 4.9,
    "reviews": 95,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9303",
      "8mm x 8”",
      "Red",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9303",
      "Product Name": "Hammering Tool",
      "Brand": "Yorker",
      "Size / Type": "8mm x 8”",
      "Color": "Red",
      "Quantity": "120 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Color",
        "Quantity"
      ],
      "rows": [
        [
          "9303",
          "Hammering Tool",
          "Yorker",
          "8mm x 8”",
          "Red",
          "120 Pcs."
        ],
        [
          "9303",
          "Hammering Tool",
          "Yorker",
          "8mm x 10”",
          "Red",
          "120 Pcs."
        ],
        [
          "9303",
          "Hammering Tool",
          "Yorker",
          "8mm x 12”",
          "Red",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Hammering Screwdriver from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hammering-screwdriver/"
  },
  {
    "id": 7626,
    "name": "Yorker Screw Driver Tester",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7626.png",
    "rating": 4.8,
    "reviews": 90,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9309",
      "Pack: 400 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9309",
      "Product Name": "Tester",
      "Brand": "Yorker",
      "Quantity": "400 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Quantity"
      ],
      "rows": [
        [
          "9309",
          "Tester",
          "Yorker",
          "400 Pcs."
        ],
        [
          "9309",
          "Tester Kit",
          "Yorker",
          "240 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Screw Driver Tester from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-screw-driver-tester/"
  },
  {
    "id": 7623,
    "name": "Yorker Pro Yellow Black (2 In 1)",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7623.png",
    "rating": 4.9,
    "reviews": 87,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9308",
      "6mm x 4” (2 in 1)",
      "Pack: 240 Pcs.",
      "5 Variants"
    ],
    "specs": {
      "Product Code": "9308",
      "Product Name": "Pro Yellow Black (2 in 1)",
      "Brand": "Yorker",
      "Size / Type": "6mm x 4” (2 in 1)",
      "Quantity": "240 Pcs.",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Quantity"
      ],
      "rows": [
        [
          "9308",
          "Pro Yellow Black (2 in 1)",
          "Yorker",
          "6mm x 4” (2 in 1)",
          "240 Pcs."
        ],
        [
          "9308",
          "Pro Yellow Black (2 in 1)",
          "Yorker",
          "6mm x 6” (2 in 1)",
          "240 Pcs."
        ],
        [
          "9308",
          "Pro Yellow Black (2 in 1)",
          "Yorker",
          "6mm x 8” (2 in 1)",
          "120 Pcs."
        ],
        [
          "9308",
          "Pro Yellow Black (2 in 1)",
          "Yorker",
          "6mm x 10” (2 in 1)",
          "120 Pcs."
        ],
        [
          "9308",
          "Pro Yellow Black (2 in 1)",
          "Yorker",
          "6mm x 12” (2 in 1)",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Pro Yellow Black (2 In 1) from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-yellow-black-2-in-1/"
  },
  {
    "id": 7619,
    "name": "Yorker Stubby driver",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7619.png",
    "rating": 4.9,
    "reviews": 83,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9305",
      "75mm, 3” (2 in 1)",
      "Pack: 240 Pcs."
    ],
    "specs": {
      "Product Code": "9305",
      "Product Name": "Screwdriver",
      "Brand": "Yorker",
      "Size / Type": "75mm, 3” (2 in 1)",
      "Quantity": "240 Pcs."
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Quantity"
      ],
      "rows": [
        [
          "9305",
          "Screwdriver",
          "Yorker",
          "75mm, 3” (2 in 1)",
          "240 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Stubby driver from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-stubby-driver/"
  },
  {
    "id": 7616,
    "name": "Screw Driver yorker T-Type 104",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7616.jpg",
    "rating": 4.6,
    "reviews": 80,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9304",
      "4” (T-Type)",
      "Pack: 120 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Product Code": "9304",
      "Product Name": "T-Type Tool",
      "Brand": "Yorker",
      "Size / Type": "4” (T-Type)",
      "Quantity": "120 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Quantity"
      ],
      "rows": [
        [
          "9304",
          "T-Type Tool",
          "Yorker",
          "4” (T-Type)",
          "120 Pcs."
        ],
        [
          "9304",
          "T-Type Tool",
          "Yorker",
          "6” (T-Type)",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Screw Driver yorker T-Type 104 from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-yorker-t-type-104/"
  },
  {
    "id": 7614,
    "name": "Screw Driver Green (2 in 1 )",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7614.png",
    "rating": 4.8,
    "reviews": 78,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9307",
      "6mm x 4” (2 in 1)",
      "Pack: 240 Pcs.",
      "4 Variants"
    ],
    "specs": {
      "Product Code": "9307",
      "Product Name": "2 in 1 Tool",
      "Brand": "Yorker",
      "Size / Type": "6mm x 4” (2 in 1)",
      "Quantity": "240 Pcs.",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Quantity"
      ],
      "rows": [
        [
          "9307",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 4” (2 in 1)",
          "240 Pcs."
        ],
        [
          "9307",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 6” (2 in 1)",
          "240 Pcs."
        ],
        [
          "9307",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 8” (2 in 1)",
          "120 Pcs."
        ],
        [
          "9307",
          "2 in 1 Tool",
          "Yorker",
          "8mm x 10” (2 in 1)",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Screw Driver Green (2 in 1 ) from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-green-2-in-1/"
  },
  {
    "id": 7611,
    "name": "Screw Driver Set",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7611.png",
    "rating": 4.9,
    "reviews": 75,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9306",
      "6” (2×1) ADJ (88…",
      "Pack: 120 Pcs."
    ],
    "specs": {
      "Product Code": "9306",
      "Product Name": "2 in 1 Tool",
      "Brand": "Yorker",
      "Size / Type": "6” (2×1) ADJ (886 Series)",
      "Quantity": "120 Pcs."
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Quantity"
      ],
      "rows": [
        [
          "9306",
          "2 in 1 Tool",
          "Yorker",
          "6” (2×1) ADJ (886 Series)",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Screw Driver Set from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-set/"
  },
  {
    "id": 7609,
    "name": "Screw Driver Yorker 101",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7609.png",
    "rating": 4.7,
    "reviews": 73,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9302",
      "6mm x 4”",
      "Pack: 240 Pcs.",
      "4 Variants"
    ],
    "specs": {
      "Product Code": "9302",
      "Product Name": "2 in 1 Tool",
      "Brand": "Yorker",
      "Size / Type": "6mm x 4”",
      "Quantity": "240 Pcs.",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Quantity"
      ],
      "rows": [
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 4”",
          "240 Pcs."
        ],
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 6”",
          "240 Pcs."
        ],
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 8”",
          "120 Pcs."
        ],
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 10”",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Screw Driver Yorker 101 from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-yorker-101/"
  },
  {
    "id": 7606,
    "name": "Screw Driver Yorker 103",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7606.jpg",
    "rating": 4.8,
    "reviews": 70,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9302",
      "6mm x 4”",
      "Pack: 240 Pcs.",
      "4 Variants"
    ],
    "specs": {
      "Product Code": "9302",
      "Product Name": "2 in 1 Tool",
      "Brand": "Yorker",
      "Size / Type": "6mm x 4”",
      "Quantity": "240 Pcs.",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Quantity"
      ],
      "rows": [
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 4”",
          "240 Pcs."
        ],
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 6”",
          "240 Pcs."
        ],
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 8”",
          "120 Pcs."
        ],
        [
          "9302",
          "2 in 1 Tool",
          "Yorker",
          "6mm x 10”",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Screw Driver Yorker 103 from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-yorker-103/"
  },
  {
    "id": 7603,
    "name": "Screw Driver yorker 102",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "screw-driver"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7603.png",
    "rating": 4.9,
    "reviews": 67,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9301",
      "M-6100",
      "Pack: 240 Pcs.",
      "5 Variants"
    ],
    "specs": {
      "Product Code": "9301",
      "Product Name": "Screw Driver",
      "Brand": "Yorker",
      "Size / Model": "M-6100",
      "Quantity": "240 Pcs.",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size / Model",
        "Quantity"
      ],
      "rows": [
        [
          "9301",
          "Screw Driver",
          "Yorker",
          "M-6100",
          "240 Pcs."
        ],
        [
          "9301",
          "Screw Driver",
          "Yorker",
          "M-6150",
          "240 Pcs."
        ],
        [
          "9301",
          "Screw Driver",
          "Yorker",
          "M-6200",
          "120 Pcs."
        ],
        [
          "9301",
          "Screw Driver",
          "Yorker",
          "M-6250",
          "120 Pcs."
        ],
        [
          "9301",
          "Screw Driver",
          "Yorker",
          "M-6300",
          "120 Pcs."
        ]
      ]
    },
    "description": "Genuine Screw Driver yorker 102 from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-yorker-102/"
  },
  {
    "id": 7599,
    "name": "SL Carborandum",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "abrasives",
    "categorySlugs": [
      "hand-tools",
      "polishing-stone"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7599.jpg",
    "rating": 4.9,
    "reviews": 63,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9313",
      "6”, Shaping Stone"
    ],
    "specs": {
      "Product Code": "9313",
      "Product Name": "SL Carborandum",
      "Brand": "Yorker",
      "Specification / Details": "6”, Shaping Stone"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Specification / Details"
      ],
      "rows": [
        [
          "9313",
          "SL Carborandum",
          "Yorker",
          "6”, Shaping Stone"
        ]
      ]
    },
    "description": "Genuine SL Carborandum from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/sl-carborandum/"
  },
  {
    "id": 7597,
    "name": "Teflon Tape",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "accessories",
    "categorySlugs": [
      "hand-tools",
      "teflon-tape"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7597.jpg",
    "rating": 4.7,
    "reviews": 61,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9319",
      "Teflon Tape 10 m…",
      "Pack: 2000 Pcs."
    ],
    "specs": {
      "Product Code": "9319",
      "Product Name": "Teflon Tape",
      "Brand": "Yorker",
      "Specification": "Teflon Tape 10 mtr.",
      "Quantity": "2000 Pcs."
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Specification",
        "Quantity"
      ],
      "rows": [
        [
          "9319",
          "Teflon Tape",
          "Yorker",
          "Teflon Tape 10 mtr.",
          "2000 Pcs."
        ]
      ]
    },
    "description": "Genuine Teflon Tape from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/teflon-tape-2/"
  },
  {
    "id": 7592,
    "name": "Yorker Suction Cup",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "suction-cup"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7592.png",
    "rating": 4.6,
    "reviews": 56,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9321",
      "Code: GSL 1",
      "Pack: 36 Pcs.",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9321",
      "Product Name": "Suction Cup",
      "Brand": "Yorker",
      "Model": "GSL 1",
      "Quantity": "36 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Model",
        "Quantity"
      ],
      "rows": [
        [
          "9321",
          "Suction Cup",
          "Yorker",
          "GSL 1",
          "36 Pcs."
        ],
        [
          "9321",
          "Suction Cup",
          "Yorker",
          "GSL 2",
          "24 Pcs."
        ],
        [
          "9321",
          "Suction Cup",
          "Yorker",
          "GSL 3",
          "16 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Suction Cup from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-suction-cup/"
  },
  {
    "id": 7588,
    "name": "Yorker Teflon Tape",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "accessories",
    "categorySlugs": [
      "hand-tools",
      "teflon-tape"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7588.png",
    "rating": 4.6,
    "reviews": 52,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9320",
      "Teflon Tape 10 m…",
      "Pack: 1000 Pcs."
    ],
    "specs": {
      "Product Code": "9320",
      "Product Name": "Teflon Tape",
      "Brand": "Yorker",
      "Specification": "Teflon Tape 10 mtr.",
      "Quantity": "1000 Pcs."
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Specification",
        "Quantity"
      ],
      "rows": [
        [
          "9320",
          "Teflon Tape",
          "Yorker",
          "Teflon Tape 10 mtr.",
          "1000 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Teflon Tape from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/teflon-tape/"
  },
  {
    "id": 7584,
    "name": "Tile Cutter",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "tile-cutter"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7584.png",
    "rating": 4.6,
    "reviews": 48,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9316",
      "Single Pcs. Pack…",
      "Pack: 400 Pcs.",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9316",
      "Product Name": "Tile Cutter",
      "Brand": "Yorker",
      "Packing / Details": "Single Pcs. Packing",
      "Quantity": "400 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Packing / Details",
        "Quantity"
      ],
      "rows": [
        [
          "9316",
          "Tile Cutter",
          "Yorker",
          "Single Pcs. Packing",
          "400 Pcs."
        ],
        [
          "9317",
          "Iron Mouth with 5 Pin Extra",
          "Yorker",
          "Single Pcs. Packing",
          "400 Pcs."
        ],
        [
          "9318",
          "Iron Mouth with 5 Pin Extra",
          "Yorker",
          "Single Pcs. Packing",
          "600 Pcs."
        ]
      ]
    },
    "description": "Genuine Tile Cutter from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/tile-cutter/"
  },
  {
    "id": 7580,
    "name": "Diamond Polish Stone",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "abrasives",
    "categorySlugs": [
      "hand-tools",
      "polishing-stone"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7580.jpg",
    "rating": 4.6,
    "reviews": 44,
    "badge": "Hand Tools",
    "quickSpecs": [
      "Code: 9315",
      "6”",
      "Silver / Yellow"
    ],
    "specs": {
      "Product Code": "9315",
      "Product Name": "Diamond Polish Stone",
      "Brand": "Yorker",
      "Size": "6”",
      "Color": "Silver / Yellow"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Product Name",
        "Brand",
        "Size",
        "Color"
      ],
      "rows": [
        [
          "9315",
          "Diamond Polish Stone",
          "Yorker",
          "6”",
          "Silver / Yellow"
        ]
      ]
    },
    "description": "Genuine Diamond Polish Stone from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/diamond-polish-stone/"
  },
  {
    "id": 7576,
    "name": "Combination Stone",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "abrasives",
    "categorySlugs": [
      "hand-tools",
      "polishing-stone"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7576.jpg",
    "rating": 4.6,
    "reviews": 40,
    "badge": "Hand Tools",
    "quickSpecs": [
      "6”",
      "Black",
      "Pack: 60 pcs"
    ],
    "specs": {
      "Brand": "Yorker",
      "Size / Type": "6”",
      "Color": "Black",
      "Quantity": "60 pcs"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Size / Type",
        "Color",
        "Quantity"
      ],
      "rows": [
        [
          "Yorker",
          "6”",
          "Black",
          "60 pcs"
        ]
      ]
    },
    "description": "Genuine Combination Stone from Yorker Tools Centre (Hand Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/combination-stone/"
  },
  {
    "id": 7570,
    "name": "All Hard Hacksaw Blade",
    "brand": "Yorker",
    "series": "Hacksaw Blade",
    "category": "handtools",
    "categorySlugs": [
      "hacksaw-blade",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7570.png",
    "rating": 4.8,
    "reviews": 34,
    "badge": "Hacksaw Blade",
    "quickSpecs": [
      "1” Double",
      "Multiple",
      "Available",
      "2 Variants"
    ],
    "specs": {
      "Brand": "Yorker",
      "Size / Type": "1” Double",
      "Color": "Multiple",
      "Availability": "Available",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Size / Type",
        "Color",
        "Availability"
      ],
      "rows": [
        [
          "Yorker",
          "1” Double",
          "Multiple",
          "Available"
        ],
        [
          "Yorker",
          "1/2” Single",
          "Multiple",
          "Available"
        ]
      ]
    },
    "description": "Genuine All Hard Hacksaw Blade from Yorker Tools Centre (Hacksaw Blade). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/all-hard-hacksaw-blade/"
  },
  {
    "id": 7566,
    "name": "Hacksaw Blade Flexible",
    "brand": "Yorker",
    "series": "Hacksaw Blade",
    "category": "handtools",
    "categorySlugs": [
      "hacksaw-blade",
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7566.png",
    "rating": 4.8,
    "reviews": 30,
    "badge": "Hacksaw Blade",
    "quickSpecs": [
      "Code: 9311",
      "1/2” Single",
      "Not In Stock",
      "3 Variants"
    ],
    "specs": {
      "Product Code": "9311",
      "Brand": "Yorker",
      "Size / Type": "1/2” Single",
      "Availability": "Not In Stock",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Code",
        "Brand",
        "Size / Type",
        "Availability"
      ],
      "rows": [
        [
          "9311",
          "Yorker",
          "1/2” Single",
          "Not In Stock"
        ],
        [
          "9311",
          "Yorker",
          "1” Double",
          "Available"
        ],
        [
          "9311",
          "Yorker",
          "Double (Iron & Wood)",
          "Available"
        ]
      ]
    },
    "description": "Genuine Hacksaw Blade Flexible from Yorker Tools Centre (Hacksaw Blade). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hacksaw-blade-flexible/"
  },
  {
    "id": 7372,
    "name": "PVC Pad for Valcro Sandpaper",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "polishing-pad"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7372.jpg",
    "rating": 4.6,
    "reviews": 196,
    "badge": "Abrasives",
    "quickSpecs": [
      "Eco M-10",
      "Pack: 200 Pcs.",
      "6 Variants"
    ],
    "specs": {
      "Model / Variant": "Eco M-10",
      "Quantity": "200 Pcs.",
      "Brand": "Yorker",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model / Variant",
        "Quantity",
        "Brand"
      ],
      "rows": [
        [
          "Eco M-10",
          "200 Pcs.",
          "Yorker"
        ],
        [
          "Eco M-14",
          "200 Pcs.",
          "Yorker"
        ],
        [
          "Yorker M-10 (Thin Pad)",
          "200 Pcs.",
          "Yorker"
        ],
        [
          "Yorker M-14 (Thin Pad)",
          "200 Pcs.",
          "Yorker"
        ],
        [
          "Professional M-10",
          "200 Pcs.",
          "Yorker"
        ],
        [
          "Professional M-14",
          "200 Pcs.",
          "Yorker"
        ]
      ]
    },
    "description": "Genuine PVC Pad for Valcro Sandpaper from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pvc-pad-for-valcro-sandpaper/"
  },
  {
    "id": 7369,
    "name": "Stone Polishing Non Woven Wheel",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "polishing-pad"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7369.jpg",
    "rating": 4.7,
    "reviews": 193,
    "badge": "Abrasives",
    "quickSpecs": [
      "120",
      "Green",
      "Pack: 400 Pcs.",
      "3 Variants"
    ],
    "specs": {
      "Grit Level": "120",
      "Color": "Green",
      "Quantity": "400 Pcs.",
      "Brand": "Yorker",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit Level",
        "Color",
        "Quantity",
        "Brand"
      ],
      "rows": [
        [
          "120",
          "Green",
          "400 Pcs.",
          "Yorker"
        ],
        [
          "220",
          "Green",
          "400 Pcs.",
          "Yorker"
        ],
        [
          "320",
          "Green",
          "400 Pcs.",
          "Yorker"
        ]
      ]
    },
    "description": "Genuine Stone Polishing Non Woven Wheel from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/stone-polishing-non-woven-wheel/"
  },
  {
    "id": 7367,
    "name": "Non Wooven Wheel",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "polishing-pad"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7367.jpg",
    "rating": 4.9,
    "reviews": 191,
    "badge": "Abrasives",
    "quickSpecs": [
      "4 × 9 P",
      "Non Woven Wheel",
      "Pack: 400 Pcs."
    ],
    "specs": {
      "Size": "4 × 9 P",
      "Specification": "Non Woven Wheel",
      "Quantity": "400 Pcs.",
      "Brand": "Yoker"
    },
    "specTable": {
      "headers": [
        "Size",
        "Specification",
        "Quantity",
        "Brand"
      ],
      "rows": [
        [
          "4 × 9 P",
          "Non Woven Wheel",
          "400 Pcs.",
          "Yoker"
        ]
      ]
    },
    "description": "Genuine Non Wooven Wheel from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/non-wooven-wheel/"
  },
  {
    "id": 7363,
    "name": "Diamond Polishing Pad",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "polishing-pad"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7363.jpg",
    "rating": 4.9,
    "reviews": 187,
    "badge": "Abrasives",
    "quickSpecs": [
      "4”",
      "Grit 0",
      "Pack: 200 Pcs.",
      "7 Variants"
    ],
    "specs": {
      "Size": "4”",
      "Grit Level": "Grit 0",
      "Quantity": "200 Pcs.",
      "Brand": "Yoker",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size",
        "Grit Level",
        "Quantity",
        "Brand"
      ],
      "rows": [
        [
          "4”",
          "Grit 0",
          "200 Pcs.",
          "Yoker"
        ],
        [
          "4”",
          "Grit 1",
          "200 Pcs.",
          "Yoker"
        ],
        [
          "4”",
          "Grit 2",
          "200 Pcs.",
          "Yoker"
        ],
        [
          "4”",
          "Grit 3",
          "200 Pcs.",
          "Yoker"
        ],
        [
          "4”",
          "Grit 4",
          "200 Pcs.",
          "Yoker"
        ],
        [
          "4”",
          "Grit 5",
          "200 Pcs.",
          "Yoker"
        ],
        [
          "4”",
          "Grit 6",
          "200 Pcs.",
          "Yoker"
        ]
      ]
    },
    "description": "Genuine Diamond Polishing Pad from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/diamond-polishing-pad/"
  },
  {
    "id": 7153,
    "name": "Yorker Paint Mixer Rod",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7153.png",
    "rating": 4.7,
    "reviews": 157,
    "badge": "Accessories",
    "quickSpecs": [
      "Code: 8044",
      "Fan Type",
      "Pack: 30 Pcs",
      "3 Variants"
    ],
    "specs": {
      "Model No.": "8044",
      "Product Name": "Yorker Paint Mixer Rod",
      "Type": "Fan Type",
      "Quantity": "30 Pcs",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Product Name",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "8044",
          "Yorker Paint Mixer Rod",
          "Fan Type",
          "30 Pcs"
        ],
        [
          "8044",
          "Yorker Paint Mixer Rod",
          "Spiral Type",
          "20 Pcs"
        ],
        [
          "8044",
          "Yorker Paint Mixer Rod",
          "Spiral SDS Mouth",
          "20 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Paint Mixer Rod from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-paint-mixer-rod/"
  },
  {
    "id": 7151,
    "name": "Core bit Adapter",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7151.png",
    "rating": 4.9,
    "reviews": 155,
    "badge": "Accessories",
    "quickSpecs": [
      "Code: 8043",
      "Core bit Adapter",
      "Pack: 1000 pcs."
    ],
    "specs": {
      "Model No.": "8043",
      "Brand": "Yorker",
      "Product": "Core bit Adapter",
      "Packing": "1000 pcs."
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Brand",
        "Product",
        "Packing"
      ],
      "rows": [
        [
          "8043",
          "Yorker",
          "Core bit Adapter",
          "1000 pcs."
        ]
      ]
    },
    "description": "Genuine Core bit Adapter from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/core-bit-adapter/"
  },
  {
    "id": 7152,
    "name": "Yorker Tct Hole Saw",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7152.png",
    "rating": 4.6,
    "reviews": 156,
    "badge": "Accessories",
    "quickSpecs": [
      "8051",
      "16mm",
      "Pack: 200 Pcs.",
      "15 Variants"
    ],
    "specs": {
      "Item Code": "8051",
      "Product Name": "Yorker TCT Hole Saw",
      "Size": "16mm",
      "Packing": "200 Pcs.",
      "Available Variants": "15 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "8051",
          "Yorker TCT Hole Saw",
          "16mm",
          "200 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "19mm",
          "200 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "20mm",
          "200 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "22mm",
          "200 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "25mm",
          "200 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "32mm",
          "100 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "35mm",
          "100 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "38mm",
          "100 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "40mm",
          "100 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "45mm",
          "100 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "57mm",
          "75 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "60mm",
          "50 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "63mm",
          "50 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "65mm",
          "50 Pcs."
        ],
        [
          "8051",
          "Yorker TCT Hole Saw",
          "75mm",
          "50 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Tct Hole Saw from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-tct-hole-saw/"
  },
  {
    "id": 7150,
    "name": "Yorker Diamond Core Bit",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7150.png",
    "rating": 4.8,
    "reviews": 154,
    "badge": "Accessories",
    "quickSpecs": [
      "8050",
      "6mm",
      "Pack: 200 Pcs.",
      "21 Variants"
    ],
    "specs": {
      "Item Code": "8050",
      "Product Name": "Yorker Diamond Core Bit",
      "Size": "6mm",
      "Packing": "200 Pcs.",
      "Available Variants": "21 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "8050",
          "Yorker Diamond Core Bit",
          "6mm",
          "200 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "6.5mm",
          "200 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "8mm",
          "200 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "8.5mm",
          "200 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "10mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "12mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "14mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "16mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "19mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "20mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "22mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "26mm",
          "120 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "33mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "37mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "40mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "50mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "57mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "60mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "62mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "65mm",
          "50 Pcs."
        ],
        [
          "8050",
          "Yorker Diamond Core Bit",
          "75mm",
          "50 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Diamond Core Bit from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-diamond-core-bit/"
  },
  {
    "id": 7144,
    "name": "Four Slot Auger Bit",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7144.png",
    "rating": 4.6,
    "reviews": 148,
    "badge": "Accessories",
    "quickSpecs": [
      "Code: 8042",
      "12 × 165mm",
      "Pack: 300 Pcs",
      "7 Variants"
    ],
    "specs": {
      "Model No.": "8042",
      "Product Name": "Four Slot Auger Bit",
      "Size": "12 × 165mm",
      "Quantity": "300 Pcs",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Product Name",
        "Size",
        "Quantity"
      ],
      "rows": [
        [
          "8042",
          "Four Slot Auger Bit",
          "12 × 165mm",
          "300 Pcs"
        ],
        [
          "8042",
          "Four Slot Auger Bit",
          "16 × 165mm",
          "300 Pcs"
        ],
        [
          "8042",
          "Four Slot Auger Bit",
          "18 × 165mm",
          "300 Pcs"
        ],
        [
          "8042",
          "Four Slot Auger Bit",
          "20 × 165mm",
          "300 Pcs"
        ],
        [
          "8042",
          "Four Slot Auger Bit",
          "25 × 165mm",
          "300 Pcs"
        ],
        [
          "8042",
          "Four Slot Auger Bit",
          "32 × 165mm",
          "200 Pcs"
        ],
        [
          "8042",
          "Four Slot Auger Bit",
          "38 × 165mm",
          "300 Pcs"
        ]
      ]
    },
    "description": "Genuine Four Slot Auger Bit from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/four-slot-auger-bit/"
  },
  {
    "id": 7149,
    "name": "Pointed Chisel Yorker",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7149.png",
    "rating": 4.7,
    "reviews": 153,
    "badge": "Accessories",
    "quickSpecs": [
      "8028",
      "14×250 Point",
      "Silver",
      "12 Variants"
    ],
    "specs": {
      "Item Code": "8028",
      "Product Name": "Pointed Chisel Yorker",
      "Size / Type": "14×250 Point",
      "Color": "Silver",
      "Packing": "100 Pcs.",
      "Available Variants": "12 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Size / Type",
        "Color",
        "Packing"
      ],
      "rows": [
        [
          "8028",
          "Pointed Chisel Yorker",
          "14×250 Point",
          "Silver",
          "100 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "14×250 Flat",
          "Silver",
          "100 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "17×280 Flat",
          "Silver",
          "50 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "17×280 Point",
          "Silver",
          "50 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "18×450 Point",
          "Silver",
          "25 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "18×450 Flat",
          "Silver",
          "25 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "18x450x75 Flat",
          "Silver",
          "25 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "18x300x75",
          "Silver",
          "50 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "18×400 Point",
          "Silver",
          "50 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "18×600 Point",
          "Silver",
          "50 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "30×400 Point (Actual Size 30×360)",
          "Silver",
          "50 Pcs."
        ],
        [
          "8028",
          "Pointed Chisel Yorker",
          "30×400 Point (Full Size)",
          "Silver",
          "25 Pcs."
        ]
      ]
    },
    "description": "Genuine Pointed Chisel Yorker from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pointed-chisel-yorker/"
  },
  {
    "id": 7148,
    "name": "Concrete Hole Saw",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7148.png",
    "rating": 4.6,
    "reviews": 152,
    "badge": "Accessories",
    "quickSpecs": [
      "8027",
      "50mm",
      "Silver",
      "3 Variants"
    ],
    "specs": {
      "Item Code": "8027",
      "Product Name": "Concrete Hole Saw",
      "Brand": "Yorker",
      "Size": "50mm",
      "Color": "Silver",
      "Packing": "50 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Brand",
        "Size",
        "Color",
        "Packing"
      ],
      "rows": [
        [
          "8027",
          "Concrete Hole Saw",
          "Yorker",
          "50mm",
          "Silver",
          "50 Pcs."
        ],
        [
          "8027",
          "Concrete Hole Saw",
          "Yorker",
          "65mm",
          "Silver",
          "50 Pcs."
        ],
        [
          "8027",
          "Concrete Hole Saw",
          "Yorker",
          "75mm",
          "Silver",
          "40 Pcs."
        ]
      ]
    },
    "description": "Genuine Concrete Hole Saw from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/concrete-hole-saw-2/"
  },
  {
    "id": 7147,
    "name": "Handle for Concrete Hole Saw",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7147.png",
    "rating": 4.9,
    "reviews": 151,
    "badge": "Accessories",
    "quickSpecs": [
      "8026",
      "260mm",
      "Pack: 50 Pcs.",
      "3 Variants"
    ],
    "specs": {
      "Item Code": "8026",
      "Product Name": "Handle for Concrete Hole Saw",
      "Size": "260mm",
      "Packing": "50 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "8026",
          "Handle for Concrete Hole Saw",
          "260mm",
          "50 Pcs."
        ],
        [
          "8026",
          "Handle for Concrete Hole Saw",
          "300mm",
          "25 Pcs."
        ],
        [
          "8026",
          "Handle for Concrete Hole Saw",
          "400mm",
          "25 Pcs."
        ]
      ]
    },
    "description": "Genuine Handle for Concrete Hole Saw from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/handle-for-concrete-hole-saw/"
  },
  {
    "id": 7146,
    "name": "Yorker Pro Saw Chain",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7146.png",
    "rating": 4.8,
    "reviews": 150,
    "badge": "Accessories",
    "quickSpecs": [
      "8025",
      "18″",
      "Pack: 50 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8025",
      "Product Name": "Yorker Pro Saw Chain",
      "Brand": "Yorker Pro",
      "Size": "18″",
      "Packing": "50 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Brand",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "8025",
          "Yorker Pro Saw Chain",
          "Yorker Pro",
          "18″",
          "50 Pcs."
        ],
        [
          "8025",
          "Yorker Pro Saw Chain",
          "Yorker Pro",
          "22″",
          "50 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Pro Saw Chain from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-saw-chain/"
  },
  {
    "id": 7145,
    "name": "Yorker Saw Chain",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7145.png",
    "rating": 4.7,
    "reviews": 149,
    "badge": "Accessories",
    "quickSpecs": [
      "8024",
      "18″",
      "Pack: 50 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8024",
      "Product Name": "Yorker Saw Chain",
      "Brand": "Yorker",
      "Size": "18″",
      "Packing": "50 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Brand",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "8024",
          "Yorker Saw Chain",
          "Yorker",
          "18″",
          "50 Pcs."
        ],
        [
          "8024",
          "Yorker Saw Chain",
          "Yorker",
          "22″",
          "50 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Saw Chain from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-saw-chain/"
  },
  {
    "id": 7143,
    "name": "Zig Saw Blade",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7143.png",
    "rating": 4.9,
    "reviews": 147,
    "badge": "Accessories",
    "quickSpecs": [
      "8023",
      "Code: T-111C",
      "Blue",
      "4 Variants"
    ],
    "specs": {
      "Item Code": "8023",
      "Product Name": "Zig Saw Blade",
      "Model": "T-111C",
      "Color": "Blue",
      "Packing": "600 Pkt.",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Model",
        "Color",
        "Packing"
      ],
      "rows": [
        [
          "8023",
          "Zig Saw Blade",
          "T-111C",
          "Blue",
          "600 Pkt."
        ],
        [
          "8023",
          "Zig Saw Blade",
          "T-144D",
          "Blue",
          "600 Pkt."
        ],
        [
          "8023",
          "Zig Saw Blade",
          "T-144D Point",
          "Blue",
          "600 Pkt."
        ],
        [
          "8023",
          "Zig Saw Blade",
          "T-244D",
          "Blue",
          "600 Pkt."
        ]
      ]
    },
    "description": "Genuine Zig Saw Blade from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/zig-saw-blade/"
  },
  {
    "id": 7142,
    "name": "Pro Carbide Glass Drill",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7142.png",
    "rating": 4.8,
    "reviews": 146,
    "badge": "Accessories",
    "quickSpecs": [
      "Item Code",
      "8022",
      "5 Variants"
    ],
    "specs": {
      "Field": "Item Code",
      "Details": "8022",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Field",
        "Details"
      ],
      "rows": [
        [
          "Item Code",
          "8022"
        ],
        [
          "Product Name",
          "Pro Carbide Glass Drill"
        ],
        [
          "Size",
          "6mm"
        ],
        [
          "Color",
          "Blue"
        ],
        [
          "Packing",
          "1000 Pcs."
        ]
      ]
    },
    "description": "Genuine Pro Carbide Glass Drill from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-carbide-glass-drill/"
  },
  {
    "id": 7141,
    "name": "Carbide Glass Drill",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7141.png",
    "rating": 4.7,
    "reviews": 145,
    "badge": "Accessories",
    "quickSpecs": [
      "8021",
      "Stubby",
      "6mm",
      "4 Variants"
    ],
    "specs": {
      "Item Code": "8021",
      "Product Name": "Carbide Glass Drill",
      "Type": "Stubby",
      "Size": "6mm",
      "Color": "Yellow",
      "Packing": "2000 Pcs.",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Type",
        "Size",
        "Color",
        "Packing"
      ],
      "rows": [
        [
          "8021",
          "Carbide Glass Drill",
          "Stubby",
          "6mm",
          "Yellow",
          "2000 Pcs."
        ],
        [
          "8021",
          "Carbide Glass Drill",
          "Stubby",
          "6mm",
          "Yellow",
          "1000 Pcs."
        ],
        [
          "8021",
          "Carbide Glass Drill",
          "Stubby",
          "8mm",
          "Yellow",
          "700 Pcs."
        ],
        [
          "8021",
          "Carbide Glass Drill",
          "Stubby",
          "10mm",
          "Yellow",
          "500 Pcs."
        ]
      ]
    },
    "description": "Genuine Carbide Glass Drill from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/carbide-glass-drill/"
  },
  {
    "id": 7140,
    "name": "901 Screw Driver Bits Taiwan 52 Material",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7140.png",
    "rating": 4.6,
    "reviews": 144,
    "badge": "Accessories",
    "quickSpecs": [
      "Item Code",
      "8020",
      "6 Variants"
    ],
    "specs": {
      "Field": "Item Code",
      "Details": "8020",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Field",
        "Details"
      ],
      "rows": [
        [
          "Item Code",
          "8020"
        ],
        [
          "Product Name",
          "901 Screw Driver Bits Taiwan 52 Material"
        ],
        [
          "Brand",
          "Yorker Prof."
        ],
        [
          "Size / Type",
          "65mm (+)"
        ],
        [
          "Color",
          "Black"
        ],
        [
          "Packing",
          "1800 Pcs."
        ]
      ]
    },
    "description": "Genuine 901 Screw Driver Bits Taiwan 52 Material from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/901-screw-driver-bits-taiwan-52-material/"
  },
  {
    "id": 7139,
    "name": "Ph2 Bit With Positioner",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7139.png",
    "rating": 4.9,
    "reviews": 143,
    "badge": "Accessories",
    "quickSpecs": [
      "8019",
      "65mm (+)",
      "Pack: 800 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8019",
      "Product Name": "PH2 Bit with Positioner",
      "Brand": "Yorker Prof.",
      "Size / Type": "65mm (+)",
      "Packing": "800 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Packing"
      ],
      "rows": [
        [
          "8019",
          "PH2 Bit with Positioner",
          "Yorker Prof.",
          "65mm (+)",
          "800 Pcs."
        ],
        [
          "8019",
          "PH2 Bit with Positioner",
          "Yorker Gold",
          "65mm (+)",
          "1000 Pcs."
        ]
      ]
    },
    "description": "Genuine Ph2 Bit With Positioner from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/ph2-bit-with-positioner/"
  },
  {
    "id": 7137,
    "name": "Ph2 Bit (Power Bits) Taiwan 52 Material",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7137.png",
    "rating": 4.7,
    "reviews": 141,
    "badge": "Accessories",
    "quickSpecs": [
      "8018",
      "50mm (++)",
      "Pack: 1200 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8018",
      "Product Name": "PH2 Bit (Power Bits) Taiwan 52 Material",
      "Brand": "Yorker Prof.",
      "Size / Type": "50mm (++)",
      "Packing": "1200 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Packing"
      ],
      "rows": [
        [
          "8018",
          "PH2 Bit (Power Bits) Taiwan 52 Material",
          "Yorker Prof.",
          "50mm (++)",
          "1200 Pcs."
        ],
        [
          "8018",
          "PH2 Bit (Power Bits) Taiwan 52 Material",
          "Yorker Prof.",
          "65mm (+-), (++)",
          "1200 Pcs."
        ]
      ]
    },
    "description": "Genuine Ph2 Bit (Power Bits) Taiwan 52 Material from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/ph2-bit-power-bits-taiwan-52-material/"
  },
  {
    "id": 7136,
    "name": "Ph2 Bit Pro (Power Bits)",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7136.png",
    "rating": 4.6,
    "reviews": 140,
    "badge": "Accessories",
    "quickSpecs": [
      "8017",
      "100mm (4″)",
      "Pack: 1000 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8017",
      "Product Name": "PH2 Bit Pro (Power Bits)",
      "Brand": "Yorker Pro",
      "Size / Type": "100mm (4″)",
      "Packing": "1000 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Packing"
      ],
      "rows": [
        [
          "8017",
          "PH2 Bit Pro (Power Bits)",
          "Yorker Pro",
          "100mm (4″)",
          "1000 Pcs."
        ],
        [
          "8017",
          "PH2 Bit Pro (Power Bits)",
          "Yorker Pro",
          "150mm (6″)",
          "800 Pcs."
        ]
      ]
    },
    "description": "Genuine Ph2 Bit Pro (Power Bits) from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/ph2-bit-pro-power-bits/"
  },
  {
    "id": 7135,
    "name": "Ph2 Bit (Power Bits) China 52 Material",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7135.png",
    "rating": 4.9,
    "reviews": 139,
    "badge": "Accessories",
    "quickSpecs": [
      "8016",
      "25mm (++)",
      "Pack: 2000 Pcs.",
      "5 Variants"
    ],
    "specs": {
      "Item Code": "8016",
      "Product Name": "PH2 Bit (Power Bits) China 52 Material",
      "Brand": "Yorker",
      "Size / Type": "25mm (++)",
      "Packing": "2000 Pcs.",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Brand",
        "Size / Type",
        "Packing"
      ],
      "rows": [
        [
          "8016",
          "PH2 Bit (Power Bits) China 52 Material",
          "Yorker",
          "25mm (++)",
          "2000 Pcs."
        ],
        [
          "8016",
          "PH2 Bit (Power Bits) China 52 Material",
          "Yorker",
          "65mm (++)",
          "2000 Pcs."
        ],
        [
          "8016",
          "PH2 Bit (Power Bits) China 52 Material",
          "Yorker",
          "65mm (+-)",
          "2000 Pcs."
        ],
        [
          "8016",
          "PH2 Bit (Power Bits) China 52 Material",
          "Yorker",
          "100mm (4″)",
          "1000 Pcs."
        ],
        [
          "8016",
          "PH2 Bit (Power Bits) China 52 Material",
          "Yorker",
          "150mm (6″)",
          "500 Pcs."
        ]
      ]
    },
    "description": "Genuine Ph2 Bit (Power Bits) China 52 Material from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/ph2-bit-power-bits-china-52-material/"
  },
  {
    "id": 7132,
    "name": "Ph2 Bit (Power Bits)",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7132.png",
    "rating": 4.6,
    "reviews": 136,
    "badge": "Accessories",
    "quickSpecs": [
      "Code: 8015",
      "Googly 65mm (++)",
      "Pack: 2000 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Model No.": "8015",
      "Product Name": "Ph2 Bit (Power Bits)",
      "Type / Size": "Googly 65mm (++)",
      "Packing": "2000 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Product Name",
        "Type / Size",
        "Packing"
      ],
      "rows": [
        [
          "8015",
          "Ph2 Bit (Power Bits)",
          "Googly 65mm (++)",
          "2000 Pcs."
        ],
        [
          "8015",
          "Ph2 Bit (Power Bits)",
          "Googly 65mm (+-)",
          "2000 Pcs."
        ]
      ]
    },
    "description": "Genuine Ph2 Bit (Power Bits) from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/ph2-bit-power-bits/"
  },
  {
    "id": 7131,
    "name": "Magnetic Nut Runner Pro",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7131.png",
    "rating": 4.9,
    "reviews": 135,
    "badge": "Accessories",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model Number",
          "8014"
        ],
        [
          "Size",
          "8mmx65m"
        ],
        [
          "Packing",
          "600 Pcs."
        ],
        [
          "Colour",
          "Black & Yellow"
        ]
      ]
    },
    "description": "Genuine Magnetic Nut Runner Pro from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/magnetic-nut-runner-pro/"
  },
  {
    "id": 7130,
    "name": "Googly Eco Cup Brush",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7130.png",
    "rating": 4.8,
    "reviews": 134,
    "badge": "Googly Series",
    "quickSpecs": [
      "8039",
      "Googly Eco Cup B…",
      "3″",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8039",
      "Brand": "Yorker",
      "Product": "Googly Eco Cup Brush",
      "Specification": "3″",
      "Packing": "100 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Brand",
        "Product",
        "Specification",
        "Packing"
      ],
      "rows": [
        [
          "8039",
          "Yorker",
          "Googly Eco Cup Brush",
          "3″",
          "100 Pcs."
        ],
        [
          "8039",
          "Yorker",
          "Googly Eco Cup Brush",
          "4″",
          "60 Pcs."
        ]
      ]
    },
    "description": "Genuine Googly Eco Cup Brush from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/googly-eco-cup-brush/"
  },
  {
    "id": 7129,
    "name": "Googly Eco Crimped Brush",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7129.png",
    "rating": 4.7,
    "reviews": 133,
    "badge": "Googly Series",
    "quickSpecs": [
      "Item Code",
      "8038",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Item Code",
      "Details": "8038",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code",
          "8038"
        ],
        [
          "Brand",
          "Yorker"
        ],
        [
          "Product",
          "Googly Eco Crimped Brush"
        ],
        [
          "Specification",
          "3″ Crimped"
        ],
        [
          "Packing",
          "100 Pcs."
        ]
      ]
    },
    "description": "Genuine Googly Eco Crimped Brush from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/googly-eco-crimped-brush/"
  },
  {
    "id": 7128,
    "name": "Cup Brush Yorker Professional",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7128.png",
    "rating": 4.6,
    "reviews": 132,
    "badge": "Accessories",
    "quickSpecs": [
      "8037",
      "Cup Brush Profes…",
      "3″ Heavy",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8037",
      "Brand": "Yorker",
      "Product": "Cup Brush Professional",
      "Model/Specification": "3″ Heavy",
      "Price": "110.00/-",
      "Packing": "100 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Brand",
        "Product",
        "Model/Specification",
        "Price",
        "Packing"
      ],
      "rows": [
        [
          "8037",
          "Yorker",
          "Cup Brush Professional",
          "3″ Heavy",
          "110.00/-",
          "100 Pcs."
        ],
        [
          "8037",
          "Yorker",
          "Cup Brush Professional",
          "4″ Heavy",
          "196.00/-",
          "60 Pcs."
        ]
      ]
    },
    "description": "Genuine Cup Brush Yorker Professional from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cup-brush-yorker-professional/"
  },
  {
    "id": 7126,
    "name": "Magnetic Nut Runner",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7126.png",
    "rating": 4.8,
    "reviews": 130,
    "badge": "Accessories",
    "quickSpecs": [
      "Code: 8013",
      "8mm x 42m",
      "Pack: 1000 Pcs.",
      "3 Variants"
    ],
    "specs": {
      "Model no.": "8013",
      "Product Name": "Magnetic Nut Runner",
      "Size": "8mm x 42m",
      "Packing": "1000 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model no.",
        "Product Name",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "8013",
          "Magnetic Nut Runner",
          "8mm x 42m",
          "1000 Pcs."
        ],
        [
          "8013",
          "Magnetic Nut Runner",
          "8mm x 65m",
          "1000 Pcs."
        ],
        [
          "8013",
          "Magnetic Nut Runner",
          "10mm x 65m",
          "800 Pcs."
        ]
      ]
    },
    "description": "Genuine Magnetic Nut Runner from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/magnetic-nut-runner/"
  },
  {
    "id": 7125,
    "name": "Yorker Sds Adopter Rod",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7125.webp",
    "rating": 4.7,
    "reviews": 129,
    "badge": "Spare Parts",
    "quickSpecs": [
      "Item Code",
      "8052",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Item Code",
      "Details": "8052",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code",
          "8052"
        ],
        [
          "Brand",
          "Yorker"
        ],
        [
          "Product",
          "SDS Adopter Rod"
        ],
        [
          "Specification",
          "1/2 20 UNF"
        ],
        [
          "Colour",
          "Silver"
        ],
        [
          "Packing",
          "500 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Sds Adopter Rod from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-sds-adopter-rod/"
  },
  {
    "id": 7124,
    "name": "9 Pcs. Hex Wrench Set (Allen Key)",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7124.png",
    "rating": 4.6,
    "reviews": 128,
    "badge": "Accessories",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model Number",
          "8012"
        ],
        [
          "Size",
          "YK-AK9PCS"
        ],
        [
          "Packing",
          "150 Pcs."
        ],
        [
          "Colour",
          "Blue"
        ]
      ]
    },
    "description": "Genuine 9 Pcs. Hex Wrench Set (Allen Key) from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/9-pcs-hex-wrench-set-allen-key/"
  },
  {
    "id": 7123,
    "name": "Yorker Gear",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7123.png",
    "rating": 4.9,
    "reviews": 127,
    "badge": "Spare Parts",
    "quickSpecs": [
      "8041",
      "Gear",
      "Code: CM-4 SA",
      "2 Variants"
    ],
    "specs": {
      "Item Code": "8041",
      "Brand": "Yorker",
      "Product": "Gear",
      "Model": "CM-4 SA",
      "Price": "60.00/-",
      "Packing": "400 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Brand",
        "Product",
        "Model",
        "Price",
        "Packing"
      ],
      "rows": [
        [
          "8041",
          "Yorker",
          "Gear",
          "CM-4 SA",
          "60.00/-",
          "400 Pcs."
        ],
        [
          "8041",
          "Yorker",
          "Gear",
          "DW-801",
          "100.00/-",
          "260 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Gear from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-gear/"
  },
  {
    "id": 7120,
    "name": "Hinges Hole Saw Bit Yorker (35mm)",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7120.png",
    "rating": 4.6,
    "reviews": 124,
    "badge": "Accessories",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model Number",
          "8010"
        ],
        [
          "Packing",
          "200 Pcs."
        ],
        [
          "Colour",
          "Yellow"
        ]
      ]
    },
    "description": "Genuine Hinges Hole Saw Bit Yorker (35mm) from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hinges-hole-saw-bit-3/"
  },
  {
    "id": 7122,
    "name": "Carbon Brush",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7122.jpg",
    "rating": 4.8,
    "reviews": 126,
    "badge": "Spare Parts",
    "quickSpecs": [
      "Code: 8040",
      "Carbon Brush 801",
      "Pack: 1000 Pcs",
      "14 Variants"
    ],
    "specs": {
      "Brand": "Yoker",
      "Model No.": "8040",
      "Description": "Carbon Brush 801",
      "Packing": "1000 Pcs",
      "Available Variants": "14 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Model No.",
        "Description",
        "Packing"
      ],
      "rows": [
        [
          "Yoker",
          "8040",
          "Carbon Brush 801",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush DU-10",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush PD-100",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush 2-20",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush CM-4",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush 0810",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush LG355",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush PH-65",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush GL0-2000",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush 11E",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush 2-26",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush MT-410",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush 6-100",
          "1000 Pcs"
        ],
        [
          "Yoker",
          "8040",
          "Carbon Brush 2510",
          "1000 Pcs"
        ]
      ]
    },
    "description": "Genuine Carbon Brush from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/carbon-brush/"
  },
  {
    "id": 7116,
    "name": "Hinges Hole Saw Bit Pro (35mm)",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7116.png",
    "rating": 4.6,
    "reviews": 120,
    "badge": "Accessories",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model Number",
          "8011"
        ],
        [
          "Packing",
          "200 Pcs."
        ],
        [
          "Colour",
          "Blue"
        ]
      ]
    },
    "description": "Genuine Hinges Hole Saw Bit Pro (35mm) from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hinges-hole-saw-bit-2/"
  },
  {
    "id": 7119,
    "name": "Yorker Crimped Brush",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7119.png",
    "rating": 4.9,
    "reviews": 123,
    "badge": "Accessories",
    "quickSpecs": [
      "Code: 8036",
      "3″ Crimped",
      "Blue",
      "2 Variants"
    ],
    "specs": {
      "Brand": "Yoker",
      "Model No.": "8036",
      "Description": "3″ Crimped",
      "Colour": "Blue",
      "Packing": "100 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Model No.",
        "Description",
        "Colour",
        "Packing"
      ],
      "rows": [
        [
          "Yoker",
          "8036",
          "3″ Crimped",
          "Blue",
          "100 Pcs"
        ],
        [
          "Yoker",
          "8036",
          "4″ Crimped",
          "Blue",
          "60 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Crimped Brush from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-crimped-brush/"
  },
  {
    "id": 7118,
    "name": "Cup Brush Yorker",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7118.png",
    "rating": 4.8,
    "reviews": 122,
    "badge": "Accessories",
    "quickSpecs": [
      "Code: 8035",
      "3″ M-10",
      "Pack: 100 Pcs",
      "3 Variants"
    ],
    "specs": {
      "Brand": "Yoker",
      "Model No.": "8035",
      "Description": "3″ M-10",
      "Packing": "100 Pcs",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Model No.",
        "Description",
        "Packing"
      ],
      "rows": [
        [
          "Yoker",
          "8035",
          "3″ M-10",
          "100 Pcs"
        ],
        [
          "Yoker",
          "8035",
          "3″ Medium (M14)",
          "100 Pcs"
        ],
        [
          "Yoker",
          "8035",
          "4″ Medium",
          "60 Pcs"
        ]
      ]
    },
    "description": "Genuine Cup Brush Yorker from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cup-brush-yorker/"
  },
  {
    "id": 7117,
    "name": "Fiber Pad Nut",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7117.png",
    "rating": 4.7,
    "reviews": 121,
    "badge": "Spare Parts",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model / Item",
          "8034 Fiber Pad Nut"
        ],
        [
          "Description",
          "Fiber Pad Nut"
        ],
        [
          "Packing",
          "840 Pcs"
        ],
        [
          "Colour",
          "Silver"
        ]
      ]
    },
    "description": "Genuine Fiber Pad Nut from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/fiber-pad-nut/"
  },
  {
    "id": 7115,
    "name": "Googly HSS Drill Bit 13 Pcs",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7115.png",
    "rating": 4.9,
    "reviews": 119,
    "badge": "Googly Series",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model / Item",
          "8033 Googly HSS Drill Bit (13 Pcs)"
        ],
        [
          "Description",
          "13 Pc Set (1.5, 2.5, 3, 3.2, 3.5, 4, 4.5, 4.8, 5, 5.5, 6, 6.5mm)"
        ],
        [
          "Packing",
          "200 Sets"
        ],
        [
          "Colour",
          "White, Blue"
        ]
      ]
    },
    "description": "Genuine Googly HSS Drill Bit 13 Pcs from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/googly-hss-drill-bit-13-pcs/"
  },
  {
    "id": 7114,
    "name": "Hinges Hole Saw Bit Eco",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7114.png",
    "rating": 4.8,
    "reviews": 118,
    "badge": "Accessories",
    "quickSpecs": [
      "8009",
      "Eco (20mm)",
      "Pack: 200 Pcs.",
      "3 Variants"
    ],
    "specs": {
      "Product No.": "8009",
      "Product Name": "Hinges Hole Saw Bit",
      "Size": "Eco (20mm)",
      "Packing": "200 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product No.",
        "Product Name",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "8009",
          "Hinges Hole Saw Bit",
          "Eco (20mm)",
          "200 Pcs."
        ],
        [
          "8009",
          "Hinges Hole Saw Bit",
          "Eco (25mm)",
          "200 Pcs."
        ],
        [
          "8009",
          "Hinges Hole Saw Bit",
          "Eco (35mm)",
          "200 Pcs."
        ]
      ]
    },
    "description": "Genuine Hinges Hole Saw Bit Eco from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hinges-hole-saw-bit/"
  },
  {
    "id": 7112,
    "name": "CM-4 Key Set",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7112.png",
    "rating": 4.6,
    "reviews": 116,
    "badge": "Spare Parts",
    "quickSpecs": [
      "8032",
      "CM-4 Key Set (Set)",
      "420 Pcs",
      "2 Variants"
    ],
    "specs": {
      "Brand": "Yoker",
      "Item / Model": "8032",
      "Description": "CM-4 Key Set (Set)",
      "PCS": "420 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Item / Model",
        "Description",
        "PCS"
      ],
      "rows": [
        [
          "Yoker",
          "8032",
          "CM-4 Key Set (Set)",
          "420 Pcs"
        ],
        [
          "Yoker",
          "L Bolt",
          "—",
          "5000 Pcs"
        ]
      ]
    },
    "description": "Genuine CM-4 Key Set from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cm-4-key-set/"
  },
  {
    "id": 7113,
    "name": "Wooden Flat Bit Set",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7113.png",
    "rating": 4.7,
    "reviews": 117,
    "badge": "Accessories",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model Number",
          "8008"
        ],
        [
          "Packing",
          "100 Pcs."
        ],
        [
          "Colour",
          "Blue"
        ]
      ]
    },
    "description": "Genuine Wooden Flat Bit Set from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/wooden-flat-bit-set/"
  },
  {
    "id": 7111,
    "name": "Wooden Flat Bit Single Pcs. Card Packing",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7111.png",
    "rating": 4.9,
    "reviews": 115,
    "badge": "Accessories",
    "quickSpecs": [
      "8007",
      "10mm",
      "Pack: 500 Pcs.",
      "13 Variants"
    ],
    "specs": {
      "Item Code": "8007",
      "Product Name": "Wooden Flat Bit Single (Card Pack)",
      "Size": "10mm",
      "Quantity": "500 Pcs.",
      "Available Variants": "13 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Size",
        "Quantity"
      ],
      "rows": [
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "10mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "12mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "13mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "14mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "16mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "18mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "19mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "20mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "22mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "25mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "26mm",
          "500 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "32mm",
          "400 Pcs."
        ],
        [
          "8007",
          "Wooden Flat Bit Single (Card Pack)",
          "38mm",
          "400 Pcs."
        ]
      ]
    },
    "description": "Genuine Wooden Flat Bit Single Pcs. Card Packing from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/wooden-flat-bit-single-pcs-card-packing/"
  },
  {
    "id": 7107,
    "name": "Wooden Hole Saw Set",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7107.png",
    "rating": 4.9,
    "reviews": 111,
    "badge": "Accessories",
    "quickSpecs": [
      "8006",
      "6 Pcs.",
      "Pack: 100 Pcs.",
      "4 Variants"
    ],
    "specs": {
      "Item Code": "8006",
      "Product Name": "Wooden Hole Saw Set",
      "Size": "6 Pcs.",
      "Quantity": "100 Pcs.",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Size",
        "Quantity"
      ],
      "rows": [
        [
          "8006",
          "Wooden Hole Saw Set",
          "6 Pcs.",
          "100 Pcs."
        ],
        [
          "8006",
          "Wooden Hole Saw Set",
          "11 Pcs.",
          "40 Pcs."
        ],
        [
          "8006",
          "Wooden Hole Saw Set",
          "12 Pcs.",
          "40 Pcs."
        ],
        [
          "8006",
          "Wooden Hole Saw Set",
          "16 Pcs.",
          "30 Pcs."
        ]
      ]
    },
    "description": "Genuine Wooden Hole Saw Set from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/wooden-hole-saw-set/"
  },
  {
    "id": 7109,
    "name": "Angle Grinder Spanner",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7109.png",
    "rating": 4.7,
    "reviews": 113,
    "badge": "Spare Parts",
    "quickSpecs": [
      "Code: 8031",
      "Angle Grinder Sp…",
      "Multi Spanner fo…",
      "4 Variants"
    ],
    "specs": {
      "Model No.": "8031",
      "Item": "Angle Grinder Spanner",
      "Size / Variant": "Multi Spanner for A/Grinder",
      "Quantity": "200 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Item",
        "Size / Variant",
        "Quantity"
      ],
      "rows": [
        [
          "8031",
          "Angle Grinder Spanner",
          "Multi Spanner for A/Grinder",
          "200 Pcs"
        ],
        [
          "8031",
          "Angle Grinder Spanner Key",
          "6100 Key",
          "500 Pcs"
        ],
        [
          "8031",
          "Angle Grinder Spanner Key",
          "801 Key",
          "500 Pcs"
        ],
        [
          "8031",
          "Angle Grinder Spanner Key",
          "PD 100 Key",
          "500 Pcs"
        ]
      ]
    },
    "description": "Genuine Angle Grinder Spanner from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder-spanner/"
  },
  {
    "id": 7108,
    "name": "Drill chuck Key",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7108.png",
    "rating": 4.6,
    "reviews": 112,
    "badge": "Spare Parts",
    "quickSpecs": [
      "Code: 8030",
      "Drill Chuck Key",
      "10mm Key",
      "2 Variants"
    ],
    "specs": {
      "Model No.": "8030",
      "Item": "Drill Chuck Key",
      "Size": "10mm Key",
      "Color": "Silver",
      "Quantity": "1000 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Item",
        "Size",
        "Color",
        "Quantity"
      ],
      "rows": [
        [
          "8030",
          "Drill Chuck Key",
          "10mm Key",
          "Silver",
          "1000 Pcs"
        ],
        [
          "8030",
          "Drill Chuck Key",
          "13mm Key",
          "Silver",
          "500 Pcs"
        ]
      ]
    },
    "description": "Genuine Drill chuck Key from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/drill-chuck-key/"
  },
  {
    "id": 7103,
    "name": "Planner Blade Yorker",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7103.png",
    "rating": 4.9,
    "reviews": 107,
    "badge": "Accessories",
    "quickSpecs": [
      "8002",
      "Yorker Eco (Maki…",
      "Pack: 300 Pcs.",
      "10 Variants"
    ],
    "specs": {
      "Item Code": "8002",
      "Product Name": "Planner Blade Yorker",
      "Type/Variant": "Yorker Eco (Makita Type)",
      "Quantity": "300 Pcs.",
      "Available Variants": "10 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Product Name",
        "Type/Variant",
        "Quantity"
      ],
      "rows": [
        [
          "8002",
          "Planner Blade Yorker",
          "Yorker Eco (Makita Type)",
          "300 Pcs."
        ],
        [
          "8002",
          "Planner Blade Yorker",
          "Yorker Eco (Hitachi Type)",
          "300 Pcs."
        ],
        [
          "8003",
          "Planner Blade Yorker",
          "Yorker (Hitachi Type)",
          "200 Pcs."
        ],
        [
          "8003",
          "Planner Blade Yorker",
          "Yorker (Makita Type)",
          "200 Pcs."
        ],
        [
          "8004",
          "Planner Blade",
          "TCT Quality (Hitachi Type)",
          "200 Pcs."
        ],
        [
          "8004",
          "Planner Blade",
          "TCT Quality (Makita Type)",
          "200 Pcs."
        ],
        [
          "8004",
          "Planner Blade",
          "Pro+ Planner Blade (Makita Type)",
          "200 Pcs."
        ],
        [
          "8005 (A)",
          "Planner Blade",
          "SKH Quality (Makita Type)",
          "200 Pcs."
        ],
        [
          "8005 (A)",
          "Planner Blade",
          "Exta Blade 1 Set",
          "500 Pcs."
        ],
        [
          "8005(8)",
          "Planner Blade",
          "TCT Pro+ Planner Blade",
          "200 Pcs."
        ]
      ]
    },
    "description": "Genuine Planner Blade Yorker from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/planner-blade-yorker/"
  },
  {
    "id": 7106,
    "name": "Drill chuck",
    "brand": "Yorker",
    "series": "Spare Parts",
    "category": "spares",
    "categorySlugs": [
      "spare-parts"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7106.png",
    "rating": 4.8,
    "reviews": 110,
    "badge": "Spare Parts",
    "quickSpecs": [
      "Code: 8029",
      "Drill Chuck",
      "10mm",
      "2 Variants"
    ],
    "specs": {
      "Model No.": "8029",
      "Item": "Drill Chuck",
      "Size": "10mm",
      "Color": "Black",
      "Quantity": "50 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Item",
        "Size",
        "Color",
        "Quantity"
      ],
      "rows": [
        [
          "8029",
          "Drill Chuck",
          "10mm",
          "Black",
          "50 Pcs"
        ],
        [
          "8029",
          "Drill Chuck",
          "13mm",
          "Black",
          "50 Pcs"
        ]
      ]
    },
    "description": "Genuine Drill chuck from Yorker Tools Centre (Spare Parts). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/drill-chuck/"
  },
  {
    "id": 7102,
    "name": "Single Pcs Deep Wooden Hole Saw",
    "brand": "Yorker",
    "series": "Accessories",
    "category": "accessories",
    "categorySlugs": [
      "accessories"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7102.png",
    "rating": 4.8,
    "reviews": 106,
    "badge": "Accessories",
    "quickSpecs": [
      "8001",
      "Single Pcs Deep …",
      "25mm",
      "8 Variants"
    ],
    "specs": {
      "Item Code": "8001",
      "Description": "Single Pcs Deep Wooden Hole Saw",
      "Size": "25mm",
      "Quantity": "120 Pcs",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Item Code",
        "Description",
        "Size",
        "Quantity"
      ],
      "rows": [
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "25mm",
          "120 Pcs"
        ],
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "32mm",
          "120 Pcs"
        ],
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "38mm",
          "120 Pcs"
        ],
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "50mm",
          "50 Pcs"
        ],
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "54mm",
          "50 Pcs"
        ],
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "57mm",
          "50 Pcs"
        ],
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "64mm",
          "50 Pcs"
        ],
        [
          "8001",
          "Single Pcs Deep Wooden Hole Saw",
          "75mm",
          "50 Pcs"
        ]
      ]
    },
    "description": "Genuine Single Pcs Deep Wooden Hole Saw from Yorker Tools Centre (Accessories). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/single-pcs-deep-wooden-hole-saw/"
  },
  {
    "id": 7098,
    "name": "GRASS CUTTER BLADE",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7098.jpg",
    "rating": 4.8,
    "reviews": 102,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Model Number",
          "GT10"
        ],
        [
          "Product Description",
          "GRASS CUTTER BLADE"
        ],
        [
          "Packing",
          "50 Pcs."
        ],
        [
          "Colour",
          "Silver"
        ]
      ]
    },
    "description": "Genuine GRASS CUTTER BLADE from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/grass-cutter-blade/"
  },
  {
    "id": 7097,
    "name": "PRUNING SAW 350MM",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7097.png",
    "rating": 4.7,
    "reviews": 101,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Model Number",
          "GT09"
        ],
        [
          "Product Description",
          "PRUNING SAW 350MM"
        ],
        [
          "Packing",
          "72 Pcs."
        ],
        [
          "Colour",
          "Black"
        ],
        [
          "Size",
          "350mm"
        ]
      ]
    },
    "description": "Genuine PRUNING SAW 350MM from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pruning-saw-350mm/"
  },
  {
    "id": 7096,
    "name": "YORKER PRUNING SAW 12″ (300mm)",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7096.png",
    "rating": 4.6,
    "reviews": 100,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Model Number",
          "GT08"
        ],
        [
          "Product Description",
          "YORKER PRUNING SAW 12″ (300mm)"
        ],
        [
          "Packing",
          "36 Pcs."
        ],
        [
          "Colour",
          "Yellow/Black"
        ],
        [
          "Size",
          "12″ / 300mm"
        ]
      ]
    },
    "description": "Genuine YORKER PRUNING SAW 12″ (300mm) from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pruning-saw-12-300mm/"
  },
  {
    "id": 7095,
    "name": "PRUNING SAW 270MM",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7095.png",
    "rating": 4.9,
    "reviews": 99,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Model Number",
          "GT07"
        ],
        [
          "Product Description",
          "PRUNING SAW 270MM"
        ],
        [
          "Packing",
          "150 Pcs."
        ]
      ]
    },
    "description": "Genuine PRUNING SAW 270MM from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pruning-saw-270mm/"
  },
  {
    "id": 7094,
    "name": "GARDEN TOOLS LEVER SPRAY ECO",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7094.jpg",
    "rating": 4.8,
    "reviews": 98,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Model Number",
          "GT06"
        ],
        [
          "Product Description",
          "GARDEN TOOLS LEVER SPRAY ECO"
        ],
        [
          "Packing",
          "100 Pcs."
        ]
      ]
    },
    "description": "Genuine GARDEN TOOLS LEVER SPRAY ECO from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/garden-tools-lever-spray-eco/"
  },
  {
    "id": 7093,
    "name": "GARDEN TOOLS LEVER SPRAY HEAVY",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7093.jpg",
    "rating": 4.7,
    "reviews": 97,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Model Number",
          "GT05"
        ],
        [
          "Product Description",
          "GARDEN TOOLS LEVER SPRAY HEAVY"
        ],
        [
          "Packing",
          "100 Pcs."
        ]
      ]
    },
    "description": "Genuine GARDEN TOOLS LEVER SPRAY HEAVY from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/garden-tools-lever-spray-heavy/"
  },
  {
    "id": 7092,
    "name": "GARDEN TOOLS Red/Blak Handle",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7092.png",
    "rating": 4.6,
    "reviews": 96,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Model Number",
          "GT04"
        ],
        [
          "Product Description",
          "GARDEN TOOLS Red/Black Handle"
        ],
        [
          "Packing",
          "72 Pcs."
        ],
        [
          "Colour",
          "Red/Black"
        ],
        [
          "Size",
          "—"
        ]
      ]
    },
    "description": "Genuine GARDEN TOOLS Red/Blak Handle from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/garden-tools-red-blak-handle/"
  },
  {
    "id": 7091,
    "name": "GARDEN TOOLS GOLDEN COLOUR",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7091.png",
    "rating": 4.9,
    "reviews": 95,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yorker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yorker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yorker"
        ],
        [
          "Colour",
          "Golden"
        ],
        [
          "Model Number",
          "GT03"
        ],
        [
          "Packing",
          "72 Pcs."
        ]
      ]
    },
    "description": "Genuine GARDEN TOOLS GOLDEN COLOUR from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/garden-tools-golden-colour/"
  },
  {
    "id": 7090,
    "name": "GARDEN TOOLS FLOWER CUTTER ECO",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7090.png",
    "rating": 4.8,
    "reviews": 94,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Brand",
      "Yoker",
      "4 Variants"
    ],
    "specs": {
      "Specification": "Brand",
      "Details": "Yoker",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand",
          "Yoker"
        ],
        [
          "Model Number",
          "GT02"
        ],
        [
          "Packing",
          "120 Pcs."
        ],
        [
          "Colour",
          "Green"
        ]
      ]
    },
    "description": "Genuine GARDEN TOOLS FLOWER CUTTER ECO from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/garden-tools-flower-cutter-eco/"
  },
  {
    "id": 7088,
    "name": "GARDEN TOOLS SCISSOR TYPE",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7088.png",
    "rating": 4.6,
    "reviews": 92,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "GT01",
      "5 Variants"
    ],
    "specs": {
      "Brand": "Model Number",
      "Yorker": "GT01",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Brand",
        "Yorker"
      ],
      "rows": [
        [
          "Model Number",
          "GT01"
        ],
        [
          "Product Description",
          "Garden Tools Scissor"
        ],
        [
          "Type",
          "Red"
        ],
        [
          "Packing",
          "200 Pcs."
        ],
        [
          "Size",
          "—"
        ]
      ]
    },
    "description": "Genuine GARDEN TOOLS SCISSOR TYPE from Yorker Tools Centre (Gardening Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/garden-tools-scissor-type/"
  },
  {
    "id": 7087,
    "name": "Diamond Moulding Wheel",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "moulding-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7087.png",
    "rating": 4.9,
    "reviews": 91,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "Code: 7006",
      "15mm",
      "Pack: 50 Pcs.",
      "5 Variants"
    ],
    "specs": {
      "Model": "7006",
      "Size": "15mm",
      "Qty": "50 Pcs.",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Size",
        "Qty"
      ],
      "rows": [
        [
          "7006",
          "15mm",
          "50 Pcs."
        ],
        [
          "7006",
          "20mm",
          "20 Pcs."
        ],
        [
          "7006",
          "25mm",
          "50 Pcs."
        ],
        [
          "7006",
          "30mm",
          "50 Pcs."
        ],
        [
          "7006",
          "35mm",
          "50 Pcs."
        ]
      ]
    },
    "description": "Moulding Wheel Manufacturer in Delhi – Yorker Tools Centre Yorker Tools Centre is a trusted Moulding Wheel Manufacturer in Delhi, delivering precision-engineered moulding wheels designed for professional stone, marble, and granite edge profiling. With years of manufacturing expertise and a commitment to consistent quality, we supply moulding wheels that...",
    "permalink": "https://yorkertoolscentre.com/product/diamond-moulding-wheel/"
  },
  {
    "id": 7086,
    "name": "Gentleman Diamond Cup Wheel",
    "brand": "Yorker",
    "series": "Cup Wheel",
    "category": "diamond-blades",
    "categorySlugs": [
      "cup-wheel",
      "diamond-saw-blades"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7086.png",
    "rating": 4.8,
    "reviews": 90,
    "badge": "Cup Wheel",
    "quickSpecs": [
      "5″",
      "Cut",
      "Pack: 50 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Size": "5″",
      "Type": "Cut",
      "Quantity": "50 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "5″",
          "Cut",
          "50 Pcs."
        ],
        [
          "7″",
          "Cut",
          "20 Pcs."
        ]
      ]
    },
    "description": "Genuine Gentleman Diamond Cup Wheel from Yorker Tools Centre (Cup Wheel). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/gentleman-diamond-cup-wheel/"
  },
  {
    "id": 7085,
    "name": "Yorker Pro. Cup Wheel",
    "brand": "Yorker",
    "series": "Cup Wheel",
    "category": "diamond-blades",
    "categorySlugs": [
      "cup-wheel",
      "diamond-saw-blades"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/cat-diamond-saw.jpg",
    "rating": 4.7,
    "reviews": 89,
    "badge": "Cup Wheel",
    "quickSpecs": [
      "3″",
      "Cut / Rim",
      "Pack: 100 Pcs",
      "2 Variants"
    ],
    "specs": {
      "Size": "3″",
      "Type": "Cut / Rim",
      "Qty": "100 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size",
        "Type",
        "Qty"
      ],
      "rows": [
        [
          "3″",
          "Cut / Rim",
          "100 Pcs"
        ],
        [
          "4″",
          "Cut / Rim",
          "100 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Pro. Cup Wheel from Yorker Tools Centre (Cup Wheel). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-cup-wheel/"
  },
  {
    "id": 7084,
    "name": "Blister Cup Wheel",
    "brand": "Yorker",
    "series": "Cup Wheel",
    "category": "diamond-blades",
    "categorySlugs": [
      "cup-wheel",
      "diamond-saw-blades"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7084.png",
    "rating": 4.6,
    "reviews": 88,
    "badge": "Cup Wheel",
    "quickSpecs": [
      "3″",
      "CUT / RIM",
      "Pack: 100 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Product Name": "3″ Cut / Rim",
      "Size": "3″",
      "Type": "CUT / RIM",
      "Quantity": "100 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Name",
        "Size",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "3″ Cut / Rim",
          "3″",
          "CUT / RIM",
          "100 Pcs."
        ],
        [
          "4″ Cut / Rim",
          "4″",
          "CUT / RIM",
          "100 Pcs."
        ]
      ]
    },
    "description": "Genuine Blister Cup Wheel from Yorker Tools Centre (Cup Wheel). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/blister-cup-wheel/"
  },
  {
    "id": 7083,
    "name": "Yorker Cup Wheel",
    "brand": "Yorker",
    "series": "Cup Wheel",
    "category": "diamond-blades",
    "categorySlugs": [
      "cup-wheel",
      "diamond-saw-blades",
      "fast-cut"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7083.png",
    "rating": 4.9,
    "reviews": 87,
    "badge": "Cup Wheel",
    "quickSpecs": [
      "3″",
      "CUT / RIM",
      "Pack: 100 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Product Name": "ST Cut / Rim",
      "Size": "3″",
      "Type": "CUT / RIM",
      "Quantity": "100 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Name",
        "Size",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "ST Cut / Rim",
          "3″",
          "CUT / RIM",
          "100 Pcs."
        ],
        [
          "12T Cut",
          "4″",
          "12T CUT",
          "100 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Cup Wheel from Yorker Tools Centre (Cup Wheel). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-cup-wheel/"
  },
  {
    "id": 7082,
    "name": "Dual Flat Cup Wheel",
    "brand": "Yorker",
    "series": "Cup Wheel",
    "category": "diamond-blades",
    "categorySlugs": [
      "cup-wheel",
      "diamond-saw-blades"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7082.png",
    "rating": 4.8,
    "reviews": 86,
    "badge": "Cup Wheel",
    "quickSpecs": [
      "4″ Dual Cup Whee…",
      "Pack: 100 Pcs"
    ],
    "specs": {
      "Size": "4″ Dual Cup Wheel 2in1",
      "Quantity": "100 Pcs"
    },
    "specTable": {
      "headers": [
        "Size",
        "Quantity"
      ],
      "rows": [
        [
          "4″ Dual Cup Wheel 2in1",
          "100 Pcs"
        ]
      ]
    },
    "description": "Genuine Dual Flat Cup Wheel from Yorker Tools Centre (Cup Wheel). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/dual-flat-cup-wheel/"
  },
  {
    "id": 7081,
    "name": "yorker CD Blade",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "glass-cutting-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7081.png",
    "rating": 4.7,
    "reviews": 85,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "4″",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Size": "4″",
      "Quantity": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Size",
        "Quantity"
      ],
      "rows": [
        [
          "4″",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine yorker CD Blade from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-cd-blade-2/"
  },
  {
    "id": 7080,
    "name": "Yorker Glass Cutting",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "glass-cutting-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7080.png",
    "rating": 4.6,
    "reviews": 84,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "4″",
      "Pack: 100 Pcs"
    ],
    "specs": {
      "Size": "4″",
      "Quantity": "100 Pcs"
    },
    "specTable": {
      "headers": [
        "Size",
        "Quantity"
      ],
      "rows": [
        [
          "4″",
          "100 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Glass Cutting from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-glass-cutting-2/"
  },
  {
    "id": 7078,
    "name": "Pro 114mm Concrete Blade (1800FT. Concrete Cutting Guarantee)",
    "brand": "Yorker",
    "series": "114 mm Concrete Blade",
    "category": "diamond-blades",
    "categorySlugs": [
      "114-mm-concrete-blade",
      "diamond-saw-blades"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7078.png",
    "rating": 4.8,
    "reviews": 82,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "114mm x BT",
      "114 mm",
      "BT"
    ],
    "specs": {
      "Size / Model": "114mm x BT",
      "Diameter": "114 mm",
      "Type": "BT",
      "Quantity": "200 Pcs."
    },
    "specTable": {
      "headers": [
        "Size / Model",
        "Diameter",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "114mm x BT",
          "114 mm",
          "BT",
          "200 Pcs."
        ]
      ]
    },
    "description": "Genuine Pro 114mm Concrete Blade (1800FT. Concrete Cutting Guarantee) from Yorker Tools Centre (114 mm Concrete Blade). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-114mm-concrete-blade-1800ft-concrete-cutting-guarantee/"
  },
  {
    "id": 7077,
    "name": "114mm Concrete Blade (1000FT. Concrete Cutting Guarantee",
    "brand": "Yorker",
    "series": "114 mm Concrete Blade",
    "category": "diamond-blades",
    "categorySlugs": [
      "114-mm-concrete-blade",
      "diamond-saw-blades"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7077.png",
    "rating": 4.7,
    "reviews": 81,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "114 MM",
      "BT",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Product Name": "114mm x BT",
      "Diameter": "114 MM",
      "Type": "BT",
      "Quantity": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Product Name",
        "Diameter",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "114mm x BT",
          "114 MM",
          "BT",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine 114mm Concrete Blade (1000FT. Concrete Cutting Guarantee from Yorker Tools Centre (114 mm Concrete Blade). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/114mm-concrete-blade-1000ft-concrete-cutting-guarantee/"
  },
  {
    "id": 7076,
    "name": "Hot Press Concrete Blade (900FT. Concrete Cutting Guarantee)",
    "brand": "Yorker",
    "series": "114 mm Concrete Blade",
    "category": "diamond-blades",
    "categorySlugs": [
      "114-mm-concrete-blade",
      "diamond-saw-blades"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7076.png",
    "rating": 4.6,
    "reviews": 80,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Code: 114mm x BT",
      "114 MM",
      "20 MM",
      "2 Variants"
    ],
    "specs": {
      "Model": "114mm x BT",
      "Diameter": "114 MM",
      "Arbor Hole": "20 MM",
      "Type": "BT",
      "Quantity": "200 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "114mm x BT",
          "114 MM",
          "20 MM",
          "BT",
          "200 Pcs"
        ],
        [
          "114mm x Turbo",
          "114 MM",
          "20 MM",
          "Turbo",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Hot Press Concrete Blade (900FT. Concrete Cutting Guarantee) from Yorker Tools Centre (114 mm Concrete Blade). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hot-press-concrete-blade-900ft-concrete-cutting-guarantee/"
  },
  {
    "id": 7075,
    "name": "Yorker Zzz Blade",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7075.jpg",
    "rating": 4.9,
    "reviews": 79,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "Code: 4×9",
      "110 MM",
      "20 MM",
      "2 Variants"
    ],
    "specs": {
      "Model": "4×9",
      "Diameter": "110 MM",
      "Arbor Hole": "20 MM",
      "Type": "9 SEG",
      "Quantity": "200 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4×9",
          "110 MM",
          "20 MM",
          "9 SEG",
          "200 Pcs"
        ],
        [
          "5×9",
          "125 MM",
          "20 MM",
          "9 SEG",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Zzz Blade from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-zzz-blade/"
  },
  {
    "id": 7074,
    "name": "First Choice Diamond Saw Blade",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7074.jpg",
    "rating": 4.8,
    "reviews": 78,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "Code: 4×9T",
      "110 MM",
      "20 MM",
      "7 Variants"
    ],
    "specs": {
      "Model": "4×9T",
      "Diameter": "110 MM",
      "Arbor Hole": "20 MM",
      "Type": "SEG",
      "Quantity": "200 Pcs.",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4×9T",
          "110 MM",
          "20 MM",
          "SEG",
          "200 Pcs."
        ],
        [
          "4×RIM",
          "110 MM",
          "20 MM",
          "RIM",
          "200 Pcs."
        ],
        [
          "4×TURBO",
          "110 MM",
          "20 MM",
          "TURBO",
          "200 Pcs."
        ],
        [
          "5×9T",
          "125 MM",
          "20 MM",
          "SEG",
          "200 Pcs."
        ],
        [
          "5×RIM",
          "125 MM",
          "20 MM",
          "RIM",
          "200 Pcs."
        ],
        [
          "5×TURBO",
          "125 MM",
          "20 MM",
          "TURBO",
          "200 Pcs."
        ],
        [
          "6×12T",
          "150 MM",
          "20 MM",
          "SEG",
          "100 Pcs."
        ]
      ]
    },
    "description": "Genuine First Choice Diamond Saw Blade from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/first-choice-diamond-saw-blade/"
  },
  {
    "id": 7073,
    "name": "Tiger Diamond Saw Blade",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7073.png",
    "rating": 4.7,
    "reviews": 77,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "5×9T",
      "110 mm",
      "20 mm",
      "2 Variants"
    ],
    "specs": {
      "Size": "5×9T",
      "Diameter": "110 mm",
      "Arbor Hole": "20 mm",
      "Type": "RIM / TURBO",
      "Quantity": "200 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "5×9T",
          "110 mm",
          "20 mm",
          "RIM / TURBO",
          "200 Pcs"
        ],
        [
          "4×8T",
          "110 mm",
          "20 mm",
          "TURBO",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Tiger Diamond Saw Blade from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/tiger-diamond-saw-blade/"
  },
  {
    "id": 7072,
    "name": "786 Hot Press Blade",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7072.png",
    "rating": 4.6,
    "reviews": 76,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "4″",
      "4×10T",
      "110 mm",
      "3 Variants"
    ],
    "specs": {
      "Size": "4″",
      "Model / Teeth": "4×10T",
      "Diameter": "110 mm",
      "Arbor Hole": "20 mm",
      "Type": "RIM / TURBO",
      "Quantity": "200 pcs",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size",
        "Model / Teeth",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4″",
          "4×10T",
          "110 mm",
          "20 mm",
          "RIM / TURBO",
          "200 pcs"
        ],
        [
          "5″",
          "5×10T",
          "125 mm",
          "22.23 mm",
          "RIM / TURBO",
          "200 pcs"
        ],
        [
          "6″",
          "6×10T",
          "150 mm",
          "22.23 mm",
          "RIM / TURBO",
          "200 pcs"
        ]
      ]
    },
    "description": "Genuine 786 Hot Press Blade from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/786-hot-press-blade/"
  },
  {
    "id": 7071,
    "name": "Marble Blade Yorker Classic Yellow Guarantee for cut 250 feet Granite",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7071.jpg",
    "rating": 4.9,
    "reviews": 75,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "Code: 4×9T",
      "110MM",
      "20MM",
      "6 Variants"
    ],
    "specs": {
      "Model": "4×9T",
      "Diameter": "110MM",
      "Arbor Hole": "20MM",
      "Type": "SEG",
      "Quantity": "200 Pcs",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4×9T",
          "110MM",
          "20MM",
          "SEG",
          "200 Pcs"
        ],
        [
          "4×RIM",
          "110MM",
          "20MM",
          "RIM",
          "200 Pcs"
        ],
        [
          "4″ Turbo",
          "110MM",
          "20MM",
          "TURBO",
          "200 Pcs"
        ],
        [
          "5×9T",
          "110MM",
          "20MM",
          "SEG",
          "200 Pcs"
        ],
        [
          "5×RIM",
          "110MM",
          "20MM",
          "RIM",
          "200 Pcs"
        ],
        [
          "5×Turbo",
          "110MM",
          "20MM",
          "TURBO",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Marble Blade Yorker Classic Yellow Guarantee for cut 250 feet Granite from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-blade-yorker-classic-yellow-guarantee-for-cut-250-feet-granite/"
  },
  {
    "id": 7070,
    "name": "Yorker Diamond saw Blade",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7070.png",
    "rating": 4.8,
    "reviews": 74,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "Code: 4×9T",
      "110 MM",
      "20 MM",
      "4 Variants"
    ],
    "specs": {
      "Model": "4×9T",
      "Diameter": "110 MM",
      "Arbor Hole": "20 MM",
      "Type": "SEG",
      "Quantity": "200 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4×9T",
          "110 MM",
          "20 MM",
          "SEG",
          "200 Pcs"
        ],
        [
          "4″ Turbo",
          "110 MM",
          "20 MM",
          "TURBO",
          "200 Pcs"
        ],
        [
          "4″ Rim",
          "110 MM",
          "20 MM",
          "RIM",
          "200 Pcs"
        ],
        [
          "5×9T",
          "110 MM",
          "20 MM",
          "SEG",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Diamond saw Blade from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-diamond-saw-blade/"
  },
  {
    "id": 7068,
    "name": "Yorker 1008 Marble Blade",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7068.jpg",
    "rating": 4.6,
    "reviews": 72,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "110 MM",
      "20 MM",
      "8 SEG",
      "3 Variants"
    ],
    "specs": {
      "Product Name": "4×9T",
      "Diameter": "110 MM",
      "Arbor Hole": "20 MM",
      "Type": "8 SEG",
      "Quantity": "200 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Name",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4×9T",
          "110 MM",
          "20 MM",
          "8 SEG",
          "200 Pcs."
        ],
        [
          "4″ Turbo",
          "110 MM",
          "20 MM",
          "9 SEG",
          "200 Pcs."
        ],
        [
          "4×RIM",
          "110 MM",
          "20 MM",
          "RIM",
          "200 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker 1008 Marble Blade from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/y-series-eco-diamond-saw-blade-2/"
  },
  {
    "id": 7066,
    "name": "Diamond Saw Blade Marble Blade Yorker Eco",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7066.jpg",
    "rating": 4.8,
    "reviews": 70,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "4x9T",
      "Pack: 200 pcs",
      "110MM",
      "3 Variants"
    ],
    "specs": {
      "Size / Model": "4x9T",
      "Quantity": "200 pcs",
      "Diameter": "110MM",
      "Arbor Hole": "20MM",
      "Type": "Turbo",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Size / Model",
        "Quantity",
        "Diameter",
        "Arbor Hole",
        "Type"
      ],
      "rows": [
        [
          "4x9T",
          "200 pcs",
          "110MM",
          "20MM",
          "Turbo"
        ],
        [
          "4″ Turbo",
          "200 pcs",
          "110MM",
          "20MM",
          "Turbo"
        ],
        [
          "4xRIM",
          "200 pcs",
          "110MM",
          "20MM",
          "Turbo"
        ]
      ]
    },
    "description": "Genuine Diamond Saw Blade Marble Blade Yorker Eco from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/diamond-saw-blade-marble-blade-yorker-eco/"
  },
  {
    "id": 7061,
    "name": "First Choice Super Thin Turbo (Hot Pressed)",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "super-thin-turbo-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/cat-diamond-saw.jpg",
    "rating": 4.7,
    "reviews": 65,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4”(110mm) Turbo",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4”(110mm) Turbo",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4”(110mm) Turbo",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine First Choice Super Thin Turbo (Hot Pressed) from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/first-choice-super-thin-turbo-hot-pressed/"
  },
  {
    "id": 7060,
    "name": "First Choice Super Thin Turbo",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "super-thin-turbo-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7060.png",
    "rating": 4.6,
    "reviews": 64,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4”(110mm) Turbo",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4”(110mm) Turbo",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4”(110mm) Turbo",
          "200 Pcs"
        ]
      ]
    },
    "description": "Super Thin Turbo Blade Online – Yorker Tools Centre Yorker Tools Centre is India’s trusted source to buy Super Thin Turbo Blade Online, offering a premium range of diamond turbo blades engineered for fast, clean, and chip-free cutting of marble, granite, ceramic tiles, porcelain, and stone surfaces. Designed for professionals who demand both speed and...",
    "permalink": "https://yorkertoolscentre.com/product/first-choice-super-thin-turbo/"
  },
  {
    "id": 7059,
    "name": "Yorker Pro Ultra Super Thin Turbo",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "super-thin-turbo-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/cat-diamond-saw.jpg",
    "rating": 4.9,
    "reviews": 63,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4”(110mm) Turbo",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4”(110mm) Turbo",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4”(110mm) Turbo",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Pro Ultra Super Thin Turbo from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-ultra-super-thin-turbo-2/"
  },
  {
    "id": 7058,
    "name": "Yorker Hot Press Turbo Blue",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "super-thin-turbo-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/cat-diamond-saw.jpg",
    "rating": 4.8,
    "reviews": 62,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4”(105mm) Turbo",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4”(105mm) Turbo",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4”(105mm) Turbo",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Hot Press Turbo Blue from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-hot-press-turbo-blue/"
  },
  {
    "id": 7057,
    "name": "Yorker Gold Super Thin Turbo",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "super-thin-turbo-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/cat-diamond-saw.jpg",
    "rating": 4.7,
    "reviews": 61,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4”(110mm) Turbo",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4”(110mm) Turbo",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4”(110mm) Turbo",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Gold Super Thin Turbo from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-gold-super-thin-turbo/"
  },
  {
    "id": 7056,
    "name": "Yorker Super Thin Mesh Turbo",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "super-thin-turbo-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7056.png",
    "rating": 4.6,
    "reviews": 60,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4”Mesh Turbo",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4”Mesh Turbo",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4”Mesh Turbo",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Super Thin Mesh Turbo from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-super-thin-mesh-turbo-2/"
  },
  {
    "id": 7055,
    "name": "Yorker Super Thin Turbo",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "super-thin-turbo-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7055.png",
    "rating": 4.9,
    "reviews": 59,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4”Turbo 8mm",
      "Pack: 200 Pcs",
      "2 Variants"
    ],
    "specs": {
      "Grit": "#4”Turbo 8mm",
      "Packing": "200 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4”Turbo 8mm",
          "200 Pcs"
        ],
        [
          "#4”Turbo 10mm",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Super Thin Turbo from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-super-thin-turbo/"
  },
  {
    "id": 7054,
    "name": "Yorker Zero Chipping",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "zero-chipping-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7054.jpg",
    "rating": 4.8,
    "reviews": 58,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4x9T",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4x9T",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4x9T",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Zero Chipping from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-zero-chipping/"
  },
  {
    "id": 7053,
    "name": "Yorker Pro Ultra Zero Chipping",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "zero-chipping-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7053.png",
    "rating": 4.7,
    "reviews": 57,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4x9T",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4x9T",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4x9T",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Pro Ultra Zero Chipping from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-ultra-zero-chipping/"
  },
  {
    "id": 7052,
    "name": "Zero Chipping Blade Gold",
    "brand": "Yorker",
    "series": "Diamond Saw Blades",
    "category": "diamond-blades",
    "categorySlugs": [
      "diamond-saw-blades",
      "zero-chipping-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7052.jpg",
    "rating": 4.6,
    "reviews": 56,
    "badge": "Diamond Saw Blades",
    "quickSpecs": [
      "#4x10T (Hot Press)",
      "Pack: 200 Pcs"
    ],
    "specs": {
      "Grit": "#4x10T (Hot Press)",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#4x10T (Hot Press)",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Zero Chipping Blade Gold from Yorker Tools Centre (Diamond Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/zero-chipping-blade-gold-2/"
  },
  {
    "id": 7051,
    "name": "Yorker TCT No.1",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7051.jpg",
    "rating": 4.9,
    "reviews": 55,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x30T",
      "20.00MM",
      "2.00MM",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#4x30T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "100 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x30T",
          "20.00MM",
          "2.00MM",
          "100 Pcs"
        ],
        [
          "#4x40T",
          "20.00MM",
          "2.00MM",
          "100 Pcs"
        ],
        [
          "#5x30T",
          "20.00MM",
          "2.00MM",
          "100 Pcs"
        ],
        [
          "#5x40T",
          "20.00MM",
          "2.00MM",
          "100 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker TCT No.1 from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-tct-no-1/"
  },
  {
    "id": 7049,
    "name": "Yorker TCT Saw Blade",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7049.jpeg",
    "rating": 4.7,
    "reviews": 53,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x30T",
      "20.00MM",
      "2.00MM",
      "18 Variants"
    ],
    "specs": {
      "Grit": "#4x30T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "200 Pcs",
      "Available Variants": "18 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x30T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#4x40T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x30T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x40T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#6x40T",
          "25.40MM",
          "2.30MM",
          "100 Pcs"
        ],
        [
          "#7x40T",
          "25.40MM",
          "2.30MM",
          "100 Pcs"
        ],
        [
          "#7x60T",
          "25.40MM",
          "2.30MM",
          "100 Pcs"
        ],
        [
          "#8x40T",
          "25.40MM",
          "2.60MM",
          "50 Pcs"
        ],
        [
          "#8x60T",
          "25.40MM",
          "2.60MM",
          "50 Pcs"
        ],
        [
          "#10x40T",
          "25.40MM",
          "2.80MM",
          "50 Pcs"
        ],
        [
          "#10x60T",
          "25.40MM",
          "2.80MM",
          "50 Pcs"
        ],
        [
          "#12X40T",
          "25.40MM",
          "30.2MM",
          "25 Pcs"
        ],
        [
          "#12X60T",
          "25.40MM",
          "30.2MM",
          "25 Pcs"
        ],
        [
          "#14X40T",
          "25.40MM",
          "30.2MM",
          "20 Pcs"
        ],
        [
          "#14X60T",
          "25.40MM",
          "30.2MM",
          "20 Pcs"
        ],
        [
          "#14X80T",
          "25.40MM",
          "30.2MM",
          "20 Pcs"
        ],
        [
          "#14X100T",
          "25.40MM",
          "30.2MM",
          "20 Pcs"
        ],
        [
          "#14X120T",
          "25.40MM",
          "30.2MM",
          "20 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker TCT Saw Blade from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-tct-saw-blade-2/"
  },
  {
    "id": 7047,
    "name": "Yorker Speed Marble Blade",
    "brand": "Yorker",
    "series": "Yorker Diamond Saw Blade",
    "category": "diamond-blades",
    "categorySlugs": [
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7047.png",
    "rating": 4.9,
    "reviews": 51,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Code: 4x9T",
      "110 MM",
      "20 MM",
      "3 Variants"
    ],
    "specs": {
      "Model": "4x9T",
      "Diameter": "110 MM",
      "Arbor Hole": "20 MM",
      "Type": "SEG",
      "Quantity": "200 Pcs.",
      "Available Variants": "3 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4x9T",
          "110 MM",
          "20 MM",
          "SEG",
          "200 Pcs."
        ],
        [
          "5x9T",
          "110 MM",
          "20 MM",
          "SEG",
          "200 Pcs."
        ],
        [
          "6x12T",
          "110 MM",
          "20 MM",
          "SEG",
          "200 Pcs."
        ]
      ]
    },
    "description": "Genuine Yorker Speed Marble Blade from Yorker Tools Centre (Yorker Diamond Saw Blade). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-speed-marble-blade/"
  },
  {
    "id": 7048,
    "name": "No.1 Aluminium Cutting TCT Saw Blade",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-aluminum"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7048.jpeg",
    "rating": 4.6,
    "reviews": 52,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#10x100T",
      "20.00MM",
      "2.00MM",
      "5 Variants"
    ],
    "specs": {
      "Grit": "#10x100T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "20 Pcs",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#10x100T",
          "20.00MM",
          "2.00MM",
          "20 Pcs"
        ],
        [
          "#12x100T",
          "20.00MM",
          "2.00MM",
          "20 Pcs"
        ],
        [
          "#12x120T",
          "20.00MM",
          "2.30MM",
          "20 Pcs"
        ],
        [
          "#14x100T",
          "20.00MM",
          "2.30MM",
          "10 Pcs"
        ],
        [
          "#14x120T",
          "25.40MM",
          "2.30MM",
          "10 Pcs"
        ]
      ]
    },
    "description": "Genuine No.1 Aluminium Cutting TCT Saw Blade from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/no-1-aluminium-cutting-tct-saw-blade/"
  },
  {
    "id": 7046,
    "name": "Yorker TCT Saw Blade",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7046.jpeg",
    "rating": 4.8,
    "reviews": 50,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x12T",
      "20.00MM",
      "2.00MM",
      "2 Variants"
    ],
    "specs": {
      "Grit": "#4x12T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "200 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x12T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x12T",
          "20.00MM",
          "2.00mm",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker TCT Saw Blade from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-tct-saw-blade/"
  },
  {
    "id": 7044,
    "name": "Yorker Star TCT Saw Blade",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7044.jpg",
    "rating": 4.6,
    "reviews": 48,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x30T",
      "20.00MM",
      "2.00MM",
      "2 Variants"
    ],
    "specs": {
      "Grit": "#4x30T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "200 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x30T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#4x40T",
          "20.00MM",
          "2.00mm",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Star TCT Saw Blade from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-star-tct-saw-blade/"
  },
  {
    "id": 7043,
    "name": "Marble Blade Yorker Guarantee for cut 200 feet Granite",
    "brand": "Yorker",
    "series": "Yorker Diamond Saw Blade",
    "category": "diamond-blades",
    "categorySlugs": [
      "yorker-diamond-saw-blade"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7043.jpg",
    "rating": 4.9,
    "reviews": 47,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Code: 4×9T",
      "110 MM",
      "20 MM",
      "12 Variants"
    ],
    "specs": {
      "Model": "4×9T",
      "Diameter": "110 MM",
      "Arbor Hole": "20 MM",
      "Type": "10 SEG",
      "Quantity": "200 Pcs",
      "Available Variants": "12 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Model",
        "Diameter",
        "Arbor Hole",
        "Type",
        "Quantity"
      ],
      "rows": [
        [
          "4×9T",
          "110 MM",
          "20 MM",
          "10 SEG",
          "200 Pcs"
        ],
        [
          "4×16T",
          "110 MM",
          "20 MM",
          "10 SEG",
          "200 Pcs"
        ],
        [
          "4×RIM",
          "110 MM",
          "20 MM",
          "RIM",
          "200 Pcs"
        ],
        [
          "4×Turbo",
          "110 MM",
          "20 MM",
          "TURBO",
          "200 Pcs"
        ],
        [
          "5×9T",
          "110 MM",
          "20 MM",
          "10 SEG",
          "200 Pcs"
        ],
        [
          "5×RIM",
          "110 MM",
          "20 MM",
          "RIM",
          "200 Pcs"
        ],
        [
          "5×Turbo",
          "110 MM",
          "20 MM",
          "TURBO",
          "200 Pcs"
        ],
        [
          "6×12T",
          "110 MM",
          "20 MM",
          "10 SEG",
          "100 Pcs"
        ],
        [
          "6×RIM",
          "110 MM",
          "20 MM",
          "RIM",
          "100 Pcs"
        ],
        [
          "7×14T",
          "110 MM",
          "20 MM",
          "10 SEG",
          "100 Pcs"
        ],
        [
          "8×14T",
          "110 MM",
          "20 MM",
          "10 SEG",
          "50 Pcs"
        ],
        [
          "14×24T",
          "110 MM",
          "20 MM",
          "10 SEG",
          "15 Pcs"
        ]
      ]
    },
    "description": "Genuine Marble Blade Yorker Guarantee for cut 200 feet Granite from Yorker Tools Centre (Yorker Diamond Saw Blade). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-blade-yorker-guarantee-for-cut-200-feet-granite/"
  },
  {
    "id": 7042,
    "name": "HI-KIKO TCT Saw Blades",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7042.jpg",
    "rating": 4.8,
    "reviews": 46,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x12T",
      "20.00MM",
      "2.00MM",
      "2 Variants"
    ],
    "specs": {
      "Grit": "#4x12T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "200 Pcs",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x12T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x12T",
          "20.00MM",
          "2.00mm",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine HI-KIKO TCT Saw Blades from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/hi-kiko-tct-saw-blades/"
  },
  {
    "id": 7040,
    "name": "TCT Yorker Professional",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7040.jpg",
    "rating": 4.6,
    "reviews": 44,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x30T",
      "20.00MM",
      "2.00MM",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#4x30T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "200 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x30T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#4x40T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x30T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x40T",
          "20.00MM",
          "2.30MM",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine TCT Yorker Professional from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/tct-yorker-professional/"
  },
  {
    "id": 7039,
    "name": "TCT Yorker Plus",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7039.jpg",
    "rating": 4.9,
    "reviews": 43,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x30T",
      "20.00MM",
      "2.00MM",
      "5 Variants"
    ],
    "specs": {
      "Grit": "#4x30T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "200 Pcs",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x30T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#4x40T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x30T",
          "20.00MM",
          "2.30MM",
          "200 Pcs"
        ],
        [
          "#5x40T",
          "20.00MM",
          "2.30MM",
          "200 Pcs"
        ],
        [
          "#6x40T",
          "25.40MM",
          "2.30MM",
          "100 Pcs"
        ]
      ]
    },
    "description": "Genuine TCT Yorker Plus from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/tct-yorker-plus/"
  },
  {
    "id": 7037,
    "name": "Yorker Pro Plus TCT Circular",
    "brand": "Yorker",
    "series": "TCT Saw Blades",
    "category": "tct-blades",
    "categorySlugs": [
      "tct-saw-blades",
      "tct-saw-blades-wooden"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7037.jpg",
    "rating": 4.7,
    "reviews": 41,
    "badge": "TCT Saw Blades",
    "quickSpecs": [
      "#4x30T",
      "20.00MM",
      "2.00MM",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#4x30T",
      "Bore Size": "20.00MM",
      "Thickness": "2.00MM",
      "Packing": "200 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Bore Size",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#4x30T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#4x40T",
          "20.00MM",
          "2.00MM",
          "200 Pcs"
        ],
        [
          "#5x30T",
          "20.00MM",
          "2.30MM",
          "200 Pcs"
        ],
        [
          "#5x40T",
          "20.00MM",
          "2.30MM",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Pro Plus TCT Circular from Yorker Tools Centre (TCT Saw Blades). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-plus-tct-circular/"
  },
  {
    "id": 7036,
    "name": "Velcro Sandpaper Blue Colour",
    "brand": "Yorker",
    "series": "Velcro Paper",
    "category": "abrasives",
    "categorySlugs": [
      "velcro-paper"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7036.jpg",
    "rating": 4.6,
    "reviews": 40,
    "badge": "Velcro Paper",
    "quickSpecs": [
      "#40",
      "125MM",
      "Pack: 960 Pcs",
      "5 Variants"
    ],
    "specs": {
      "Grit": "#40",
      "Diameter": "125MM",
      "Packing": "960 Pcs",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Packing"
      ],
      "rows": [
        [
          "#40",
          "125MM",
          "960 Pcs"
        ],
        [
          "#60",
          "125MM",
          "1200 Pcs"
        ],
        [
          "#80",
          "125MM",
          "1200 Pcs"
        ],
        [
          "#100",
          "125MM",
          "1200 Pcs"
        ],
        [
          "#120",
          "125MM",
          "1200 Pcs"
        ]
      ]
    },
    "description": "Genuine Velcro Sandpaper Blue Colour from Yorker Tools Centre (Velcro Paper). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/velcro-sandpaper-blue-colour/"
  },
  {
    "id": 7009,
    "name": "Waterproof Sandpaper",
    "brand": "Yorker",
    "series": "Water proof Sandpaper",
    "category": "abrasives",
    "categorySlugs": [
      "water-proof-sandpaper"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-7009.png",
    "rating": 4.7,
    "reviews": 193,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "#150",
      "Pack: 1000 Pcs",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#150",
      "Packing": "1000 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Packing"
      ],
      "rows": [
        [
          "#150",
          "1000 Pcs"
        ],
        [
          "#220",
          "1000 Pcs"
        ],
        [
          "#320",
          "1000 Pcs"
        ],
        [
          "#400",
          "1000 Pcs"
        ]
      ]
    },
    "description": "Genuine Waterproof Sandpaper from Yorker Tools Centre (Water proof Sandpaper). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/waterproof-sandpaper/"
  },
  {
    "id": 6999,
    "name": "Felt Buff Pad",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "polishing-pad"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6999.jpg",
    "rating": 4.9,
    "reviews": 183,
    "badge": "Abrasives",
    "quickSpecs": [
      "#0",
      "100MM",
      "14mm",
      "7 Variants"
    ],
    "specs": {
      "Grit": "#0",
      "Diameter": "100MM",
      "Thickness": "14mm",
      "Packing": "400 Pcs",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#0",
          "100MM",
          "14mm",
          "400 Pcs"
        ],
        [
          "#1",
          "100MM",
          "14mm",
          "400 Pcs"
        ],
        [
          "#2",
          "100MM",
          "14mm",
          "400 Pcs"
        ],
        [
          "#3",
          "100MM",
          "14mm",
          "400 Pcs"
        ],
        [
          "#4",
          "100MM",
          "14mm",
          "400 Pcs"
        ],
        [
          "#5",
          "100MM",
          "14mm",
          "400 Pcs"
        ],
        [
          "#6",
          "100MM",
          "14mm",
          "400 Pcs"
        ]
      ]
    },
    "description": "Genuine Felt Buff Pad from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/felt-buff-pad/"
  },
  {
    "id": 6998,
    "name": "Professional Flap Disc 100 mm",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "flap-disc"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6998.jpg",
    "rating": 4.8,
    "reviews": 182,
    "badge": "Abrasives",
    "quickSpecs": [
      "#60",
      "100MM",
      "Pack: 2000 Pcs",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#60",
      "Diameter": "100MM",
      "Packing": "2000 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Packing"
      ],
      "rows": [
        [
          "#60",
          "100MM",
          "2000 Pcs"
        ],
        [
          "#80",
          "100MM",
          "200 Pcs"
        ],
        [
          "#100",
          "100MM",
          "200 Pcs"
        ],
        [
          "#120",
          "100MM",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Professional Flap Disc 100 mm from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-flap-disc-100-mm/"
  },
  {
    "id": 6997,
    "name": "Professional Flap Disc (100 mm) (New Quality)",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "flap-disc"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6997.jpg",
    "rating": 4.7,
    "reviews": 181,
    "badge": "Abrasives",
    "quickSpecs": [
      "#60",
      "100MM",
      "Pack: 2000 Pcs",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#60",
      "Diameter": "100MM",
      "Packing": "2000 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Packing"
      ],
      "rows": [
        [
          "#60",
          "100MM",
          "2000 Pcs"
        ],
        [
          "#80",
          "100MM",
          "200 Pcs"
        ],
        [
          "#100",
          "100MM",
          "200 Pcs"
        ],
        [
          "#120",
          "100MM",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Professional Flap Disc (100 mm) (New Quality) from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-flap-disc-100-mm-new-quality/"
  },
  {
    "id": 6995,
    "name": "Flap Disc (100 mm)",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "flap-disc"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6995.png",
    "rating": 4.9,
    "reviews": 179,
    "badge": "Abrasives",
    "quickSpecs": [
      "#60",
      "100MM",
      "Pack: 2000 Pcs",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#60",
      "Diameter": "100MM",
      "Packing": "2000 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Packing"
      ],
      "rows": [
        [
          "#60",
          "100MM",
          "2000 Pcs"
        ],
        [
          "#80",
          "100MM",
          "200 Pcs"
        ],
        [
          "#100",
          "100MM",
          "200 Pcs"
        ],
        [
          "#120",
          "100MM",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Flap Disc (100 mm) from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/flap-disc-100-mm/"
  },
  {
    "id": 6992,
    "name": "Velcro Sandpaper 125mm",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "velcro-paper"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6992.jpg",
    "rating": 4.6,
    "reviews": 176,
    "badge": "Abrasives",
    "quickSpecs": [
      "#36",
      "125MM",
      "Pack: 2000 Pcs",
      "6 Variants"
    ],
    "specs": {
      "Grit": "#36",
      "Diameter": "125MM",
      "Packing": "2000 Pcs",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Packing"
      ],
      "rows": [
        [
          "#36",
          "125MM",
          "2000 Pcs"
        ],
        [
          "#46",
          "125MM",
          "2000 Pcs"
        ],
        [
          "#60",
          "125MM",
          "2000 Pcs"
        ],
        [
          "#80",
          "125MM",
          "2000 Pcs"
        ],
        [
          "#100",
          "125MM",
          "2000 Pcs"
        ],
        [
          "#120",
          "125MM",
          "2000 Pcs"
        ]
      ]
    },
    "description": "Genuine Velcro Sandpaper 125mm from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/velcro-sandpaper-125mm/"
  },
  {
    "id": 6990,
    "name": "Pro Fiber Disc",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "fiber-disc"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6990.jpg",
    "rating": 4.8,
    "reviews": 174,
    "badge": "Abrasives",
    "quickSpecs": [
      "#24",
      "125MM",
      "0.8MM",
      "6 Variants"
    ],
    "specs": {
      "Grit": "#24",
      "Diameter": "125MM",
      "Thickness": "0.8MM",
      "Packing": "1000 Pcs",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#24",
          "125MM",
          "0.8MM",
          "1000 Pcs"
        ],
        [
          "#36",
          "125MM",
          "0.8MM",
          "1000 Pcs"
        ],
        [
          "#60",
          "125MM",
          "0.8MM",
          "1000 Pcs"
        ],
        [
          "#80",
          "125MM",
          "0.8MM",
          "1000 Pcs"
        ],
        [
          "#100",
          "125MM",
          "0.8MM",
          "1000 Pcs"
        ],
        [
          "#120",
          "125MM",
          "0.8MM",
          "1000 Pcs"
        ]
      ]
    },
    "description": "Genuine Pro Fiber Disc from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-fiber-disc/"
  },
  {
    "id": 6989,
    "name": "Fiber Disc 125mm",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "fiber-disc"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6989.jpg",
    "rating": 4.7,
    "reviews": 173,
    "badge": "Abrasives",
    "quickSpecs": [
      "#24",
      "100MM",
      "0.6MM",
      "7 Variants"
    ],
    "specs": {
      "Grit": "#24",
      "Diameter": "100MM",
      "Thickness": "0.6MM",
      "Packing": "1000 Pcs",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Thickness",
        "Packing"
      ],
      "rows": [
        [
          "#24",
          "100MM",
          "0.6MM",
          "1000 Pcs"
        ],
        [
          "#36",
          "100MM",
          "0.6MM",
          "1000 Pcs"
        ],
        [
          "#50",
          "100MM",
          "0.6MM",
          "1000 Pcs"
        ],
        [
          "#60",
          "100MM",
          "0.6MM",
          "1000 Pcs"
        ],
        [
          "#80",
          "100MM",
          "0.6MM",
          "1000 Pcs"
        ],
        [
          "#100",
          "100MM",
          "0.6MM",
          "1000 Pcs"
        ],
        [
          "#120",
          "100MM",
          "0.6MM",
          "1000 Pcs"
        ]
      ]
    },
    "description": "Genuine Fiber Disc 125mm from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/fiber-disc-125mm/"
  },
  {
    "id": 6988,
    "name": "Professional GC Wheel",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "gc-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6988.jpg",
    "rating": 4.6,
    "reviews": 172,
    "badge": "Abrasives",
    "quickSpecs": [
      "#46",
      "103MM",
      "2.80MM",
      "4 Variants"
    ],
    "specs": {
      "Grit": "#46",
      "Diameter": "103MM",
      "Thickness": "2.80MM",
      "Arbor Hole": "16MM",
      "Packing": "240 Pcs",
      "Available Variants": "4 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "#46",
          "103MM",
          "2.80MM",
          "16MM",
          "240 Pcs"
        ],
        [
          "#60",
          "103MM",
          "2.80MM",
          "16MM",
          "240 Pcs"
        ],
        [
          "#80",
          "103MM",
          "2.80MM",
          "16MM",
          "240 Pcs"
        ],
        [
          "#120",
          "103MM",
          "2.80MM",
          "16MM",
          "240 Pcs"
        ]
      ]
    },
    "description": "Genuine Professional GC Wheel from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-gc-wheel/"
  },
  {
    "id": 6987,
    "name": "GC Wheel",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "gc-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6987.jpg",
    "rating": 4.9,
    "reviews": 171,
    "badge": "Abrasives",
    "quickSpecs": [
      "#60",
      "103MM",
      "2.80MM"
    ],
    "specs": {
      "Grit": "#60",
      "Diameter": "103MM",
      "Thickness": "2.80MM",
      "Arbor Hole": "16MM",
      "Packing": "400 Pcs"
    },
    "specTable": {
      "headers": [
        "Grit",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "#60",
          "103MM",
          "2.80MM",
          "16MM",
          "400 Pcs"
        ]
      ]
    },
    "description": "Genuine GC Wheel from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/gc-wheel/"
  },
  {
    "id": 6984,
    "name": "Grinding Wheel",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "grinding-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6984.jpg",
    "rating": 4.6,
    "reviews": 168,
    "badge": "Abrasives",
    "quickSpecs": [
      "4”x6mm Black",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4”x6mm Black",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4”x6mm Black",
          "107MM",
          "1.2MM",
          "16MM",
          "200 Pcs"
        ],
        [
          "4”x6mm Green",
          "107MM",
          "1.2MM",
          "16MM",
          "200 Pcs"
        ],
        [
          "4”x6mm Brown",
          "107MM",
          "1.2MM",
          "16MM",
          "200 Pcs"
        ],
        [
          "5”x6mm Black",
          "125MM",
          "1.5MM",
          "22.2MM",
          "100 Pcs"
        ],
        [
          "7”x6mm Black",
          "180MM",
          "1.8MM",
          "22.2MM",
          "50 Pcs"
        ]
      ]
    },
    "description": "Genuine Grinding Wheel from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/grinding-wheel/"
  },
  {
    "id": 6983,
    "name": "Yorker Pro Plus Grinding Wheel",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "grinding-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6983.jpg",
    "rating": 4.9,
    "reviews": 167,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″x6mm Green",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″x6mm Green",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "200 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″x6mm Green",
          "107MM",
          "1.2MM",
          "16MM",
          "200 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Pro Plus Grinding Wheel from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-plus-grinding-wheel/"
  },
  {
    "id": 6982,
    "name": "Yorker Pro Plus cut off Wheel",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "cut-off-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6982.png",
    "rating": 4.8,
    "reviews": 166,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″ Single Net (Gre",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″ Single Net (Green)",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "800 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″ Single Net (Green)",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "4″ Double Net (Green)",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "4″ Double Net (Red)",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "4″ Double Net (Black)",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "5″ Double Net (Red)",
          "125MM",
          "1.5MM",
          "22.2MM",
          "600 Pcs"
        ],
        [
          "5″ Double Net (Green)",
          "125MM",
          "1.5MM",
          "22.2MM",
          "600 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Pro Plus cut off Wheel from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-pro-plus-cut-off-wheel/"
  },
  {
    "id": 6981,
    "name": "Professional Cut off Wheel Black, Brown & Green",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "cut-off-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6981.jpg",
    "rating": 4.7,
    "reviews": 165,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″ Single Net",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″ Single Net",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "800 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″ Single Net",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "4″ Double Net",
          "107MM",
          "1.2MM",
          "16MM",
          "900 Pcs"
        ],
        [
          "14″ Double Net",
          "355MM",
          "2.8MM",
          "25.4MM",
          "30 Pcs"
        ],
        [
          "14″ Single Net",
          "355MM",
          "2.8MM",
          "25.4MM",
          "40 Pcs"
        ]
      ]
    },
    "description": "Genuine Professional Cut off Wheel Black, Brown & Green from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/professional-cut-off-wheel-black-brown-green/"
  },
  {
    "id": 6980,
    "name": "Magic Cut off Wheel 4 In 1 Colours Box",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "cut-off-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6980.jpg",
    "rating": 4.6,
    "reviews": 164,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″ Double Net",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″ Double Net",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "900 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″ Double Net",
          "107MM",
          "1.2MM",
          "16MM",
          "900 Pcs"
        ]
      ]
    },
    "description": "Genuine Magic Cut off Wheel 4 In 1 Colours Box from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/magic-cut-off-wheel-4-in-1-colours-box/"
  },
  {
    "id": 6979,
    "name": "Yorker Plus Advance Cut off Wheel Brownee",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "cut-off-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6979.png",
    "rating": 4.9,
    "reviews": 163,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″ Double Net",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″ Double Net",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "800 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″ Double Net",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Plus Advance Cut off Wheel Brownee from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-plus-advance-cut-off-wheel-brownee/"
  },
  {
    "id": 6978,
    "name": "Yorker Cut off Wheel Green X",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "cut-off-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6978.jpg",
    "rating": 4.8,
    "reviews": 162,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″ Double Net",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″ Double Net",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "800 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″ Double Net",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "14″ Double Net",
          "355MM",
          "2.8MM",
          "25.4MM",
          "25 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Cut off Wheel Green X from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-cut-off-wheel-green-x/"
  },
  {
    "id": 6977,
    "name": "Yorker Cut off Wheel Brownee",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "cut-off-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6977.jpg",
    "rating": 4.7,
    "reviews": 161,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″ Double Net",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″ Double Net",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "800 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″ Double Net",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "5″ Double Net",
          "125MM",
          "1.5MM",
          "22.2MM",
          "500 Pcs"
        ],
        [
          "7″ Double Net",
          "180MM",
          "1.8MM",
          "22.2MM",
          "400 Pcs"
        ],
        [
          "14″ Double Net",
          "355MM",
          "2.8MM",
          "25.4MM",
          "25 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Cut off Wheel Brownee from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-cut-off-wheel-brownee/"
  },
  {
    "id": 6975,
    "name": "Yorker Cut off Wheel Black",
    "brand": "Yorker",
    "series": "Abrasives",
    "category": "abrasives",
    "categorySlugs": [
      "abrasives",
      "cut-off-wheel"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6975.jpg",
    "rating": 4.9,
    "reviews": 159,
    "badge": "Abrasives",
    "quickSpecs": [
      "4″ Double Net",
      "107MM",
      "1.2MM"
    ],
    "specs": {
      "Product": "4″ Double Net",
      "Diameter": "107MM",
      "Thickness": "1.2MM",
      "Arbor Hole": "16MM",
      "Packing": "800 Pcs"
    },
    "specTable": {
      "headers": [
        "Product",
        "Diameter",
        "Thickness",
        "Arbor Hole",
        "Packing"
      ],
      "rows": [
        [
          "4″ Double Net",
          "107MM",
          "1.2MM",
          "16MM",
          "800 Pcs"
        ],
        [
          "5″ Double Net",
          "125MM",
          "1.5MM",
          "22.2MM",
          "500 Pcs"
        ],
        [
          "14″ Double Net",
          "355MM",
          "2.8MM",
          "25.4MM",
          "25 Pcs"
        ]
      ]
    },
    "description": "Genuine Yorker Cut off Wheel Black from Yorker Tools Centre (Abrasives). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-cut-off-wheel-black/"
  },
  {
    "id": 6974,
    "name": "Electric Blower",
    "brand": "Yorker",
    "series": "Yorker FirstChoice Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-firstchoice-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6974.jpg",
    "rating": 4.8,
    "reviews": 158,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model No",
      "1206"
    ],
    "specs": {
      "Model Name": "Model No",
      "FC-28EV": "1206"
    },
    "specTable": {
      "headers": [
        "Model Name",
        "FC-28EV"
      ],
      "rows": [
        [
          "Model No",
          "1206"
        ],
        [
          "Color",
          "Black, Green"
        ],
        [
          "Packing",
          "12 Pcs"
        ],
        [
          "Description",
          "Electric Blower"
        ]
      ]
    },
    "description": "Genuine Electric Blower from Yorker Tools Centre (Yorker FirstChoice Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/electric-blower/"
  },
  {
    "id": 6973,
    "name": "Marble Cutter",
    "brand": "Yorker",
    "series": "Yorker FirstChoice Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-firstchoice-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6973.png",
    "rating": 4.7,
    "reviews": 157,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model No",
      "1205"
    ],
    "specs": {
      "Model Name": "Model No",
      "FC-CM4SB": "1205"
    },
    "specTable": {
      "headers": [
        "Model Name",
        "FC-CM4SB"
      ],
      "rows": [
        [
          "Model No",
          "1205"
        ],
        [
          "Color",
          "Silver, Green"
        ],
        [
          "Packing",
          "6 Pcs"
        ],
        [
          "Description",
          "Marble Cutter"
        ]
      ]
    },
    "description": "Marble Cutter Manufacturer in India – Yorker Tools Centre Looking for a reliable Marble Cutter Manufacturer in India? Yorker Tools Centre delivers precision-engineered marble cutting machines trusted by contractors, masons, and construction professionals nationwide. Whether you need tools for marble, granite, ceramic tiles, or stone slabs — we have the...",
    "permalink": "https://yorkertoolscentre.com/product/marble-cutter/"
  },
  {
    "id": 6971,
    "name": "Marble Cutter 4SA",
    "brand": "Yorker",
    "series": "Yorker FirstChoice Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-firstchoice-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6971.png",
    "rating": 4.9,
    "reviews": 155,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model No",
      "1204"
    ],
    "specs": {
      "Model Name": "Model No",
      "FC-CM4SA": "1204"
    },
    "specTable": {
      "headers": [
        "Model Name",
        "FC-CM4SA"
      ],
      "rows": [
        [
          "Model No",
          "1204"
        ],
        [
          "Color",
          "Green, Yellow"
        ],
        [
          "Packing",
          "6 Pcs"
        ],
        [
          "Description",
          "Marble Cutter 4SA"
        ]
      ]
    },
    "description": "Genuine Marble Cutter 4SA from Yorker Tools Centre (Yorker FirstChoice Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-cutter-4sa/"
  },
  {
    "id": 6970,
    "name": "D Wall Rotary Hammer",
    "brand": "Yorker",
    "series": "Yorker FirstChoice Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-firstchoice-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6970.jpg",
    "rating": 4.8,
    "reviews": 154,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model No",
      "1203-D"
    ],
    "specs": {
      "Model Name": "Model No",
      "DW 2-26": "1203-D"
    },
    "specTable": {
      "headers": [
        "Model Name",
        "DW 2-26"
      ],
      "rows": [
        [
          "Model No",
          "1203-D"
        ],
        [
          "Color",
          "Black, Yellow"
        ],
        [
          "Packing",
          "5 Pcs"
        ],
        [
          "Description",
          "D Wall Rotary Hammer"
        ]
      ]
    },
    "description": "Genuine D Wall Rotary Hammer from Yorker Tools Centre (Yorker FirstChoice Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/d-wall-rotary-hammer-2/"
  },
  {
    "id": 6969,
    "name": "Angle Grinder FC-6100",
    "brand": "Yorker",
    "series": "Yorker FirstChoice Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-firstchoice-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6969.jpg",
    "rating": 4.7,
    "reviews": 153,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model No",
      "1202"
    ],
    "specs": {
      "Model Name": "Model No",
      "FC-6100": "1202"
    },
    "specTable": {
      "headers": [
        "Model Name",
        "FC-6100"
      ],
      "rows": [
        [
          "Model No",
          "1202"
        ],
        [
          "Color",
          "Black, Blue"
        ],
        [
          "Packing",
          "8 Pcs"
        ],
        [
          "Description",
          "Angle Grinder"
        ]
      ]
    },
    "description": "Genuine Angle Grinder FC-6100 from Yorker Tools Centre (Yorker FirstChoice Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder-2/"
  },
  {
    "id": 6967,
    "name": "Angle Grinder FC-801",
    "brand": "Yorker",
    "series": "Yorker FirstChoice Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-firstchoice-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6967.jpg",
    "rating": 4.9,
    "reviews": 151,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model No",
      "1201"
    ],
    "specs": {
      "Model Name": "Model No",
      "FC-801": "1201"
    },
    "specTable": {
      "headers": [
        "Model Name",
        "FC-801"
      ],
      "rows": [
        [
          "Model No",
          "1201"
        ],
        [
          "Color",
          "Black, Yellow"
        ],
        [
          "Packing",
          "10Pcs"
        ],
        [
          "Description",
          "Angle Grinder"
        ]
      ]
    },
    "description": "Genuine Angle Grinder FC-801 from Yorker Tools Centre (Yorker FirstChoice Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder/"
  },
  {
    "id": 6965,
    "name": "TILE VIBRATION YK TTV-12/21V",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6965.png",
    "rating": 4.7,
    "reviews": 149,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-TTV12/21V",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-TTV12/21V",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-TTV12/21V"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Battery Voltage",
          "12 / 21 V"
        ],
        [
          "Input Power",
          "200 mAh"
        ],
        [
          "No Load Speed",
          "0–7500 BPM"
        ]
      ]
    },
    "description": "Genuine TILE VIBRATION YK TTV-12/21V from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/tile-vibration-yk-ttv-12-21v/"
  },
  {
    "id": 6964,
    "name": "CORDLESS PRO WRENCH",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6964.png",
    "rating": 4.6,
    "reviews": 148,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-PW21V",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PW21V",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PW21V"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Battery Voltage",
          "12 V"
        ],
        [
          "Input Power",
          "200 mAh"
        ],
        [
          "No Load Speed",
          "0–7500 BPM"
        ]
      ]
    },
    "description": "Genuine CORDLESS PRO WRENCH from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-pro-wrench/"
  },
  {
    "id": 6958,
    "name": "PRO-0835K DEMOLITION HAMMER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6958.jpg",
    "rating": 4.8,
    "reviews": 142,
    "badge": "Pro Series",
    "quickSpecs": [
      "Item Code / Mode…",
      "YK-PRO-0835K",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Item Code / Model Name",
      "Details": "YK-PRO-0835K",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code / Model Name",
          "YK-PRO-0835K"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1800 W"
        ],
        [
          "No Load Speed",
          "4000 RPM"
        ],
        [
          "Diameter / Tool Size",
          "Q30 mm"
        ]
      ]
    },
    "description": "Genuine PRO-0835K DEMOLITION HAMMER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-0835k-demolition-hammer/"
  },
  {
    "id": 6957,
    "name": "YK-0810 DEMOLITION HAMMER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6957.jpg",
    "rating": 4.7,
    "reviews": 141,
    "badge": "Pro Series",
    "quickSpecs": [
      "Item Code / Mode…",
      "YK-PRO-0810",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Item Code / Model Name",
      "Details": "YK-PRO-0810",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code / Model Name",
          "YK-PRO-0810"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1200 W"
        ],
        [
          "No Load Speed",
          "3000 RPM"
        ],
        [
          "Diameter",
          "65 mm"
        ]
      ]
    },
    "description": "Genuine YK-0810 DEMOLITION HAMMER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yk-0810-demolition-hammer/"
  },
  {
    "id": 6956,
    "name": "PRO ELECTRIC PLANER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6956.jpg",
    "rating": 4.6,
    "reviews": 140,
    "badge": "Pro Series",
    "quickSpecs": [
      "Item Code / Mode…",
      "YK-PRO-1982",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Item Code / Model Name",
      "Details": "YK-PRO-1982",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code / Model Name",
          "YK-PRO-1982"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1250 W"
        ],
        [
          "No Load Speed",
          "16500 RPM"
        ],
        [
          "Planing Size",
          "82 × 2 mm"
        ]
      ]
    },
    "description": "Genuine PRO ELECTRIC PLANER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-electric-planer/"
  },
  {
    "id": 6955,
    "name": "PRO-26 ROTARY HAMMER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6955.jpg",
    "rating": 4.9,
    "reviews": 139,
    "badge": "Pro Series",
    "quickSpecs": [
      "Item Code / Mode…",
      "YK-PRO-26",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Item Code / Model Name",
      "Details": "YK-PRO-26",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code / Model Name",
          "YK-PRO-26"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "800 W"
        ],
        [
          "No Load Speed",
          "1100 RPM"
        ],
        [
          "Drilling Capacity",
          "26 mm"
        ]
      ]
    },
    "description": "Genuine PRO-26 ROTARY HAMMER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-26-rotary-hammer/"
  },
  {
    "id": 6954,
    "name": "PRO-65SA DEMOLITION HAMMER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6954.jpg",
    "rating": 4.8,
    "reviews": 138,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model Name",
      "YK-PRO65SA",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PRO65SA",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PRO65SA"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1450 W"
        ],
        [
          "No Load Speed",
          "1500 BPM"
        ],
        [
          "Tool Holder",
          "HEX 30 mm"
        ]
      ]
    },
    "description": "Genuine PRO-65SA DEMOLITION HAMMER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-65sa-demolition-hammer/"
  },
  {
    "id": 6953,
    "name": "PRO-7800 GASOLINE CHAIN SAW",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6953.jpg",
    "rating": 4.7,
    "reviews": 137,
    "badge": "Pro Series",
    "quickSpecs": [
      "Item Code / Mode…",
      "YK-PRO-7800",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Item Code / Model Name",
      "Details": "YK-PRO-7800",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code / Model Name",
          "YK-PRO-7800"
        ],
        [
          "Skid Length",
          "559 mm (22″)"
        ],
        [
          "Switch Lock Button",
          "Yes"
        ],
        [
          "Input Power",
          "2600 W"
        ],
        [
          "No Load Speed",
          "2800 RPM"
        ],
        [
          "Displacement",
          "78 CC"
        ],
        [
          "Oil Tank Capacity",
          "0.55 L"
        ],
        [
          "Fuel Tank Capacity",
          "0.26 L"
        ]
      ]
    },
    "description": "Genuine PRO-7800 GASOLINE CHAIN SAW from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-7800-gasoline-chain-saw/"
  },
  {
    "id": 6952,
    "name": "PRO-6200CC GASOLINE CHAIN SAW",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6952.jpg",
    "rating": 4.6,
    "reviews": 136,
    "badge": "Pro Series",
    "quickSpecs": [
      "Item Code / Mode…",
      "YK-PRO-6200CC",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Item Code / Model Name",
      "Details": "YK-PRO-6200CC",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code / Model Name",
          "YK-PRO-6200CC"
        ],
        [
          "Skid Length",
          "559 mm (22″)"
        ],
        [
          "Switch Lock Button",
          "Yes"
        ],
        [
          "Input Power",
          "2.9 kW"
        ],
        [
          "No Load Speed",
          "2800 RPM"
        ],
        [
          "Displacement",
          "62 CC"
        ],
        [
          "Oil Tank Capacity",
          "0.55 L"
        ],
        [
          "Fuel Tank Capacity",
          "0.26 L"
        ],
        [
          "Brand / Supplier",
          "Yorker Tools Centre"
        ]
      ]
    },
    "description": "Genuine PRO-6200CC GASOLINE CHAIN SAW from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-6200cc-gasoline-chain-saw/"
  },
  {
    "id": 6951,
    "name": "PRO-11E DEMOLITION HAMMER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6951.jpg",
    "rating": 4.9,
    "reviews": 135,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model Name",
      "YK-PRO-11E",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PRO-11E",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PRO-11E"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1680 W"
        ],
        [
          "No Load Speed",
          "900–1890 RPM"
        ]
      ]
    },
    "description": "Genuine PRO-11E DEMOLITION HAMMER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-11e-demolition-hammer/"
  },
  {
    "id": 6950,
    "name": "PRO-MT950 PAINT MIXER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6950.jpg",
    "rating": 4.8,
    "reviews": 134,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model Name",
      "YK-MT950",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-MT950",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-MT950"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220-240 V"
        ],
        [
          "No Load Speed",
          "0-900 RPM"
        ],
        [
          "Rotating Speed",
          "950 RPM"
        ],
        [
          "Mixing Plate",
          "120 mm"
        ]
      ]
    },
    "description": "Genuine PRO-MT950 PAINT MIXER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-mt950-paint-mixer/"
  },
  {
    "id": 6949,
    "name": "PRO-CV1650 CONCRETE VIBRATOR",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6949.png",
    "rating": 4.7,
    "reviews": 133,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model Name",
      "YK-CV1650",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-CV1650",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-CV1650"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1650 W"
        ],
        [
          "No Load Speed",
          "4000 RPM"
        ],
        [
          "Vibrating Rod Size",
          "250/500 L/min"
        ]
      ]
    },
    "description": "Genuine PRO-CV1650 CONCRETE VIBRATOR from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-cv1650-concrete-vibrator/"
  },
  {
    "id": 6948,
    "name": "PRO-CS16 16″ CHAIN SAW",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6948.jpg",
    "rating": 4.6,
    "reviews": 132,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model Name",
      "YK-PROCS16",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PROCS16",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PROCS16"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Rotating Speed",
          "1400 RPM"
        ],
        [
          "Cutting Length",
          "395 mm"
        ],
        [
          "Input Power",
          "600 M/MIN"
        ]
      ]
    },
    "description": "Genuine PRO-CS16 16″ CHAIN SAW from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-cs16-16-chain-saw/"
  },
  {
    "id": 6947,
    "name": "PRO-CM4SA MARBLE CUTTER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6947.jpg",
    "rating": 4.9,
    "reviews": 131,
    "badge": "Pro Series",
    "quickSpecs": [
      "Item Code / Mode…",
      "YK-PRO4SA",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Item Code / Model Name",
      "Details": "YK-PRO4SA",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Item Code / Model Name",
          "YK-PRO4SA"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1150 W"
        ],
        [
          "No Load Speed",
          "12500 RPM"
        ],
        [
          "Wheel Diameter",
          "110 mm"
        ]
      ]
    },
    "description": "Genuine PRO-CM4SA MARBLE CUTTER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-cm4sa-marble-cutter/"
  },
  {
    "id": 6946,
    "name": "PRO-CM5 MARBLE CUTTER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6946.jpg",
    "rating": 4.8,
    "reviews": 130,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model Name",
      "YK-PROCM5",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PROCM5",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PROCM5"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1450 W"
        ],
        [
          "No Load Speed",
          "13000 RPM"
        ],
        [
          "Wheel Diameter",
          "125 mm"
        ]
      ]
    },
    "description": "Genuine PRO-CM5 MARBLE CUTTER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-cm5-marble-cutter/"
  },
  {
    "id": 6945,
    "name": "PRO -801 ANGLE GRINDER",
    "brand": "Yorker",
    "series": "Yorker Pro Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6945.jpg",
    "rating": 4.7,
    "reviews": 129,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model Name",
      "YK-PRO801",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PRO801",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PRO801"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1100 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine PRO -801 ANGLE GRINDER from Yorker Tools Centre (Yorker Pro Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro-801-angle-grinder/"
  },
  {
    "id": 6944,
    "name": "PRO+65SC DEMOLITION HAMMER",
    "brand": "Yorker",
    "series": "Yorker Pro + Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-plus-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6944.jpg",
    "rating": 4.6,
    "reviews": 128,
    "badge": "Pro+ Series",
    "quickSpecs": [
      "Model Name",
      "YK-PRO+65SC",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PRO+65SC",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PRO+65SC"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1200 W"
        ],
        [
          "No Load Speed",
          "3000 RPM"
        ],
        [
          "Diameter",
          "65 mm"
        ]
      ]
    },
    "description": "Genuine PRO+65SC DEMOLITION HAMMER from Yorker Tools Centre (Yorker Pro + Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro65sc-demolition-hammer/"
  },
  {
    "id": 6943,
    "name": "PRO+0835 DEMOLITION HAMMER",
    "brand": "Yorker",
    "series": "Yorker Pro + Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-pro-plus-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6943.jpg",
    "rating": 4.9,
    "reviews": 127,
    "badge": "Pro+ Series",
    "quickSpecs": [
      "Model Name",
      "YK-PRO+0835",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-PRO+0835",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-PRO+0835"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1200 W"
        ],
        [
          "No Load Speed",
          "3000 RPM"
        ],
        [
          "Diameter",
          "65 mm"
        ]
      ]
    },
    "description": "Genuine PRO+0835 DEMOLITION HAMMER from Yorker Tools Centre (Yorker Pro + Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pro0835-demolition-hammer/"
  },
  {
    "id": 6942,
    "name": "PH65 DEMOLITION HAMMER",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6942.png",
    "rating": 4.8,
    "reviews": 126,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "GY-PH65",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "GY-PH65",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "GY-PH65"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1800 W"
        ],
        [
          "No Load Speed",
          "1400 RPM"
        ],
        [
          "Drilling Capacity",
          "65 mm"
        ]
      ]
    },
    "description": "Genuine PH65 DEMOLITION HAMMER from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/ph65-demolition-hammer/"
  },
  {
    "id": 6941,
    "name": "13MM DRILL (L+R)",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6941.jpg",
    "rating": 4.7,
    "reviews": 125,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "GY-13B",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "GY-13B",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "GY-13B"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "750 W"
        ],
        [
          "No Load Speed",
          "2600 RPM"
        ],
        [
          "Drilling Capacity",
          "13 mm"
        ]
      ]
    },
    "description": "Genuine 13MM DRILL (L+R) from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/13mm-drill-lr/"
  },
  {
    "id": 6940,
    "name": "10MM DRILL (L+R)",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6940.png",
    "rating": 4.6,
    "reviews": 124,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "GY-2310LR",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "GY-2310LR",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "GY-2310LR"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "400 W"
        ],
        [
          "No Load Speed",
          "2600 RPM"
        ],
        [
          "Drilling Capacity",
          "10 mm"
        ]
      ]
    },
    "description": "Genuine 10MM DRILL (L+R) from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/10mm-drill-lr/"
  },
  {
    "id": 6939,
    "name": "BLOWER-FC 28EV",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6939.jpg",
    "rating": 4.9,
    "reviews": 123,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "FC-28EV",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "FC-28EV",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "FC-28EV"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "550 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Air Flow Range",
          "2.1–4 CMM"
        ],
        [
          "Quantity",
          "12 pcs"
        ],
        [
          "Brand Name",
          "Yorker"
        ]
      ]
    },
    "description": "Genuine BLOWER-FC 28EV from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/blower-fc-28ev/"
  },
  {
    "id": 6938,
    "name": "MARBLE CUTTER-GY CM4SB",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6938.png",
    "rating": 4.8,
    "reviews": 122,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "GY-CM4SB",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "GY-CM4SB",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "GY-CM4SB"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1250 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Quantity",
          "6 pcs"
        ]
      ]
    },
    "description": "Genuine MARBLE CUTTER-GY CM4SB from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-cutter-gy-cm4sb/"
  },
  {
    "id": 6937,
    "name": "MARBLE CUTTER-GY CM4SA",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6937.png",
    "rating": 4.7,
    "reviews": 121,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "GY-CM4SA",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "GY-CM4SA",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "GY-CM4SA"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1050 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine MARBLE CUTTER-GY CM4SA from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-cutter-gy-cm4sa/"
  },
  {
    "id": 6936,
    "name": "D WALL ROTARY HAMMER",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6936.jpg",
    "rating": 4.6,
    "reviews": 120,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "DW 2-26",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "DW 2-26",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "DW 2-26"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "550 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Air Flow Range",
          "2.1–4 CMM"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Quantity",
          "5 pcs"
        ]
      ]
    },
    "description": "Genuine D WALL ROTARY HAMMER from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/d-wall-rotary-hammer/"
  },
  {
    "id": 6935,
    "name": "ANGLEGRINDER-GY 6100",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6935.jpg",
    "rating": 4.9,
    "reviews": 119,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "GY-6100",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "GY-6100",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "GY-6100"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "800 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Quantity",
          "8 pcs"
        ]
      ]
    },
    "description": "Genuine ANGLEGRINDER-GY 6100 from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/anglegrinder-gy-6100/"
  },
  {
    "id": 6934,
    "name": "ANGLEGRINDER-GY 801",
    "brand": "Yorker",
    "series": "Yorker Googly Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-googly-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6934.jpg",
    "rating": 4.8,
    "reviews": 118,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model Name",
      "GY-801",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "GY-801",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "GY-801"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "850 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Quantity",
          "6 Pcs"
        ]
      ]
    },
    "description": "Genuine ANGLEGRINDER-GY 801 from Yorker Tools Centre (Yorker Googly Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/anglegrinder-gy-801/"
  },
  {
    "id": 6933,
    "name": "HEAT GUN YK-GOLD 2000 W",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6933.png",
    "rating": 4.7,
    "reviews": 117,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Model Name",
      "YKHG2000W",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YKHG2000W",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YKHG2000W"
        ],
        [
          "Frequency",
          "50 Hz"
        ],
        [
          "Voltage",
          "220 V"
        ],
        [
          "Input Power",
          "2000 W"
        ],
        [
          "Air Flow",
          "I: 300 L/Min II: 500 L/Min"
        ],
        [
          "Temperature",
          "I: 80–350°C II: 80–600°C"
        ],
        [
          "Quantity",
          "10 Pcs"
        ],
        [
          "Brand Name",
          "Yorker"
        ]
      ]
    },
    "description": "Genuine HEAT GUN YK-GOLD 2000 W from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/heat-gun-yk-gold-2000-w/"
  },
  {
    "id": 6932,
    "name": "ELECTRIC BLOWER YK-GOLD",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6932.png",
    "rating": 4.6,
    "reviews": 116,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Model Name",
      "YK-GOLD-VB9065",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-GOLD-VB9065",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-GOLD-VB9065"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/240 V"
        ],
        [
          "Input Power",
          "500 W"
        ],
        [
          "No Load Speed",
          "0–13000 RPM"
        ],
        [
          "Air Volume",
          "2.3 m³/min"
        ],
        [
          "Quantity",
          "12 pcs"
        ]
      ]
    },
    "description": "Genuine ELECTRIC BLOWER YK-GOLD from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/electric-blower-yk-gold/"
  },
  {
    "id": 6931,
    "name": "ARMATURE-YK-CM4SA/YK-CM5",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6931.jpg",
    "rating": 4.9,
    "reviews": 115,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Model Name",
      "YK-CM4SA",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-CM4SA",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-CM4SA"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Red"
        ],
        [
          "Quantity",
          "6 pcs"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1050 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine ARMATURE-YK-CM4SA/YK-CM5 from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/armature-yk-cm4sa-yk-cm5/"
  },
  {
    "id": 6930,
    "name": "MARBLE CUTTER-YK-CM5",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6930.jpg",
    "rating": 4.8,
    "reviews": 114,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Model Name",
      "YK-CM4SA",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-CM4SA",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-CM4SA"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Red"
        ],
        [
          "Quantity",
          "6 pcs"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1050 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine MARBLE CUTTER-YK-CM5 from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-cutter-yk-cm5/"
  },
  {
    "id": 6928,
    "name": "MARBLE CUTTER-CM4SA",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6928.jpg",
    "rating": 4.6,
    "reviews": 112,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Model Name",
      "YK-CM4SA",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-CM4SA",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-CM4SA"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Red"
        ],
        [
          "Quantity",
          "6 pcs"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1050 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine MARBLE CUTTER-CM4SA from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-cutter-cm4sa/"
  },
  {
    "id": 6927,
    "name": "ANGLE GRINDER-YK805",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6927.jpg",
    "rating": 4.9,
    "reviews": 111,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Model Name",
      "YK-805",
      "7 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-805",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-805"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1050 W"
        ],
        [
          "No Load Speed",
          "11000 RPM"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine ANGLE GRINDER-YK805 from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder-yk805/"
  },
  {
    "id": 6926,
    "name": "ANGLE GRINDER-AG 125",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6926.jpg",
    "rating": 4.8,
    "reviews": 110,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Model Name",
      "YK-GOLD-AG125",
      "7 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-GOLD-AG125",
      "Available Variants": "7 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-GOLD-AG125"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1800 W"
        ],
        [
          "No Load Speed",
          "9000 RPM"
        ],
        [
          "Wheel Diameter",
          "125 mm"
        ]
      ]
    },
    "description": "Genuine ANGLE GRINDER-AG 125 from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder-ag-125/"
  },
  {
    "id": 6918,
    "name": "DEMOLITION HAMMER-YK0835",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6918.jpg",
    "rating": 4.8,
    "reviews": 102,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "2 pcs"
        ],
        [
          "Model Name",
          "YK-0835"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/240 V"
        ],
        [
          "Input Power",
          "1900 W"
        ],
        [
          "No Load Speed",
          "3900 RPM"
        ],
        [
          "Weight",
          "7 kg"
        ]
      ]
    },
    "description": "Genuine DEMOLITION HAMMER-YK0835 from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/demolition-hammer-yk0835/"
  },
  {
    "id": 6917,
    "name": "DEMOLITION HAMMER-YK-0810",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6917.png",
    "rating": 4.7,
    "reviews": 101,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "3 pcs"
        ],
        [
          "Model Name",
          "YK-810"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/240 V"
        ],
        [
          "Input Power",
          "900 W"
        ],
        [
          "No Load Speed",
          "2900 BPM"
        ],
        [
          "Weight",
          "5 kg"
        ]
      ]
    },
    "description": "Genuine DEMOLITION HAMMER-YK-0810 from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/demolition-hammer-yk-0810-2/"
  },
  {
    "id": 6916,
    "name": "ANGLE GRINDER-YK802",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6916.jpg",
    "rating": 4.6,
    "reviews": 100,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "4 pcs"
        ],
        [
          "Model Name",
          "YK-802"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "850"
        ],
        [
          "No Load Speed",
          "11000"
        ],
        [
          "Wheel Diameter",
          "125 mm (5 inch)"
        ]
      ]
    },
    "description": "Genuine ANGLE GRINDER-YK802 from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder-yk802/"
  },
  {
    "id": 6914,
    "name": "ANGLE GRINDER-YK801",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6914.jpg",
    "rating": 4.8,
    "reviews": 98,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "8 pcs"
        ],
        [
          "Model Name",
          "YK-801"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "850"
        ],
        [
          "No Load Speed",
          "11000"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine ANGLE GRINDER-YK801 from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder-yk801/"
  },
  {
    "id": 6913,
    "name": "ANGLE GRINDER-YK6100",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6913.jpg",
    "rating": 4.7,
    "reviews": 97,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "10 pcs"
        ],
        [
          "Model Name",
          "YK-6100"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "800"
        ],
        [
          "No Load Speed",
          "11000"
        ],
        [
          "Wheel Diameter",
          "100 mm"
        ]
      ]
    },
    "description": "Genuine ANGLE GRINDER-YK6100 from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/angle-grinder-yk6100/"
  },
  {
    "id": 6912,
    "name": "ELECTRIC POLISHER",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6912.jpg",
    "rating": 4.6,
    "reviews": 96,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "4 pcs"
        ],
        [
          "Model Name",
          "YK-180P"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1200"
        ],
        [
          "No Load Speed",
          "0–2300"
        ],
        [
          "Wheel Size",
          "180 mm"
        ]
      ]
    },
    "description": "Genuine ELECTRIC POLISHER from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/electric-polisher/"
  },
  {
    "id": 6910,
    "name": "Cm5 Marble Cutter",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6910.png",
    "rating": 4.8,
    "reviews": 94,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "6 pcs"
        ],
        [
          "Model No. / Name",
          "YK-CM5"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1450"
        ],
        [
          "No Load Speed",
          "13000"
        ],
        [
          "Blade Diameter",
          "125"
        ]
      ]
    },
    "description": "Genuine Cm5 Marble Cutter from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tool-cm5-marble-cutter/"
  },
  {
    "id": 6909,
    "name": "MARBLE CUTTER-YK4SA",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6909.jpg",
    "rating": 4.7,
    "reviews": 93,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "6 pcs"
        ],
        [
          "Model No. / Name",
          "YK-4SA"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1050"
        ],
        [
          "No Load Speed",
          "1100"
        ],
        [
          "Blade Diameter",
          "110"
        ]
      ]
    },
    "description": "Genuine MARBLE CUTTER-YK4SA from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tools-marble-cutter/"
  },
  {
    "id": 6907,
    "name": "MARBLE CUTTER-YK4SB",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6907.jpg",
    "rating": 4.9,
    "reviews": 91,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Model Name",
      "YK-4SB",
      "10 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-4SB",
      "Available Variants": "10 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-4SB"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "1250 W"
        ],
        [
          "No Load Speed",
          "13000 RPM"
        ],
        [
          "Blade Diameter",
          "110 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "6 pcs"
        ],
        [
          "Model No.",
          "YK-4SB"
        ]
      ]
    },
    "description": "Genuine MARBLE CUTTER-YK4SB from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tool-marble-cutter/"
  },
  {
    "id": 6905,
    "name": "120MM PAINT MIXER",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6905.png",
    "rating": 4.7,
    "reviews": 89,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Model Name",
      "YK-MT950",
      "11 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-MT950",
      "Available Variants": "11 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-MT950"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/240 V"
        ],
        [
          "Input Power",
          "1100 W"
        ],
        [
          "No Load Speed",
          "900 RPM"
        ],
        [
          "Wheel Diameter",
          "120 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "5 pcs"
        ],
        [
          "Model No.",
          "YK-MT950"
        ],
        [
          "Size",
          "120 mm"
        ]
      ]
    },
    "description": "Genuine 120MM PAINT MIXER from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tool-paint-mixer/"
  },
  {
    "id": 6904,
    "name": "35MM CONCRETE VIBRATOR",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6904.jpg",
    "rating": 4.6,
    "reviews": 88,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "11 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "11 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "10 pcs"
        ],
        [
          "Model No.",
          "YK-VBR850"
        ],
        [
          "Size",
          "35 mm"
        ],
        [
          "Model Name",
          "YK-VBR850"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "800 W"
        ],
        [
          "No Load Speed",
          "4000 RPM"
        ],
        [
          "Drilling Capacity",
          "10 mm"
        ]
      ]
    },
    "description": "Genuine 35MM CONCRETE VIBRATOR from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tool-concrete-vibrator/"
  },
  {
    "id": 6903,
    "name": "10C SCREW DRIVER",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6903.jpg",
    "rating": 4.9,
    "reviews": 87,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "11 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "11 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "10 pcs"
        ],
        [
          "Model No.",
          "YK-10C"
        ],
        [
          "Size",
          "10C"
        ],
        [
          "Model Name",
          "YK-10C"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "400 W"
        ],
        [
          "No Load Speed",
          "1100 RPM"
        ],
        [
          "Drilling Capacity",
          "10 mm"
        ]
      ]
    },
    "description": "Genuine 10C SCREW DRIVER from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tool-screw-driver-10c/"
  },
  {
    "id": 6902,
    "name": "SCREW DRIVER 10B",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6902.jpg",
    "rating": 4.8,
    "reviews": 86,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Model Name",
      "YK-10B",
      "9 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-10B",
      "Available Variants": "9 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-10B"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "350 W"
        ],
        [
          "No Load Speed",
          "1100 RPM"
        ],
        [
          "Drilling Capacity",
          "10 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "10 pcs"
        ]
      ]
    },
    "description": "Genuine SCREW DRIVER 10B from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tools-screw-driver-10b/"
  },
  {
    "id": 6901,
    "name": "PH65 Demolition Hammer",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6901.jpg",
    "rating": 4.7,
    "reviews": 85,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Model Name",
      "YK-VBR850",
      "10 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-VBR850",
      "Available Variants": "10 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-VBR850"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "800 W"
        ],
        [
          "No Load Speed",
          "4000 RPM"
        ],
        [
          "Drilling Capacity",
          "10 mm"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "1 pcs"
        ],
        [
          "Model No.",
          "YK-65"
        ],
        [
          "Size",
          "13 mm"
        ]
      ]
    },
    "description": "Genuine PH65 Demolition Hammer from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tools-ph65-demolition-hammer/"
  },
  {
    "id": 6900,
    "name": "Yorker Rotary(Hammer)",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6900.jpg",
    "rating": 4.6,
    "reviews": 84,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Model Name",
      "YK-2-20/26",
      "8 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-2-20/26",
      "Available Variants": "8 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-2-20/26"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "800 W"
        ],
        [
          "No Load Speed",
          "900 RPM"
        ],
        [
          "Drilling Capacity",
          "20/26 mm"
        ],
        [
          "Quantity",
          "5 pcs"
        ],
        [
          "Colour",
          "Blue"
        ]
      ]
    },
    "description": "Genuine Yorker Rotary(Hammer) from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-rotaryhammer/"
  },
  {
    "id": 6899,
    "name": "13MM IMPACT DRILL",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6899.jpg",
    "rating": 4.9,
    "reviews": 83,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Brand Name",
      "Yorker",
      "11 Variants"
    ],
    "specs": {
      "Specification": "Brand Name",
      "Details": "Yorker",
      "Available Variants": "11 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "10 pcs"
        ],
        [
          "Model No.",
          "YK-13B"
        ],
        [
          "Size",
          "13 mm"
        ],
        [
          "Model Name",
          "YK-13B"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "750 W"
        ],
        [
          "No Load Speed",
          "2600 RPM"
        ],
        [
          "Drilling Capacity",
          "13 mm"
        ]
      ]
    },
    "description": "Genuine 13MM IMPACT DRILL from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tool-impact-drill/"
  },
  {
    "id": 6898,
    "name": "10 mm Electric Drill (L+R)",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6898.jpg",
    "rating": 4.8,
    "reviews": 82,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Model Name",
      "YK-2310LR",
      "11 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-2310LR",
      "Available Variants": "11 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-2310LR"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "450 W"
        ],
        [
          "No Load Speed",
          "2600 RPM"
        ],
        [
          "Drilling Capacity",
          "10 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "10 pcs"
        ],
        [
          "Model No.",
          "YK-2310LR"
        ],
        [
          "Size",
          "10 mm"
        ]
      ]
    },
    "description": "Genuine 10 mm Electric Drill (L+R) from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tools-electric-drill-lr/"
  },
  {
    "id": 6897,
    "name": "10mm Electric Drill",
    "brand": "Yorker",
    "series": "Yorker Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6897.png",
    "rating": 4.7,
    "reviews": 81,
    "badge": "Yorker Series",
    "quickSpecs": [
      "Model Name",
      "YK-2310",
      "11 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-2310",
      "Available Variants": "11 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-2310"
        ],
        [
          "Frequency",
          "50/60 Hz"
        ],
        [
          "Voltage",
          "220/230 V"
        ],
        [
          "Input Power",
          "450 W"
        ],
        [
          "No Load Speed",
          "2600 RPM"
        ],
        [
          "Drilling Capacity",
          "10 mm"
        ],
        [
          "Brand Name",
          "Yorker"
        ],
        [
          "Colour",
          "Blue"
        ],
        [
          "Quantity",
          "10 pcs"
        ],
        [
          "Model No.",
          "YK-2310"
        ],
        [
          "Size",
          "10 mm"
        ]
      ]
    },
    "description": "Genuine 10mm Electric Drill from Yorker Tools Centre (Yorker Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/power-tools-electric-drill/"
  },
  {
    "id": 6894,
    "name": "PVC Spirit Level (Yorker Series) PVC Non/Magnetic Levels",
    "brand": "Yorker",
    "series": "PVC Spirit Level",
    "category": "spirit-level",
    "categorySlugs": [
      "pvc-spirit-level",
      "spirit-level",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6894.jpg",
    "rating": 4.8,
    "reviews": 78,
    "badge": "PVC Spirit Level",
    "quickSpecs": [
      "YK-PLNM 4",
      "4″",
      "10 cm",
      "6 Variants"
    ],
    "specs": {
      "Product Model No.": "YK-PLNM 4",
      "Product Description": "4″",
      "Size": "10 cm",
      "Number of Vials": "2 vials",
      "Packing": "288Pcs.",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Product Description",
        "Size",
        "Number of Vials",
        "Packing"
      ],
      "rows": [
        [
          "YK-PLNM 4",
          "4″",
          "10 cm",
          "2 vials",
          "288Pcs."
        ],
        [
          "YK-PLNM 6",
          "6″",
          "15 cm",
          "3 vials",
          "288Pcs."
        ],
        [
          "ECO-PLNM 9",
          "9″ ECO",
          "22.86 cm",
          "3 vials",
          "240Pcs."
        ],
        [
          "HEY-PLNM 9",
          "9″ HEAVY",
          "22.86 cm",
          "3 vials",
          "240Pcs."
        ],
        [
          "ECO-PLNM 12",
          "12″ ECO",
          "30 cm",
          "3 vials",
          "120Pcs."
        ],
        [
          "YK-PLNM 12",
          "12″ (YORKER)",
          "30 cm",
          "3 vials",
          "120Pcs."
        ]
      ]
    },
    "description": "Genuine PVC Spirit Level (Yorker Series) PVC Non/Magnetic Levels from Yorker Tools Centre (PVC Spirit Level). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pvc-spirit-level-yorker-series-pvc-non-magnetic-levels/"
  },
  {
    "id": 6891,
    "name": "PVC Spirit Level (Yorker Series) PVC Magnetic Levels",
    "brand": "Yorker",
    "series": "PVC Spirit Level",
    "category": "spirit-level",
    "categorySlugs": [
      "pvc-spirit-level",
      "spirit-level",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6891.jpg",
    "rating": 4.9,
    "reviews": 75,
    "badge": "PVC Spirit Level",
    "quickSpecs": [
      "YK-PLM 4",
      "4″",
      "10 cm",
      "6 Variants"
    ],
    "specs": {
      "Product Model No.": "YK-PLM 4",
      "Product Description": "4″",
      "Size": "10 cm",
      "Number of Vials": "2 vials",
      "Packing": "288Pcs.",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Product Description",
        "Size",
        "Number of Vials",
        "Packing"
      ],
      "rows": [
        [
          "YK-PLM 4",
          "4″",
          "10 cm",
          "2 vials",
          "288Pcs."
        ],
        [
          "YK-PLM 6",
          "6″",
          "15 cm",
          "3 vials",
          "288Pcs."
        ],
        [
          "ECO-PLM 9",
          "9″ ECO",
          "22.86 cm",
          "3 vials",
          "240Pcs."
        ],
        [
          "HEY-PLM 9",
          "9″ HEAVY",
          "22.86 cm",
          "3 vials",
          "240Pcs."
        ],
        [
          "ECO-PLM 12",
          "12″ ECO",
          "30 cm",
          "3 vials",
          "120Pcs."
        ],
        [
          "YK-PLM 12",
          "12″ (YORKER)",
          "30 cm",
          "3 vials",
          "120Pcs."
        ]
      ]
    },
    "description": "Genuine PVC Spirit Level (Yorker Series) PVC Magnetic Levels from Yorker Tools Centre (PVC Spirit Level). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/pvc-spirit-level-yorker-series-pvc-magnetic-levels/"
  },
  {
    "id": 6892,
    "name": "MEASURING TAPES Spring",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6892.jpeg",
    "rating": 4.6,
    "reviews": 76,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "SP-3016",
      "3 mtr",
      "Pack: 500",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "SP-3016",
      "Size": "3 mtr",
      "Packing (Pcs)": "500",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "SP-3016",
          "3 mtr",
          "500"
        ],
        [
          "SP-5019",
          "5 mtr",
          "500"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Spring from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-spring/"
  },
  {
    "id": 6890,
    "name": "MEASURING TAPES Steel Strip",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6890.jpeg",
    "rating": 4.8,
    "reviews": 74,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "SS-3016",
      "16 (3 mtr × 16 mm)",
      "Pack: 500",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "SS-3016",
      "Size": "16 (3 mtr × 16 mm)",
      "Packing (Pcs)": "500",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "SS-3016",
          "16 (3 mtr × 16 mm)",
          "500"
        ],
        [
          "SS-5019",
          "19 (5 mtr × 19 mm)",
          "500"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Steel Strip from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-steel-strip/"
  },
  {
    "id": 6889,
    "name": "MEASURING TAPES Yoker 2 in 1",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6889.jpg",
    "rating": 4.7,
    "reviews": 73,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "2 in 1 -3016",
      "(3 mtr × 16 mm)",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "2 in 1 -3016",
      "Size": "(3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "2 in 1 -3016",
          "(3 mtr × 16 mm)",
          "240"
        ],
        [
          "2 in 1 -5019",
          "(5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Yoker 2 in 1 from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-yoker-2-in-1/"
  },
  {
    "id": 6887,
    "name": "MEASURING TAPES AutoStop",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6887.jpg",
    "rating": 4.9,
    "reviews": 71,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "AS-3016",
      "(3 mtr × 16 mm)",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "AS-3016",
      "Size": "(3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "AS-3016",
          "(3 mtr × 16 mm)",
          "240"
        ],
        [
          "AS-5019",
          "(5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES AutoStop from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-autostop/"
  },
  {
    "id": 6886,
    "name": "MEASURING TAPES Jupiter",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6886.jpg",
    "rating": 4.8,
    "reviews": 70,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "JP-3016",
      "(3 mtr × 16 mm)",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "JP-3016",
      "Size": "(3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "JP-3016",
          "(3 mtr × 16 mm)",
          "240"
        ],
        [
          "JP-5019",
          "(5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Jupiter from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-jupiter/"
  },
  {
    "id": 6885,
    "name": "MEASURING TAPES Neo Lock",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6885.jpg",
    "rating": 4.7,
    "reviews": 69,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "NL-3016",
      "(3 mtr × 16 mm)",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "NL-3016",
      "Size": "(3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "NL-3016",
          "(3 mtr × 16 mm)",
          "240"
        ],
        [
          "NL-5019",
          "(5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Neo Lock from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-neo-lock/"
  },
  {
    "id": 6884,
    "name": "MEASURING TAPES First Choice",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6884.jpg",
    "rating": 4.6,
    "reviews": 68,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "FC-3016",
      "(3 mtr × 16 mm)",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "FC-3016",
      "Size": "(3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "FC-3016",
          "(3 mtr × 16 mm)",
          "240"
        ],
        [
          "FC-5019",
          "(5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES First Choice from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-first-choice/"
  },
  {
    "id": 6880,
    "name": "MEASURING TAPES Black White",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6880.jpg",
    "rating": 4.6,
    "reviews": 64,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "BW-3016",
      "(3 mtr × 16 mm)",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "BW-3016",
      "Size": "(3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "BW-3016",
          "(3 mtr × 16 mm)",
          "240"
        ],
        [
          "BW-5019",
          "(5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Black White from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-black-white/"
  },
  {
    "id": 6881,
    "name": "Fiberglass Perfect",
    "brand": "Yorker",
    "series": "Fiber Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "fiber-measuring-tapes",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6881.jpg",
    "rating": 4.7,
    "reviews": 65,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "FPF15",
      "F-GB 15 mtr.",
      "120 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "FPF15",
      "Size": "F-GB 15 mtr.",
      "Packing (Pcs.)": "120 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs.)"
      ],
      "rows": [
        [
          "FPF15",
          "F-GB 15 mtr.",
          "120 Pcs."
        ],
        [
          "FPF30",
          "F-GB 30 mtr.",
          "80 Pcs."
        ]
      ]
    },
    "description": "Genuine Fiberglass Perfect from Yorker Tools Centre (Fiber Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/fiberglass-perfect/"
  },
  {
    "id": 6878,
    "name": "MEASURING TAPES Perfect Series",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6878.jpg",
    "rating": 4.8,
    "reviews": 62,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "PF-3016",
      "Perfect – 16 (3 …",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "PF-3016",
      "Size": "Perfect – 16 (3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "PF-3016",
          "Perfect – 16 (3 mtr × 16 mm)",
          "240"
        ],
        [
          "PF-5019",
          "Perfect – 16 (5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Perfect Series from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-perfect-series/"
  },
  {
    "id": 6879,
    "name": "Aluminium Spirit Level (Pro Series) Non/Magnetic Levels",
    "brand": "Yorker",
    "series": "Aluminium Spirit Level",
    "category": "spirit-level",
    "categorySlugs": [
      "aluminium-spirit-level",
      "measuring-tools",
      "spirit-level"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6879.png",
    "rating": 4.9,
    "reviews": 63,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "PR-ALNM 6",
      "6″",
      "15 cm",
      "14 Variants"
    ],
    "specs": {
      "Product Model No.": "PR-ALNM 6",
      "Product Description": "6″",
      "Size": "15 cm",
      "Number of Vials": "3 vials",
      "Packing": "120Pcs.",
      "Available Variants": "14 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Product Description",
        "Size",
        "Number of Vials",
        "Packing"
      ],
      "rows": [
        [
          "PR-ALNM 6",
          "6″",
          "15 cm",
          "3 vials",
          "120Pcs."
        ],
        [
          "PR-ALNM 12",
          "12″",
          "30 cm",
          "3 vials",
          "60Pcs."
        ],
        [
          "PR-ALNM 16",
          "16″",
          "40 cm",
          "3 vials",
          "80Pcs."
        ],
        [
          "PR-ALNM 18",
          "18″",
          "45 cm",
          "3 vials",
          "80Pcs."
        ],
        [
          "PR-ALNM 20",
          "20″",
          "50 cm",
          "3 vials",
          "80Pcs."
        ],
        [
          "PR-ALNM 24",
          "24″",
          "60 cm",
          "3 vials",
          "60Pcs."
        ],
        [
          "PR-ALNM 28",
          "28″",
          "70 cm",
          "3 vials",
          "60Pcs."
        ],
        [
          "PR-ALNM 32",
          "32″",
          "80 cm",
          "3 vials",
          "40Pcs."
        ],
        [
          "PR-ALNM 36",
          "36″",
          "90 cm",
          "3 vials",
          "40Pcs."
        ],
        [
          "PR-ALNM 40",
          "40″",
          "100 cm",
          "4 vials",
          "20Pcs."
        ],
        [
          "PR-ALNM 48",
          "48″",
          "120 cm",
          "4 vials",
          "20Pcs."
        ],
        [
          "PR-ALNM 60",
          "60″",
          "150 cm",
          "4 vials",
          "10Pcs."
        ],
        [
          "PR-ALNM 72",
          "72″",
          "180 cm",
          "4 vials",
          "10Pcs."
        ],
        [
          "PR-ALNM 80",
          "80″",
          "200 cm",
          "4 vials",
          "10Pcs."
        ]
      ]
    },
    "description": "Genuine Aluminium Spirit Level (Pro Series) Non/Magnetic Levels from Yorker Tools Centre (Aluminium Spirit Level). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/aluminium-spirit-level-pro-series-non-magnetic-levels/"
  },
  {
    "id": 6876,
    "name": "MEASURING TAPES Pro Model",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6876.jpg",
    "rating": 4.6,
    "reviews": 60,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "PR-3016",
      "PRO-16 (3 mtr × …",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "PR-3016",
      "Size": "PRO-16 (3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "PR-3016",
          "PRO-16 (3 mtr × 16 mm)",
          "240"
        ],
        [
          "PR-5019",
          "PRO-19 (5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Pro Model from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-pro-model/"
  },
  {
    "id": 6873,
    "name": "MEASURING TAPES Y – Series",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "pocket-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6873.jpg",
    "rating": 4.7,
    "reviews": 57,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "YK-3016",
      "Y-16 (3 mtr × 16…",
      "Pack: 240",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "YK-3016",
      "Size": "Y-16 (3 mtr × 16 mm)",
      "Packing (Pcs)": "240",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "YK-3016",
          "Y-16 (3 mtr × 16 mm)",
          "240"
        ],
        [
          "YK-5019",
          "Y-19 (5 mtr × 19 mm)",
          "120"
        ]
      ]
    },
    "description": "Genuine MEASURING TAPES Y – Series from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/measuring-tapes-y-series/"
  },
  {
    "id": 6874,
    "name": "Aluminium Spirit Level (Pro Series) Magnetic Levels",
    "brand": "Yorker",
    "series": "Aluminium Spirit Level",
    "category": "spirit-level",
    "categorySlugs": [
      "aluminium-spirit-level",
      "measuring-tools",
      "spirit-level"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6874.png",
    "rating": 4.8,
    "reviews": 58,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "PR-ALM 6",
      "6″",
      "15 cm",
      "14 Variants"
    ],
    "specs": {
      "Product Model No.": "PR-ALM 6",
      "Product Description": "6″",
      "Size": "15 cm",
      "Number of Vials": "3 vials",
      "Packing": "120Pcs.",
      "Available Variants": "14 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Product Description",
        "Size",
        "Number of Vials",
        "Packing"
      ],
      "rows": [
        [
          "PR-ALM 6",
          "6″",
          "15 cm",
          "3 vials",
          "120Pcs."
        ],
        [
          "PR-ALM 12",
          "12″",
          "30 cm",
          "3 vials",
          "60Pcs."
        ],
        [
          "PR-ALM 16",
          "16″",
          "40 cm",
          "3 vials",
          "80Pcs."
        ],
        [
          "PR-ALM 18",
          "18″",
          "45 cm",
          "3 vials",
          "80Pcs."
        ],
        [
          "PR-ALM 20",
          "20″",
          "50 cm",
          "3 vials",
          "80Pcs."
        ],
        [
          "PR-ALM 24",
          "24″",
          "60 cm",
          "3 vials",
          "60Pcs."
        ],
        [
          "PR-ALM 28",
          "28″",
          "70 cm",
          "3 vials",
          "60Pcs."
        ],
        [
          "PR-ALM 32",
          "32″",
          "80 cm",
          "3 vials",
          "40Pcs."
        ],
        [
          "PR-ALM 36",
          "36″",
          "90 cm",
          "3 vials",
          "40Pcs."
        ],
        [
          "PR-ALM 40",
          "40″",
          "100 cm",
          "4 vials",
          "20Pcs."
        ],
        [
          "PR-ALM 48",
          "48″",
          "120 cm",
          "4 vials",
          "20Pcs."
        ],
        [
          "PR-ALM 60",
          "60″",
          "150 cm",
          "4 vials",
          "10Pcs."
        ],
        [
          "PR-ALM 72",
          "72″",
          "180 cm",
          "4 vials",
          "10Pcs."
        ],
        [
          "PR-ALM 80",
          "80″",
          "200 cm",
          "4 vials",
          "10Pcs."
        ]
      ]
    },
    "description": "Genuine Aluminium Spirit Level (Pro Series) Magnetic Levels from Yorker Tools Centre (Aluminium Spirit Level). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/aluminium-spirit-level-pro-series-magnetic-levels/"
  },
  {
    "id": 6829,
    "name": "Fiberglass Tapes Grey Body Y Series Yorker",
    "brand": "Yorker",
    "series": "Fiber Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "fiber-measuring-tapes",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6829.webp",
    "rating": 4.7,
    "reviews": 193,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "YFT075",
      "F-GB 7.5 mtr.",
      "Pack: 160 Pcs.",
      "5 Variants"
    ],
    "specs": {
      "Product Model No.": "YFT075",
      "Size": "F-GB 7.5 mtr.",
      "Packing (Pcs)": "160 Pcs.",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs)"
      ],
      "rows": [
        [
          "YFT075",
          "F-GB 7.5 mtr.",
          "160 Pcs."
        ],
        [
          "YFT10",
          "F-GB 10 mtr.",
          "160 Pcs."
        ],
        [
          "YFT15",
          "F-GB 15 mtr.",
          "120 Pcs."
        ],
        [
          "YFT30",
          "F-GB 30 mtr.",
          "80 Pcs."
        ],
        [
          "YFT50",
          "F-GB 50 mtr.",
          "40 Pcs."
        ]
      ]
    },
    "description": "Genuine Fiberglass Tapes Grey Body Y Series Yorker from Yorker Tools Centre (Fiber Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/fiberglass-tapes-grey-body-y-series-yorker-2/"
  },
  {
    "id": 6706,
    "name": "Laser Distance Meter LDM-120 (40Pcs)",
    "brand": "Yorker",
    "series": "Laser Distance Meter",
    "category": "measuring",
    "categorySlugs": [
      "laser-distance-meter",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-ldm.png",
    "rating": 4.8,
    "reviews": 70,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "120m Range (LDM-120M)",
      "Laser Distance Meter",
      "Pack: 40 Pcs.",
      "Yorker Genuine"
    ],
    "specs": {
      "Model No.": "LDM-120",
      "Measuring Range": "Up to 120 Meters (LDM-120M)",
      "Category": "Laser Distance Meter, Measuring Tools",
      "Packing": "40 Pcs.",
      "Brand": "Yorker Tools Centre"
    },
    "specTable": null,
    "description": "Long-range digital Laser Distance Meter LDM-120M with 120m measuring range, backlit multi-line LCD screen, built-in spirit bubble vial, and precision Pythagoras/area modes.",
    "permalink": "https://yorkertoolscentre.com/product/laser-distance-meter-ldm-120m/"
  },
  {
    "id": 6705,
    "name": "Laser Distance Meter LDM-50 (40Pcs)",
    "brand": "Yorker",
    "series": "Laser Distance Meter",
    "category": "measuring",
    "categorySlugs": [
      "laser-distance-meter",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-ldm.png",
    "rating": 4.7,
    "reviews": 69,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "50m Range (LDM-50M)",
      "Laser Distance Meter",
      "Pack: 40 Pcs.",
      "Yorker Genuine"
    ],
    "specs": {
      "Model No.": "LDM-50",
      "Measuring Range": "Up to 50 Meters (LDM-50M)",
      "Category": "Laser Distance Meter, Measuring Tools",
      "Packing": "40 Pcs.",
      "Stock Status": "Available"
    },
    "specTable": null,
    "description": "Compact digital Laser Distance Meter LDM-50M with 50m measuring range, backlit multi-line LCD screen, built-in spirit bubble vial, and ft/m/in unit switching.",
    "permalink": "https://yorkertoolscentre.com/product/laser-distance-meter-ldm-50m/"
  },
  {
    "id": 6704,
    "name": "Yorker Open-Reel Fiberglass Tape YK-FG (10Pcs)",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "open-reel-fiber-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6704.jpeg",
    "rating": 4.6,
    "reviews": 68,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "Size",
      "100 mtr"
    ],
    "specs": {
      "Specification": "Size",
      "Details": "100 mtr"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Size",
          "100 mtr"
        ]
      ]
    },
    "description": "Genuine Yorker Open-Reel Fiberglass Tape YK-FG (10Pcs) from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-open-reel-fiberglass-tape-yk-fg-100-mtr/"
  },
  {
    "id": 6703,
    "name": "Yorker Open-Reel Fiberglass Tape YK-FG (10Pcs)",
    "brand": "Yorker",
    "series": "Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "measuring-tools",
      "open-reel-fiber-measuring-tapes"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6703.jpeg",
    "rating": 4.9,
    "reviews": 67,
    "badge": "Measuring Tapes",
    "quickSpecs": [
      "Size",
      "50 mtr"
    ],
    "specs": {
      "Specification": "Size",
      "Details": "50 mtr"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Size",
          "50 mtr"
        ]
      ]
    },
    "description": "Genuine Yorker Open-Reel Fiberglass Tape YK-FG (10Pcs) from Yorker Tools Centre (Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-open-reel-fiberglass-tape-yk-fg-50-mtr/"
  },
  {
    "id": 6702,
    "name": "Fiberglass Refill",
    "brand": "Yorker",
    "series": "Fiber Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "fiber-measuring-tapes",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6702.jpeg",
    "rating": 4.8,
    "reviews": 66,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "FR075",
      "F-GB 7.5 mtr.",
      "200 Pcs.",
      "5 Variants"
    ],
    "specs": {
      "Product Model No.": "FR075",
      "Size": "F-GB 7.5 mtr.",
      "Packing (Pcs.)": "200 Pcs.",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs.)"
      ],
      "rows": [
        [
          "FR075",
          "F-GB 7.5 mtr.",
          "200 Pcs."
        ],
        [
          "FR10",
          "F-GB 10 mtr.",
          "200 Pcs."
        ],
        [
          "FR15",
          "F-GB 15 mtr.",
          "200 Pcs."
        ],
        [
          "FR30",
          "F-GB 30 mtr.",
          "200 Pcs."
        ],
        [
          "FR50",
          "F-GB 50 mtr.",
          "200 Pcs."
        ]
      ]
    },
    "description": "Genuine Fiberglass Refill from Yorker Tools Centre (Fiber Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/fiberglass-refill/"
  },
  {
    "id": 6693,
    "name": "First Choice Fiberglass",
    "brand": "Yorker",
    "series": "Fiber Measuring Tapes",
    "category": "measuring",
    "categorySlugs": [
      "fiber-measuring-tapes",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6693.jpg",
    "rating": 4.7,
    "reviews": 57,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "FFC15",
      "F-GB 15 mtr.",
      "120 Pcs.",
      "2 Variants"
    ],
    "specs": {
      "Product Model No.": "FFC15",
      "Size": "F-GB 15 mtr.",
      "Packing (Pcs.)": "120 Pcs.",
      "Available Variants": "2 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Product Model No.",
        "Size",
        "Packing (Pcs.)"
      ],
      "rows": [
        [
          "FFC15",
          "F-GB 15 mtr.",
          "120 Pcs."
        ],
        [
          "FFC30",
          "F-GB 30 mtr.",
          "80 Pcs."
        ]
      ]
    },
    "description": "Genuine First Choice Fiberglass from Yorker Tools Centre (Fiber Measuring Tapes). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/first-choice-fiberglass-2/"
  },
  {
    "id": 6691,
    "name": "Yorker F-GB",
    "brand": "Yorker",
    "series": "Fiberglass Tape",
    "category": "measuring",
    "categorySlugs": [
      "fiberglass-tape"
    ],
    "price": 350,
    "mrp": 350,
    "image": "assets/images/cat-measuring.jpg",
    "rating": 4.9,
    "reviews": 55,
    "badge": "Online Deal",
    "quickSpecs": [
      "Size",
      "50 mtr"
    ],
    "specs": {
      "Specification": "Size",
      "Details": "50 mtr"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Size",
          "50 mtr"
        ]
      ]
    },
    "description": "Genuine Yorker F-GB from Yorker Tools Centre (Fiberglass Tape). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/yorker-f-gb-50-mtr/"
  },
  {
    "id": 6690,
    "name": "Y Series F-GB",
    "brand": "Yorker",
    "series": "Fiberglass Tape",
    "category": "measuring",
    "categorySlugs": [
      "fiberglass-tape"
    ],
    "price": 176,
    "mrp": 176,
    "image": "assets/images/cat-measuring.jpg",
    "rating": 4.8,
    "reviews": 54,
    "badge": "Online Deal",
    "quickSpecs": [
      "Size",
      "30 mtr"
    ],
    "specs": {
      "Specification": "Size",
      "Details": "30 mtr"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Size",
          "30 mtr"
        ]
      ]
    },
    "description": "Genuine Y Series F-GB from Yorker Tools Centre (Fiberglass Tape). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/y-series-f-gb-30-mtr/"
  },
  {
    "id": 6689,
    "name": "YFT15 Fiberglass Tapes Grey Body Y Series Yorker 120 pcs",
    "brand": "Yorker",
    "series": "Fiberglass Tape",
    "category": "measuring",
    "categorySlugs": [
      "fiberglass-tape"
    ],
    "price": 102,
    "mrp": 102,
    "image": "assets/images/cat-measuring.jpg",
    "rating": 4.7,
    "reviews": 53,
    "badge": "Online Deal",
    "quickSpecs": [
      "Size",
      "F-GB 15 mtr"
    ],
    "specs": {
      "Specification": "Size",
      "Details": "F-GB 15 mtr"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Size",
          "F-GB 15 mtr"
        ]
      ]
    },
    "description": "Genuine YFT15 Fiberglass Tapes Grey Body Y Series Yorker 120 pcs from Yorker Tools Centre (Fiberglass Tape). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/grey-body-f-gb-15-mtr/"
  },
  {
    "id": 6687,
    "name": "Tapes F-GB",
    "brand": "Yorker",
    "series": "Fiberglass Tape",
    "category": "measuring",
    "categorySlugs": [
      "fiberglass-tape"
    ],
    "price": 84,
    "mrp": 84,
    "image": "assets/images/cat-measuring.jpg",
    "rating": 4.9,
    "reviews": 51,
    "badge": "Online Deal",
    "quickSpecs": [
      "Size",
      "10 mtr"
    ],
    "specs": {
      "Specification": "Size",
      "Details": "10 mtr"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Size",
          "10 mtr"
        ]
      ]
    },
    "description": "Genuine Tapes F-GB from Yorker Tools Centre (Fiberglass Tape). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/tapes-f-gb-10-mtr/"
  },
  {
    "id": 6686,
    "name": "Fiberglass F-GB",
    "brand": "Yorker",
    "series": "Fiberglass Tape",
    "category": "measuring",
    "categorySlugs": [
      "fiberglass-tape"
    ],
    "price": 80,
    "mrp": 80,
    "image": "assets/images/cat-measuring.jpg",
    "rating": 4.8,
    "reviews": 50,
    "badge": "Online Deal",
    "quickSpecs": [
      "Size",
      "7.5 mtr."
    ],
    "specs": {
      "Specification": "Size",
      "Details": "7.5 mtr."
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Size",
          "7.5 mtr."
        ]
      ]
    },
    "description": "Genuine Fiberglass F-GB from Yorker Tools Centre (Fiberglass Tape). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/fiberglass-f-gb-7-5-mtr/"
  },
  {
    "id": 6662,
    "name": "Cordless Angle Grinder",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6662.png",
    "rating": 4.8,
    "reviews": 26,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-AG21V",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-AG21V",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-AG21V"
        ],
        [
          "Diameter",
          "100/125 mm"
        ],
        [
          "Battery Voltage",
          "21 V"
        ],
        [
          "No Load Speed",
          "0–7000 RPM"
        ],
        [
          "Max Thread",
          "M10"
        ]
      ]
    },
    "description": "Genuine Cordless Angle Grinder from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-angle-grinder-yk-ag21v-2/"
  },
  {
    "id": 6661,
    "name": "Cordless Power Wrench",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6661.png",
    "rating": 4.7,
    "reviews": 25,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-WR21V",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-WR21V",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-WR21V"
        ],
        [
          "Size of Socket",
          "M18–27 mm"
        ],
        [
          "Max Torque",
          "30 Nm"
        ],
        [
          "Battery Voltage",
          "21 V"
        ],
        [
          "No Load Speed",
          "0–2400 RPM"
        ],
        [
          "Impact Frequency",
          "0–3400 BPM"
        ]
      ]
    },
    "description": "Genuine Cordless Power Wrench from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-power-wrench-yk-cc21v/"
  },
  {
    "id": 6660,
    "name": "Cordless Chain Saw 10",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6660.jpeg",
    "rating": 4.6,
    "reviews": 24,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-CC21V",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-CC21V",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-CC21V"
        ],
        [
          "Cutting Diameter",
          "21–20 cm"
        ],
        [
          "Battery Voltage",
          "21 V"
        ],
        [
          "Chain Speed",
          "5.6 m/s"
        ],
        [
          "No Load Speed",
          "0–10000 RPM"
        ],
        [
          "Bar Size",
          "8–12 inch"
        ]
      ]
    },
    "description": "Genuine Cordless Chain Saw 10 from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-chain-saw-10-yk-cc21v/"
  },
  {
    "id": 6659,
    "name": "Cordless Blower Yk-bl21V",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6659.png",
    "rating": 4.9,
    "reviews": 203,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-BL21V",
      "5 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-BL21V",
      "Available Variants": "5 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-BL21V"
        ],
        [
          "Battery Power",
          "1.5 Ah"
        ],
        [
          "Maximum Air Volume",
          "3 m³/min"
        ],
        [
          "Battery Voltage",
          "21 V"
        ],
        [
          "No Load Speed",
          "0–16000 RPM"
        ]
      ]
    },
    "description": "Genuine Cordless Blower Yk-bl21V from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-blower-yk-bl21v-2/"
  },
  {
    "id": 6658,
    "name": "Cordless Car Washer",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6658.png",
    "rating": 4.8,
    "reviews": 202,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-CW21V",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-CW21V",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-CW21V"
        ],
        [
          "Power",
          "200 W"
        ],
        [
          "Battery Voltage",
          "21 V"
        ],
        [
          "Water Yield",
          "2 L/min"
        ],
        [
          "Charging Time",
          "2.7 hours"
        ],
        [
          "Battery Capacity",
          "5600 mAh"
        ]
      ]
    },
    "description": "Genuine Cordless Car Washer from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-car-washer-yk-cw21v-2/"
  },
  {
    "id": 6657,
    "name": "Cordless Drill YK-DR21V",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6657.jpg",
    "rating": 4.7,
    "reviews": 201,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-DR21V",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-DR21V",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-DR21V"
        ],
        [
          "Variable Speed",
          "0–400 / 0–1400 RPM"
        ],
        [
          "Voltage",
          "21 V"
        ],
        [
          "Battery Power",
          "1.5 Ah"
        ],
        [
          "Max Torque",
          "25 Nm"
        ],
        [
          "Drill Capacity",
          "0.8–10 mm"
        ]
      ]
    },
    "description": "Genuine Cordless Drill YK-DR21V from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-drill-21v-yk-dr21v-2/"
  },
  {
    "id": 6582,
    "name": "YK-CM4SA Gold",
    "brand": "Yorker",
    "series": "Yorker Gold Series",
    "category": "power-tools",
    "categorySlugs": [
      "power-tools",
      "yorker-gold-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6582.jpg",
    "rating": 4.8,
    "reviews": 126,
    "badge": "Yorker Gold Series",
    "quickSpecs": [
      "Yorker Gold Series",
      "Yorker Genuine",
      "Factory Direct"
    ],
    "specs": {
      "Category": "Power Tools, Yorker Gold Series",
      "Brand": "Yorker Tools Centre",
      "Supply": "Pan-India Wholesale & Retail"
    },
    "specTable": null,
    "description": "Genuine YK-CM4SA Gold from Yorker Tools Centre (Yorker Gold Series). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/marble-cutter-yk-cm4sa-gold/"
  },
  {
    "id": 6594,
    "name": "Cordless Car Washer YK-CW21V",
    "brand": "Yorker",
    "series": "Yorker Catalog",
    "category": "power-tools",
    "categorySlugs": [],
    "price": 6300,
    "mrp": 6300,
    "image": "assets/images/cat-power-tools.jpg",
    "rating": 4.8,
    "reviews": 138,
    "badge": "Online Deal",
    "quickSpecs": [
      "Yorker Catalog",
      "Yorker Genuine",
      "Factory Direct"
    ],
    "specs": {
      "Category": "Industrial Tools",
      "Brand": "Yorker Tools Centre",
      "Supply": "Pan-India Wholesale & Retail"
    },
    "specTable": null,
    "description": "Genuine Cordless Car Washer YK-CW21V from Yorker Tools Centre (Yorker Catalog). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-car-washer-yk-cw21v/"
  },
  {
    "id": 6593,
    "name": "Cordless Drill 21V YK-DR21V (10Pcs)",
    "brand": "Yorker",
    "series": "Yorker Catalog",
    "category": "power-tools",
    "categorySlugs": [],
    "price": 3300,
    "mrp": 3300,
    "image": "assets/images/cat-power-tools.jpg",
    "rating": 4.7,
    "reviews": 137,
    "badge": "Online Deal",
    "quickSpecs": [
      "Yorker Catalog",
      "Yorker Genuine",
      "Factory Direct"
    ],
    "specs": {
      "Category": "Industrial Tools",
      "Brand": "Yorker Tools Centre",
      "Supply": "Pan-India Wholesale & Retail"
    },
    "specTable": null,
    "description": "Genuine Cordless Drill 21V YK-DR21V (10Pcs) from Yorker Tools Centre (Yorker Catalog). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-drill-21v-yk-dr21v/"
  },
  {
    "id": 6592,
    "name": "Cordless Drill YK-DR12V",
    "brand": "Yorker",
    "series": "Cordless Tools",
    "category": "cordless",
    "categorySlugs": [
      "cordless-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-6592.jpg",
    "rating": 4.6,
    "reviews": 136,
    "badge": "Cordless Tools",
    "quickSpecs": [
      "Model Name",
      "YK-DR12V",
      "6 Variants"
    ],
    "specs": {
      "Specification": "Model Name",
      "Details": "YK-DR12V",
      "Available Variants": "6 sizes/models available"
    },
    "specTable": {
      "headers": [
        "Specification",
        "Details"
      ],
      "rows": [
        [
          "Model Name",
          "YK-DR12V"
        ],
        [
          "Variable Speed",
          "0–350 / 0–1350 RPM"
        ],
        [
          "Voltage",
          "12 V"
        ],
        [
          "Battery Power",
          "1.5 Ah"
        ],
        [
          "Max Torque",
          "20 Nm"
        ],
        [
          "Drill Capacity",
          "0.8–10 mm"
        ]
      ]
    },
    "description": "Genuine Cordless Drill YK-DR12V from Yorker Tools Centre (Cordless Tools). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/cordless-drill-12v-yk-dr12v/"
  },
  {
    "id": 6562,
    "name": "Screw Driver 10C",
    "brand": "Yorker",
    "series": "Yorker Catalog",
    "category": "power-tools",
    "categorySlugs": [],
    "price": 1281,
    "mrp": 1281,
    "image": "assets/images/cat-power-tools.jpg",
    "rating": 4.8,
    "reviews": 106,
    "badge": "Online Deal",
    "quickSpecs": [
      "Yorker Catalog",
      "Yorker Genuine",
      "Factory Direct"
    ],
    "specs": {
      "Category": "Industrial Tools",
      "Brand": "Yorker Tools Centre",
      "Supply": "Pan-India Wholesale & Retail"
    },
    "specTable": null,
    "description": "Genuine Screw Driver 10C from Yorker Tools Centre (Yorker Catalog). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-10c-2/"
  },
  {
    "id": 6561,
    "name": "Screw Driver 10B",
    "brand": "Yorker",
    "series": "Yorker Catalog",
    "category": "power-tools",
    "categorySlugs": [],
    "price": 1144,
    "mrp": 1144,
    "image": "assets/images/cat-power-tools.jpg",
    "rating": 4.7,
    "reviews": 105,
    "badge": "Online Deal",
    "quickSpecs": [
      "Yorker Catalog",
      "Yorker Genuine",
      "Factory Direct"
    ],
    "specs": {
      "Category": "Industrial Tools",
      "Brand": "Yorker Tools Centre",
      "Supply": "Pan-India Wholesale & Retail"
    },
    "specTable": null,
    "description": "Genuine Screw Driver 10B from Yorker Tools Centre (Yorker Catalog). Engineered for industrial workshops, contractors, and hardware dealers across India.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-10b-2/"
  },
  {
    "id": 5911,
    "name": "Screw Driver Green (2 in 1)",
    "brand": "Yorker",
    "series": "Yorker Catalog",
    "category": "power-tools",
    "categorySlugs": [],
    "price": 45,
    "mrp": 50,
    "image": "assets/images/cat-power-tools.jpg",
    "rating": 4.9,
    "reviews": 175,
    "badge": "Online Deal",
    "quickSpecs": [
      "Yorker Catalog",
      "Yorker Genuine",
      "Factory Direct"
    ],
    "specs": {
      "Category": "Industrial Tools",
      "Brand": "Yorker Tools Centre",
      "Supply": "Pan-India Wholesale & Retail"
    },
    "specTable": null,
    "description": "Screwdrivers are a type of hand tool used for the insertion and removal of screws . They are available in a multitude of variations to correspond to the correct screw drive. The drive or head of a screw has a shaped cavity and protrusion that fits the screwdriver tip.",
    "permalink": "https://yorkertoolscentre.com/product/screw-driver-green-2-in-1-2/"
  },
  {
    "id": 9365,
    "name": "Yorker Imported Compass Level 8\" Magnetic (9365)",
    "brand": "Yorker",
    "series": "Imported Magnetic Levels",
    "category": "spirit-level",
    "categorySlugs": [
      "spirit-level",
      "imported-level",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-9365-compass-level.png",
    "rating": 4.8,
    "reviews": 42,
    "badge": "Magnetic Level",
    "quickSpecs": [
      "Model: 9365",
      "Size: 8 Inch",
      "With Compass",
      "Pack: 200 Pcs."
    ],
    "specs": {
      "Model No.": "9365",
      "Type": "Compass Magnetic Level",
      "Size": "8\"",
      "Packing": "200 Pcs.",
      "Stock Status": "Available"
    },
    "description": "Compact 8-inch Yorker Imported Magnetic Compass Level (Model 9365) with high-visibility vials and strong magnetic edge for plumbing, electrical, and masonry alignment."
  },
  {
    "id": 9366,
    "name": "Yorker Imported Magnetic Level Silver & Multi-Colour (9366)",
    "brand": "Yorker",
    "series": "Imported Magnetic Levels",
    "category": "spirit-level",
    "categorySlugs": [
      "spirit-level",
      "imported-level",
      "measuring-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-9366-imported-level.png",
    "rating": 4.8,
    "reviews": 47,
    "badge": "Magnetic Level",
    "quickSpecs": [
      "Model: 9366",
      "12\" / 18\" / 24\"",
      "Strong Magnet",
      "3 Variants"
    ],
    "specs": {
      "Model No.": "9366",
      "Series": "Imported Magnetic Levels",
      "Available Sizes": "12\", 18\", 24\"",
      "Variants": "Silver Level (12\") & Multi-Colour Level (18\", 24\")"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Description",
        "Size",
        "Packing"
      ],
      "rows": [
        [
          "9366",
          "Silver Level",
          "12\"",
          "120 Pcs."
        ],
        [
          "9366",
          "Multi colour Level",
          "18\"",
          "60 Pcs."
        ],
        [
          "9366",
          "Multi colour Level",
          "24\"",
          "60 Pcs."
        ]
      ]
    },
    "description": "Heavy-duty Imported Magnetic Spirit Level (Model 9366) in Silver (12\") and Multi-Colour (18\", 24\") variants for commercial construction and precision fabrication."
  },
  {
    "id": 9338,
    "name": "Yorker Wire Stripper 132mm (150B) (9338)",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools",
      "plier"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-9338-wire-stripper.png",
    "rating": 4.7,
    "reviews": 51,
    "badge": "Made in India",
    "quickSpecs": [
      "Model: 9338",
      "132mm (150B)",
      "Spring Loaded",
      "Pack: 600 Pcs."
    ],
    "specs": {
      "Model No.": "9338",
      "Size": "132 mm (150B)",
      "Grip": "Insulated Comfort Sleeve",
      "Packing": "600 Pcs.",
      "Stock Status": "Available"
    },
    "description": "Precision-ground Yorker Wire Stripper 132mm (Model 9338 / 150B) for fast insulation stripping and copper/aluminium electrical wire trimming."
  },
  {
    "id": 9356,
    "name": "Yorker Notch Trowel 5x12\" (9356)",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-9356-notch-trowel.png",
    "rating": 4.8,
    "reviews": 38,
    "badge": "Tile & Masonry",
    "quickSpecs": [
      "Model: 9356",
      "Size: 5x12\"",
      "Hardened Blade",
      "Pack: 144 Pcs."
    ],
    "specs": {
      "Model No.": "9356",
      "Size": "5 x 12 Inch",
      "Handle": "Ergonomic High-Impact Grip",
      "Packing": "144 Pcs.",
      "Stock Status": "Available"
    },
    "description": "Heavy-duty square-notched adhesive spreading trowel 5x12\" (Model 9356) for floor tile, wall tile, and marble adhesive application."
  },
  {
    "id": 9359,
    "name": "Yorker Wall Scraper Heavy Duty (9359)",
    "brand": "Yorker",
    "series": "Hand Tools",
    "category": "handtools",
    "categorySlugs": [
      "hand-tools"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-9359-wall-scraper.png",
    "rating": 4.8,
    "reviews": 45,
    "badge": "Yorker OEM",
    "quickSpecs": [
      "Model: 9359",
      "2\" / 3\" / 4\" / 6\"",
      "Soft Grip",
      "Pack: 240 Pcs."
    ],
    "specs": {
      "Model No.": "9359",
      "Available Widths": "2-inch, 3-inch, 4-inch, 6-inch",
      "Packing": "240 Pcs.",
      "Stock Status": "Available"
    },
    "specTable": {
      "headers": [
        "Model No.",
        "Size",
        "Packing",
        "Status"
      ],
      "rows": [
        [
          "9359",
          "2-inch",
          "240 Pcs.",
          "Available"
        ],
        [
          "9359",
          "3-inch",
          "240 Pcs.",
          "Available"
        ],
        [
          "9359",
          "4-inch",
          "240 Pcs.",
          "Available"
        ],
        [
          "9359",
          "6-inch",
          "240 Pcs.",
          "Available"
        ]
      ]
    },
    "description": "Flexible stainless steel blade putty knife and wall scraper (Model 9359) in 2\", 3\", 4\", and 6\" widths with non-slip ergonomic handle."
  },
  {
    "id": 9371,
    "name": "Yorker Pro Pruning Saw Redcover 350mm (GT16)",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening",
      "pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-gt16-redcover.png",
    "rating": 4.9,
    "reviews": 36,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model: GT16",
      "350 mm Blade",
      "With Red Holster",
      "Pack: 80 Pcs."
    ],
    "specs": {
      "Model No.": "GT16",
      "Size": "350 mm",
      "Sheath": "Heavy-Duty Red Safety Cover",
      "Packing": "80 Pcs.",
      "Stock Status": "Available"
    },
    "description": "Yorker Pro Series 350mm curved pruning saw (GT16) supplied with durable red safety scabbard for orchard, landscaping, and branch cutting."
  },
  {
    "id": 9372,
    "name": "Yorker Pro Pruning Saw Blackcover 350mm (GT17)",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening",
      "pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-gt17-blackcover.png",
    "rating": 4.9,
    "reviews": 33,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model: GT17",
      "350 mm Blade",
      "With Black Holster",
      "Pack: 80 Pcs."
    ],
    "specs": {
      "Model No.": "GT17",
      "Size": "350 mm",
      "Sheath": "Heavy-Duty Black Safety Cover",
      "Packing": "80 Pcs.",
      "Stock Status": "Available"
    },
    "description": "Yorker Pro Series 350mm curved pruning saw (GT17) with protective black belt holster and hardened impulse-tempered teeth."
  },
  {
    "id": 9373,
    "name": "Yorker Pro Scissor Saw Two-Colour Handle 270mm (GT18)",
    "brand": "Yorker",
    "series": "Gardening Tools",
    "category": "gardening",
    "categorySlugs": [
      "gardening-tools",
      "gardening",
      "pro-series"
    ],
    "price": 0,
    "mrp": 0,
    "image": "assets/images/products/prod-gt18-scissor-saw.png",
    "rating": 4.8,
    "reviews": 29,
    "badge": "Pro Series",
    "quickSpecs": [
      "Model: GT18",
      "270 mm Blade",
      "Two-Colour Grip",
      "Pack: 150 Pcs."
    ],
    "specs": {
      "Model No.": "GT18",
      "Size": "270 mm",
      "Handle": "Ergonomic Dual-Tone Non-Slip Grip",
      "Packing": "150 Pcs.",
      "Stock Status": "Available"
    },
    "description": "Yorker Pro 270mm Scissor Saw (GT18) with contoured two-colour handle and precision-ground teeth for effortless fast garden pruning."
  }
];
