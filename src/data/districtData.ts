export type PropKind =
  | 'oak-tree'
  | 'pine-tree'
  | 'flowering-bush'
  | 'park-bench'
  | 'street-lamp'
  | 'wooden-fence'
  | 'cargo-crates'
  | 'potted-shrub';

export interface PlacedProp {
  id: string;
  kind: PropKind;
  x: number; // percentage 0..100 inside the block
  y: number; // percentage 0..100 inside the block
  scale?: number;
}

export interface VocabItem {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningVi: string;
  example: string;
}

export interface DialogueLine {
  speaker: string;
  line: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type TerrainStyle = 'civic-plaza' | 'tech-courtyard' | 'meadow-park' | 'brick-promenade' | 'cargo-yard' | 'garden-soil';

export interface DistrictBlock {
  id: string;
  blockCode: string;
  englishName: string;
  vietnameseName: string;
  category: string;
  terrain: TerrainStyle;
  assetSrc: string;
  assetName: string;
  assetDescription: string;
  heroScale: number;
  heroOffsetY: number;
  walkerTarget: { x: number; y: number }; // percentage on map
  defaultProps: PlacedProp[];
  vocabulary: VocabItem[];
  dialogue: DialogueLine[];
  quiz: QuizQuestion;
}

export interface PropCatalogItem {
  kind: PropKind;
  label: string;
  englishTerm: string;
  category: 'Foliage' | 'Street Furniture' | 'Logistics';
  defaultScale: number;
}

export const PROP_CATALOG: PropCatalogItem[] = [
  { kind: 'oak-tree', label: 'Oak Tree', englishTerm: 'deciduous oak tree', category: 'Foliage', defaultScale: 1 },
  { kind: 'pine-tree', label: 'Pine Tree', englishTerm: 'evergreen pine tree', category: 'Foliage', defaultScale: 1 },
  { kind: 'flowering-bush', label: 'Flowering Bush', englishTerm: 'garden shrub', category: 'Foliage', defaultScale: 1 },
  { kind: 'potted-shrub', label: 'Potted Topiary', englishTerm: 'terracotta planter', category: 'Foliage', defaultScale: 1 },
  { kind: 'park-bench', label: 'Park Bench', englishTerm: 'wooden bench', category: 'Street Furniture', defaultScale: 1 },
  { kind: 'street-lamp', label: 'Street Lantern', englishTerm: 'streetlamp', category: 'Street Furniture', defaultScale: 1 },
  { kind: 'wooden-fence', label: 'Picket Fence', englishTerm: 'wooden fence', category: 'Street Furniture', defaultScale: 1 },
  { kind: 'cargo-crates', label: 'Cargo Crates', englishTerm: 'cardboard boxes', category: 'Logistics', defaultScale: 1 },
];

export const DISTRICT_BLOCKS: DistrictBlock[] = [
  {
    id: 'food-safety',
    blockCode: 'Block 01',
    englishName: 'Food Safety Office',
    vietnameseName: 'Văn phòng an toàn thực phẩm',
    category: 'Civic Inspection',
    terrain: 'civic-plaza',
    assetSrc: '/src/assets/images/asset_food_safety_office_1797426211978.jpg',
    assetName: 'asset_food_safety_office',
    assetDescription: 'Cream stucco civic inspection office with sage-green roof trim, magnifying checkmark window emblem, and terracotta planters.',
    heroScale: 1.0,
    heroOffsetY: 0,
    walkerTarget: { x: 18, y: 43 },
    defaultProps: [
      { id: 'fs-tree-1', kind: 'oak-tree', x: 13, y: 26, scale: 0.95 },
      { id: 'fs-tree-2', kind: 'oak-tree', x: 87, y: 26, scale: 0.95 },
      { id: 'fs-bush-1', kind: 'flowering-bush', x: 29, y: 20, scale: 0.85 },
      { id: 'fs-bush-2', kind: 'flowering-bush', x: 71, y: 20, scale: 0.85 },
      { id: 'fs-bench-1', kind: 'park-bench', x: 15, y: 66, scale: 0.9 },
      { id: 'fs-bench-2', kind: 'park-bench', x: 85, y: 66, scale: 0.9 },
      { id: 'fs-lamp-1', kind: 'street-lamp', x: 9, y: 82, scale: 0.95 },
      { id: 'fs-lamp-2', kind: 'street-lamp', x: 91, y: 82, scale: 0.95 },
    ],
    vocabulary: [
      {
        word: 'inspection',
        phonetic: '/ɪnˈspek.ʃən/',
        partOfSpeech: 'noun',
        meaningVi: 'sự kiểm tra, thanh tra',
        example: 'The bakery passed its weekly food safety inspection.',
      },
      {
        word: 'hygiene',
        phonetic: '/ˈhaɪ.dʒiːn/',
        partOfSpeech: 'noun',
        meaningVi: 'vệ sinh an toàn',
        example: 'Strict kitchen hygiene keeps every customer healthy.',
      },
      {
        word: 'compliance',
        phonetic: '/kəmˈplaɪ.əns/',
        partOfSpeech: 'noun',
        meaningVi: 'sự tuân thủ quy định',
        example: 'Our storefront sign shows full health compliance.',
      },
      {
        word: 'magnifying glass',
        phonetic: '/ˈmæɡ.nɪ.faɪ.ɪŋ ɡlɑːs/',
        partOfSpeech: 'noun',
        meaningVi: 'kính lúp',
        example: 'The green magnifying glass symbolizes careful checking.',
      },
      {
        word: 'certificate',
        phonetic: '/səˈtɪf.ɪ.kət/',
        partOfSpeech: 'noun',
        meaningVi: 'giấy chứng nhận',
        example: 'Every restaurant displays its safety certificate near the door.',
      },
    ],
    dialogue: [
      { speaker: 'Inspector', line: 'Good morning! Are you here to renew your food safety certificate?' },
      { speaker: 'Baker', line: 'Yes, please. We updated our kitchen storage and hygiene checklist.' },
      { speaker: 'Inspector', line: 'Great—let us review the inspection form at the front counter.' },
    ],
    quiz: {
      prompt: 'Which word means following official health and safety rules?',
      options: ['Compliance', 'Ingredient', 'Pastry'],
      correctIndex: 0,
      explanation: '"Compliance" means acting in accordance with official rules or standards.',
    },
  },
  {
    id: 'usability-lab',
    blockCode: 'Block 02',
    englishName: 'Usability Lab',
    vietnameseName: 'Phòng thử nghiệm trải nghiệm',
    category: 'Research Studio',
    terrain: 'tech-courtyard',
    assetSrc: '/src/assets/images/asset_usability_lab_1797426212511.jpg',
    assetName: 'asset_usability_lab',
    assetDescription: 'Modern steel-blue and frosted-glass research studio displaying an interface monitor and cursor motif.',
    heroScale: 1.0,
    heroOffsetY: 0,
    walkerTarget: { x: 50, y: 43 },
    defaultProps: [
      { id: 'ul-pine-1', kind: 'pine-tree', x: 14, y: 28, scale: 1.0 },
      { id: 'ul-pine-2', kind: 'pine-tree', x: 86, y: 28, scale: 1.0 },
      { id: 'ul-bush-1', kind: 'flowering-bush', x: 24, y: 84, scale: 0.9 },
      { id: 'ul-bush-2', kind: 'flowering-bush', x: 76, y: 84, scale: 0.9 },
      { id: 'ul-lamp-1', kind: 'street-lamp', x: 10, y: 78, scale: 0.95 },
      { id: 'ul-lamp-2', kind: 'street-lamp', x: 90, y: 78, scale: 0.95 },
    ],
    vocabulary: [
      {
        word: 'usability',
        phonetic: '/ˌjuː.zəˈbɪl.ə.ti/',
        partOfSpeech: 'noun',
        meaningVi: 'tính khả dụng, dễ sử dụng',
        example: 'We test app usability with real learners every Friday.',
      },
      {
        word: 'prototype',
        phonetic: '/ˈprəʊ.tə.taɪp/',
        partOfSpeech: 'noun',
        meaningVi: 'mẫu thử nghiệm',
        example: 'The designer sketched a new town map prototype.',
      },
      {
        word: 'feedback',
        phonetic: '/ˈfiːd.bæk/',
        partOfSpeech: 'noun',
        meaningVi: 'phản hồi, góp ý',
        example: 'Honest user feedback helps us simplify the navigation.',
      },
      {
        word: 'cursor',
        phonetic: '/ˈkɜː.sər/',
        partOfSpeech: 'noun',
        meaningVi: 'con trỏ chuột',
        example: 'Move the cursor over a building to hear its English name.',
      },
      {
        word: 'observe',
        phonetic: '/əbˈzɜːv/',
        partOfSpeech: 'verb',
        meaningVi: 'quan sát',
        example: 'Researchers observe how players explore the virtual street.',
      },
    ],
    dialogue: [
      { speaker: 'Researcher', line: 'Welcome to the Usability Lab! Could you try finding the bakery on our new map?' },
      { speaker: 'Learner', line: 'Sure! The new building artwork makes it much easier to recognize.' },
      { speaker: 'Researcher', line: 'That is wonderful feedback—clear visual landmarks reduce confusion.' },
    ],
    quiz: {
      prompt: 'What do researchers gather during a usability study?',
      options: ['User feedback', 'Fresh baguettes', 'Garden soil'],
      correctIndex: 0,
      explanation: 'A Usability Lab observes people using a product to collect practical feedback.',
    },
  },
  {
    id: 'city-park',
    blockCode: 'Block 03',
    englishName: 'Town Meadow Park',
    vietnameseName: 'Công viên trung tâm',
    category: 'Public Greenspace',
    terrain: 'meadow-park',
    assetSrc: '/src/assets/images/asset_park_pavilion_trees_1797426213932.jpg',
    assetName: 'asset_park_pavilion_trees',
    assetDescription: 'Oak and pine grove framing an ornate slatted park bench, brass street lantern, and flowering shrub.',
    heroScale: 1.0,
    heroOffsetY: 2,
    walkerTarget: { x: 82, y: 43 },
    defaultProps: [
      { id: 'pk-oak-1', kind: 'oak-tree', x: 16, y: 26, scale: 0.95 },
      { id: 'pk-pine-1', kind: 'pine-tree', x: 31, y: 22, scale: 0.9 },
      { id: 'pk-oak-2', kind: 'oak-tree', x: 85, y: 31, scale: 0.95 },
      { id: 'pk-oak-3', kind: 'oak-tree', x: 20, y: 78, scale: 0.9 },
      { id: 'pk-pine-2', kind: 'pine-tree', x: 74, y: 74, scale: 0.95 },
      { id: 'pk-lamp-1', kind: 'street-lamp', x: 9, y: 60, scale: 0.95 },
      { id: 'pk-bush-1', kind: 'flowering-bush', x: 88, y: 84, scale: 0.9 },
    ],
    vocabulary: [
      {
        word: 'footpath',
        phonetic: '/ˈfʊt.pɑːθ/',
        partOfSpeech: 'noun',
        meaningVi: 'lối đi bộ',
        example: 'A sandy footpath winds through the middle of the park.',
      },
      {
        word: 'bench',
        phonetic: '/bentʃ/',
        partOfSpeech: 'noun',
        meaningVi: 'ghế dài công viên',
        example: 'Let us sit on the wooden bench under the oak tree.',
      },
      {
        word: 'shade',
        phonetic: '/ʃeɪd/',
        partOfSpeech: 'noun',
        meaningVi: 'bóng râm',
        example: 'Tall pine and oak trees provide cool shade at noon.',
      },
      {
        word: 'lantern',
        phonetic: '/ˈlæn.tən/',
        partOfSpeech: 'noun',
        meaningVi: 'đèn lồng / đèn đường',
        example: 'The brass street lantern glows warmly at dusk.',
      },
      {
        word: 'stroll',
        phonetic: '/strəʊl/',
        partOfSpeech: 'verb / noun',
        meaningVi: 'tản bộ, đi dạo',
        example: 'Neighbors often take an evening stroll past the pond.',
      },
    ],
    dialogue: [
      { speaker: 'Maya', line: 'What a peaceful park! Shall we take a stroll along the footpath?' },
      { speaker: 'Liam', line: 'Yes, and let us rest on that wooden bench in the shade afterward.' },
      { speaker: 'Maya', line: 'I love how the lanterns light up right before sunset.' },
    ],
    quiz: {
      prompt: 'Which word describes walking slowly in a relaxed way through a park?',
      options: ['Stroll', 'Stack', 'Inspect'],
      correctIndex: 0,
      explanation: 'To "stroll" means to walk in a leisurely, relaxed way.',
    },
  },
  {
    id: 'artisan-bakery',
    blockCode: 'Block 04',
    englishName: 'Artisan Bakery',
    vietnameseName: 'Tiệm bánh',
    category: 'Neighborhood Shop',
    terrain: 'brick-promenade',
    assetSrc: '/src/assets/images/asset_artisan_bakery_1797426214732.jpg',
    assetName: 'asset_artisan_bakery',
    assetDescription: 'Warm terracotta-roofed corner bakery with striped awning, glowing pastry bay windows, brick chimney, and wood medallion sign.',
    heroScale: 1.04,
    heroOffsetY: 0,
    walkerTarget: { x: 18, y: 92 },
    defaultProps: [
      { id: 'bk-oak-1', kind: 'oak-tree', x: 13, y: 26, scale: 0.95 },
      { id: 'bk-pot-1', kind: 'potted-shrub', x: 22, y: 78, scale: 0.9 },
      { id: 'bk-pot-2', kind: 'potted-shrub', x: 78, y: 78, scale: 0.9 },
      { id: 'bk-bench-1', kind: 'park-bench', x: 86, y: 66, scale: 0.9 },
      { id: 'bk-lamp-1', kind: 'street-lamp', x: 9, y: 78, scale: 0.95 },
      { id: 'bk-bush-1', kind: 'flowering-bush', x: 20, y: 88, scale: 0.85 },
      { id: 'bk-bush-2', kind: 'flowering-bush', x: 84, y: 88, scale: 0.85 },
    ],
    vocabulary: [
      {
        word: 'awning',
        phonetic: '/ˈɔː.nɪŋ/',
        partOfSpeech: 'noun',
        meaningVi: 'mái hiên vải',
        example: 'The red-and-cream striped awning shades the display window.',
      },
      {
        word: 'pastry',
        phonetic: '/ˈpeɪ.stri/',
        partOfSpeech: 'noun',
        meaningVi: 'bánh ngọt, bánh nướng',
        example: 'Fresh butter pastries fill the front display shelf.',
      },
      {
        word: 'loaf',
        phonetic: '/ləʊf/',
        partOfSpeech: 'noun',
        meaningVi: 'ổ bánh mì',
        example: 'Could I buy one warm loaf of sourdough bread?',
      },
      {
        word: 'chimney',
        phonetic: '/ˈtʃɪm.ni/',
        partOfSpeech: 'noun',
        meaningVi: 'ống khói',
        example: 'Gentle smoke rises from the brick chimney every morning.',
      },
      {
        word: 'aroma',
        phonetic: '/əˈrəʊ.mə/',
        partOfSpeech: 'noun',
        meaningVi: 'hương thơm',
        example: 'The aroma of baked croissants drifts across the street.',
      },
    ],
    dialogue: [
      { speaker: 'Customer', line: 'Hello! Everything in the window looks delicious. What just came out of the oven?' },
      { speaker: 'Baker', line: 'Our sourdough loaves and almond croissants are still warm!' },
      { speaker: 'Customer', line: 'I will take one loaf and two croissants to go, please.' },
    ],
    quiz: {
      prompt: 'What is the striped fabric cover above a shop window called?',
      options: ['Awning', 'Pallet', 'Sprout'],
      correctIndex: 0,
      explanation: 'An "awning" is a canvas or fabric roof extending over a storefront window or door.',
    },
  },
  {
    id: 'inventory-warehouse',
    blockCode: 'Block 05',
    englishName: 'Inventory Warehouse',
    vietnameseName: 'Kho hàng',
    category: 'Supply & Logistics',
    terrain: 'cargo-yard',
    assetSrc: '/src/assets/images/asset_inventory_warehouse_1797426213542.jpg',
    assetName: 'asset_inventory_warehouse',
    assetDescription: 'Timber-gabled supply depot with slate-blue sliding bay door, cream signboard, and stacked cardboard boxes on a wooden pallet.',
    heroScale: 1.02,
    heroOffsetY: 0,
    walkerTarget: { x: 50, y: 92 },
    defaultProps: [
      { id: 'iv-fence-1', kind: 'wooden-fence', x: 22, y: 14, scale: 0.9 },
      { id: 'iv-fence-2', kind: 'wooden-fence', x: 76, y: 14, scale: 0.9 },
      { id: 'iv-oak-1', kind: 'oak-tree', x: 13, y: 34, scale: 0.95 },
      { id: 'iv-crate-1', kind: 'cargo-crates', x: 85, y: 44, scale: 0.95 },
      { id: 'iv-crate-2', kind: 'cargo-crates', x: 87, y: 74, scale: 0.9 },
      { id: 'iv-crate-3', kind: 'cargo-crates', x: 14, y: 78, scale: 0.9 },
    ],
    vocabulary: [
      {
        word: 'inventory',
        phonetic: '/ˈɪn.vən.tər.i/',
        partOfSpeech: 'noun',
        meaningVi: 'hàng tồn kho / kiểm kê',
        example: 'We check the flour inventory before placing a new order.',
      },
      {
        word: 'pallet',
        phonetic: '/ˈpæl.ɪt/',
        partOfSpeech: 'noun',
        meaningVi: 'tấm kê hàng bằng gỗ',
        example: 'Cardboard boxes are stacked neatly on a wooden pallet.',
      },
      {
        word: 'shipment',
        phonetic: '/ˈʃɪp.mənt/',
        partOfSpeech: 'noun',
        meaningVi: 'lô hàng vận chuyển',
        example: 'The morning shipment arrived right on schedule.',
      },
      {
        word: 'sliding door',
        phonetic: '/ˈslaɪ.dɪŋ dɔːr/',
        partOfSpeech: 'noun',
        meaningVi: 'cửa trượt',
        example: 'Open the wide sliding door to unload the delivery van.',
      },
      {
        word: 'stack',
        phonetic: '/stæk/',
        partOfSpeech: 'verb / noun',
        meaningVi: 'xếp chồng lên nhau',
        example: 'Please stack the fragile boxes carefully near the wall.',
      },
    ],
    dialogue: [
      { speaker: 'Clerk', line: 'Did the flour and sugar shipment arrive at the warehouse yet?' },
      { speaker: 'Driver', line: 'Yes, we placed three pallets right beside the sliding door.' },
      { speaker: 'Clerk', line: 'Thanks! Let me update the inventory list before noon.' },
    ],
    quiz: {
      prompt: 'What wooden platform holds stacked shipping boxes off the ground?',
      options: ['Pallet', 'Awning', 'Lantern'],
      correctIndex: 0,
      explanation: 'A "pallet" is a flat wooden structure used for stacking and moving heavy cargo boxes.',
    },
  },
  {
    id: 'community-garden',
    blockCode: 'Block 06',
    englishName: 'Community Garden',
    vietnameseName: 'Vườn cộng đồng',
    category: 'Urban Agriculture',
    terrain: 'garden-soil',
    assetSrc: '/src/assets/images/asset_community_garden_1797426214896.jpg',
    assetName: 'asset_community_garden',
    assetDescription: 'Raised timber vegetable beds with crisp lettuce, carrots, and radishes, rustic picket gate, watering can, and fruit tree.',
    heroScale: 1.0,
    heroOffsetY: 2,
    walkerTarget: { x: 82, y: 92 },
    defaultProps: [
      { id: 'gd-fence-1', kind: 'wooden-fence', x: 26, y: 14, scale: 0.9 },
      { id: 'gd-fence-2', kind: 'wooden-fence', x: 75, y: 14, scale: 0.9 },
      { id: 'gd-oak-1', kind: 'oak-tree', x: 13, y: 28, scale: 0.95 },
      { id: 'gd-lamp-1', kind: 'street-lamp', x: 91, y: 80, scale: 0.95 },
      { id: 'gd-bush-1', kind: 'flowering-bush', x: 16, y: 82, scale: 0.85 },
    ],
    vocabulary: [
      {
        word: 'raised bed',
        phonetic: '/reɪzd bed/',
        partOfSpeech: 'noun',
        meaningVi: 'luống trồng cây nâng cao',
        example: 'Volunteers planted fresh herbs in the timber raised bed.',
      },
      {
        word: 'watering can',
        phonetic: '/ˈwɔː.tər.ɪŋ kæn/',
        partOfSpeech: 'noun',
        meaningVi: 'bình tưới cây',
        example: 'Fill the metal watering can before sprinkling the seedlings.',
      },
      {
        word: 'sprout',
        phonetic: '/spraʊt/',
        partOfSpeech: 'noun / verb',
        meaningVi: 'mầm non / nảy mầm',
        example: 'Green lettuce sprouts appear just five days after planting.',
      },
      {
        word: 'harvest',
        phonetic: '/ˈhɑː.vɪst/',
        partOfSpeech: 'verb / noun',
        meaningVi: 'thu hoạch / vụ mùa',
        example: 'We harvest ripe carrots and radishes for the neighborhood kitchen.',
      },
      {
        word: 'picket fence',
        phonetic: '/ˈpɪk.ɪt fens/',
        partOfSpeech: 'noun',
        meaningVi: 'hàng rào gỗ',
        example: 'Morning-glory vines climb up the rustic wooden picket fence.',
      },
    ],
    dialogue: [
      { speaker: 'Gardener', line: 'Look at the carrots in this raised bed—they are almost ready to harvest!' },
      { speaker: 'Student', line: 'Should I water the young lettuce sprouts with the watering can?' },
      { speaker: 'Gardener', line: 'Yes, just a light sprinkle so the soil stays damp.' },
    ],
    quiz: {
      prompt: 'Which tool is used to gently pour water over garden seedlings?',
      options: ['Watering can', 'Magnifying glass', 'Sliding door'],
      correctIndex: 0,
      explanation: 'A "watering can" has a spout for pouring water evenly over plants.',
    },
  },
];
