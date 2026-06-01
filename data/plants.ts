export type PlantInfo = {
  id: string;
  name: string;
  emoji: string;
  category: 'vegetable' | 'herb' | 'fruit' | 'flower';
  sowMonths: number[]; // months to sow (1-12)
  harvestMonths: number[]; // months to harvest
  description: string;
};

export const PLANT_LIBRARY: PlantInfo[] = [
  { id: 'potato', name: 'Potato', emoji: '🥔', category: 'vegetable', sowMonths: [4, 5], harvestMonths: [6, 7, 8, 9], description: 'First earlies from mid-April; maincrop from May.' },
  { id: 'tomato', name: 'Tomato', emoji: '🍅', category: 'vegetable', sowMonths: [2, 3], harvestMonths: [7, 8, 9], description: 'Best in polytunnel in Ireland. Sow Feb–Mar under glass.' },
  { id: 'courgette', name: 'Courgette', emoji: '🥒', category: 'vegetable', sowMonths: [3, 4, 5], harvestMonths: [6, 7, 8, 9], description: 'Sow indoors April; plant out after last frost (15 May).' },
  { id: 'carrot', name: 'Carrot', emoji: '🥕', category: 'vegetable', sowMonths: [4, 5, 6], harvestMonths: [7, 8, 9, 10], description: 'Sow direct from mid-April. Use fleece against carrot fly.' },
  { id: 'beetroot', name: 'Beetroot', emoji: '🫐', category: 'vegetable', sowMonths: [4, 5, 6], harvestMonths: [7, 8, 9], description: 'Very easy. Sow direct from April in warm soil.' },
  { id: 'peas', name: 'Peas', emoji: '🫛', category: 'vegetable', sowMonths: [3, 4, 5], harvestMonths: [6, 7], description: 'Sow direct from March under fleece. Need support sticks.' },
  { id: 'broad_beans', name: 'Broad Beans', emoji: '🫘', category: 'vegetable', sowMonths: [2, 3, 4, 11], harvestMonths: [6, 7], description: 'Hardy — can be sown in autumn or from February.' },
  { id: 'french_beans', name: 'French Beans', emoji: '🫘', category: 'vegetable', sowMonths: [5, 6], harvestMonths: [7, 8], description: 'Sow direct after last frost (15 May). Very productive.' },
  { id: 'lettuce', name: 'Lettuce', emoji: '🥬', category: 'vegetable', sowMonths: [3, 4, 5, 6, 7, 8], harvestMonths: [5, 6, 7, 8, 9, 10], description: 'Sow every 3 weeks for continuous harvest. Hates heat.' },
  { id: 'onion', name: 'Onion', emoji: '🧅', category: 'vegetable', sowMonths: [3, 4], harvestMonths: [7, 8], description: 'Easiest from sets. Plant sets March–April.' },
  { id: 'garlic', name: 'Garlic', emoji: '🧄', category: 'vegetable', sowMonths: [10, 11], harvestMonths: [7], description: 'Plant individual cloves Oct–Nov. Harvest when leaves yellow.' },
  { id: 'leek', name: 'Leek', emoji: '🧅', category: 'vegetable', sowMonths: [2, 3, 4], harvestMonths: [10, 11, 12, 1], description: 'Sow under glass Feb–Mar; plant out May–June.' },
  { id: 'kale', name: 'Kale', emoji: '🥬', category: 'vegetable', sowMonths: [4, 5], harvestMonths: [10, 11, 12, 1, 2], description: 'Hardy winter staple. Net against cabbage white butterflies.' },
  { id: 'cabbage', name: 'Cabbage', emoji: '🥬', category: 'vegetable', sowMonths: [3, 4, 5], harvestMonths: [8, 9, 10, 11, 12], description: 'Must be netted against cabbage white. Lime soil against club root.' },
  { id: 'broccoli', name: 'Calabrese / Broccoli', emoji: '🥦', category: 'vegetable', sowMonths: [4, 5], harvestMonths: [8, 9, 10], description: 'Sow direct or in modules April–May. Net against butterflies.' },
  { id: 'spinach', name: 'Spinach', emoji: '🌿', category: 'vegetable', sowMonths: [3, 4, 5, 8, 9], harvestMonths: [5, 6, 7, 10, 11], description: 'Quick-growing. Bolt-resistant varieties best for summer.' },
  { id: 'radish', name: 'Radish', emoji: '🌰', category: 'vegetable', sowMonths: [3, 4, 5, 6, 7], harvestMonths: [4, 5, 6, 7, 8], description: 'Fastest crop — ready in 3–4 weeks. Sow little and often.' },
  { id: 'squash', name: 'Squash / Pumpkin', emoji: '🎃', category: 'vegetable', sowMonths: [4, 5], harvestMonths: [9, 10], description: 'Sow indoors April; plant out after 15 May. Harvest before first frost.' },
  { id: 'strawberry', name: 'Strawberry', emoji: '🍓', category: 'fruit', sowMonths: [3, 4], harvestMonths: [6, 7], description: 'Plant runners autumn or spring. Fruit from June.' },
  { id: 'rhubarb', name: 'Rhubarb', emoji: '🌱', category: 'fruit', sowMonths: [3, 4], harvestMonths: [4, 5, 6], description: 'Perennial — plant crowns and harvest from year 2. Don\'t overharvest.' },
  { id: 'basil', name: 'Basil', emoji: '🌿', category: 'herb', sowMonths: [4, 5], harvestMonths: [6, 7, 8, 9], description: 'Needs warmth — best on a sunny windowsill or in a tunnel.' },
  { id: 'parsley', name: 'Parsley', emoji: '🌿', category: 'herb', sowMonths: [3, 4, 5], harvestMonths: [6, 7, 8, 9, 10], description: 'Slow to germinate. Flat-leaf has better flavour than curly.' },
  { id: 'chives', name: 'Chives', emoji: '🌿', category: 'herb', sowMonths: [3, 4], harvestMonths: [4, 5, 6, 7, 8, 9], description: 'Perennial. Divide clumps every 2–3 years to keep vigorous.' },
  { id: 'mint', name: 'Mint', emoji: '🌿', category: 'herb', sowMonths: [3, 4], harvestMonths: [5, 6, 7, 8, 9], description: 'Grow in a pot — it will take over beds if planted in the ground.' },
  { id: 'coriander', name: 'Coriander', emoji: '🌿', category: 'herb', sowMonths: [4, 5, 6, 7, 8], harvestMonths: [6, 7, 8, 9], description: 'Bolts quickly in heat. Sow regularly for continuous supply.' },
];

export function getPlantById(id: string): PlantInfo | undefined {
  return PLANT_LIBRARY.find(p => p.id === id);
}

export function getPlantByName(name: string): PlantInfo | undefined {
  return PLANT_LIBRARY.find(p => p.name.toLowerCase() === name.toLowerCase());
}
