export type Participant = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  groupTheme: string;
  clue: string;
  token: string;
};

export type GroupSummary = {
  slug: string;
  theme: string;
  size: number;
  members: number;
  clueSet: string;
};

export type GroupClue = {
  title: string;
  patient: string;
  condition: string;
  bibleReference: string;
  symptom: string;
  emojiClue: string;
  quote: string;
  specialty: string;
  history: string;
  setting: string;
  outcome: string;
};

export const eventOverview = {
  title: "Freshers Orientation 2026",
  venue: "Main Hall",
  date: "June 6, 2026",
  status: "Live discovery in progress",
  scanRate: 87,
  verifiedGroups: 11,
  activeParticipants: 128,
  medianDiscoveryTime: "14m",
};

export const groups: GroupSummary[] = [
  { slug: "boy-with-seizures", theme: "Boy with seizures", size: 8, members: 8, clueSet: "Mark 9:17–27" },
  { slug: "woman-with-hemorrhage", theme: "Woman with hemorrhage", size: 8, members: 8, clueSet: "Mark 5:25–34" },
  { slug: "paralytic-man", theme: "Paralytic man", size: 8, members: 7, clueSet: "Mark 2:1–12" },
  { slug: "blind-bartimaeus", theme: "Blind Bartimaeus", size: 8, members: 8, clueSet: "Mark 10:46–52" },
];

export const groupClues: GroupClue[] = [
  {
    title: "BOY WITH SEIZURES",
    patient: "Boy with an unclean spirit",
    condition: "Seizure disorder",
    bibleReference: "Mark 9:17–27",
    symptom: "Convulsions and foaming",
    emojiClue: "😵⚡👦",
    quote: 'Jesus said: "Come out of him."',
    specialty: "Neurology",
    history: "Since childhood",
    setting: "Brought by his father",
    outcome: "Completely healed",
  },
  {
    title: "WOMAN WITH HEMORRHAGE",
    patient: "Woman with issue of blood",
    condition: "Chronic hemorrhage",
    bibleReference: "Mark 5:25–34",
    symptom: "Continuous bleeding",
    emojiClue: "🩸👗✋",
    quote: 'Jesus said: "Daughter, your faith has made you well."',
    specialty: "Gynecology / Hematology",
    history: "12 years",
    setting: "In a crowd around Jesus",
    outcome: "Immediately healed",
  },
  {
    title: "PARALYTIC MAN",
    patient: "Paralytic lowered through the roof",
    condition: "Paralysis",
    bibleReference: "Mark 2:1–12",
    symptom: "Unable to walk",
    emojiClue: "🛏️🏠⬇️",
    quote: 'Jesus said: "Rise, take up your bed and walk."',
    specialty: "Neurology / Rehabilitation Medicine",
    history: "Carried by four friends",
    setting: "House in Capernaum",
    outcome: "Walked away carrying his mat",
  },
  {
    title: "BLIND BARTIMAEUS",
    patient: "Bartimaeus",
    condition: "Blindness",
    bibleReference: "Mark 10:46–52",
    symptom: "Could not see",
    emojiClue: "👨‍🦯👀✨",
    quote: 'Jesus said: "Go; your faith has made you well."',
    specialty: "Ophthalmology",
    history: "Beggar by the roadside",
    setting: "Near Jericho",
    outcome: "Received sight and followed Jesus",
  },
  {
    title: "LEPER CLEANSED",
    patient: "Leper",
    condition: "Leprosy",
    bibleReference: "Luke 5:12–13",
    symptom: "Skin disease and isolation",
    emojiClue: "🤲✨🦠",
    quote: 'Jesus said: "Be clean."',
    specialty: "Dermatology / Infectious Disease",
    history: "Long-term illness",
    setting: "Came and knelt before Jesus",
    outcome: "Instantly cleansed",
  },
];

export const participants: Participant[] = [
  {
    id: "P-101",
    name: "Aiden Joseph",
    email: "aiden@example.com",
    groupTheme: "Boy with seizures",
    clue: "Largest land animal",
    token: "p-101",
  },
  {
    id: "P-102",
    name: "Mia Thomas",
    groupTheme: "Woman with hemorrhage",
    clue: "Has a trunk",
    token: "p-102",
  },
  {
    id: "P-103",
    name: "Noah Williams",
    groupTheme: "Paralytic man",
    clue: "Gray in color",
    token: "p-103",
  },
  {
    id: "P-104",
    name: "Grace Martin",
    groupTheme: "Blind Bartimaeus",
    clue: "Found in Africa and Asia",
    token: "p-104",
  },
];
