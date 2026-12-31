export type ModelId =
  | "kettlebell"
  | "dumbbell"
  | "barbell"
  | "turbine"
  | "synapse"
  | "crown";

export type GymClassId = "titan" | "vanguard" | "phantom" | "apex";

export interface ArtifactSpec {
  id: ModelId;
  code: string;
  name: string;
  subtitle: string;
  chapterTitle: string;
  level: string;
  xpReward: number;
  mass: string;
  material: string;
  origin: string;
  lore: string;
  stats: {
    label: string;
    value: number;
    unit: string;
  }[];
  accentHex: string;
}

export interface StoryChapter {
  index: number;
  id: string;
  modelId: ModelId;
  scrollStart: number;
  scrollCenter: number;
  scrollEnd: number;
  align: "left" | "right";
  eyebrow: string;
  headlineLines: string[];
  accentLineIndex: number;
  description: string;
  questObjective: string;
  levelTag: string;
  xpMilestone: number;
  rightCaptionTitle: string;
  rightCaptionSub: string;
  telemetryBadge: string;
}

export interface GymClassSpec {
  id: GymClassId;
  name: string;
  archetype: string;
  artifactId: ModelId;
  accent: string;
  focus: string;
  metrics: { label: string; value: number }[];
  perks: string[];
}

export const ARTIFACTS: Record<ModelId, ArtifactSpec> = {
  kettlebell: {
    id: "kettlebell",
    code: "ART-01",
    name: "OBSIDIAN CORE",
    subtitle: "Kinetic Ballistic Kettlebell",
    chapterTitle: "Chapter I — The Awakening",
    level: "LVL 01",
    xpReward: 250,
    mass: "32.0 KG",
    material: "Cast Obsidian Iron · Brushed Titanium",
    origin: "Forged Core · Zurich Foundry",
    lore: "Balanced to sub-millimeter tolerances with a sapphire optical core that tracks ballistic acceleration through every swing arc.",
    stats: [
      { label: "BALLISTIC TORQUE", value: 94, unit: "N·m" },
      { label: "CORE STABILITY", value: 91, unit: "%" },
      { label: "GRIP FRICTION", value: 97, unit: "µ" },
    ],
    accentHex: "#ff542b",
  },
  dumbbell: {
    id: "dumbbell",
    code: "ART-02",
    name: "HEX TITANIUM",
    subtitle: "Precision 12-Sided Championship Billet",
    chapterTitle: "Chapter II — Raw Mechanics",
    level: "LVL 15",
    xpReward: 420,
    mass: "45.0 KG",
    material: "CNC Grade-5 Titanium · Champagne Bronze",
    origin: "Milled Monoblock · Stuttgart",
    lore: "Multi-tiered dodecagon plates interlock around a zero-play bronze spindle, engineered for pure mechanical tension under maximum eccentric control.",
    stats: [
      { label: "TENSILE DENSITY", value: 98, unit: "HRC" },
      { label: "ECCENTRIC LOAD", value: 95, unit: "KG" },
      { label: "KNURL PRECISION", value: 92, unit: "1.2mm" },
    ],
    accentHex: "#d49b63",
  },
  barbell: {
    id: "barbell",
    code: "ART-03",
    name: "APEX MONOLITH",
    subtitle: "Olympic Calibrated Loadout Bar",
    chapterTitle: "Chapter III — Overload Protocol",
    level: "LVL 35",
    xpReward: 680,
    mass: "260.0 KG",
    material: "215K PSI Spring Steel · Calibrated Plates",
    origin: "Sanctuary Vault · Bay 03",
    lore: "Needle-bearing bronze sleeves spin effortlessly beneath competition-calibrated obsidian and champagne-bronze steel plates locked by magnetic jaws.",
    stats: [
      { label: "TENSILE YIELD", value: 99, unit: "215K PSI" },
      { label: "SLEEVE SPIN", value: 96, unit: "RPM" },
      { label: "CALIBRATION", value: 100, unit: "±5g" },
    ],
    accentHex: "#ff6633",
  },
  turbine: {
    id: "turbine",
    code: "ART-04",
    name: "CHRONO VORTEX",
    subtitle: "Aero-Magnetic Sprint Flywheel",
    chapterTitle: "Chapter IV — Kinetic Velocity",
    level: "LVL 58",
    xpReward: 840,
    mass: "18.5 KG ROTOR",
    material: "Twill Carbon Shroud · 14-Blade Titanium",
    origin: "Metabolic Wind Tunnel · Wing 04",
    lore: "Fourteen pitched titanium aero blades convert raw glycolytic sprint output into electromagnetic resistance proportional to the cube of angular velocity.",
    stats: [
      { label: "PEAK WATTAGE", value: 97, unit: "2,400W" },
      { label: "AERO EFFICIENCY", value: 95, unit: "CFM" },
      { label: "INERTIAL RESPONSE", value: 98, unit: "0.4ms" },
    ],
    accentHex: "#ff4820",
  },
  synapse: {
    id: "synapse",
    code: "ART-05",
    name: "SYNAPSE CORE",
    subtitle: "Gyroscopic Bio-Recovery Reactor",
    chapterTitle: "Chapter V — Neural Ascension",
    level: "LVL 80",
    xpReward: 1100,
    mass: "CRYO -110°C",
    material: "Sapphire Containment · Tri-Axis Gimbal",
    origin: "Neural Vault · Sub-Level 02",
    lore: "Tri-axial machined gimbals stabilize a cryogenic photonic chamber that accelerates parasympathetic vagal tone and deep tissue cellular repair.",
    stats: [
      { label: "HRV RECOVERY", value: 99, unit: "+42%" },
      { label: "THERMAL DELTA", value: 96, unit: "165°C" },
      { label: "NEURAL CLARITY", value: 94, unit: "Hz" },
    ],
    accentHex: "#e5a366",
  },
  crown: {
    id: "crown",
    code: "ART-06",
    name: "CROWN OF KRONOS",
    subtitle: "Founder's Obsidian Sanctuary Crest",
    chapterTitle: "Chapter VI — Immortal Tier",
    level: "LVL 99 MAX",
    xpReward: 2500,
    mass: "FOUNDER KEY",
    material: "Monolith Obsidian · Forged Bronze Crown",
    origin: "The Inner Sanctum · Est. 2026",
    lore: "Awarded exclusively to initiates who master every physical discipline inside Kronos—linking biometric key access to the private Sanctuary vaults.",
    stats: [
      { label: "MASTERY RANK", value: 100, unit: "S-TIER" },
      { label: "SANCTUARY ACCESS", value: 100, unit: "24/7" },
      { label: "LEGACY RATING", value: 100, unit: "APEX" },
    ],
    accentHex: "#ff542b",
  },
};

export const ARTIFACT_ORDER: ModelId[] = [
  "kettlebell",
  "dumbbell",
  "barbell",
  "turbine",
  "synapse",
  "crown",
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: 0,
    id: "awakening",
    modelId: "kettlebell",
    scrollStart: 0.0,
    scrollCenter: 0.06,
    scrollEnd: 0.16,
    align: "left",
    eyebrow: "BIO-KINETIC SANCTUARY / EST. 2026",
    headlineLines: ["FORGED", "BEYOND", "HUMAN."],
    accentLineIndex: 2,
    description:
      "An architectural training sanctuary where calibrated steel, motion telemetry, and progressive gaming mastery transform raw discipline into legend.",
    questObjective: "QUEST 01 // IGNITE THE BALLISTIC CORE",
    levelTag: "LVL 01 // INITIATE",
    xpMilestone: 250,
    rightCaptionTitle: "CALIBRATION SERIES",
    rightCaptionSub: "Obsidian · Titanium · Bronze",
    telemetryBadge: "32KG // CORE ACTIVE",
  },
  {
    index: 1,
    id: "mechanics",
    modelId: "dumbbell",
    scrollStart: 0.16,
    scrollCenter: 0.25,
    scrollEnd: 0.34,
    align: "right",
    eyebrow: "CHAPTER II / RAW MECHANICS",
    headlineLines: ["PRECISION", "UNDER", "TENSION."],
    accentLineIndex: 2,
    description:
      "Every gram is CNC-milled into 12-sided titanium geometry. Watch the internal spindle unlock as you drive deeper into eccentric hypertrophy.",
    questObjective: "QUEST 02 // UNLOCK INTERNAL BILLET",
    levelTag: "LVL 15 // ARTIFICER",
    xpMilestone: 670,
    rightCaptionTitle: "BILLET ARCHITECTURE",
    rightCaptionSub: "Grade-5 Titanium · 1.2mm Knurl",
    telemetryBadge: "EXPLODE VIEW // SYNCED",
  },
  {
    index: 2,
    id: "overload",
    modelId: "barbell",
    scrollStart: 0.34,
    scrollCenter: 0.43,
    scrollEnd: 0.52,
    align: "left",
    eyebrow: "CHAPTER III / OVERLOAD PROTOCOL",
    headlineLines: ["COMMAND", "THE HEAVY", "IRON."],
    accentLineIndex: 1,
    description:
      "Calibrated competition plates glide onto needle-bearing bronze sleeves as you stack mass in real time—built for athletes chasing boss-tier PRs.",
    questObjective: "QUEST 03 // LOAD CALIBRATED STACK",
    levelTag: "LVL 35 // TITAN CLASS",
    xpMilestone: 1350,
    rightCaptionTitle: "COMPETITION STACK",
    rightCaptionSub: "25kg · 20kg · 15kg Calibrated",
    telemetryBadge: "260KG // JAWS LOCKED",
  },
  {
    index: 3,
    id: "velocity",
    modelId: "turbine",
    scrollStart: 0.52,
    scrollCenter: 0.61,
    scrollEnd: 0.7,
    align: "right",
    eyebrow: "CHAPTER IV / KINETIC VELOCITY",
    headlineLines: ["UNLEASH", "MAXIMUM", "OUTPUT."],
    accentLineIndex: 2,
    description:
      "Fourteen milled titanium aero-blades spin in response to your real-time scroll momentum—mirroring the explosive power curve of our metabolic sprint wing.",
    questObjective: "QUEST 04 // ACCELERATE THE VORTEX",
    levelTag: "LVL 58 // VANGUARD",
    xpMilestone: 2190,
    rightCaptionTitle: "AERO FLYWHEEL",
    rightCaptionSub: "Carbon Shroud · 2,400W Peak",
    telemetryBadge: "SCROLL DRIVEN // LIVE RPM",
  },
  {
    index: 4,
    id: "ascension",
    modelId: "synapse",
    scrollStart: 0.7,
    scrollCenter: 0.79,
    scrollEnd: 0.87,
    align: "left",
    eyebrow: "CHAPTER V / NEURAL ASCENSION",
    headlineLines: ["RECOVER", "AT CELLULAR", "SPEED."],
    accentLineIndex: 1,
    description:
      "True strength is forged in recovery. Sub-zero cryo vaults, infrared hyper-oxygenation, and biometric HRV telemetry recalibrate your nervous system overnight.",
    questObjective: "QUEST 05 // STABILIZE TRI-AXIS GIMBAL",
    levelTag: "LVL 80 // PHANTOM",
    xpMilestone: 3290,
    rightCaptionTitle: "CRYO TELEMETRY",
    rightCaptionSub: "-110°C Vault · Red-Light Matrix",
    telemetryBadge: "HRV +42% // SYNCED",
  },
  {
    index: 5,
    id: "immortal",
    modelId: "crown",
    scrollStart: 0.87,
    scrollCenter: 0.95,
    scrollEnd: 1.0,
    align: "left",
    eyebrow: "FINAL CHAPTER / THE INNER SANCTUM",
    headlineLines: ["ASCEND TO", "IMMORTAL", "STATUS."],
    accentLineIndex: 1,
    description:
      "Select your athletic discipline, unlock your biometric Founder Key, and step inside an exclusive training collective capped at 250 active initiates.",
    questObjective: "FINAL QUEST // CLAIM YOUR GUILD CLASS",
    levelTag: "LVL 99 // KRONOS APEX",
    xpMilestone: 5790,
    rightCaptionTitle: "FOUNDER GUILD",
    rightCaptionSub: "250 Members · Private Access",
    telemetryBadge: "ALL 6 ARTIFACTS // UNITED",
  },
];

export const GYM_CLASSES: GymClassSpec[] = [
  {
    id: "titan",
    name: "TITAN",
    archetype: "Strength & Power",
    artifactId: "barbell",
    accent: "#ff542b",
    focus: "Barbell force production, structural hypertrophy, and heavy eccentric mastery.",
    metrics: [
      { label: "FORCE", value: 98 },
      { label: "MASS", value: 94 },
      { label: "SPEED", value: 74 },
    ],
    perks: ["Calibrated Competition Racks", "Velocity-Based Bar Tracking", "Isometric Force Plates"],
  },
  {
    id: "vanguard",
    name: "VANGUARD",
    archetype: "Metabolic Engine",
    artifactId: "turbine",
    accent: "#e5a366",
    focus: "VO2 max expansion, lactic threshold power, and relentless sprint conditioning.",
    metrics: [
      { label: "ENGINE", value: 99 },
      { label: "OUTPUT", value: 95 },
      { label: "RECOVERY", value: 88 },
    ],
    perks: ["Altitude Sprint Lab", "Lactate Threshold Profiling", "Aero-Ergometer Telemetry"],
  },
  {
    id: "phantom",
    name: "PHANTOM",
    archetype: "Neural & Mobility",
    artifactId: "synapse",
    accent: "#d49b63",
    focus: "Ballistic agility, joint longevity, cryo-contrast protocols, and nervous system poise.",
    metrics: [
      { label: "AGILITY", value: 97 },
      { label: "NEURAL", value: 96 },
      { label: "LONGEVITY", value: 99 },
    ],
    perks: ["Cryo -110°C Suites", "Fascial Compression Pods", "Biometric HRV Coaching"],
  },
  {
    id: "apex",
    name: "APEX",
    archetype: "Hybrid Sovereign",
    artifactId: "crown",
    accent: "#ff6633",
    focus: "Full-spectrum mastery across heavy iron, anaerobic speed, and elite cellular recovery.",
    metrics: [
      { label: "POWER", value: 96 },
      { label: "ENGINE", value: 96 },
      { label: "RECOVERY", value: 98 },
    ],
    perks: ["All-Sanctuary Access", "1-on-1 Performance Architect", "Quarterly DEXA & Blood Panel"],
  },
];
