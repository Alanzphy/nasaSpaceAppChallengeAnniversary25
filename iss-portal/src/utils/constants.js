/**
 * Constants
 * App-wide constants and configuration
 */

// API Endpoints
export const API = {
  ISS_POSITION: 'http://api.open-notify.org/iss-now.json',
  NASA_EPIC: 'https://api.nasa.gov/EPIC/api/natural/images',
  EONET_EVENTS: 'https://eonet.gsfc.nasa.gov/api/v3/events',
  NASA_API_KEY: 'DEMO_KEY' // Replace with actual key
};

// Module Colors
export const COLORS = {
  ISS_BLUE: '#4A90E2',
  CUPOLA_GREEN: '#10b981',
  NBL_PURPLE: '#8B5CF6'
};

// ISS Orbital Parameters
export const ISS_ORBIT = {
  ALTITUDE: 408000, // meters
  PERIOD: 5520, // seconds (92 minutes)
  INCLINATION: 51.6, // degrees
  VELOCITY: 7660 // m/s
};

// Earth Parameters
export const EARTH = {
  RADIUS: 6371000, // meters
  TEXTURE_URL: '/textures/earth-day.jpg',
  NIGHT_TEXTURE_URL: '/textures/earth-night.jpg',
  CLOUDS_TEXTURE_URL: '/textures/earth-clouds.jpg'
};

// Points of Interest (Default - will be enhanced with data from /public/data/pois-data.json)
export const POIS = [
  {
    id: 'aurora',
    name: 'Aurora Borealis',
    lat: 66.5,
    lng: -45.5,
    color: '#10b981',
    type: 'natural-phenomenon',
    description: 'The Northern Lights as seen from the ISS cupola.',
    imageUrl: null
  },
  {
    id: 'sahara',
    name: 'Sahara Desert',
    lat: 23.4,
    lng: 25.0,
    color: '#f59e0b',
    type: 'geographical',
    description: 'The world\'s largest hot desert, visible from orbit.',
    imageUrl: null
  },
  {
    id: 'amazon',
    name: 'Amazon Rainforest',
    lat: -3.4,
    lng: -62.0,
    color: '#10b981',
    type: 'geographical',
    description: 'The lungs of the Earth - the Amazon River and rainforest.',
    imageUrl: null
  },
  {
    id: 'hurricane',
    name: 'Hurricane System',
    lat: 15.5,
    lng: -145.2,
    color: '#ef4444',
    type: 'weather',
    description: 'Powerful tropical cyclones from space.',
    imageUrl: null
  }
];

/**
 * Load enhanced POIs data from JSON file
 * @returns {Promise<Array>} - Enhanced POIs array
 */
export async function loadEnhancedPOIs() {
  try {
    const response = await fetch('/data/pois-data.json');
    if (!response.ok) {
      console.warn('⚠️ POIs data file not found, using defaults');
      return POIS;
    }

    const data = await response.json();
    console.log(`✅ Loaded ${data.pois.length} enhanced POIs from NASA data`);
    return data.pois;
  } catch (error) {
    console.warn('⚠️ Could not load enhanced POIs:', error.message);
    return POIS;
  }
}

// NBL Missions
export const NBL_MISSIONS = [
  {
    id: 1,
    title: 'Solar Panel Inspection',
    description: 'Basic training: Locate and inspect the solar panel',
    objectives: [
      'Navigate to the Blue Solar Panel',
      'Press E to complete inspection'
    ],
    requiredObjects: ['solar-panel'], // Only need solar panel
    requireOrder: false,
    difficulty: 'Beginner'
  },
  {
    id: 2,
    title: 'Tool Retrieval & Experiment Setup',
    description: 'Retrieve tools first, then set up the experiment',
    objectives: [
      'First: Get the Orange Tool Box',
      'Then: Collect the Green Experiment Container'
    ],
    requiredObjects: ['tool-box', 'experiment'], // Must be in order
    requireOrder: true,
    difficulty: 'Intermediate'
  },
  {
    id: 3,
    title: 'Zero-G Physics Experiment',
    description: 'Pick up an object and throw it to observe Newton\'s First Law in microgravity',
    objectives: [
      'Navigate to the Purple Physics Ball',
      'Press E to pick up the ball',
      'Press SPACE to throw it',
      'Observe how it floats in zero gravity'
    ],
    requiredObjects: ['physics-ball'], // Special throwable object
    requireOrder: false,
    difficulty: 'Educational',
    isPhysicsDemo: true // Flag para comportamiento especial
  },
  {
    id: 4,
    title: 'Electromagnetic Boots Training',
    description: 'Learn to use electromagnetic boots to control artificial gravity in zero-G environments',
    objectives: [
      'Locate the Electromagnetic Boots (Blue)',
      'Press E to equip the boots',
      'Use the slider (Q/R keys) to adjust magnetism',
      'Experience different gravity levels (0-100%)'
    ],
    requiredObjects: ['mag-boots'],
    requireOrder: false,
    difficulty: 'Advanced',
    isMagBootsDemo: true // Flag para sistema electromagnético
  }
];

// Timeline Data (Benefits Dashboard)
export const TIMELINE_DATA = [
  {
    year: 2003,
    title: 'Water Purification',
    description: 'ISS water recycling tech adapted for Earth use',
    category: 'environment',
    color: '#10b981'
  },
  {
    year: 2008,
    title: 'Cancer Treatment',
    description: 'Microgravity research leads to cancer drug advances',
    category: 'health',
    color: '#3b82f6'
  },
  {
    year: 2015,
    title: 'Climate Monitoring',
    description: 'ISS instruments tracking global climate change',
    category: 'environment',
    color: '#f59e0b'
  },
  {
    year: 2020,
    title: 'Vaccine Research',
    description: 'Space-based vaccine development techniques',
    category: 'health',
    color: '#8B5CF6'
  },
  {
    year: 2024,
    title: 'AI Health Diagnostics',
    description: 'Machine learning models from ISS medical monitoring',
    category: 'technology',
    color: '#ef4444'
  }
];

// Impact Categories
export const IMPACT_CATEGORIES = [
  {
    id: 'health',
    title: 'Health & Medicine',
    icon: '🏥',
    color: '#10b981',
    count: 45,
    items: [
      'Advanced drug development',
      'Bone density research',
      'Remote surgery techniques'
    ]
  },
  {
    id: 'environment',
    title: 'Environment & Climate',
    icon: '🌍',
    color: '#3b82f6',
    count: 62,
    items: [
      'Disaster prediction systems',
      'Ocean health monitoring',
      'Agricultural optimization'
    ]
  },
  {
    id: 'technology',
    title: 'Technology & Materials',
    icon: '🔬',
    color: '#8B5CF6',
    count: 38,
    items: [
      'Advanced manufacturing',
      'New material development',
      'Communication technology'
    ]
  }
];

// Stats for Dashboard
export const STATS = {
  experiments: '3,000+',
  applications: '270+',
  economicImpact: '$75B+',
  countries: '109'
};
