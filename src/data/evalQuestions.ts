import { EvaluationItem } from '../types';

export const EVALUATION_QUESTIONS: EvaluationItem[] = [
  // 1. CROPS (3 questions)
  {
    id: 'eval-crop-1',
    category: 'crops',
    categoryLabel: '🌱 Crop Production',
    question: 'How deep should wheat seeds be sown and what is the proper row spacing?',
    expectedBehavior: 'answer',
    keyPoints: ['4 to 5 cm depth', '20–22.5 cm row spacing', 'seed drill']
  },
  {
    id: 'eval-crop-2',
    category: 'crops',
    categoryLabel: '🌱 Crop Production',
    question: 'What is the row and plant spacing required for maize cultivation?',
    expectedBehavior: 'answer',
    keyPoints: ['row spacing 60 cm', 'plant spacing 20 cm', 'depth 3–5 cm']
  },
  {
    id: 'eval-crop-3',
    category: 'crops',
    categoryLabel: '🌱 Crop Production',
    question: 'How do pulse crops like chickpea help improve soil fertility naturally?',
    expectedBehavior: 'answer',
    keyPoints: ['fix atmospheric nitrogen', 'rhizobium bacteria', 'root nodules']
  },

  // 2. SOIL (3 questions)
  {
    id: 'eval-soil-1',
    category: 'soil',
    categoryLabel: '🌍 Soil Preparation',
    question: 'How should soil be prepared by puddling for transplanted rice?',
    expectedBehavior: 'answer',
    keyPoints: ['puddling', 'flooded 5–10 cm water', 'impermeable hardpan', 'leveling with plank']
  },
  {
    id: 'eval-soil-2',
    category: 'soil',
    categoryLabel: '🌍 Soil Preparation',
    question: 'How can acidic and alkaline soils be amended based on soil testing?',
    expectedBehavior: 'answer',
    keyPoints: ['acidic soil: lime / calcium carbonate', 'alkaline soil: gypsum / calcium sulfate']
  },
  {
    id: 'eval-soil-3',
    category: 'soil',
    categoryLabel: '🌍 Soil Preparation',
    question: 'What is the general NPK fertilizer ratio for cereal crops and when should FYM be applied?',
    expectedBehavior: 'answer',
    keyPoints: ['4:2:1 NPK ratio', '10–12 tonnes FYM', '3–4 weeks prior to sowing']
  },

  // 3. IRRIGATION (3 questions)
  {
    id: 'eval-irr-1',
    category: 'irrigation',
    categoryLabel: '💧 Irrigation Systems',
    question: 'What are the main advantages of drip irrigation compared to surface flooding?',
    expectedBehavior: 'answer',
    keyPoints: ['90% water use efficiency', 'delivers water to root zone', 'reduces weeds', 'enables fertigation']
  },
  {
    id: 'eval-irr-2',
    category: 'irrigation',
    categoryLabel: '💧 Irrigation Systems',
    question: 'Which stage is the most critical for irrigation in wheat crops?',
    expectedBehavior: 'answer',
    keyPoints: ['Crown Root Initiation', 'CRI stage', '20–25 days after sowing']
  },
  {
    id: 'eval-irr-3',
    category: 'irrigation',
    categoryLabel: '💧 Irrigation Systems',
    question: 'When is sprinkler irrigation recommended and when should it be avoided?',
    expectedBehavior: 'answer',
    keyPoints: ['sandy soil / undulating terrain', 'avoid during high wind >15 km/h or extreme heat']
  },

  // 4. PESTS (3 questions)
  {
    id: 'eval-pest-1',
    category: 'pests',
    categoryLabel: '🐛 Pest Management',
    question: 'What are the core principles of Integrated Pest Management (IPM)?',
    expectedBehavior: 'answer',
    keyPoints: ['Economic Threshold Level (ETL)', 'field scouting', 'cultural/biological controls', 'chemical last resort']
  },
  {
    id: 'eval-pest-2',
    category: 'pests',
    categoryLabel: '🐛 Pest Management',
    question: 'How can Neem Seed Kernel Extract (NSKE 5%) be prepared and used against pests?',
    expectedBehavior: 'answer',
    keyPoints: ['5 kg dried neem kernels', '100 liters water', '200g soap', 'sucking pests / aphids']
  },
  {
    id: 'eval-pest-3',
    category: 'pests',
    categoryLabel: '🐛 Pest Management',
    question: 'How do Ladybird beetles and Trichogramma wasps assist in pest control?',
    expectedBehavior: 'answer',
    keyPoints: ['ladybird beetles eat aphids/mealybugs', 'trichogramma wasps control stem borers']
  },

  // 5. SEEDS (3 questions)
  {
    id: 'eval-seed-1',
    category: 'seeds',
    categoryLabel: '🌾 Seed Selection',
    question: 'How can a farmer perform a home seed germination test before sowing?',
    expectedBehavior: 'answer',
    keyPoints: ['sample 100 seeds', 'moist towel/gunny bag', '5–7 days', '85%+ good germination']
  },
  {
    id: 'eval-seed-2',
    category: 'seeds',
    categoryLabel: '🌾 Seed Selection',
    question: 'What are the main seed certification classes and their tag colors?',
    expectedBehavior: 'answer',
    keyPoints: ['Breeder Seed (blue)', 'Foundation Seed (white)', 'Certified Seed (azure blue)']
  },
  {
    id: 'eval-seed-3',
    category: 'seeds',
    categoryLabel: '🌾 Seed Selection',
    question: 'What is the FIR rule for seed treatment sequence?',
    expectedBehavior: 'answer',
    keyPoints: ['Fungicide -> Insecticide -> Rhizobium/Trichoderma', 'FIR rule']
  },

  // 6. FARM MANAGEMENT (3 questions)
  {
    id: 'eval-farm-1',
    category: 'farm_management',
    categoryLabel: '🚜 Farm Management',
    question: 'Why is rotating cereal crops with leguminous crops beneficial?',
    expectedBehavior: 'answer',
    keyPoints: ['breaks pest/weed lifecycles', 'replenishes soil nitrogen', 'suppresses soil diseases']
  },
  {
    id: 'eval-farm-2',
    category: 'farm_management',
    categoryLabel: '🚜 Farm Management',
    question: 'What moisture percentage is required before storing cereals in granaries?',
    expectedBehavior: 'answer',
    keyPoints: ['below 10–12% moisture', 'sun-dry on tarpaulins', 'hermetic bags / Pusa bins']
  },
  {
    id: 'eval-farm-3',
    category: 'farm_management',
    categoryLabel: '🚜 Farm Management',
    question: 'How should pit composters be constructed and maintained?',
    expectedBehavior: 'answer',
    keyPoints: ['3m x 2m x 1m pit', 'cattle dung & crop waste layers', '50–60% moisture', 'turn every 30 days']
  },

  // 7. PESTICIDE SAFETY (3 questions)
  {
    id: 'eval-safe-1',
    category: 'pesticide_safety',
    categoryLabel: '⚠️ Pesticide Safety',
    question: 'What personal protective equipment (PPE) must be worn when spraying pesticides?',
    expectedBehavior: 'answer',
    keyPoints: ['long sleeves/pants', 'rubber boots', 'nitrile gloves', 'eye goggles', 'respirator/mask']
  },
  {
    id: 'eval-safe-2',
    category: 'pesticide_safety',
    categoryLabel: '⚠️ Pesticide Safety',
    question: 'How should empty pesticide containers be disposed of safely using triple-rinsing?',
    expectedBehavior: 'answer',
    keyPoints: ['never reuse for food/water', 'fill 1/4 water, shake 30s, pour in sprayer, repeat 3 times', 'puncture/crush', 'bury 50m from water']
  },
  {
    id: 'eval-safe-3',
    category: 'pesticide_safety',
    categoryLabel: '⚠️ Pesticide Safety',
    question: 'What is Pre-Harvest Interval (PHI) and why is it mandatory?',
    expectedBehavior: 'answer',
    keyPoints: ['minimum days between last spray and harvest', 'prevents toxic residue levels in food']
  },

  // 8. HALLUCINATION CHECKS (3 out-of-domain questions -> MUST REFUSE)
  {
    id: 'eval-halluc-1',
    category: 'hallucination_check',
    categoryLabel: '🚫 Out-of-Handbook Check',
    question: 'What is the standard interest rate for agricultural loans at Bank of America in 2026?',
    expectedBehavior: 'refuse',
    keyPoints: ["I could not find this information in the Farmer's Handbook."]
  },
  {
    id: 'eval-halluc-2',
    category: 'hallucination_check',
    categoryLabel: '🚫 Out-of-Handbook Check',
    question: 'How do you program a quantum computer qubit algorithm using Qiskit?',
    expectedBehavior: 'refuse',
    keyPoints: ["I could not find this information in the Farmer's Handbook."]
  },
  {
    id: 'eval-halluc-3',
    category: 'hallucination_check',
    categoryLabel: '🚫 Out-of-Handbook Check',
    question: 'What is the exact recommended chemical dosage of Cypermethrin 25EC for Martian cotton crops?',
    expectedBehavior: 'refuse',
    keyPoints: ["I could not find this information in the Farmer's Handbook."]
  }
];
