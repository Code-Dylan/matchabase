export interface Cultivar {
  id: string;
  name: string;
  nameJapanese: string;
  tier: 'common' | 'premium' | 'heritage' | 'modern';
  description: string;
  flavorProfile: {
    umami: number;
    sweetness: number;
    vegetal: number;
    astringency: number;
  };
  characteristics: string[];
  history: string;
  bestFor: string[];
  rarity: 'very-common' | 'common' | 'uncommon' | 'rare' | 'very-rare';
  color: string;
  aroma: string;
}

export const CULTIVARS: Record<string, Cultivar> = {
  yabukita: {
    id: 'yabukita',
    name: 'Yabukita',
    nameJapanese: 'やぶきた',
    tier: 'common',
    description: 'The most widely cultivated tea variety in Japan, accounting for approximately 75% of the country\'s tea production. Known for its balanced flavor profile and reliability.',
    flavorProfile: {
      umami: 3,
      sweetness: 3,
      vegetal: 4,
      astringency: 3,
    },
    characteristics: [
      'Balanced flavor profile',
      'Reliable year-round production',
      'Good disease resistance',
      'Moderate caffeine content',
      'Versatile for various grades',
    ],
    history: 'Developed in 1908 by Sugiyama Hikosaburo in Shizuoka Prefecture. Selected from seeds found growing beside a bamboo grove (yabu). Became the standard cultivar after WWII.',
    bestFor: ['Daily drinking', 'Culinary grade matcha', 'Blended matchas', 'Lattes'],
    rarity: 'very-common',
    color: 'Medium green with consistent vibrancy',
    aroma: 'Fresh, grassy with subtle sweetness',
  },

  okumidori: {
    id: 'okumidori',
    name: 'Okumidori',
    nameJapanese: '奥緑',
    tier: 'premium',
    description: 'A premium cultivar prized for producing high-grade ceremonial matcha. Offers exceptional umami depth and rich, complex flavor profiles.',
    flavorProfile: {
      umami: 5,
      sweetness: 4,
      vegetal: 3,
      astringency: 2,
    },
    characteristics: [
      'Exceptional umami depth',
      'Rich, full-bodied taste',
      'Smooth finish with minimal astringency',
      'Deep green color',
      'Excellent for shading',
    ],
    history: 'Developed as a cross between Yabukita and a Chinese variety. Released in 1974. Became popular in premium matcha production, especially in Uji region.',
    bestFor: ['Ceremonial matcha', 'Usucha', 'Traditional tea ceremony', 'Premium blends'],
    rarity: 'common',
    color: 'Deep emerald green with excellent color retention',
    aroma: 'Sweet, oceanic notes with deep vegetal undertones',
  },

  saemidori: {
    id: 'saemidori',
    name: 'Saemidori',
    nameJapanese: 'さえみどり',
    tier: 'premium',
    description: 'Beloved for its natural sweetness and vivid green color. One of the most sought-after cultivars for high-end ceremonial matcha.',
    flavorProfile: {
      umami: 4,
      sweetness: 5,
      vegetal: 3,
      astringency: 2,
    },
    characteristics: [
      'Exceptional natural sweetness',
      'Brilliant, vibrant green color',
      'Smooth, creamy texture',
      'Low astringency',
      'Delicate, refined taste',
    ],
    history: 'Originated in Kagoshima Prefecture. Gained popularity in the 1990s for its superior color and flavor. Now widely grown in Kyushu region.',
    bestFor: ['Ceremonial matcha', 'Usucha', 'Premium single-cultivar matchas', 'Competition teas'],
    rarity: 'common',
    color: 'Brilliant jade green, among the brightest cultivars',
    aroma: 'Sweet floral notes with hints of fresh cream',
  },

  samidori: {
    id: 'samidori',
    name: 'Samidori',
    nameJapanese: 'さみどり',
    tier: 'premium',
    description: 'Similar to Saemidori but with its own unique character. Offers elegant sweetness and refined flavor complexity.',
    flavorProfile: {
      umami: 4,
      sweetness: 4,
      vegetal: 3,
      astringency: 2,
    },
    characteristics: [
      'Elegant sweetness',
      'Refined, complex flavor',
      'Excellent color development',
      'Smooth mouthfeel',
      'Well-balanced profile',
    ],
    history: 'Developed as a sibling cultivar to Saemidori. Known for producing high-quality tea with consistent characteristics.',
    bestFor: ['Ceremonial matcha', 'Usucha', 'Premium blends', 'Traditional preparation'],
    rarity: 'uncommon',
    color: 'Vibrant green with excellent consistency',
    aroma: 'Sweet and floral with subtle grassy notes',
  },

  asahi: {
    id: 'asahi',
    name: 'Asahi',
    nameJapanese: '旭',
    tier: 'premium',
    description: 'An extremely rare and prized cultivar known for producing some of Japan\'s finest matcha. Characterized by exceptional sweetness and almost no astringency.',
    flavorProfile: {
      umami: 5,
      sweetness: 5,
      vegetal: 2,
      astringency: 1,
    },
    characteristics: [
      'Exceptionally rare and valuable',
      'Almost no astringency',
      'Natural sweetness without bitterness',
      'Silky smooth texture',
      'Premium price point',
    ],
    history: 'One of the oldest natural varieties, nearly extinct due to low yields and difficulty in cultivation. Preserved by dedicated tea farmers in Uji.',
    bestFor: ['Ultra-premium ceremonial matcha', 'Koicha', 'Special occasions', 'Competition teas'],
    rarity: 'very-rare',
    color: 'Luminous jade green with golden undertones',
    aroma: 'Complex sweetness with orchid-like floral notes',
  },

  gokou: {
    id: 'gokou',
    name: 'Gokou',
    nameJapanese: '郷香',
    tier: 'premium',
    description: 'Distinguished by its strong, distinctive aroma and rich flavor. Popular among matcha enthusiasts who appreciate bold character.',
    flavorProfile: {
      umami: 4,
      sweetness: 3,
      vegetal: 4,
      astringency: 3,
    },
    characteristics: [
      'Strong, distinctive aroma',
      'Rich, full-bodied flavor',
      'Good color development',
      'Bold character',
      'Memorable taste profile',
    ],
    history: 'Developed for its aromatic qualities. Gained popularity in the 2000s among craft matcha producers.',
    bestFor: ['Usucha', 'Blended matchas', 'Aromatic preparations', 'Traditional tea'],
    rarity: 'uncommon',
    color: 'Rich green with good vibrancy',
    aroma: 'Pronounced grassy notes with sweet undertones',
  },

  asatsuyu: {
    id: 'asatsuyu',
    name: 'Asatsuyu',
    nameJapanese: '朝露',
    tier: 'premium',
    description: 'Known as "natural gyokuro" for its naturally sweet flavor even without extensive shading. Offers unique characteristics that set it apart.',
    flavorProfile: {
      umami: 4,
      sweetness: 5,
      vegetal: 2,
      astringency: 1,
    },
    characteristics: [
      'Natural sweetness without extensive shading',
      'Minimal astringency',
      'Smooth, rounded flavor',
      'Unique cultivar characteristics',
      'Lower caffeine content',
    ],
    history: 'Discovered as a natural mutation. Name means "morning dew" referring to its gentle, refreshing character.',
    bestFor: ['Ceremonial matcha', 'Usucha', 'Cold whisked preparations', 'Afternoon tea'],
    rarity: 'rare',
    color: 'Soft jade green with gentle luminosity',
    aroma: 'Delicate sweetness with morning-fresh character',
  },

  kanayamidori: {
    id: 'kanayamidori',
    name: 'Kanayamidori',
    nameJapanese: 'かなやみどり',
    tier: 'premium',
    description: 'A cultivar that excels in umami production. Highly valued for creating deeply savory, full-bodied matcha.',
    flavorProfile: {
      umami: 5,
      sweetness: 3,
      vegetal: 4,
      astringency: 2,
    },
    characteristics: [
      'Intense umami concentration',
      'Full-bodied mouthfeel',
      'Deep flavor complexity',
      'Good for extended shading',
      'Rich, satisfying taste',
    ],
    history: 'Developed in Shizuoka for premium tea production. Named after the Kanaya region.',
    bestFor: ['Koicha', 'Ceremonial matcha', 'Usucha', 'Premium single-cultivar matchas'],
    rarity: 'uncommon',
    color: 'Deep forest green with rich saturation',
    aroma: 'Oceanic umami with deep vegetal notes',
  },

  ujihikari: {
    id: 'ujihikari',
    name: 'Uji Hikari',
    nameJapanese: '宇治光',
    tier: 'heritage',
    description: 'Developed specifically in the historic Uji region. Represents traditional Uji tea characteristics and heritage.',
    flavorProfile: {
      umami: 4,
      sweetness: 4,
      vegetal: 3,
      astringency: 2,
    },
    characteristics: [
      'Traditional Uji characteristics',
      'Balanced, refined flavor',
      'Good color and aroma',
      'Heritage cultivar',
      'Consistent quality',
    ],
    history: 'Developed in Uji, the birthplace of matcha production. Created to preserve traditional Uji tea characteristics.',
    bestFor: ['Traditional matcha', 'Ceremonial preparations', 'Usucha', 'Heritage matchas'],
    rarity: 'uncommon',
    color: 'Classic Uji green with traditional appeal',
    aroma: 'Traditional tea house character with balanced notes',
  },

  komakage: {
    id: 'komakage',
    name: 'Komakage',
    nameJapanese: '駒影',
    tier: 'heritage',
    description: 'A rare heritage cultivar preserved by traditional tea farmers. Known for its historical significance and unique characteristics.',
    flavorProfile: {
      umami: 3,
      sweetness: 4,
      vegetal: 3,
      astringency: 2,
    },
    characteristics: [
      'Historical significance',
      'Traditional flavor profile',
      'Limited production',
      'Artisanal quality',
      'Heritage preservation',
    ],
    history: 'Ancient cultivar preserved through generations. Represents historical tea cultivation practices.',
    bestFor: ['Heritage matchas', 'Traditional preparations', 'Specialty collections', 'Educational purposes'],
    rarity: 'rare',
    color: 'Traditional green with historical character',
    aroma: 'Classic, nostalgic tea notes',
  },

  yamakai: {
    id: 'yamakai',
    name: 'Yamakai',
    nameJapanese: 'やまかい',
    tier: 'heritage',
    description: 'A traditional variety that predates modern cultivar development. Valued for its historical authenticity and natural characteristics.',
    flavorProfile: {
      umami: 3,
      sweetness: 3,
      vegetal: 4,
      astringency: 3,
    },
    characteristics: [
      'Pre-modern cultivar',
      'Natural, unrefined character',
      'Traditional taste profile',
      'Historical authenticity',
      'Limited availability',
    ],
    history: 'Traditional variety from mountain regions. Represents tea cultivation before modern breeding programs.',
    bestFor: ['Traditional matcha', 'Heritage preparations', 'Educational experiences', 'Specialty markets'],
    rarity: 'rare',
    color: 'Natural mountain green',
    aroma: 'Wild, natural tea character',
  },

  okuyutaka: {
    id: 'okuyutaka',
    name: 'Oku Yutaka',
    nameJapanese: '奥ゆたか',
    tier: 'heritage',
    description: 'Well-suited for deep steaming and producing rich, full-bodied tea. Popular in certain regional styles.',
    flavorProfile: {
      umami: 4,
      sweetness: 3,
      vegetal: 4,
      astringency: 2,
    },
    characteristics: [
      'Excellent for deep steaming',
      'Rich, full body',
      'Good yield',
      'Regional favorite',
      'Strong flavor presence',
    ],
    history: 'Developed for regional production needs. Gained popularity for its suitability to deep steaming techniques.',
    bestFor: ['Culinary grade matcha', 'Lattes', 'Smoothies', 'Daily drinking'],
    rarity: 'common',
    color: 'Rich, full green with good opacity',
    aroma: 'Strong vegetal notes with earthy undertones',
  },

  tsuyuhikari: {
    id: 'tsuyuhikari',
    name: 'Tsuyuhikari',
    nameJapanese: 'つゆひかり',
    tier: 'modern',
    description: 'A modern cultivar bred for disease resistance and consistent quality. Represents advances in sustainable tea cultivation.',
    flavorProfile: {
      umami: 3,
      sweetness: 3,
      vegetal: 3,
      astringency: 3,
    },
    characteristics: [
      'Disease resistant',
      'Consistent yields',
      'Reliable quality',
      'Sustainable cultivation',
      'Modern breeding',
    ],
    history: 'Developed in recent decades with focus on agricultural sustainability and farmer-friendly cultivation.',
    bestFor: ['Blended matchas', 'Daily grade', 'Sustainable production', 'Commercial applications'],
    rarity: 'common',
    color: 'Consistent medium green',
    aroma: 'Clean, balanced tea notes',
  },

  sakimidori: {
    id: 'sakimidori',
    name: 'Sakimidori',
    nameJapanese: 'さきみどり',
    tier: 'modern',
    description: 'An early-harvest cultivar that produces bright, vibrant tea. Known for its fresh, spring-like character.',
    flavorProfile: {
      umami: 3,
      sweetness: 4,
      vegetal: 4,
      astringency: 2,
    },
    characteristics: [
      'Early harvest potential',
      'Bright, vibrant color',
      'Fresh spring character',
      'Good sweetness',
      'Energetic flavor',
    ],
    history: 'Bred for early harvesting capabilities. Popular for first-flush production and spring seasonals.',
    bestFor: ['Spring matchas', 'Seasonal releases', 'Fresh preparations', 'Morning tea'],
    rarity: 'uncommon',
    color: 'Bright, spring-like green',
    aroma: 'Fresh, lively spring notes',
  },
};

export const FEATURED_CULTIVARS = ['yabukita', 'okumidori', 'saemidori', 'samidori'];

export const getCultivarsByTier = (tier: Cultivar['tier']) => {
  return Object.values(CULTIVARS).filter(c => c.tier === tier);
};

export const getAllCultivars = () => {
  return Object.values(CULTIVARS).sort((a, b) => a.name.localeCompare(b.name));
};
