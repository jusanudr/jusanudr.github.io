// The shop's products. To add one: copy a block, give it a new id, give it a price
// in PRICES, and add its picture or 3D file in tools/gather.py. To start selling:
// paste the Gumroad or Payhip link into "buy".
//
// Every product has a picture: assets/img/<id>.jpg.
// view: "3d" also gives a turnable 3D view (assets/3d/<id>.glb); "img" is picture only.
// Everything is "img" on purpose (user, 2026-12-30): every 3D preview .glb is also in a paid download,
// so none may go online.
// Machines also get pictures of their wear looks (<id>-working.jpg, <id>-rusty.jpg),
// and products listed in VIDEOS get a video (assets/video/<id>.mp4). tools/gather.py makes them all.

// ---- Prices in US dollars (high end of the market, set 2026-12-29) ----
const PRICES = {
  "sentinel-tg1": 49.00, "sentinel-sk9": 44.99, "sentinel-sr6": 39.99, "ct8-crew-van": 39.99,
  // machines with 4 tools or a lot of moving parts
  "wheel-loader": 79.00, "backhoe-loader": 79.00, "motor-grader": 79.00,
  "skid-steer": 79.00, "excavator": 79.00, "telehandler": 79.00, "cold-planer": 79.00,
  // the other machines
  "bulldozer": 69.00, "dump-truck-adt": 69.00, "road-roller": 69.00,
  "wheel-scraper": 69.00, "asphalt-paver": 69.00, "forklift": 69.00,
  // space farm props: every one is 21.99 except the single tomato
  "tomato-plant": 9.99,
  // bundles
  "farm-pack": 149.00, "fleet-pack": 449.00, "sentinel-pack": 99.00,
};
const FARM_PRICE = 21.99;
const PLANT_PRICE = 14.99; // single plants with 3 growth stages

// ---- Sale: every price is cut by "percent" until the end of the "ends" day. ----
// To stop it early set percent to 0. Remember to set the same discount in Gumroad/Payhip.
// skip: products not in the Payhip sale (Payhip's sale does not cover bundles; the Sentinel pack's
// Payhip price is set to its sale price by hand until the sale ends, then back to 99.00).
const SALE = { name: "New Year sale", percent: 30, ends: "2027-01-07", skip: ["fleet-pack", "farm-pack"] };

const CATEGORIES = {
  bundles: "Bundles",
  robots: "Robots & sci-fi vehicles",
  machines: "Construction machines",
  farm: "Space farm props",
  plants: "Plants in 3 stages",
};

const FARM_FILES = ["Blender (.blend)", "Low-poly game version (.blend, .glb)"];
const BLEND_ONLY = ["Blender (.blend)"];
const PLANT_STAGES = "Three growth stages: sprout, young and full grown";
const GLB_PLANT_FILES = ["Blender (.blend)", "Game-ready low-poly .glb"];
const MUSHROOM_STAGES = "Three growth stages: pins, young and full grown";
const MACHINE_FILES = ["Blender (.blend)", "Game-ready .glb (close and far detail)"];
const MACHINE_LOOKS = "Three looks: clean, hard-working (mud and chipped paint) and old and rusty.";

const PRODUCTS = [
  // ---- Bundles (their picture is a mix of the included models, made by gather.py) ----
  { id: "fleet-pack", cat: "bundles", view: "img", name: "Construction Fleet: all 13 machines",
    blurb: "Every construction machine in the shop, each with its three looks.",
    includes: ["wheel-loader", "bulldozer", "backhoe-loader", "motor-grader", "excavator", "skid-steer",
               "road-roller", "dump-truck-adt", "telehandler", "wheel-scraper", "asphalt-paver", "cold-planer", "forklift"],
    details: [MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "sentinel-pack", cat: "bundles", view: "img", name: "Sentinel Robot Pack",
    blurb: "All three Sentinel security robots: tower guard, rover and robot dog.",
    includes: ["sentinel-tg1", "sentinel-sr6", "sentinel-sk9"],
    details: ["Charging pad and dock included"], files: MACHINE_FILES },
  { id: "farm-pack", cat: "bundles", view: "img", name: "Space Farm Pack: all 16 props",
    blurb: "Every space farm prop: grow racks, towers, raised beds and plants.",
    includes: ["grow-racks", "tower-garden", "raised-beds", "corn-beds", "strawberry-tower", "pepper-tower",
               "cucumber-tower", "blueberry-tower", "bean-tower", "lettuce-racks", "kale-racks", "basil-racks",
               "spinach-racks", "oyster-racks", "button-racks", "tomato-plant"],
    details: [], files: FARM_FILES },

  // ---- Robots & sci-fi vehicles (own designs) ----
  { id: "sentinel-tg1", cat: "robots", view: "img", name: "Sentinel TG-1 Tower Guard",
    blurb: "A person-sized guard robot with a red visor, chest screen and side guns.",
    details: ["Rigged, with 10 animation loops: idle, drive, turn, scan, aim and fire",
              "Charging pad included", "Opening battery door and ammo lids"],
    files: MACHINE_FILES },
  { id: "sentinel-sr6", cat: "robots", view: "img", name: "Sentinel SR-6 Security Rover",
    blurb: "A wheeled security rover for sci-fi and space scenes.",
    details: ["Game-ready copies included"], files: MACHINE_FILES },
  { id: "sentinel-sk9", cat: "robots", view: "img", name: "Sentinel SK-9 Robot Dog",
    blurb: "A four-legged security robot dog with its own charging dock.",
    details: ["Charging dock included", "Game-ready copies included"], files: MACHINE_FILES },
  { id: "ct8-crew-van", cat: "robots", view: "img", name: "Red Horizon CT-8 Crew Van",
    blurb: "A future crew transport van, with crew.",
    details: ["Crew figures included", "Game-ready copies included"], files: MACHINE_FILES },

  // ---- Construction machines (named by type, no brand logos) ----
  { id: "wheel-loader", cat: "machines", view: "img", name: "Wheel Loader",
    blurb: "A medium wheel loader with four tools: rock bucket, smooth bucket, forks and snow plough.",
    details: ["4 swappable tools", "Moving arms and bucket", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "bulldozer", cat: "machines", view: "img", name: "Bulldozer",
    blurb: "A medium track-type bulldozer with blade.",
    details: ["Moving blade", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "backhoe-loader", cat: "machines", view: "img", name: "Backhoe Loader",
    blurb: "A backhoe loader with four tools.",
    details: ["4 swappable tools", "Moving loader arms and backhoe", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "motor-grader", cat: "machines", view: "img", name: "Motor Grader",
    blurb: "A road grader with four tools.",
    details: ["4 swappable tools", "Moving blade", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "excavator", cat: "machines", view: "img", name: "Excavator",
    blurb: "A medium crawler excavator.",
    details: ["Moving boom, arm and bucket", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "skid-steer", cat: "machines", view: "img", name: "Skid Steer Loader",
    blurb: "A compact skid steer loader with four tools.",
    details: ["4 swappable tools", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "road-roller", cat: "machines", view: "img", name: "Road Roller",
    blurb: "A single-drum road roller with blade.",
    details: ["Leveling blade", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "dump-truck-adt", cat: "machines", view: "img", name: "Articulated Dump Truck",
    blurb: "A large articulated dump truck that tips and pours its load.",
    details: ["Tipping body with dirt load", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "telehandler", cat: "machines", view: "img", name: "Telehandler",
    blurb: "A telescopic handler with forks and bucket.",
    details: ["Forks and bucket", "Steering modes and support legs", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "wheel-scraper", cat: "machines", view: "img", name: "Wheel Tractor Scraper",
    blurb: "A wheel scraper with moving bowl, apron and ejector.",
    details: ["Moving bowl, apron and ejector", "Dirt load", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "asphalt-paver", cat: "machines", view: "img", name: "Asphalt Paver",
    blurb: "A tracked asphalt paver.",
    details: [MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "cold-planer", cat: "machines", view: "img", name: "Cold Planer",
    blurb: "A road milling machine on four tracks that cuts old asphalt and loads it into a truck.",
    details: ["Cutting drum, swinging and folding loading conveyor", "Four steering modes and folding canopy",
              "Game pieces: cut strip, chunks, dust and water mist", MACHINE_LOOKS], files: MACHINE_FILES },
  { id: "forklift", cat: "machines", view: "img", name: "Forklift",
    blurb: "A large warehouse and yard forklift.",
    details: [MACHINE_LOOKS], files: MACHINE_FILES },

  // ---- Space farm props (Mars art) ----
  { id: "grow-racks", cat: "farm", view: "img", name: "Hydroponic Grow Racks",
    blurb: "Three-shelf hydroponic racks with pink grow lights and plumbing.",
    details: ["Real-world sizes", "Grow lights can glow on and off in games"], files: FARM_FILES },
  { id: "tower-garden", cat: "farm", view: "img", name: "Tower Garden",
    blurb: "A vertical tower garden.", details: ["Growth stages"], files: FARM_FILES },
  { id: "raised-beds", cat: "farm", view: "img", name: "Raised Garden Beds",
    blurb: "Raised garden beds for farms and greenhouses.", details: [], files: FARM_FILES },
  { id: "corn-beds", cat: "farm", view: "img", name: "Corn Raised Beds",
    blurb: "Raised beds planted with corn.", details: [], files: FARM_FILES },
  { id: "pumpkin-beds", cat: "farm", view: "img", name: "Pumpkin Raised Beds",
    blurb: "Raised beds planted with 20 pumpkin vines, from sprouts to flowering vines to ripe orange pumpkins.", details: ["Sprout, half-grown and full stages"], files: FARM_FILES },
  { id: "strawberry-beds", cat: "farm", view: "img", name: "Strawberry Raised Beds",
    blurb: "Raised beds planted with 301 strawberry plants, from sprouts to flowering plants to plants full of ripe berries.", details: ["Sprout, half-grown and full stages"], files: FARM_FILES },
  { id: "sunflower-beds", cat: "farm", view: "img", name: "Sunflower Raised Beds",
    blurb: "Raised beds planted with 126 sunflowers, from sprouts to green buds to tall flowers in full bloom.", details: ["Sprout, half-grown and full stages"], files: FARM_FILES },
  { id: "strawberry-tower", cat: "farm", view: "img", name: "Strawberry Tower",
    blurb: "A vertical tower planted with strawberries.", details: ["Sprout, half-grown and full stages"], files: FARM_FILES },
  { id: "pepper-tower", cat: "farm", view: "img", name: "Pepper Tower",
    blurb: "A vertical tower planted with peppers.", details: ["Growth stages"], files: FARM_FILES },
  { id: "cucumber-tower", cat: "farm", view: "img", name: "Cucumber Tower",
    blurb: "A vertical tower planted with cucumbers.", details: ["Growth stages"], files: FARM_FILES },
  { id: "blueberry-tower", cat: "farm", view: "img", name: "Blueberry Tower",
    blurb: "A vertical tower planted with blueberries.", details: ["Growth stages"], files: FARM_FILES },
  { id: "bean-tower", cat: "farm", view: "img", name: "Bean Tower",
    blurb: "A vertical tower planted with climbing beans.", details: ["Growth stages"], files: FARM_FILES },
  { id: "lettuce-racks", cat: "farm", view: "img", name: "Lettuce Grow Racks",
    blurb: "Hydroponic racks full of lettuce.", details: [], files: BLEND_ONLY },
  { id: "kale-racks", cat: "farm", view: "img", name: "Kale Grow Racks",
    blurb: "Hydroponic racks full of kale.", details: [], files: BLEND_ONLY },
  { id: "basil-racks", cat: "farm", view: "img", name: "Basil Grow Racks",
    blurb: "Hydroponic racks full of basil.", details: [], files: BLEND_ONLY },
  { id: "spinach-racks", cat: "farm", view: "img", name: "Spinach Grow Racks",
    blurb: "Hydroponic racks full of spinach.", details: [], files: BLEND_ONLY },
  { id: "oyster-racks", cat: "farm", view: "img", name: "Oyster Mushroom Racks",
    blurb: "Racks growing oyster mushrooms.", details: [], files: BLEND_ONLY },
  { id: "button-racks", cat: "farm", view: "img", name: "Button Mushroom Racks",
    blurb: "Racks growing button mushrooms.", details: [], files: BLEND_ONLY },
  { id: "tomato-plant", cat: "farm", view: "img", name: "Ripe Tomato",
    blurb: "A ripe red tomato with its green stem.", details: [], files: BLEND_ONLY },
  // ---- Single plants, each in 3 growth stages ----
  { id: "lettuce-plant", cat: "plants", view: "img", name: "Lettuce Plant (3 stages)",
    blurb: "A hydroponic lettuce plant in its pot, from sprout to full head.", details: [PLANT_STAGES], files: FARM_FILES },
  { id: "kale-plant", cat: "plants", view: "img", name: "Kale Plant (3 stages)",
    blurb: "A kale plant in its pot, from sprout to full grown.", details: [PLANT_STAGES], files: FARM_FILES },
  { id: "basil-plant", cat: "plants", view: "img", name: "Basil Plant (3 stages)",
    blurb: "A basil plant in its pot, from sprout to full grown.", details: [PLANT_STAGES], files: FARM_FILES },
  { id: "spinach-plant", cat: "plants", view: "img", name: "Spinach Plant (3 stages)",
    blurb: "A spinach plant in its pot, from sprout to full grown.", details: [PLANT_STAGES], files: FARM_FILES },
  { id: "oyster-mushroom", cat: "plants", view: "img", name: "Oyster Mushroom (3 stages)",
    blurb: "An oyster mushroom cluster on its grow block, from first pins to full caps.", details: [MUSHROOM_STAGES], files: FARM_FILES },
  { id: "button-mushroom", cat: "plants", view: "img", name: "Button Mushroom (3 stages)",
    blurb: "Button mushrooms in their soil tray, from first pins to full caps.", details: [MUSHROOM_STAGES], files: FARM_FILES },
  { id: "bean-plant", cat: "plants", view: "img", name: "Bean Plant (3 stages)",
    blurb: "A climbing bean plant, from sprout to full grown with flowers.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "blueberry-plant", cat: "plants", view: "img", name: "Blueberry Bush (3 stages)",
    blurb: "A blueberry bush, from young shoot to full grown with berries.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "corn-plant", cat: "plants", view: "img", name: "Corn Plant (3 stages)",
    blurb: "A corn plant, from sprout to full height with tassel and cob.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "cucumber-plant", cat: "plants", view: "img", name: "Cucumber Plant (3 stages)",
    blurb: "A climbing cucumber vine, from sprout to full grown with flowers and cucumbers.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "pepper-plant", cat: "plants", view: "img", name: "Pepper Plant (3 stages)",
    blurb: "A bell pepper plant, from sprout to full grown with ripe peppers.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "strawberry-plant", cat: "plants", view: "img", name: "Strawberry Plant (3 stages)",
    blurb: "A strawberry plant, from sprout to flowers to ripe berries.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "tomato-vine", cat: "plants", view: "img", name: "Tomato Vine (3 stages)",
    blurb: "A tall tomato vine, from small shoots to full grown with green and red tomatoes.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "carrot-plant", cat: "plants", view: "img", name: "Carrot Plant (3 stages)",
    blurb: "A carrot plant, from sprout to full grown with its orange top showing.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "onion-plant", cat: "plants", view: "img", name: "Onion Plant (3 stages)",
    blurb: "An onion, from sprout to tall green leaves to a ripe bulb ready to pick.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "potato-plant", cat: "plants", view: "img", name: "Potato Plant (3 stages)",
    blurb: "A potato plant, from sprout to flowering to yellow leaves ready to dig.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "staked-tomato-plant", cat: "plants", view: "img", name: "Tomato Plant (3 stages)",
    blurb: "A staked tomato plant, from sprout to full grown with green and red tomatoes.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "sweet-potato-plant", cat: "plants", view: "img", name: "Sweet Potato Plant (3 stages)",
    blurb: "A sweet potato plant, from sprout to a full, spreading vine.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "wheat-plant", cat: "plants", view: "img", name: "Wheat Plant (3 stages)",
    blurb: "A wheat plant, from sprout to green stalks to golden ripe heads.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "rice-plant", cat: "plants", view: "img", name: "Rice Plant (3 stages)",
    blurb: "A rice plant, from sprout to green stalks to ripe, drooping heads.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "oat-plant", cat: "plants", view: "img", name: "Oat Plant (3 stages)",
    blurb: "An oat plant, from sprout to green stalks to golden ripe heads.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "soybean-plant", cat: "plants", view: "img", name: "Soybean Plant (3 stages)",
    blurb: "A soybean plant, from a tiny sprout to a leafy green plant to dry, ready-to-harvest pods.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "pea-plant", cat: "plants", view: "img", name: "Pea Plant (3 stages)",
    blurb: "A climbing pea plant, from a tiny sprout to a flowering vine to a tall vine full of pods.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "peanut-plant", cat: "plants", view: "img", name: "Peanut Plant (3 stages)",
    blurb: "A peanut plant, from a small sprout to a leafy bush to a full, spreading plant.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "lemon-tree", cat: "plants", view: "img", name: "Lemon Tree (3 stages)",
    blurb: "A lemon tree, from a seedling to a young flowering tree to a full tree hung with yellow lemons.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "apple-tree", cat: "plants", view: "img", name: "Apple Tree (3 stages)",
    blurb: "An apple tree, from a seedling to a young tree in blossom to a full tree covered in red apples.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "banana-plant", cat: "plants", view: "img", name: "Banana Plant (3 stages)",
    blurb: "A banana plant, from a young shoot to a tall plant with its flower to a full plant with a bunch of bananas.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "pumpkin-plant", cat: "plants", view: "img", name: "Pumpkin Plant (3 stages)",
    blurb: "A pumpkin vine, from a small sprout to a flowering vine to a sprawling plant with big orange pumpkins.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
  { id: "sunflower-plant", cat: "plants", view: "img", name: "Sunflower Plant (3 stages)",
    blurb: "A tall sunflower, from a tiny sprout to a leafy stem with a green bud to a 1.5 m plant in full bloom.", details: [PLANT_STAGES], files: GLB_PLANT_FILES },
];

// Products with a video (only videos with no outside brand names on them).
const VIDEOS = ["sentinel-tg1", "sentinel-sr6", "sentinel-sk9", "excavator", "forklift",
                "bulldozer", "wheel-loader", "asphalt-paver", "cold-planer"];

// ---- Payhip links (products added there as Invisible, 2026-12-29) ----
// Buy buttons show only for the categories in SELLING; the rest say "Coming soon".
// Make a category's products Visible in Payhip first, then add it here.
// Categories: "bundles", "robots", "machines", "farm", "plants".
const SELLING = ["plants", "robots", "farm", "machines", "bundles"];
const PAYHIP = {
  "sentinel-tg1": "https://payhip.com/b/FMHXb",
  "sentinel-sr6": "https://payhip.com/b/Jh9ml",
  "sentinel-sk9": "https://payhip.com/b/dRu4X",
  "ct8-crew-van": "https://payhip.com/b/5Rs7y",
  "grow-racks": "https://payhip.com/b/FQtSA",
  "raised-beds": "https://payhip.com/b/zH63E",
  "lettuce-racks": "https://payhip.com/b/jmdta",
  "kale-racks": "https://payhip.com/b/10O5m",
  "basil-racks": "https://payhip.com/b/9fcD1",
  "spinach-racks": "https://payhip.com/b/8fyJu",
  "oyster-racks": "https://payhip.com/b/QURe4",
  "button-racks": "https://payhip.com/b/muHxg",
  "tomato-plant": "https://payhip.com/b/B2zy9",
  "tower-garden": "https://payhip.com/b/VdF21",
  "corn-beds": "https://payhip.com/b/g8Qc9",
  "strawberry-tower": "https://payhip.com/b/WzLOa",
  "pepper-tower": "https://payhip.com/b/BLYdE",
  "cucumber-tower": "https://payhip.com/b/zQapi",
  "blueberry-tower": "https://payhip.com/b/v3txj",
  "bean-tower": "https://payhip.com/b/bxcas",
  "wheel-loader": "https://payhip.com/b/92tfF",
  "bulldozer": "https://payhip.com/b/MYnBj",
  "backhoe-loader": "https://payhip.com/b/5IgFP",
  "motor-grader": "https://payhip.com/b/9VBG5",
  "excavator": "https://payhip.com/b/W8V1K",
  "skid-steer": "https://payhip.com/b/YuIpn",
  "road-roller": "https://payhip.com/b/LGDi5",
  "dump-truck-adt": "https://payhip.com/b/eVJvT",
  "telehandler": "https://payhip.com/b/6yREF",
  "wheel-scraper": "https://payhip.com/b/JTNzP",
  "asphalt-paver": "https://payhip.com/b/xYaWh",
  "cold-planer": "https://payhip.com/b/JT8ex",
  "forklift": "https://payhip.com/b/9J7nZ",
  "sentinel-pack": "https://payhip.com/b/9buP2",
  "fleet-pack": "https://payhip.com/b/5tBP9",
  "farm-pack": "https://payhip.com/b/D9xpG",
  "lettuce-plant": "https://payhip.com/b/4ypMm",
  "kale-plant": "https://payhip.com/b/gR6mF",
  "basil-plant": "https://payhip.com/b/iCxa9",
  "spinach-plant": "https://payhip.com/b/5hM6P",
  "button-mushroom": "https://payhip.com/b/bj4sU",
  "oyster-mushroom": "https://payhip.com/b/6wVpM",
  "bean-plant": "https://payhip.com/b/rF51L",
  "blueberry-plant": "https://payhip.com/b/zAye0",
  "corn-plant": "https://payhip.com/b/zota4",
  "cucumber-plant": "https://payhip.com/b/AWeMm",
  "pepper-plant": "https://payhip.com/b/0ORms",
  "strawberry-plant": "https://payhip.com/b/0Fsk8",
  "tomato-vine": "https://payhip.com/b/EC6XZ",
  "carrot-plant": "https://payhip.com/b/nkMBV",
  "onion-plant": "https://payhip.com/b/8UY5O",
  "potato-plant": "https://payhip.com/b/AnTrF",
  "staked-tomato-plant": "https://payhip.com/b/LhT6I",
  "sweet-potato-plant": "https://payhip.com/b/SiDe6",
  "wheat-plant": "https://payhip.com/b/8OM15",
  "rice-plant": "https://payhip.com/b/Ynq9W",
  "oat-plant": "https://payhip.com/b/jms8y",
  "soybean-plant": "https://payhip.com/b/fVHhq",
  "pea-plant": "https://payhip.com/b/NYdyx",
  "peanut-plant": "https://payhip.com/b/ey3bH",
  "pumpkin-plant": "https://payhip.com/b/BNkFs",
  "sunflower-plant": "https://payhip.com/b/X8YRQ",
  "lemon-tree": "https://payhip.com/b/D2udj",
  "apple-tree": "https://payhip.com/b/Z6YDF",
  "banana-plant": "https://payhip.com/b/wxRuj",
};

// Defaults for products that don't set them yet.
for (const p of PRODUCTS) {
  p.price = PRICES[p.id] || (p.cat === "farm" ? FARM_PRICE : p.cat === "plants" ? PLANT_PRICE : 0);
  p.buy = p.buy || (SELLING.includes(p.cat) && PAYHIP[p.id]) || "";
  p.includes = p.includes || [];
  p.looks = p.cat === "machines";
  p.video = VIDEOS.includes(p.id);
}
