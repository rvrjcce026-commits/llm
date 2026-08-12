import { HandbookChunk } from '../types';

export const HANDBOOK_CHUNKS: HandbookChunk[] = [
  // SECTION 1: CROP PRODUCTION
  {
    id: 'chunk-01',
    page: 4,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Crop Production',
    title: 'Kharif vs Rabi Crop Classification',
    content: `Agricultural crops in India are categorized primarily into Kharif (monsoon) and Rabi (winter) seasons. Kharif crops are sown at the beginning of the rainy season (June–July) and harvested in September–October. Key Kharif crops include paddy rice, maize, cotton, and groundnut. Rabi crops are sown in October–November after the monsoon rains subside and harvested in March–April. Major Rabi crops include wheat, barley, mustard, chickpea, and lentils. Understanding local seasonal rainfall and temperature variations is essential for choosing appropriate varieties.`,
    keywords: ['kharif', 'rabi', 'seasons', 'monsoon', 'winter', 'rice', 'paddy', 'wheat', 'maize', 'sowing', 'harvest']
  },
  {
    id: 'chunk-02',
    page: 6,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Crop Production',
    title: 'Wheat Cultivation and Sowing Guidelines',
    content: `For optimal wheat yield, sow seeds at a uniform depth of 4 to 5 cm using a seed drill in rows spaced 20–22.5 cm apart. Sowing should ideally occur in November when soil temperatures drop to 20–22°C. Ensure seed bed is well-tilled and moist. Sowing too shallow (less than 3 cm) results in inadequate root establishment and lodging, while sowing too deep (greater than 6 cm) causes poor seedling emergence. Crown Root Initiation (CRI) stage occurs 20 to 25 days after sowing and is the most critical stage for first irrigation.`,
    keywords: ['wheat', 'sowing depth', 'seed drill', 'row spacing', 'cri stage', 'crown root initiation', 'temperature', 'lodging']
  },
  {
    id: 'chunk-03',
    page: 8,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Crop Production',
    title: 'Maize Cultivation Practices and Spacing',
    content: `Maize requires well-drained fertile loamy soils with pH ranging from 6.0 to 7.5. Plant seeds in ridges or flat beds with a row spacing of 60 cm and plant-to-plant distance of 20 cm. Sowing depth should be 3–5 cm. Maize is highly sensitive to waterlogging, particularly during seedling and flowering stages. Harvest maize cobs when husk leaves turn yellow and dry, and grains reach a moisture content below 20%.`,
    keywords: ['maize', 'corn', 'spacing', 'waterlogging', 'loamy soil', 'pH', 'harvest', 'moisture']
  },
  {
    id: 'chunk-04',
    page: 10,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Crop Production',
    title: 'Pulses Production (Gram and Pigeon Pea)',
    content: `Pulses like Chickpea (Gram) and Pigeon Pea (Arhar) fix atmospheric nitrogen through Rhizobium bacteria in root nodules, improving soil fertility. Chickpea requires cool and dry weather with light to medium deep soils. Do not over-irrigate pulses as excessive moisture leads to vegetative growth and wilt diseases. Seed treatment with Rhizobium inoculant (250g per 10kg seeds) increases nitrogen fixation and crop productivity.`,
    keywords: ['pulses', 'chickpea', 'gram', 'pigeon pea', 'arhar', 'nitrogen fixation', 'rhizobium', 'wilt', 'inoculant']
  },
  {
    id: 'chunk-05',
    page: 12,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Crop Production',
    title: 'Millet and Millets Production (Pearl & Finger Millet)',
    content: `Millets like Pearl Millet (Bajra) and Finger Millet (Ragi) are climate-resilient crops suitable for dryland and rainfed areas with low soil fertility. Sowing is done with 45 cm row spacing and 12–15 cm plant spacing. Millets require minimal fertilizer inputs and possess high tolerance to drought and heat stress. Grain maturity is indicated when cobs/earheads dry and grains become hard.`,
    keywords: ['millets', 'bajra', 'ragi', 'pearl millet', 'finger millet', 'dryland', 'drought', 'rainfed']
  },

  // SECTION 2: SOIL PREPARATION
  {
    id: 'chunk-06',
    page: 14,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Soil Preparation',
    title: 'Rice Field Puddling & Land Preparation',
    content: `For transplanted rice (paddy), puddling is the primary soil preparation method. Puddling involves plowing the field repeatedly while flooded with 5 to 10 cm of standing water. This breaks down soil aggregates, creates an impermeable hardpan beneath the surface to reduce water percolation loss, destroys existing weeds, and creates a soft muddy bed suitable for root anchoring of rice seedlings. After puddling, level the field with a plank to ensure uniform water depth across the field.`,
    keywords: ['rice', 'paddy', 'puddling', 'flooded', 'water depth', 'plowing', 'hardpan', 'leveling', 'weeds']
  },
  {
    id: 'chunk-07',
    page: 16,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Soil Preparation',
    title: 'Soil Testing, Sampling and pH Amending',
    content: `Soil testing should be conducted every 2 to 3 years before crop sowing. Collect composite soil samples from 8 to 10 spots per field up to a depth of 15 cm in a V-shaped cut. Acidic soils (pH below 6.0) require agricultural lime (calcium carbonate) application at 2 to 4 tonnes per hectare to neutralize acidity and improve nutrient availability. Alkaline soils (pH above 8.5) require gypsum (calcium sulfate) treatment paired with green manuring to leach excess sodium and improve soil structure.`,
    keywords: ['soil test', 'sampling', 'pH', 'acidic soil', 'lime', 'alkaline soil', 'gypsum', 'green manure', 'calcium carbonate']
  },
  {
    id: 'chunk-08',
    page: 18,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Soil Preparation',
    title: 'NPK Fertilizer Ratios & Organic Matter Integration',
    content: `Balanced fertilization requires applying Nitrogen (N), Phosphorus (P), and Potassium (K) based on soil test recommendations. A general baseline ratio for major cereal crops is 4:2:1 (N:P:K). Nitrogen promotes leaf growth, Phosphorus aids root development and early vigor, while Potassium enhances disease resistance and grain quality. Integrate Well-rotted Farmyard Manure (FYM) or compost at 10–12 tonnes per hectare 3 to 4 weeks prior to sowing to enrich organic carbon and soil microbial activity.`,
    keywords: ['npk', 'fertilizer ratio', 'nitrogen', 'phosphorus', 'potassium', 'fym', 'farmyard manure', 'organic carbon', 'compost']
  },
  {
    id: 'chunk-09',
    page: 20,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Soil Preparation',
    title: 'Deep Summer Plowing & Weed Suppression',
    content: `Deep summer plowing (25–30 cm deep) exposed during hot summer months (May–June) turns over subsoil layers. Exposure to high direct sunlight destroys dormant soil-borne weed seeds, fungal spores, nematodes, and soil-dwelling insect larvae (such as white grubs). Summer plowing also increases rainwater absorption capacity during the subsequent monsoon season.`,
    keywords: ['summer plowing', 'deep plowing', 'weed seeds', 'fungal spores', 'nematodes', 'sunlight', 'monsoon absorption']
  },

  // SECTION 3: IRRIGATION SYSTEMS
  {
    id: 'chunk-10',
    page: 22,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Irrigation Systems',
    title: 'Drip Irrigation Principles and Efficiency',
    content: `Drip irrigation delivers water directly to the root zone of plants drop by drop through a network of plastic pipes and emitters. It achieves up to 90% water use efficiency compared to surface flooding (40–50%). Drip system is recommended for row crops, orchards, vegetables, and sugarcane. It reduces weed infestation in dry inter-row spaces, prevents water logging, and enables fertigation (applying soluble fertilizers through irrigation water). Emitters must be flushed regularly to prevent clogging from mineral salts or algae.`,
    keywords: ['drip irrigation', 'water efficiency', 'fertigation', 'emitters', 'clogging', 'root zone', 'vegetables', 'orchards']
  },
  {
    id: 'chunk-11',
    page: 24,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Irrigation Systems',
    title: 'Sprinkler Irrigation Application and Suitability',
    content: `Sprinkler irrigation simulates natural rainfall by spraying water into the air through nozzles under pressure. It is highly suitable for undulating terrain, sandy soils with high infiltration rates, and closely spaced crops like mustard, pulses, groundnut, and wheat. Avoid sprinkler irrigation during high wind speeds (>15 km/h) or under extreme midday heat to minimize evaporation loss and drift.`,
    keywords: ['sprinkler irrigation', 'sandy soils', 'undulating terrain', 'mustard', 'pulses', 'wind speed', 'evaporation']
  },
  {
    id: 'chunk-12',
    page: 26,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Irrigation Systems',
    title: 'Critical Irrigation Stages in Wheat and Paddy',
    content: `Wheat requires 4 to 6 irrigations during its lifecycle depending on soil type. The most critical stage is Crown Root Initiation (CRI) at 20–25 days after sowing; skipping water at CRI reduces yield by 25–30%. Subsequent critical stages are Tillering (40–45 days), Flowering (80–85 days), and Milk/Grain filling stage (100–105 days). For paddy rice, maintain 2–5 cm water layer from tillering to grain filling, but drain field 10–15 days prior to harvest for uniform ripening.`,
    keywords: ['critical irrigation', 'cri stage', 'tillering', 'flowering', 'grain filling', 'wheat water', 'paddy draining', 'yield']
  },
  {
    id: 'chunk-13',
    page: 28,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Irrigation Systems',
    title: 'Drainage and Waterlogging Prevention',
    content: `Excess water accumulation in root zones (waterlogging) restricts oxygen supply to roots, leading to root rot and yellowing of foliage. Construct surface drainage channels with a gradient of 0.1–0.3% towards field margins. In heavy clay soils, sub-surface perforated pipe drainage prevents salt accumulation and water stagnation during torrential rains.`,
    keywords: ['drainage', 'waterlogging', 'root rot', 'surface channel', 'clay soil', 'salt accumulation']
  },

  // SECTION 4: PEST MANAGEMENT
  {
    id: 'chunk-14',
    page: 30,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pest Management',
    title: 'Integrated Pest Management (IPM) Core Principles',
    content: `Integrated Pest Management (IPM) is an eco-friendly approach combining cultural, mechanical, biological, and chemical methods to keep pest populations below the Economic Threshold Level (ETL). IPM relies on regular field scouting rather than scheduled chemical sprays. Cultural practices include crop rotation, clean cultivation, and planting trap crops (e.g., marigold around tomato to trap fruit borer). Chemical pesticides are used only as a last resort when pest population breaches ETL.`,
    keywords: ['ipm', 'integrated pest management', 'etl', 'economic threshold level', 'field scouting', 'trap crop', 'marigold', 'cultural control']
  },
  {
    id: 'chunk-15',
    page: 32,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pest Management',
    title: 'Biological Control & Natural Predators',
    content: `Biological control utilizes natural enemies to suppress pests. Encourage beneficial predators like Ladybird Beetles (which consume aphids and mealybugs), Green Lacewings, and predatory mites in fields. Trichogramma wasps (egg parasitoids) can be released at 50,000 to 100,000 wasps per hectare to control stem borers in sugarcane and paddy. Avoid broad-spectrum chemical sprays that kill these beneficial biological agents.`,
    keywords: ['biological control', 'ladybird beetles', 'aphids', 'mealybugs', 'lacewings', 'trichogramma', 'stem borer', 'parasitoids']
  },
  {
    id: 'chunk-16',
    page: 34,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pest Management',
    title: 'Neem-Based Bio-Pesticides and Preparation',
    content: `Neem Kernel Extract (NSKE 5%) is a natural botanical insecticide effective against sucking pests like aphids, whiteflies, thrips, and early-instar caterpillars. To prepare 100 liters of 5% NSKE: grind 5 kg of clean dried neem seed kernels into coarse powder, soak in 100 liters of water overnight with 200g detergent/soap, filter through cloth, and spray immediately on foliage. Neem acts as a repellent, antifeedant, and growth regulator without harming beneficial insects.`,
    keywords: ['neem oil', 'nske', 'neem seed kernel extract', 'aphids', 'whiteflies', 'thrips', 'caterpillars', 'botanical pesticide', 'soap']
  },
  {
    id: 'chunk-17',
    page: 36,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pest Management',
    title: 'Yellow Sticky Traps and Pheromone Monitoring',
    content: `Install Yellow Sticky Traps (10–12 traps per acre at canopy height) to monitor and catch sucking pests such as whiteflies, aphids, and leafminers. Blue sticky traps are specific for thrips control. Pheromone traps equipped with female sex lures attract male moths of bollworms and stem borers, disrupting mating cycles and alerting farmers to pest influx before field damage occurs.`,
    keywords: ['sticky traps', 'yellow traps', 'blue traps', 'pheromone traps', 'whiteflies', 'thrips', 'bollworm', 'monitoring']
  },

  // SECTION 5: SEED SELECTION
  {
    id: 'chunk-18',
    page: 38,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Seed Selection',
    title: 'Seed Quality Parameters and Certification Classes',
    content: `High-quality seeds ensure uniform germination, vigorous seedlings, and freedom from weed seeds and seed-borne pathogens. Quality classes include: 1. Breeder Seed (produced directly by breeder, blue tag), 2. Foundation Seed (produced from breeder seed, white tag), 3. Certified Seed (produced from foundation seed, azure blue tag for commercial sale to farmers). Always inspect the official certification tag, lot number, purity percentage (min 98%), and germination percentage (min 85%) on seed bags before purchase.`,
    keywords: ['seed quality', 'certified seed', 'breeder seed', 'foundation seed', 'blue tag', 'germination percentage', 'purity', 'tag']
  },
  {
    id: 'chunk-19',
    page: 40,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Seed Selection',
    title: 'Home Germination Testing Method',
    content: `Farmers can verify seed germination percentage at home before sowing: randomly sample 100 seeds from the seed lot. Place seeds evenly on a moist gunny bag, filter paper, or cloth towel. Roll the towel loosely, keep in a dark warm place, and maintain moisture for 5 to 7 days. Unroll and count healthy sprouted seedlings. If 85 or more seeds sprout out of 100, germination rate is 85%+ (good for sowing). If germination rate is 70–80%, increase sowing seed rate proportionally; if below 70%, discard the seed lot.`,
    keywords: ['germination test', 'home test', 'seed rate', 'gunny bag', 'sprouted seedlings', 'percentage', 'towel test']
  },
  {
    id: 'chunk-20',
    page: 42,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Seed Selection',
    title: 'Fungicidal and Bio-agent Seed Treatment',
    content: `Seed treatment protects young seedlings from soil-borne and seed-borne fungal infections (damping off, seed rot). Sequence of treatment follows FIR rule: Fungicide -> Insecticide -> Rhizobium/Trichoderma. Treat seeds with Trichoderma viride at 4–6 g/kg of seed, or Carbendazim/Thiram at 2 g/kg seed. Allow seeds to shade dry for 30 minutes before sowing. Never mix chemical fungicides directly with live Rhizobium bio-fertilizers simultaneously.`,
    keywords: ['seed treatment', 'fir rule', 'trichoderma', 'carbendazim', 'thiram', 'damping off', 'rhizobium', 'fungicide']
  },

  // SECTION 6: FARM MANAGEMENT
  {
    id: 'chunk-21',
    page: 44,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Farm Management',
    title: 'Crop Rotation Principles and Benefits',
    content: `Crop rotation is the practice of growing a series of different crop types in the same area across sequential seasons. Never plant deep-rooted crops after deep-rooted crops, or heavy nutrient feeders after heavy feeders. Rotating cereal crops (e.g., wheat or maize) with leguminous crops (e.g., chickpea, mung bean) breaks insect and weed lifecycles, suppresses soil-borne diseases, and replenishes natural soil nitrogen.`,
    keywords: ['crop rotation', 'legumes', 'soil fertility', 'pest break', 'nutrient feeder', 'mung bean', 'chickpea', 'rotating', 'cereal', 'leguminous', 'beneficial', 'nitrogen']
  },
  {
    id: 'chunk-22',
    page: 46,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Farm Management',
    title: 'Post-Harvest Grain Drying and Safe Storage',
    content: `Proper post-harvest management prevents grain losses from molds, insects, and rodents. Sun-dry harvested grains thoroughly on clean tarpaulins until moisture content drops below 10–12% for cereals and 8–9% for oilseeds. Store grains in airtight moisture-proof metal bins or hermetic bags (Pusa bins). Clean granaries thoroughly and treat walls with neem leaf extract or approved fumigants before storing new harvest. Keep bags stacked 30 cm away from walls on wooden pallets.`,
    keywords: ['post harvest', 'grain drying', 'storage', 'moisture content', 'pusa bin', 'hermetic bag', 'granary', 'molds', 'rodents', 'moisture', 'percentage', 'storing', 'cereals', 'granaries']
  },
  {
    id: 'chunk-23',
    page: 48,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Farm Management',
    title: 'Composting and Farmyard Manure Preparation',
    content: `Composting recycles farm crop residues, dry leaves, and cattle dung into nutrient-rich humus. Construct pit composters measuring 3m length x 2m width x 1m depth in a shaded area. Layer crop waste and cattle dung alternated with thin soil layers. Maintain 50–60% moisture content and turn the compost pile every 30 days to introduce oxygen. Aerobic composting produces rich, dark, weed-free organic manure within 90 to 120 days.`,
    keywords: ['compost', 'fym', 'cattle dung', 'crop residue', 'humus', 'aerobic', 'pit composting', 'organic manure', 'pit', 'composters', 'constructed', 'maintained']
  },

  // SECTION 7: PESTICIDE SAFETY
  {
    id: 'chunk-24',
    page: 50,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pesticide Safety',
    title: 'Personal Protective Equipment (PPE) Requirements',
    content: `Safety protocol mandates wearing full Personal Protective Equipment (PPE) whenever measuring, mixing, or spraying chemical pesticides. PPE consists of: long-sleeved shirt and full pants (or chemical-resistant coveralls), rubber boots, nitrile/chemical-resistant gloves, protective eye goggles, and a breathing nose mask/respirator. Never spray pesticides while wearing shorts, slippers, or bare hands. Wash PPE clothing separately from family laundry immediately after spraying.`,
    keywords: ['ppe', 'personal protective equipment', 'gloves', 'goggles', 'mask', 'rubber boots', 'pesticide safety', 'spraying PPE']
  },
  {
    id: 'chunk-25',
    page: 52,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pesticide Safety',
    title: 'Safe Handling, Dosage Strictness, and Mixing Rules',
    content: `Never exceed or improvise recommended pesticide dosage concentrations specified on official labels or approved handbook recommendations. Prepare pesticide mixture in a well-ventilated open area using dedicated mixing sticks, never stir solutions with bare hands or arms. Do not spray during windy conditions (>10 km/h) or against wind direction to prevent chemical drift onto the applicator. Do not eat, drink, or smoke during pesticide application.`,
    keywords: ['pesticide dosage', 'safe handling', 'mixing', 'wind drift', 'labels', 'concentration', 'safety']
  },
  {
    id: 'chunk-26',
    page: 54,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pesticide Safety',
    title: 'Triple-Rinsing and Disposal of Empty Pesticide Containers',
    content: `Empty pesticide containers must NEVER be reused for storing water, food, milk, or household items under any circumstances. Immediately after emptying, perform the Triple-Rinse procedure: fill container 1/4 full with clean water, cap tightly, shake vigorously for 30 seconds, pour rinse water into the sprayer tank; repeat 3 times. After triple-rinsing, puncture or crush the container so it cannot be reused, and bury in a designated pit at least 50 meters away from water sources and livestock habitations.`,
    keywords: ['pesticide container', 'triple rinse', 'disposal', 'puncture', 'never reuse', 'water source', 'safety', 'chemical bottles']
  },
  {
    id: 'chunk-27',
    page: 56,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pesticide Safety',
    title: 'Pre-Harvest Interval (PHI) Compliance',
    content: `Pre-Harvest Interval (PHI) is the mandatory minimum number of days that must elapse between the last pesticide application and the harvesting of crops for consumption. PHI varies by chemical and crop (ranging from 3 days for mild biopesticides up to 21+ days for synthetic chemicals). Harvest consumed crops prior to PHI expiration leads to dangerous toxic residue levels in food grains and vegetables, posing grave health hazards to consumers.`,
    keywords: ['phi', 'pre harvest interval', 'toxic residue', 'harvesting', 'chemical residue', 'food safety']
  },

  // SECTION 8: PACKAGES OF PRACTICES & SERVICES (HANDBOOK PDF SPECIFIC)
  {
    id: 'chunk-28',
    page: 61,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Package of Practices',
    title: 'Banana Cultivation and Drip Fertigation Schedule',
    content: `Banana grows best in warm, humid climates (27°C) with 2,000–2,500 mm rainfall. Prevailing varieties: Basarai, Lokhandi, Robasta, Shreemanti, and Grand Naine. Pit size: 30 x 30 x 30 cm spaced at 1.5 x 1.5 m. Dip fresh suckers (500–1,500g) in Aurofungin solution (10g / 100L water) for 1.5 hours before planting. Water requirement by surface irrigation is 1,500–1,800 mm; by drip irrigation is 900–1,080 mm (5 to 11 liters/day/plant). Fertigation schedule for water-soluble fertilizers: N (180g/plant), P (72g/plant), K (180g/plant) applied in 7 to 8 splits at 15–20 day intervals. Control Bunchy Top aphid vector with Acetamiprid (0.2g/L) and Sigatoka leaf spot with Difenoconazole (2ml/L).`,
    keywords: ['banana', 'grand naine', 'suckers', 'drip fertigation', 'bunchy top', 'sigatoka', 'aurofungin', 'acetamiprid', 'difenoconazole']
  },
  {
    id: 'chunk-29',
    page: 64,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Package of Practices',
    title: 'Mango Cultivation and Water Requirement',
    content: `Mango varieties include Dashehari, Langra, Chausa, Bombay Green, Lucknow Safeda, Mallika, Amrapali. Dug pits of 1m x 1m x 1m exposed to sunlight for 2-4 weeks. Normal spacing is 8m x 8m; high density planting is 3m x 6m or 5m x 5m. Water requirement per tree/day: young plants (up to 3 yrs) 9–12 liters, 3–6 yrs 30–35 liters, 6–10 yrs 50–60 liters, fully grown trees 120 liters. For adult trees (10 yrs+): apply 1,000g N, 75g P2O5, 75g K2O and 100 kg FYM per year. Paclobutrazol (5–10g/m canopy) soil drenching 3 months before budburst manages alternate bearing. Control Mango Hopper and Fruit Fly with Acetamiprid or Thiamethoxam (0.2g/L).`,
    keywords: ['mango', 'amrapali', 'dashehari', 'langra', 'paclobutrazol', 'high density', 'mango hopper', 'fruit fly', 'water requirement']
  },
  {
    id: 'chunk-30',
    page: 67,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Package of Practices',
    title: 'Sugarcane Cultivation & Ratoon Management',
    content: `Deep plough land up to 45 cm depth. Apply 25 tonnes/ha well-decomposed FYM and 375 kg super phosphate in furrows spaced 80 cm apart. Select 75,000 two-budded setts/ha. Treat setts for 10 minutes in Thiamine (2.5 kg urea + 2.5 kg lime in 250L water). Control early shoot borer by applying Sulphur on setts. For Ratoon crop: remove trash, stubble shave uniformly, apply 15t FYM + 375kg superphosphate + 135kg N + 35kg neem cake per hectare. Spray Acetamiprid or Thiamethoxam (0.2g/L) at 210 days to control mealy bugs and scale insects.`,
    keywords: ['sugarcane', 'setts', 'ratoon', 'early shoot borer', 'thiamine', 'super phosphate', 'mealy bugs', 'detrash']
  },
  {
    id: 'chunk-31',
    page: 71,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Package of Practices',
    title: 'Nagpur Mandarin Cultivation & Pest Control',
    content: `Nagpur Mandarin grows in well-drained shallow/medium soil (avoid >60% clay). Raise rootstocks (rough lemon or Rangpur lime) in solarized potting mixture (1:1:1 soil:sand:FYM). Dip budling roots in Metalaxyl MZ72 (2.75g/L) for 10–15 mins before planting. Fertilizer for 4 yr+ trees: 600g N, 200g P, 100g K per tree. Control Blackfly (Kolshi) and Psylla with Acetamiprid (0.2g/L) at egg hatching. Drench Phytophthora gummosis infected trees with Metalaxyl MZ72 @ 2.75g/L or Fosetyl Al @ 2.5g/L and apply Bordeaux paste (1kg CuSO4 + 1kg CaOH + 10L water) on tree trunks.`,
    keywords: ['nagpur mandarin', 'citrus', 'blackfly', 'kolshi', 'psylla', 'gummosis', 'phytophthora', 'bordeaux paste', 'rangpur lime']
  },
  {
    id: 'chunk-32',
    page: 97,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Pesticide Safety',
    title: 'Pesticide Toxicity Colour Coding Categories',
    content: `Pesticide containers feature color-coded hazard bands: Red Band = Extremely Toxic / Very Toxic (Category A), Yellow Band = High Toxicity / Harmful (Category B), Blue Band = Moderately Hazardous (Category C), Green Band = Slightly Hazardous / Acute hazard unlikely in normal use (Category D). Examples: Flubendiamide (Green/Cat D), Acetamiprid (Green/Cat D), Imidacloprid, Thiamethoxam, Chlorpyriphos, Profenofos, and Spinosad have Yellow label (Category B) requiring great caution and guidance due to toxicity to bees. Difenoconazole, Tebuconazole, and Metalaxyl have Blue label (Category C).`,
    keywords: ['toxicity color coding', 'red band', 'yellow band', 'blue band', 'green band', 'category b', 'bees toxicity', 'imidacloprid', 'chlorpyriphos']
  },
  {
    id: 'chunk-33',
    page: 107,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Farm Management',
    title: 'Farm Financial Planning & Income Expenditure Statements',
    content: `Farm management functions include Diagnosis, Planning, Implementation, Monitoring, and Evaluation. Fixed costs include long-term equipment (sprayers, pumps, buildings), while variable costs include seeds, fertilizers, pesticides, and hired labor. In crop budget comparisons, Paddy-Paddy crop sequence yields high net returns but continuous monocropping degrades soil fertility. Rotating Cotton-Maize or Paddy-Maize balances profitability with soil conservation. Financial calendars identify 'deficit months' (high input/household expenditure before harvest) to guide credit needs and savings from 'surplus months'.`,
    keywords: ['farm management', 'income expenditure', 'fixed costs', 'variable costs', 'deficit months', 'surplus months', 'monocropping', 'gross margin']
  },
  {
    id: 'chunk-34',
    page: 134,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Farmer Services',
    title: 'Kisan Credit Card (KCC) Scheme & Benefits',
    content: `The Kisan Credit Card (KCC) scheme provides adequate, timely, and simplified short-term agricultural credit to farmers for purchasing seeds, fertilizers, pesticides, and managing seasonal cultivation expenses. Benefits include credit facility valid for 3 years without seasonal re-appraisal, flexible cash/kind withdrawals, cash purchase discounts from dealers, and lower interest rates. Personal Accident Insurance Package covers KCC holders up to Rs. 50,000 for accidental death or permanent disability. Farmers can apply through public sector, cooperative, or nationalized banks.`,
    keywords: ['kisan credit card', 'kcc', 'short term credit', 'bank loan', 'personal accident insurance', '50000 cover', 'nationalized banks']
  },
  {
    id: 'chunk-35',
    page: 139,
    source: "Farmer's Handbook, Basic Agriculture",
    section: 'Farmer Services',
    title: 'Kisan Call Centers (KCC) and Extension Services',
    content: `Farmers can access expert agricultural extension advice, market prices, and government scheme advisories through Kisan Call Centers (KCC) via nationwide toll-free numbers: 1800-180-1551 or 1551 (operational from 6:00 AM to 10:00 PM daily except Sundays/Gazetted holidays; IVRS available off-hours). Qualified local language agricultural graduates answer calls. Other public extension sources include ATMA (Agricultural Technology Management Agency), Krishi Vigyan Kendras (KVKs), State Agricultural Universities (SAUs), and ICAR institutes.`,
    keywords: ['kisan call center', 'kcc toll free', '18001801551', '1551', 'atma', 'kvk', 'extension services', 'agricultural advisory']
  }
];
