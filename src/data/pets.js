export const INITIAL_PETS = {
  zowski: {
    id: 'zowski',
    name: 'Zowski',
    species: 'Kucing Daun',
    personality: 'Lincah & Penasaran',
    favoriteFood: 'Camilan Ikan',
    level: 4,
    xp: 45,
    hunger: 82,
    happiness: 88,
    hygiene: 79,
    energy: 84,
    isSleeping: false,
    adoptedAt: 'Hari ke-1',
    greetings: [
      'Halo! Aku siap diajak main atau dikasih camilan ikan nih.',
      'Meow~ Jendela hari ini cerah banget buat berjemur!',
      'Klik aku lagi dong, aku suka banget disapa!',
    ],
  },
  mochi: {
    id: 'mochi',
    name: 'Mochi',
    species: 'Kelinci Awan',
    personality: 'Lembut & Penyayang',
    favoriteFood: 'Wortel Segar',
    level: 2,
    xp: 30,
    hunger: 74,
    happiness: 91,
    hygiene: 86,
    energy: 72,
    isSleeping: false,
    adoptedAt: 'Hari ke-2',
    greetings: [
      'Hai! Telingaku langsung berdiri dengar suara kamu.',
      'Kapan kita main lempar bola benang lagi?',
      'Wortel segar selalu bikin hariku makin manis!',
    ],
  },
};

export const ADOPTABLE_CATALOG = [
  {
    id: 'kiko',
    name: 'Kiko',
    species: 'Rubah Bara',
    personality: 'Cerdik & Pemberani',
    favoriteFood: 'Camilan Ikan',
    fee: 350,
    description: 'Rubah kecil berekor lebat yang jago mencari koin tersembunyi di taman.',
    starterStats: { hunger: 85, happiness: 80, hygiene: 85, energy: 90 },
  },
  {
    id: 'boba',
    name: 'Boba',
    species: 'Kapibara Santai',
    personality: 'Tenang & Ramah',
    favoriteFood: 'Teh Herbal Hangat',
    fee: 450,
    description: 'Sahabat paling kalem yang suka berendam gelembung dan minum teh hangat.',
    starterStats: { hunger: 80, happiness: 90, hygiene: 78, energy: 88 },
  },
  {
    id: 'piko',
    name: 'Piko',
    species: 'Burung Hantu Mini',
    personality: 'Bijak & Suka Musik',
    favoriteFood: 'Wortel Segar',
    fee: 500,
    description: 'Penjaga loteng yang matanya berbinar saat diajak bermain mini-game memori.',
    starterStats: { hunger: 78, happiness: 84, hygiene: 90, energy: 82 },
  },
  {
    id: 'nori',
    name: 'Nori',
    species: 'Katak Hujan',
    personality: 'Riang & Suka Hujan',
    favoriteFood: 'Sabun Gelembung',
    fee: 300,
    description: 'Katak hijau menggemaskan yang selalu melompat gembira tiap habis mandi.',
    starterStats: { hunger: 84, happiness: 88, hygiene: 95, energy: 80 },
  },
];

export const SHOP_ITEMS = [
  {
    id: 'ikan',
    name: 'Camilan Ikan',
    category: 'Makanan',
    price: 40,
    icon: 'set_meal',
    description: '+30 Kenyang, +10 Bahagia, +15 XP',
    effects: { hunger: 30, happiness: 10, hygiene: -3, energy: 5, xp: 15 },
  },
  {
    id: 'wortel',
    name: 'Wortel Segar',
    category: 'Makanan',
    price: 35,
    icon: 'nutrition',
    description: '+25 Kenyang, +12 Energi, +12 XP',
    effects: { hunger: 25, happiness: 8, hygiene: 0, energy: 12, xp: 12 },
  },
  {
    id: 'bola',
    name: 'Bola Benang',
    category: 'Mainan',
    price: 50,
    icon: 'sports_baseball',
    description: '+32 Bahagia, -10 Energi, +20 XP',
    effects: { hunger: -5, happiness: 32, hygiene: -5, energy: -10, xp: 20 },
  },
  {
    id: 'sabun',
    name: 'Sabun Gelembung',
    category: 'Perawatan',
    price: 45,
    icon: 'soap',
    description: '+40 Kebersihan, +10 Bahagia, +15 XP',
    effects: { hunger: 0, happiness: 10, hygiene: 40, energy: -2, xp: 15 },
  },
  {
    id: 'ramuan',
    name: 'Teh Herbal Hangat',
    category: 'Energi',
    price: 55,
    icon: 'emoji_food_beverage',
    description: '+42 Energi, +10 Bahagia, +12 XP',
    effects: { hunger: 5, happiness: 10, hygiene: 0, energy: 42, xp: 12 },
  },
];

export const ROOM_THEMES = [
  {
    id: 'hangat',
    name: 'Kamar Cerah',
    price: 0,
    description: 'Kamar kayu hangat dengan jendela matahari pagi dan karpet hijau.',
    badge: 'Bawaan',
  },
  {
    id: 'hutan',
    name: 'Taman Bambu',
    price: 220,
    description: 'Nuansa teras bambu sejuk dengan tanaman rimbun dan lampion taman.',
    badge: 'Tema Baru',
  },
  {
    id: 'malam',
    name: 'Loteng Bintang',
    price: 280,
    description: 'Loteng tenang beratap langit berbintang dengan lampu meja hangat.',
    badge: 'Eksklusif',
  },
];

export const INITIAL_INVENTORY = {
  ikan: 3,
  wortel: 2,
  bola: 2,
  sabun: 2,
  ramuan: 1,
};

export const DAILY_QUESTS_TEMPLATE = [
  { id: 'feed', title: 'Beri makan peliharaan', target: 2, rewardCoins: 80, rewardXp: 25 },
  { id: 'play', title: 'Ajak main bersama', target: 2, rewardCoins: 90, rewardXp: 30 },
  { id: 'bath', title: 'Mandikan hingga bersih', target: 1, rewardCoins: 60, rewardXp: 20 },
  { id: 'minigame', title: 'Mainkan 1 Mini-game', target: 1, rewardCoins: 100, rewardXp: 30 },
];

export function formatCoins(value) {
  return new Intl.NumberFormat('id-ID').format(Math.max(0, Math.floor(value)));
}

export function getPetMood(pet) {
  if (pet.isSleeping) {
    return {
      label: 'Tidur Nyenyak',
      tone: 'tertiary',
      speech: `${pet.name} sedang tidur pulas... Zzz. Energi perlahan pulih.`,
    };
  }
  if (pet.hunger < 30) {
    return {
      label: 'Lapar',
      tone: 'warning',
      speech: `Perutku keroncongan nih... Boleh minta camilan?`,
    };
  }
  if (pet.hygiene < 30) {
    return {
      label: 'Butuh Mandi',
      tone: 'warning',
      speech: `Badanku agak lengket habis main, yuk mandi gelembung!`,
    };
  }
  if (pet.energy < 25) {
    return {
      label: 'Mengantuk',
      tone: 'tertiary',
      speech: `Hoaam... Aku butuh istirahat sebentar biar segar lagi.`,
    };
  }
  if (pet.happiness >= 75 && pet.hunger >= 60) {
    return {
      label: 'Ceria',
      tone: 'success',
      speech: pet.greetings[0],
    };
  }
  return {
    label: 'Santai',
    tone: 'neutral',
    speech: `Suasana kamar nyaman sekali. Ada aktivitas seru hari ini?`,
  };
}
