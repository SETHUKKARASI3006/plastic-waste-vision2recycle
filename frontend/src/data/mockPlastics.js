// Plastic Database & Reference Knowledge Base for VISION2RECYCLE Research Framework

export const POLYMER_DENSITIES = {
  PET: 1.38,   // g/cm^3
  HDPE: 0.95,  // g/cm^3
  PVC: 1.38,   // g/cm^3
  LDPE: 0.92,  // g/cm^3
  PP: 0.90,    // g/cm^3
  PS: 1.05,    // g/cm^3
  OTHER: 1.20  // g/cm^3
};

export const MODEL_BENCHMARKS = [
  {
    name: 'Proposed Dual-Engine (YOLOv8 + VGG16/ResNet TL)',
    key: 'dual_engine',
    accuracy: 96.8,
    sensitivity: 96.0,
    specificity: 94.2,
    f1Score: 95.9,
    description: 'YOLOv8 spatial detector + ImageNet pretrained VGG16/ResNet CNN custom transfer learning head.',
    isProposed: true
  },
  {
    name: 'Standalone Fine-Tuned VGG16 Classifier',
    key: 'vgg16',
    accuracy: 94.0,
    sensitivity: 92.5,
    specificity: 89.0,
    f1Score: 93.2,
    description: '16-layer deep CNN architecture with 3x3 convolution sequences and GAP head.',
    isProposed: false
  },
  {
    name: 'Standalone Fine-Tuned ResNet-50 Classifier',
    key: 'resnet50',
    accuracy: 93.5,
    sensitivity: 92.0,
    specificity: 90.4,
    f1Score: 92.4,
    description: '50-layer residual network utilizing skip connections to prevent gradient degradation.',
    isProposed: false
  },
  {
    name: 'Standalone YOLOv8 Detector & Classifier',
    key: 'yolov8',
    accuracy: 91.2,
    sensitivity: 89.5,
    specificity: 88.0,
    f1Score: 89.8,
    description: 'Single-stage anchor-free bounding box regression and direct classification.',
    isProposed: false
  },
  {
    name: 'Baseline CNN (Trained from Scratch)',
    key: 'baseline_cnn',
    accuracy: 81.3,
    sensitivity: 78.4,
    specificity: 79.0,
    f1Score: 79.3,
    description: 'Standard 4-layer CNN without transfer learning or ImageNet pretrained weights.',
    isProposed: false
  }
];

export const PLASTIC_TYPES = {
  PET: {
    code: 1,
    name: 'PET / PETE',
    fullName: 'Polyethylene Terephthalate',
    density: 1.38,
    recyclable: true,
    recyclabilityLabel: 'Highly Recyclable',
    decompYears: 450,
    carbonFactorRecycled: 0.45,
    carbonFactorLandfill: 1.85,
    carbonFactorIncinerate: 2.95,
    badgeClass: 'badge-pet',
    commonUses: ['Water bottles', 'Soda bottles', 'Peanut butter jars', 'Polyester fabric', 'Food trays'],
    hazardLevel: 'Low (Single-use safety caution: avoid repeated hot liquid reuse due to leaching risk)',
    color: '#0ea5e9',
    resinSymbol: '♻️1 (PET)'
  },
  HDPE: {
    code: 2,
    name: 'HDPE',
    fullName: 'High-Density Polyethylene',
    density: 0.95,
    recyclable: true,
    recyclabilityLabel: 'Widely Recyclable',
    decompYears: 100,
    carbonFactorRecycled: 0.52,
    carbonFactorLandfill: 1.70,
    carbonFactorIncinerate: 2.80,
    badgeClass: 'badge-hdpe',
    commonUses: ['Milk jugs', 'Shampoo bottles', 'Detergent bottles', 'Bleach containers', 'Plastic pipes'],
    hazardLevel: 'Low / Safe (Durable, stable chemical structure, very low leaching risk)',
    color: '#10b981',
    resinSymbol: '♻️2 (HDPE)'
  },
  PVC: {
    code: 3,
    name: 'PVC',
    fullName: 'Polyvinyl Chloride',
    density: 1.38,
    recyclable: false,
    recyclabilityLabel: 'Non-Recyclable (Specialized Only)',
    decompYears: 500,
    carbonFactorRecycled: 0.90,
    carbonFactorLandfill: 2.40,
    carbonFactorIncinerate: 4.10,
    badgeClass: 'badge-pvc',
    commonUses: ['Plumbing pipes', 'Window frames', 'Vinyl flooring', 'Medical tubing', 'Wire insulation'],
    hazardLevel: 'High (Contains phthalates & chlorine; harmful dioxins released during incineration)',
    color: '#f59e0b',
    resinSymbol: '♻️3 (PVC)'
  },
  LDPE: {
    code: 4,
    name: 'LDPE',
    fullName: 'Low-Density Polyethylene',
    density: 0.92,
    recyclable: true,
    recyclabilityLabel: 'Conditionally Recyclable (Store Drop-off)',
    decompYears: 500,
    carbonFactorRecycled: 0.60,
    carbonFactorLandfill: 1.90,
    carbonFactorIncinerate: 2.75,
    badgeClass: 'badge-ldpe',
    commonUses: ['Grocery bags', 'Bread bags', 'Squeeze bottles', 'Bubble wrap', 'Frozen food packaging'],
    hazardLevel: 'Low (Flexible, chemically inert, but causes severe clogging in standard sorting machinery)',
    color: '#8b5cf6',
    resinSymbol: '♻️4 (LDPE)'
  },
  PP: {
    code: 5,
    name: 'PP',
    fullName: 'Polypropylene',
    density: 0.90,
    recyclable: true,
    recyclabilityLabel: 'Recyclable (Curbside Pick-up)',
    decompYears: 300,
    carbonFactorRecycled: 0.55,
    carbonFactorLandfill: 1.80,
    carbonFactorIncinerate: 2.85,
    badgeClass: 'badge-pp',
    commonUses: ['Yogurt cups', 'Medicine bottles', 'Bottle caps', 'Straws', 'Microwavable containers'],
    hazardLevel: 'Low / Heat Resistant (Safe for food containers; high melting point)',
    color: '#ec4899',
    resinSymbol: '♻️5 (PP)'
  },
  PS: {
    code: 6,
    name: 'PS',
    fullName: 'Polystyrene / Styrofoam',
    density: 1.05,
    recyclable: false,
    recyclabilityLabel: 'Rarely Recyclable (Landfill Hazard)',
    decompYears: 500,
    carbonFactorRecycled: 1.10,
    carbonFactorLandfill: 2.60,
    carbonFactorIncinerate: 3.80,
    badgeClass: 'badge-ps',
    commonUses: ['Styrofoam cups', 'Disposable plates', 'Packing peanuts', 'CD cases', 'Takeout containers'],
    hazardLevel: 'Medium-High (Leaches styrene building block; easily breaks into microplastics)',
    color: '#ef4444',
    resinSymbol: '♻️6 (PS)'
  },
  OTHER: {
    code: 7,
    name: 'OTHER (O)',
    fullName: 'Polycarbonate / Multi-Layer Acrylic',
    density: 1.20,
    recyclable: false,
    recyclabilityLabel: 'Non-Recyclable (Multi-material)',
    decompYears: 1000,
    carbonFactorRecycled: 1.25,
    carbonFactorLandfill: 2.80,
    carbonFactorIncinerate: 3.50,
    badgeClass: 'badge-other',
    commonUses: ['5-Gallon water jugs', 'Eyeglass lenses', 'Multi-layer food pouches', 'Crisp packets', 'Baby bottles'],
    hazardLevel: 'Medium (May contain BPA or mixed resins impossible to separate mechanically)',
    color: '#64748b',
    resinSymbol: '♻️7 (OTHER)'
  }
};

// Preset Sample Data with Multi-Component Decomposition & Cleanliness Profiles
export const SAMPLE_ITEMS = [
  {
    id: 'sample-1',
    title: 'Mineral Water Bottle',
    category: 'Water Bottle',
    plasticType: 'PET',
    confidence: 0.984,
    defaultWeight: 25,
    autoEstimatedWeight: 24.6,
    bbox: [120, 40, 240, 360],
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80',
    description: 'Clear transparent plastic beverage container with cap.',
    score: 4.8,
    gradCamHotspot: { x: 50, y: 45, radius: 35, focusArea: 'Polymer neck seam & body transparency' },
    cleanliness: {
      score: 96,
      status: 'Clean & Rinsed',
      isClean: true,
      message: 'No residual beverage detected. Optimal for high-grade PET bottle-to-bottle pelletizing.'
    },
    subComponents: [
      { name: 'Bottle Body', resin: 'PET (#1)', weightGrams: 21.5, bbox: [120, 80, 240, 310], color: '#0ea5e9' },
      { name: 'Screw Cap', resin: 'PP (#5)', weightGrams: 2.4, bbox: [195, 40, 85, 45], color: '#ec4899' },
      { name: 'Shrink Label Film', resin: 'LDPE (#4)', weightGrams: 0.7, bbox: [125, 170, 230, 95], color: '#8b5cf6' }
    ],
    disposalBest: 'Rinse, crush bottle to save space, and place into dedicated Blue PET recycling bin.',
    upcycleIdea: 'Cut off top section to create a drip-irrigation self-watering plant container or desktop pen holder.',
    hazardNotice: 'Do not expose to high heat or re-fill continuously with boiling water.'
  },
  {
    id: 'sample-2',
    title: 'Fresh Milk Container',
    category: 'Milk Container',
    plasticType: 'HDPE',
    confidence: 0.961,
    defaultWeight: 45,
    autoEstimatedWeight: 46.2,
    bbox: [100, 30, 280, 340],
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80',
    description: 'Opaque thick white jug with handle for dairy liquids.',
    score: 4.6,
    gradCamHotspot: { x: 55, y: 40, radius: 40, focusArea: 'Dense molded handle & resin wall opacity' },
    cleanliness: {
      score: 62,
      status: 'Residue Detected - Rinse Required',
      isClean: false,
      message: 'Residual dairy film detected on interior walls. Must rinse with cold water before bin deposit to avoid odor.'
    },
    subComponents: [
      { name: 'Jug Body & Handle', resin: 'HDPE (#2)', weightGrams: 42.8, bbox: [100, 50, 280, 320], color: '#10b981' },
      { name: 'Foil-Lined Cap', resin: 'HDPE (#2)', weightGrams: 3.4, bbox: [200, 30, 80, 35], color: '#059669' }
    ],
    disposalBest: 'Rinse thoroughly with cold water, keep plastic cap on or separate as per local kiosk guidelines.',
    upcycleIdea: 'Cut along the handle line to create a sturdy garden soil scoop or bird feeder container.',
    hazardNotice: 'Ensure residual milk is washed out to avoid bacterial odors before storing in recycling bins.'
  },
  {
    id: 'sample-3',
    title: 'Supermarket Carry Bag',
    category: 'Plastic Bag',
    plasticType: 'LDPE',
    confidence: 0.942,
    defaultWeight: 8,
    autoEstimatedWeight: 7.8,
    bbox: [60, 80, 340, 260],
    image: 'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=600&q=80',
    description: 'Flexible thin film shopping bag.',
    score: 3.2,
    gradCamHotspot: { x: 48, y: 52, radius: 45, focusArea: 'Film creases & specular reflection patterns' },
    cleanliness: {
      score: 88,
      status: 'Dry & Clean',
      isClean: true,
      message: 'Dry film suitable for dedicated grocery store drop-off bins.'
    },
    subComponents: [
      { name: 'Film Sheet & Gusset', resin: 'LDPE (#4)', weightGrams: 7.8, bbox: [60, 80, 340, 260], color: '#8b5cf6' }
    ],
    disposalBest: 'Bundle together with other soft films and return to supermarket dedicated plastic film collection bin.',
    upcycleIdea: 'Fold into compact triangles and reuse for trash bin liners or waterproof luggage shoe wrapping.',
    hazardNotice: 'Never throw loose thin bags into standard automated curbside sorters as they jam machinery wheels.'
  },
  {
    id: 'sample-4',
    title: 'Dairy Yogurt Cup',
    category: 'Yogurt Cup',
    plasticType: 'PP',
    confidence: 0.955,
    defaultWeight: 18,
    autoEstimatedWeight: 17.5,
    bbox: [140, 90, 220, 240],
    image: 'https://images.unsplash.com/photo-1571217866187-4a9b3e54088b?auto=format&fit=crop&w=600&q=80',
    description: 'Sturdy molded tub container for food items.',
    score: 4.2,
    gradCamHotspot: { x: 50, y: 50, radius: 30, focusArea: 'Rim flange & base stiffness texture' },
    cleanliness: {
      score: 45,
      status: 'Organic Food Residue Detected',
      isClean: false,
      message: 'Visible yogurt solids remaining. Peel off aluminum lid completely and rinse before disposal.'
    },
    subComponents: [
      { name: 'Molded Tub', resin: 'PP (#5)', weightGrams: 16.2, bbox: [140, 110, 220, 220], color: '#ec4899' },
      { name: 'Heat-Sealed Foil Rim', resin: 'Aluminum/Polymer', weightGrams: 1.3, bbox: [135, 90, 230, 25], color: '#94a3b8' }
    ],
    disposalBest: 'Peel off foil lid completely, wash food residues, and toss into hard plastic recycling bin.',
    upcycleIdea: 'Use as seed germinating starter pods for your balcony herb garden.',
    hazardNotice: 'Foil lids belong in metal recycling, not plastic bins.'
  },
  {
    id: 'sample-5',
    title: 'Styrofoam Takeout Box',
    category: 'Foam Plate',
    plasticType: 'PS',
    confidence: 0.938,
    defaultWeight: 15,
    autoEstimatedWeight: 14.2,
    bbox: [80, 70, 320, 260],
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    description: 'Expanded polystyrene foam container.',
    score: 1.5,
    gradCamHotspot: { x: 52, y: 48, radius: 42, focusArea: 'Granular bead cellular structure' },
    cleanliness: {
      score: 55,
      status: 'Grease Stains Detected',
      isClean: false,
      message: 'Grease oil absorbed into expanded foam matrix. Food-greased PS cannot be recycled in standard facilities.'
    },
    subComponents: [
      { name: 'Expanded Foam Clamshell', resin: 'PS (#6)', weightGrams: 14.2, bbox: [80, 70, 320, 260], color: '#ef4444' }
    ],
    disposalBest: 'Check for specialized EPS compacting centers. If unavailable, dispose in general waste bin.',
    upcycleIdea: 'Break down into small foam pellets to use as lightweight drainage padding at the bottom of heavy flower planters.',
    hazardNotice: 'Do not microwave! Heating polystyrene releases styrene chemical monomers.'
  },
  {
    id: 'sample-6',
    title: 'PVC Plumbing Conduit Pipe',
    category: 'Pipe',
    plasticType: 'PVC',
    confidence: 0.971,
    defaultWeight: 250,
    autoEstimatedWeight: 258.4,
    bbox: [50, 120, 380, 160],
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=600&q=80',
    description: 'Rigid grey synthetic polymer pipe segment.',
    score: 2.0,
    gradCamHotspot: { x: 50, y: 50, radius: 25, focusArea: 'Cylindrical wall curvature & rigid seam' },
    cleanliness: {
      score: 92,
      status: 'Inert / Clean',
      isClean: true,
      message: 'Free of biological contamination. Route to construction waste recyclers.'
    },
    subComponents: [
      { name: 'Rigid Extruded Tube', resin: 'PVC (#3)', weightGrams: 258.4, bbox: [50, 120, 380, 160], color: '#f59e0b' }
    ],
    disposalBest: 'Hand over to construction waste recyclers or scrap metal dealers.',
    upcycleIdea: 'Assemble with elbow joints to craft a vertical hydroponic garden or DIY tool organizer rack.',
    hazardNotice: 'NEVER INCINERATE OR BURN PVC. Releases toxic chlorine gas and toxic dioxins.'
  }
];

// Historical Analysis Logs for Dashboard (Cleared - Account Scoped)
export const INITIAL_HISTORY_LOGS = [];
