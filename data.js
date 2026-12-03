// Liga Tarkam Nusantara — Complete Club & Player Market Data
// Styled after @garudafc.id (Garuda Eleven FC)

const FORMATIONS = {
  '3-5-2': [
    { x: 50, y: 88 }, // GK
    { x: 24, y: 71 }, // CB
    { x: 50, y: 73 }, // CB
    { x: 76, y: 71 }, // CB
    { x: 86, y: 49 }, // RWB
    { x: 14, y: 49 }, // LWB
    { x: 33, y: 50 }, // CM
    { x: 50, y: 45 }, // CM
    { x: 67, y: 50 }, // CM
    { x: 37, y: 22 }, // ST
    { x: 63, y: 22 }, // ST
  ],
  '4-3-3': [
    { x: 50, y: 88 }, // GK
    { x: 83, y: 70 }, // RB
    { x: 61, y: 73 }, // CB
    { x: 39, y: 73 }, // CB
    { x: 17, y: 70 }, // LB
    { x: 50, y: 46 }, // CM / CAM
    { x: 72, y: 51 }, // CM
    { x: 28, y: 51 }, // CM
    { x: 18, y: 24 }, // LW
    { x: 50, y: 19 }, // ST
    { x: 82, y: 24 }, // RW
  ],
  '4-4-2': [
    { x: 50, y: 88 }, // GK
    { x: 83, y: 70 }, // RB
    { x: 61, y: 73 }, // CB
    { x: 39, y: 73 }, // CB
    { x: 17, y: 70 }, // LB
    { x: 84, y: 46 }, // RM
    { x: 61, y: 49 }, // CM
    { x: 39, y: 49 }, // CM
    { x: 16, y: 46 }, // LM
    { x: 38, y: 21 }, // ST
    { x: 62, y: 21 }, // ST
  ],
  '5-3-2': [
    { x: 50, y: 88 }, // GK
    { x: 31, y: 74 }, // CB
    { x: 50, y: 75 }, // CB
    { x: 69, y: 74 }, // CB
    { x: 13, y: 63 }, // LWB
    { x: 87, y: 63 }, // RWB
    { x: 50, y: 47 }, // CM
    { x: 29, y: 49 }, // CM
    { x: 71, y: 49 }, // CM
    { x: 38, y: 21 }, // ST
    { x: 62, y: 21 }, // ST
  ],
  '4-2-3-1': [
    { x: 50, y: 88 }, // GK
    { x: 83, y: 70 }, // RB
    { x: 61, y: 73 }, // CB
    { x: 39, y: 73 }, // CB
    { x: 17, y: 70 }, // LB
    { x: 39, y: 55 }, // CDM
    { x: 61, y: 55 }, // CDM
    { x: 82, y: 34 }, // RW
    { x: 50, y: 36 }, // CAM
    { x: 18, y: 34 }, // LW
    { x: 50, y: 17 }, // ST
  ],
  '4-3-1-2': [
    { x: 50, y: 88 }, // GK
    { x: 83, y: 70 }, // RB
    { x: 61, y: 73 }, // CB
    { x: 39, y: 73 }, // CB
    { x: 17, y: 70 }, // LB
    { x: 27, y: 51 }, // CM
    { x: 50, y: 53 }, // CM
    { x: 73, y: 51 }, // CM
    { x: 50, y: 36 }, // CAM
    { x: 38, y: 19 }, // ST
    { x: 62, y: 19 }, // ST
  ],
};

// Format IDR currency cleanly
function formatRupiah(millions) {
  if (millions >= 1000) {
    const m = (millions / 1000).toFixed(2).replace('.', ',').replace(/,00$/, '');
    return `Rp ${m} M`;
  }
  return `Rp ${millions} Jt`;
}

function posGroup(pos) {
  const p = pos.toUpperCase();
  if (p === 'GK') return 'GK';
  if (['CB', 'RB', 'LB', 'RWB', 'LWB', 'BEK'].includes(p)) return 'DEF';
  if (['CM', 'CAM', 'CDM', 'CMF', 'RM', 'LM'].includes(p)) return 'MID';
  return 'FWD';
}

const CLUBS = [
  {
    "id": "garuda-eleven",
    "name": "Garuda Eleven FC",
    "shortName": "GAR",
    "emoji": "🦅",
    "formation": "4-2-3-1",
    "tagline": "Sayap Garuda Emas",
    "playstyle": "Coach Dzaky: tiki-taka di tengah, kalau ditekan bola langsung ke Fizz. Comeback 4-3 lawan juara bertahan.",
    "stadium": "Sayap Garuda Emas (lampu sorot, tribun bambu 2 tingkat, ruang ganti, jaring & rumput baru + gerobak Mang Cilok)",
    "cashNote": "🔒 Rp 20 Jt dikunci buat beli balik Fizz · 3.000 follower (+Rp 30 Jt, 1 follower = Rp 10 rb) lunas renovasi stadion",
    "colors": {
      "primary": "#1C2552",
      "secondary": "#121839",
      "accent": "#E8B64A",
      "gk": "#1E9C55",
      "pattern": "sash"
    },
    "record": "1M · 0S · 0K (4-3 vs Banteng Cisalak)",
    "players": [
      {
        "id": "gar-1",
        "name": "Reski",
        "pos": "GK",
        "number": "88",
        "role": "starter",
        "ciri": "Shot-stopper, refleks 86. Tangkap bersih sepak pojok Banteng",
        "value": 9,
        "ovr": 83,
        "trend": "+3",
        "stats": {
          "pac": 54,
          "sho": 42,
          "pas": 67,
          "dri": 64,
          "def": 81,
          "phy": 86
        },
        "look": {
          "hair": "short",
          "hairColor": "#3B2A1E",
          "skin": "#C98B5E",
          "accessory": "gloves"
        }
      },
      {
        "id": "gar-2",
        "name": "Keenan Jr",
        "pos": "RB",
        "number": "14",
        "role": "starter",
        "ciri": "Assist sepak pojok untuk sundulan Daeng 3-2 (82') · Lolos seleksi bek sayap. 2 assist umpan silang vs Banteng",
        "value": 22,
        "ovr": 80,
        "trend": "+11",
        "stats": {
          "pac": 76,
          "sho": 40,
          "pas": 65,
          "dri": 63,
          "def": 87,
          "phy": 83
        },
        "look": {
          "hair": "messy",
          "hairColor": "#3B2A1E",
          "skin": "#6E4424",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "gar-3",
        "name": "Syihab",
        "pos": "CB",
        "number": "5",
        "role": "starter",
        "ciri": "Stopper, pemimpin lini belakang",
        "value": 8,
        "ovr": 81,
        "trend": "+2",
        "stats": {
          "pac": 78,
          "sho": 45,
          "pas": 68,
          "dri": 67,
          "def": 85,
          "phy": 83
        },
        "look": {
          "hair": "messy",
          "hairColor": "#120F22",
          "skin": "#D9A272",
          "accessory": "none"
        }
      },
      {
        "id": "gar-4",
        "name": "Fariza",
        "pos": "CB",
        "number": "67",
        "role": "starter",
        "ciri": "Ball-playing CB",
        "value": 8,
        "ovr": 80,
        "trend": "+2",
        "stats": {
          "pac": 79,
          "sho": 51,
          "pas": 65,
          "dri": 62,
          "def": 84,
          "phy": 79
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#6E4424",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "gar-5",
        "name": "Jonah",
        "pos": "LB",
        "number": "21",
        "role": "starter",
        "ciri": "Lolos seleksi bek sayap, 3/3 umpan silang tepat",
        "value": 11,
        "ovr": 78,
        "trend": "+3",
        "stats": {
          "pac": 75,
          "sho": 49,
          "pas": 62,
          "dri": 56,
          "def": 85,
          "phy": 84
        },
        "look": {
          "hair": "short",
          "hairColor": "#2A1C12",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "featured": true,
        "tiktok": "jonah.ds6"
      },
      {
        "id": "gar-6",
        "name": "Rasyad",
        "pos": "CDM",
        "number": "4",
        "role": "starter",
        "ciri": "Box-to-box, rebut bola di awal gol 2-2",
        "value": 9,
        "ovr": 79,
        "trend": "+3",
        "stats": {
          "pac": 71,
          "sho": 68,
          "pas": 79,
          "dri": 82,
          "def": 66,
          "phy": 70
        },
        "look": {
          "hair": "messy",
          "hairColor": "#4A3020",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "gar-7",
        "name": "Rezz",
        "pos": "CDM",
        "number": "6",
        "role": "starter",
        "ciri": "Pelapis lini tengah, naik saat menyerang, turun saat diserang",
        "value": 8,
        "ovr": 77,
        "trend": "+2",
        "stats": {
          "pac": 76,
          "sho": 67,
          "pas": 81,
          "dri": 80,
          "def": 61,
          "phy": 71
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#2A1C12",
          "skin": "#8A5A34",
          "accessory": "none"
        }
      },
      {
        "id": "gar-8",
        "name": "Imam",
        "pos": "RW",
        "number": "7",
        "role": "sub",
        "ciri": "Speedster. Assist gol penentu 4-3 lawan Banteng",
        "value": 14,
        "ovr": 75,
        "trend": "+4",
        "stats": {
          "pac": 78,
          "sho": 80,
          "pas": 66,
          "dri": 81,
          "def": 41,
          "phy": 72
        },
        "look": {
          "hair": "messy",
          "hairColor": "#2A1C12",
          "skin": "#8A5A34",
          "accessory": "speed"
        },
        "featured": true,
        "tiktok": "gua_jj"
      },
      {
        "id": "gar-9",
        "name": "Yoel",
        "pos": "CAM",
        "number": "17",
        "role": "starter",
        "ciri": "Deep playmaker, passing 84, otak tiki-taka",
        "value": 9,
        "ovr": 80,
        "trend": "+3",
        "stats": {
          "pac": 73,
          "sho": 67,
          "pas": 86,
          "dri": 81,
          "def": 66,
          "phy": 77
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#2A1C12",
          "skin": "#6E4424",
          "accessory": "none"
        }
      },
      {
        "id": "gar-10",
        "name": "Shakes",
        "pos": "LW",
        "number": "10",
        "role": "sub",
        "ciri": "Inverted winger, potong ke dalam lalu tembak",
        "value": 10,
        "ovr": 84,
        "trend": "+3",
        "stats": {
          "pac": 90,
          "sho": 91,
          "pas": 76,
          "dri": 88,
          "def": 48,
          "phy": 77
        },
        "look": {
          "hair": "curly",
          "hairColor": "#4A3020",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "gar-11",
        "name": "Fizz",
        "pos": "ST",
        "number": "23",
        "role": "sub",
        "ciri": "CEDERA: dilanggar Jiyad (Elang), absen 6 bulan · Target man. Hattrick vs Banteng, MOTM 9.1, pemain termahal liga",
        "value": 25,
        "ovr": 85,
        "trend": "+8",
        "stats": {
          "pac": 95,
          "sho": 87,
          "pas": 78,
          "dri": 91,
          "def": 51,
          "phy": 76
        },
        "look": {
          "hair": "short",
          "hairColor": "#3B2A1E",
          "skin": "#F7C99C",
          "accessory": "headband"
        },
        "featured": true,
        "injury": "Cedera pergelangan kaki · absen 6 bulan"
      },
      {
        "id": "gar-12",
        "name": "Daeng",
        "pos": "ST",
        "number": "22",
        "role": "starter",
        "ciri": "Gantiin Fizz di depan, gol sundulan 3-2 lawan Elang (82') · Serba bisa CB/ST, menang duel udara lawan Jajang",
        "value": 18,
        "ovr": 77,
        "trend": "+8",
        "stats": {
          "pac": 84,
          "sho": 77,
          "pas": 63,
          "dri": 72,
          "def": 40,
          "phy": 72
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#1B1A1F",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "gar-13",
        "name": "Rega",
        "pos": "ST",
        "number": "20",
        "role": "sub",
        "ciri": "Poacher. Gol penentu menit 88 lawan Banteng",
        "value": 16,
        "ovr": 76,
        "trend": "+4",
        "stats": {
          "pac": 83,
          "sho": 76,
          "pas": 70,
          "dri": 76,
          "def": 39,
          "phy": 67
        },
        "look": {
          "hair": "short",
          "hairColor": "#3B2A1E",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "gar-14",
        "name": "Zoya",
        "pos": "LW",
        "number": "27",
        "role": "sub",
        "ciri": "Spesialis serangan balik & umpan panjang",
        "value": 7,
        "ovr": 75,
        "trend": "+2",
        "stats": {
          "pac": 83,
          "sho": 75,
          "pas": 64,
          "dri": 80,
          "def": 33,
          "phy": 70
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#1B1A1F",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "tiktok": "zoya_animasi01"
      },
      {
        "id": "gar-15",
        "name": "Alghazali",
        "pos": "CB",
        "number": "2",
        "role": "sub",
        "ciri": "Cover CB, \"tukang sapu\" di belakang tiga bek",
        "value": 6,
        "ovr": 75,
        "trend": "+2",
        "stats": {
          "pac": 71,
          "sho": 40,
          "pas": 63,
          "dri": 60,
          "def": 82,
          "phy": 81
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#2A1C12",
          "skin": "#8A5A34",
          "accessory": "none"
        }
      },
      {
        "id": "gar-16",
        "name": "Gibran",
        "pos": "CM",
        "number": "25",
        "role": "sub",
        "ciri": "Ball-winner, pelapis Yoel & Rasyad",
        "value": 6,
        "ovr": 74,
        "trend": "+2",
        "stats": {
          "pac": 73,
          "sho": 65,
          "pas": 78,
          "dri": 72,
          "def": 61,
          "phy": 71
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#C9A227",
          "skin": "#F7C99C",
          "accessory": "none"
        }
      },
      {
        "id": "gar-18",
        "name": "Razan",
        "pos": "RW",
        "number": "19",
        "role": "sub",
        "ciri": "Speedster sayap kanan",
        "value": 8,
        "ovr": 82,
        "trend": "+2",
        "stats": {
          "pac": 89,
          "sho": 88,
          "pas": 76,
          "dri": 82,
          "def": 46,
          "phy": 76
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#1B1A1F",
          "skin": "#B97E50",
          "accessory": "none"
        }
      },
      {
        "id": "gar-25",
        "name": "Mang Cilok",
        "pos": "CM",
        "number": "50",
        "role": "sub",
        "ciri": "Wasit stopwatch, ruang ganti di gerobaknya. Dibayar pakai cilok",
        "value": 1,
        "ovr": 50,
        "trend": "+1",
        "stats": {
          "pac": 48,
          "sho": 43,
          "pas": 53,
          "dri": 46,
          "def": 41,
          "phy": 42
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#4A3020",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "gar-26",
        "name": "Yan Jr",
        "pos": "LW",
        "number": "11",
        "role": "starter",
        "ciri": "MOTM babak 1 vs Elang: 1 gol, 1 assist, belasan gocekan · Playstyle mirip Neymar: gocekan, skill trik, kreatif dari sayap kiri",
        "value": 26,
        "ovr": 84,
        "trend": "+17",
        "newSigning": true,
        "stats": {
          "pac": 88,
          "sho": 80,
          "pas": 82,
          "dri": 93,
          "def": 32,
          "phy": 58
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#C9A227",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "tiktok": "rayyanndipanggilyan"
      },
      {
        "id": "gar-27",
        "name": "Adrian",
        "pos": "ST",
        "number": "9",
        "role": "starter",
        "ciri": "Gol tembakan keras ke tiang jauh vs Elang (30') · Jago gocek dan shooting keras",
        "value": 17,
        "ovr": 79,
        "trend": "+12",
        "newSigning": true,
        "stats": {
          "pac": 76,
          "sho": 83,
          "pas": 62,
          "dri": 81,
          "def": 30,
          "phy": 66
        },
        "look": {
          "hair": "fade",
          "hairColor": "#1E1B1A",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      }
    ],
    "coach": {
      "name": "Coach Dzaky",
      "note": "4-2-3-1 · \"di bawah saya Garuda bakal juara\""
    },
    "starterOrder": [
      "gar-1",
      "gar-2",
      "gar-3",
      "gar-4",
      "gar-5",
      "gar-6",
      "gar-7",
      "gar-27",
      "gar-9",
      "gar-26",
      "gar-12"
    ]
  },
  {
    "id": "banteng-cisalak",
    "name": "Banteng Cisalak",
    "shortName": "BTC",
    "emoji": "🐂",
    "formation": "4-4-2",
    "tagline": "Juara Bertahan",
    "playstyle": "Blok rendah 4-4-2, mematikan lewat bola mati. Kalah 3-4 dari Garuda setelah unggul 3-2 di babak 1.",
    "stadium": "Kandang Sapi Cisalak (rumput tinggi)",
    "cashNote": "+Rp 20 Jt sponsor Juragan Sapi · Fizz dibeli Rp 15 Jt (klausul beli balik Garuda Rp 20 Jt)",
    "colors": {
      "primary": "#8E2B2B",
      "secondary": "#5E1A1A",
      "accent": "#E8B64A",
      "gk": "#FF8A2A",
      "pattern": "solid"
    },
    "record": "0M · 0S · 1K (3-4 vs Garuda)",
    "players": [
      {
        "id": "btc-1",
        "name": "Dadang",
        "pos": "GK",
        "number": "1",
        "role": "starter",
        "ciri": "Kiper senior, jago atur pagar",
        "value": 14,
        "ovr": 78,
        "trend": "+1",
        "stats": {
          "pac": 50,
          "sho": 41,
          "pas": 59,
          "dri": 56,
          "def": 80,
          "phy": 82
        },
        "look": {
          "hair": "fade",
          "hairColor": "#6E4424",
          "skin": "#D9A272",
          "accessory": "gloves"
        }
      },
      {
        "id": "btc-2",
        "name": "Asep",
        "pos": "RB",
        "number": "2",
        "role": "starter",
        "ciri": "Kalah lari dari Imam",
        "value": 11,
        "ovr": 75,
        "trend": "+1",
        "stats": {
          "pac": 68,
          "sho": 45,
          "pas": 59,
          "dri": 55,
          "def": 81,
          "phy": 75
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#120F22",
          "skin": "#D9A272",
          "accessory": "none"
        }
      },
      {
        "id": "btc-3",
        "name": "Jajang",
        "pos": "CB",
        "number": "5",
        "role": "starter",
        "ciri": "Bek paling tinggi, gol sundulan sepak pojok",
        "value": 22,
        "ovr": 81,
        "trend": "+2",
        "stats": {
          "pac": 81,
          "sho": 47,
          "pas": 70,
          "dri": 67,
          "def": 82,
          "phy": 84
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#4A3020",
          "skin": "#C98B5E",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "btc-4",
        "name": "Dede",
        "pos": "CB",
        "number": "4",
        "role": "starter",
        "ciri": "Kewalahan lawan dua striker",
        "value": 14,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 71,
          "sho": 45,
          "pas": 64,
          "dri": 58,
          "def": 83,
          "phy": 78
        },
        "look": {
          "hair": "fade",
          "hairColor": "#6E4424",
          "skin": "#F7C99C",
          "accessory": "none"
        }
      },
      {
        "id": "btc-5",
        "name": "Opik",
        "pos": "LB",
        "number": "3",
        "role": "starter",
        "ciri": "Bek kiri",
        "value": 11,
        "ovr": 75,
        "trend": "+1",
        "stats": {
          "pac": 71,
          "sho": 40,
          "pas": 59,
          "dri": 54,
          "def": 82,
          "phy": 76
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#1B1A1F",
          "skin": "#D9A272",
          "accessory": "none"
        }
      },
      {
        "id": "btc-6",
        "name": "Iwan",
        "pos": "RM",
        "number": "7",
        "role": "starter",
        "ciri": "Disiplin bertahan",
        "value": 14,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 76,
          "sho": 71,
          "pas": 82,
          "dri": 77,
          "def": 61,
          "phy": 70
        },
        "look": {
          "hair": "curly",
          "hairColor": "#1B1A1F",
          "skin": "#8A5A34",
          "accessory": "none"
        }
      },
      {
        "id": "btc-7",
        "name": "Yayan",
        "pos": "CM",
        "number": "6",
        "role": "starter",
        "ciri": "Penutup ruang",
        "value": 17,
        "ovr": 78,
        "trend": "+2",
        "stats": {
          "pac": 73,
          "sho": 70,
          "pas": 86,
          "dri": 78,
          "def": 69,
          "phy": 73
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#120F22",
          "skin": "#E7B68E",
          "accessory": "none"
        }
      },
      {
        "id": "btc-8",
        "name": "Engkus",
        "pos": "CM",
        "number": "8",
        "role": "starter",
        "ciri": "Kapten. Bola panjang berbahaya",
        "value": 22,
        "ovr": 81,
        "trend": "+2",
        "stats": {
          "pac": 74,
          "sho": 72,
          "pas": 81,
          "dri": 83,
          "def": 68,
          "phy": 72
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#4A3020",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "btc-9",
        "name": "Nana",
        "pos": "LM",
        "number": "11",
        "role": "starter",
        "ciri": "Sayap kiri",
        "value": 14,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 72,
          "sho": 65,
          "pas": 82,
          "dri": 77,
          "def": 68,
          "phy": 72
        },
        "look": {
          "hair": "short",
          "hairColor": "#3B2A1E",
          "skin": "#E7B68E",
          "accessory": "none"
        }
      },
      {
        "id": "btc-10",
        "name": "Cecep",
        "pos": "ST",
        "number": "9",
        "role": "starter",
        "ciri": "4 gol di 2 laga (2 vs Garuda, 2 vs Ojol) · Bintang Banteng. Spesialis tendangan bebas",
        "value": 48,
        "ovr": 86,
        "trend": "+14",
        "stats": {
          "pac": 92,
          "sho": 90,
          "pas": 71,
          "dri": 90,
          "def": 46,
          "phy": 77
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#6E4424",
          "skin": "#E7B68E",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "btc-11",
        "name": "Ade",
        "pos": "ST",
        "number": "10",
        "role": "starter",
        "ciri": "\"Si Kijang\", lari ke belakang bek sayap",
        "value": 32,
        "ovr": 83,
        "trend": "+4",
        "stats": {
          "pac": 85,
          "sho": 88,
          "pas": 75,
          "dri": 86,
          "def": 43,
          "phy": 74
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#2A1C12",
          "skin": "#6E4424",
          "accessory": "speed"
        },
        "featured": true
      },
      {
        "id": "btc-12",
        "name": "Acil",
        "pos": "ST",
        "number": "19",
        "role": "sub",
        "ciri": "Gol perdana vs Ojol (3-1) · Rekrutan baru! Minta sendiri di komentar: \"mau jadi striker andalan Banteng\"",
        "value": 21,
        "ovr": 79,
        "trend": "+7",
        "stats": {
          "pac": 87,
          "sho": 82,
          "pas": 69,
          "dri": 82,
          "def": 42,
          "phy": 75
        },
        "look": {
          "hair": "curly",
          "hairColor": "#C9A227",
          "skin": "#B97E50",
          "accessory": "horns"
        },
        "newSigning": true
      },
      {
        "id": "gar-24",
        "name": "Tafzz",
        "pos": "GK",
        "number": "32",
        "role": "sub",
        "ciri": "Rekrutan dari Garuda Eleven FC (Rp 3 Jt) · Kiper cadangan",
        "value": 3,
        "ovr": 70,
        "trend": "+1",
        "stats": {
          "pac": 42,
          "sho": 28,
          "pas": 51,
          "dri": 43,
          "def": 76,
          "phy": 66
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#1B1A1F",
          "skin": "#E7B68E",
          "accessory": "gloves"
        },
        "newSigning": true
      },
      {
        "id": "dm-5",
        "name": "Zaky Erlangga",
        "pos": "RB",
        "number": "20",
        "role": "sub",
        "ciri": "Bek kanan · rekrutan baru via DM",
        "value": 10,
        "ovr": 72,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 75,
          "sho": 52,
          "pas": 70,
          "dri": 64,
          "def": 68,
          "phy": 65
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#3B2A1E",
          "skin": "#A86E45",
          "accessory": "none"
        }
      }
    ],
    "coach": {
      "name": "Coach Hamizan",
      "tiktok": "hamizan23_kiper",
      "note": "4-4-2 · \"atur taktik disiplin ala Arteta + tajam di bursa transfer\""
    }
  },
  {
    "id": "elang-gang-sempit",
    "name": "Elang Gang Sempit",
    "shortName": "EGS",
    "emoji": "🦅",
    "formation": "4-3-3",
    "tagline": "Pressing di Gang Sempit",
    "playstyle": "Tekanan tinggi dan umpan satu-dua cepat. Ada Raka yang hafal taktik Garuda.",
    "stadium": "Arena Gang Buntu (jemuran di atas lapangan)",
    "colors": {
      "primary": "#2F6BFF",
      "secondary": "#1E48C4",
      "accent": "#FFFFFF",
      "gk": "#1E9C55",
      "pattern": "solid"
    },
    "record": "Lawan Garuda berikutnya?",
    "players": [
      {
        "id": "egs-1",
        "name": "Darul",
        "pos": "GK",
        "number": "1",
        "role": "starter",
        "ciri": "Shot-stopper",
        "value": 12,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 50,
          "sho": 36,
          "pas": 62,
          "dri": 54,
          "def": 81,
          "phy": 80
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#C9A227",
          "skin": "#E7B68E",
          "accessory": "gloves"
        },
        "tiktok": "anzdarul"
      },
      {
        "id": "egs-2",
        "name": "Syauma",
        "pos": "RB",
        "number": "18",
        "role": "starter",
        "ciri": "Bek kanan",
        "value": 9,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 69,
          "sho": 38,
          "pas": 58,
          "dri": 55,
          "def": 80,
          "phy": 75
        },
        "look": {
          "hair": "curly",
          "hairColor": "#6E4424",
          "skin": "#8A5A34",
          "accessory": "none"
        }
      },
      {
        "id": "egs-3",
        "name": "Jiyad",
        "pos": "CB",
        "number": "29",
        "role": "starter",
        "ciri": "Langgar Fizz dari belakang (53'), Fizz cedera 6 bulan · \"Bola boleh lewat, kaki jangan\"",
        "value": 14,
        "ovr": 78,
        "trend": "+2",
        "stats": {
          "pac": 71,
          "sho": 48,
          "pas": 60,
          "dri": 60,
          "def": 78,
          "phy": 78
        },
        "look": {
          "hair": "fade",
          "hairColor": "#1B1A1F",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "tiktok": "orangbiasa8363"
      },
      {
        "id": "egs-4",
        "name": "Azka",
        "pos": "CB",
        "number": "45",
        "role": "starter",
        "ciri": "Pemotong umpan",
        "value": 14,
        "ovr": 77,
        "trend": "+2",
        "stats": {
          "pac": 71,
          "sho": 41,
          "pas": 62,
          "dri": 60,
          "def": 84,
          "phy": 82
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#4A3020",
          "skin": "#D9A272",
          "accessory": "none"
        }
      },
      {
        "id": "egs-5",
        "name": "Raka",
        "pos": "LB",
        "number": "2",
        "role": "starter",
        "ciri": "Gol penyama 3-3 lawan Garuda (87'), lewat ruang yang ditinggal Jonah · Pembelot dari Garuda? Hafal taktik lama Garuda",
        "value": 28,
        "ovr": 82,
        "trend": "+7",
        "stats": {
          "pac": 79,
          "sho": 49,
          "pas": 67,
          "dri": 65,
          "def": 90,
          "phy": 81
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#3B2A1E",
          "skin": "#D9A272",
          "accessory": "shades"
        },
        "featured": true
      },
      {
        "id": "egs-6",
        "name": "Ryan",
        "pos": "CAM",
        "number": "12",
        "role": "starter",
        "ciri": "Pengatur serangan",
        "value": 16,
        "ovr": 78,
        "trend": "+2",
        "stats": {
          "pac": 76,
          "sho": 72,
          "pas": 83,
          "dri": 79,
          "def": 62,
          "phy": 74
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#3B2A1E",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "tiktok": "ayoofcm"
      },
      {
        "id": "egs-7",
        "name": "Roy Jr",
        "pos": "CM",
        "number": "99",
        "role": "starter",
        "ciri": "Box-to-box",
        "value": 14,
        "ovr": 77,
        "trend": "+2",
        "stats": {
          "pac": 75,
          "sho": 65,
          "pas": 84,
          "dri": 76,
          "def": 65,
          "phy": 72
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#6E4424",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "tiktok": "ryzzt2"
      },
      {
        "id": "egs-8",
        "name": "Seno",
        "pos": "CM",
        "number": "9",
        "role": "starter",
        "ciri": "Assist umpan terobosan + gol 2-2 lawan Garuda (70') · Playmaker: rapid, bullet pass, finesse",
        "value": 44,
        "ovr": 86,
        "trend": "+12",
        "stats": {
          "pac": 80,
          "sho": 71,
          "pas": 94,
          "dri": 86,
          "def": 73,
          "phy": 79
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#4A3020",
          "skin": "#C98B5E",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "egs-9",
        "name": "Abkar",
        "pos": "LW",
        "number": "22",
        "role": "starter",
        "ciri": "Jogo bonito, suka gocek & bikin assist",
        "value": 25,
        "ovr": 81,
        "trend": "+3",
        "stats": {
          "pac": 83,
          "sho": 81,
          "pas": 77,
          "dri": 87,
          "def": 45,
          "phy": 79
        },
        "look": {
          "hair": "fade",
          "hairColor": "#C9A227",
          "skin": "#E7B68E",
          "accessory": "none"
        },
        "featured": true,
        "tiktok": "meme_kucing65"
      },
      {
        "id": "egs-10",
        "name": "Bariq",
        "pos": "ST",
        "number": "15",
        "role": "starter",
        "ciri": "Gol 2-1 lawan Garuda (61') · Stamina tinggi, penekan pertama",
        "value": 26,
        "ovr": 81,
        "trend": "+10",
        "stats": {
          "pac": 83,
          "sho": 86,
          "pas": 66,
          "dri": 76,
          "def": 42,
          "phy": 76
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#120F22",
          "skin": "#E7B68E",
          "accessory": "none"
        },
        "tiktok": "no.vidio83"
      },
      {
        "id": "egs-11",
        "name": "Syamil",
        "pos": "RW",
        "number": "17",
        "role": "starter",
        "ciri": "Assist cut-back gol 2-2 lawan Garuda · Gocekan & lari kencang",
        "value": 30,
        "ovr": 82,
        "trend": "+7",
        "stats": {
          "pac": 85,
          "sho": 81,
          "pas": 74,
          "dri": 86,
          "def": 46,
          "phy": 76
        },
        "look": {
          "hair": "fade",
          "hairColor": "#120F22",
          "skin": "#6E4424",
          "accessory": "speed"
        },
        "featured": true,
        "tiktok": "yahhhh12334"
      },
      {
        "id": "egs-12",
        "name": "Fazal",
        "pos": "GK",
        "number": "13",
        "role": "sub",
        "ciri": "Kiper cadangan",
        "value": 5,
        "ovr": 70,
        "trend": "+1",
        "stats": {
          "pac": 45,
          "sho": 29,
          "pas": 54,
          "dri": 51,
          "def": 72,
          "phy": 68
        },
        "look": {
          "hair": "messy",
          "hairColor": "#6E4424",
          "skin": "#E7B68E",
          "accessory": "gloves"
        },
        "tiktok": "fasmine5"
      },
      {
        "id": "egs-13",
        "name": "Ronaldo",
        "pos": "ST",
        "number": "7",
        "role": "sub",
        "ciri": "Lari & tendangan pisang",
        "value": 9,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 79,
          "sho": 82,
          "pas": 70,
          "dri": 77,
          "def": 34,
          "phy": 65
        },
        "look": {
          "hair": "short",
          "hairColor": "#3B2A1E",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "tiktok": "farel.syahputra06"
      },
      {
        "id": "egs-14",
        "name": "Lutfi",
        "pos": "RW",
        "number": "5",
        "role": "sub",
        "ciri": "Tendangan keras",
        "value": 9,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 76,
          "sho": 78,
          "pas": 66,
          "dri": 79,
          "def": 37,
          "phy": 69
        },
        "look": {
          "hair": "curly",
          "hairColor": "#2A1C12",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "tiktok": "ind.lutfi"
      },
      {
        "id": "egs-15",
        "name": "Raihan",
        "pos": "ST",
        "number": "10",
        "role": "sub",
        "ciri": "Striker",
        "value": 7,
        "ovr": 72,
        "trend": "+1",
        "stats": {
          "pac": 76,
          "sho": 76,
          "pas": 60,
          "dri": 72,
          "def": 30,
          "phy": 64
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#3B2A1E",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "tiktok": "raihanal47"
      },
      {
        "id": "egs-16",
        "name": "Habibie",
        "pos": "ST",
        "number": "27",
        "role": "sub",
        "ciri": "Striker",
        "value": 7,
        "ovr": 72,
        "trend": "+1",
        "stats": {
          "pac": 79,
          "sho": 74,
          "pas": 66,
          "dri": 75,
          "def": 34,
          "phy": 63
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#4A3020",
          "skin": "#C98B5E",
          "accessory": "none"
        },
        "tiktok": "muhammad.habibie538"
      },
      {
        "id": "egs-17",
        "name": "Haikal",
        "pos": "LW",
        "number": "30",
        "role": "sub",
        "ciri": "Sayap kiri",
        "value": 7,
        "ovr": 72,
        "trend": "+1",
        "stats": {
          "pac": 81,
          "sho": 72,
          "pas": 66,
          "dri": 78,
          "def": 30,
          "phy": 66
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#4A3020",
          "skin": "#F7C99C",
          "accessory": "none"
        }
      },
      {
        "id": "gar-17",
        "name": "Ziandra",
        "pos": "CB",
        "number": "3",
        "role": "sub",
        "ciri": "Rekrutan dari Garuda Eleven FC (Rp 6 Jt) · Cover CB",
        "value": 6,
        "ovr": 79,
        "trend": "+2",
        "stats": {
          "pac": 75,
          "sho": 49,
          "pas": 63,
          "dri": 60,
          "def": 79,
          "phy": 80
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#4A3020",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "newSigning": true
      },
      {
        "id": "egs-18",
        "name": "Ikoo",
        "pos": "CM",
        "number": "12",
        "role": "sub",
        "ciri": "Mengatur tempo, menciptakan peluang & baca permainan · asal Samarinda · rekrutan baru dari Free Agent",
        "value": 10,
        "ovr": 74,
        "trend": "+3",
        "newSigning": true,
        "stats": {
          "pac": 75,
          "sho": 72,
          "pas": 82,
          "dri": 81,
          "def": 60,
          "phy": 67
        },
        "look": {
          "hair": "curly",
          "hairColor": "#2A1C12",
          "skin": "#F2C9A0",
          "accessory": "none"
        },
        "tiktok": "ikoooo212"
      }
    ],
    "coach": {
      "name": "Coach Fadil",
      "tiktok": "aabadhil",
      "note": "4-3-3 · \"overload saat tertinggal, kuasai bola & direct pass\""
    }
  },
  {
    "id": "kampret-united",
    "name": "Kampret United",
    "shortName": "KMP",
    "emoji": "🦇",
    "formation": "3-5-2",
    "tagline": "Pasukan Malam",
    "playstyle": "Cuma main malam hari, makin gelap makin ganas. Lima gelandang kuasai tengah.",
    "stadium": "Goa Kalong (diterangi obor)",
    "colors": {
      "primary": "#6B3FA0",
      "secondary": "#4A2A72",
      "accent": "#E8B64A",
      "gk": "#1E9C55",
      "pattern": "vstripe"
    },
    "record": "Belum bertemu Garuda",
    "players": [
      {
        "id": "kmp-1",
        "name": "Gilang",
        "pos": "GK",
        "number": "12",
        "role": "starter",
        "ciri": "Kiper",
        "value": 5,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 52,
          "sho": 30,
          "pas": 61,
          "dri": 50,
          "def": 74,
          "phy": 74
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#3B2A1E",
          "skin": "#D9A272",
          "accessory": "gloves"
        },
        "tiktok": "yudhistiralinggap"
      },
      {
        "id": "kmp-2",
        "name": "Dhika",
        "pos": "CB",
        "number": "2",
        "role": "starter",
        "ciri": "\"Jago bertahan\"",
        "value": 6,
        "ovr": 75,
        "trend": "+2",
        "stats": {
          "pac": 71,
          "sho": 39,
          "pas": 60,
          "dri": 58,
          "def": 77,
          "phy": 78
        },
        "look": {
          "hair": "messy",
          "hairColor": "#2A1C12",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "featured": true,
        "tiktok": "dhika_agustus92013"
      },
      {
        "id": "kmp-3",
        "name": "Alvaro Riziq",
        "pos": "CB",
        "number": "3",
        "role": "starter",
        "ciri": "Bek tengah",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 67,
          "sho": 38,
          "pas": 61,
          "dri": 53,
          "def": 81,
          "phy": 75
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#6E4424",
          "skin": "#F7C99C",
          "accessory": "none"
        }
      },
      {
        "id": "kmp-4",
        "name": "Arif Rahman",
        "pos": "CB",
        "number": "4",
        "role": "starter",
        "ciri": "Bek",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 65,
          "sho": 39,
          "pas": 58,
          "dri": 58,
          "def": 73,
          "phy": 78
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#1B1A1F",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "tiktok": "rahfm35"
      },
      {
        "id": "kmp-5",
        "name": "Koko",
        "pos": "RWB",
        "number": "47",
        "role": "starter",
        "ciri": "Bek sayap kanan",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 72,
          "sho": 39,
          "pas": 57,
          "dri": 54,
          "def": 77,
          "phy": 75
        },
        "look": {
          "hair": "short",
          "hairColor": "#120F22",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "tiktok": "kokobianko8"
      },
      {
        "id": "kmp-6",
        "name": "Nico",
        "pos": "LWB",
        "number": "15",
        "role": "starter",
        "ciri": "Bek sayap kiri",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 73,
          "sho": 43,
          "pas": 58,
          "dri": 54,
          "def": 76,
          "phy": 76
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#6E4424",
          "skin": "#6E4424",
          "accessory": "none"
        },
        "tiktok": "jieeee781"
      },
      {
        "id": "kmp-7",
        "name": "Risqi",
        "pos": "CM",
        "number": "6",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 5,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 73,
          "sho": 63,
          "pas": 74,
          "dri": 71,
          "def": 59,
          "phy": 72
        },
        "look": {
          "hair": "messy",
          "hairColor": "#3B2A1E",
          "skin": "#E7B68E",
          "accessory": "none"
        }
      },
      {
        "id": "kmp-8",
        "name": "Basit Jr",
        "pos": "CM",
        "number": "14",
        "role": "starter",
        "ciri": "CMF",
        "value": 6,
        "ovr": 75,
        "trend": "+2",
        "stats": {
          "pac": 75,
          "sho": 64,
          "pas": 75,
          "dri": 75,
          "def": 66,
          "phy": 73
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#2A1C12",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "kmp-9",
        "name": "Vigo",
        "pos": "CM",
        "number": "9",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 72,
          "sho": 61,
          "pas": 78,
          "dri": 69,
          "def": 64,
          "phy": 65
        },
        "look": {
          "hair": "short",
          "hairColor": "#3B2A1E",
          "skin": "#C98B5E",
          "accessory": "none"
        },
        "tiktok": "figo.manuel.putra"
      },
      {
        "id": "kmp-10",
        "name": "Adit",
        "pos": "ST",
        "number": "8",
        "role": "starter",
        "ciri": "Striker",
        "value": 7,
        "ovr": 76,
        "trend": "+2",
        "stats": {
          "pac": 81,
          "sho": 84,
          "pas": 67,
          "dri": 75,
          "def": 34,
          "phy": 73
        },
        "look": {
          "hair": "fade",
          "hairColor": "#4A3020",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "kmp-11",
        "name": "Arifin",
        "pos": "ST",
        "number": "23",
        "role": "starter",
        "ciri": "\"Sprint kenceng\"",
        "value": 9,
        "ovr": 77,
        "trend": "+3",
        "stats": {
          "pac": 81,
          "sho": 84,
          "pas": 67,
          "dri": 81,
          "def": 38,
          "phy": 68
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#120F22",
          "skin": "#C98B5E",
          "accessory": "speed"
        },
        "featured": true,
        "tiktok": "arif_holic9"
      },
      {
        "id": "kmp-12",
        "name": "Habibi",
        "pos": "GK",
        "number": "13",
        "role": "sub",
        "ciri": "Kiper cadangan",
        "value": 2,
        "ovr": 68,
        "trend": "+1",
        "stats": {
          "pac": 39,
          "sho": 32,
          "pas": 53,
          "dri": 42,
          "def": 74,
          "phy": 66
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#1B1A1F",
          "skin": "#6E4424",
          "accessory": "gloves"
        }
      },
      {
        "id": "kmp-13",
        "name": "Bryan",
        "pos": "CB",
        "number": "5",
        "role": "sub",
        "ciri": "Bek",
        "value": 3,
        "ovr": 69,
        "trend": "+1",
        "stats": {
          "pac": 64,
          "sho": 32,
          "pas": 55,
          "dri": 55,
          "def": 71,
          "phy": 75
        },
        "look": {
          "hair": "fade",
          "hairColor": "#4A3020",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "tiktok": "bayen_1236"
      },
      {
        "id": "kmp-14",
        "name": "Larond",
        "pos": "CM",
        "number": "16",
        "role": "sub",
        "ciri": "\"Bebas di mana aja\"",
        "value": 2,
        "ovr": 68,
        "trend": "+1",
        "stats": {
          "pac": 65,
          "sho": 60,
          "pas": 70,
          "dri": 68,
          "def": 52,
          "phy": 58
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#120F22",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "tiktok": "fomotrendtiktok"
      },
      {
        "id": "gar-23",
        "name": "John",
        "pos": "GK",
        "number": "1",
        "role": "sub",
        "ciri": "Rekrutan dari Garuda Eleven FC (Rp 4 Jt) · Kiper cadangan",
        "value": 4,
        "ovr": 72,
        "trend": "+1",
        "stats": {
          "pac": 48,
          "sho": 33,
          "pas": 58,
          "dri": 53,
          "def": 75,
          "phy": 76
        },
        "look": {
          "hair": "short",
          "hairColor": "#1B1A1F",
          "skin": "#E7B68E",
          "accessory": "gloves"
        },
        "newSigning": true
      },
      {
        "id": "dm-4",
        "name": "Danu Jr",
        "pos": "RWB",
        "number": "21",
        "role": "sub",
        "ciri": "Bek sayap kanan, siap jadi ST kalau dibutuhkan · Jakarta Utara · rekrutan baru via DM",
        "value": 4,
        "ovr": 72,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 71,
          "sho": 44,
          "pas": 61,
          "dri": 62,
          "def": 61,
          "phy": 57
        },
        "look": {
          "hair": "short",
          "hairColor": "#2A1C12",
          "accessory": "none"
        }
      }
    ],
    "coach": {
      "name": "Coach Aska",
      "tiktok": "andi.aska336",
      "note": "3-5-2 · \"rancangan utama: kuasai & tingkatkan lini tengah\""
    },
    "assistantCoach": {
      "name": "Adelard",
      "note": "Jakarta · fleksibel: penguasaan bola, serangan balik cepat, gegenpressing · serang 3-4-3/3-5-2, bertahan 5-4-1/5-3-2"
    }
  },
  {
    "id": "dinamo-cimol",
    "name": "Dinamo Cimol",
    "shortName": "DCM",
    "emoji": "🍡",
    "formation": "4-3-3",
    "tagline": "Umpan Pendek Kenyal",
    "playstyle": "Tiki-taka mini, main pendek-pendek kenyal kayak cimol.",
    "stadium": "Alun-Alun Gerobak (dikelilingi gerobak jajanan)",
    "colors": {
      "primary": "#FF8A2A",
      "secondary": "#D9661A",
      "accent": "#FFFFFF",
      "gk": "#1E9C55",
      "pattern": "hoops"
    },
    "record": "Belum bertemu Garuda",
    "players": [
      {
        "id": "dcm-1",
        "name": "Daffa T.",
        "pos": "GK",
        "number": "3",
        "role": "starter",
        "ciri": "Kiper",
        "value": 12,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 49,
          "sho": 36,
          "pas": 56,
          "dri": 50,
          "def": 75,
          "phy": 74
        },
        "look": {
          "hair": "short",
          "hairColor": "#4A3020",
          "skin": "#8A5A34",
          "accessory": "gloves"
        }
      },
      {
        "id": "dcm-2",
        "name": "Azzam",
        "pos": "RB",
        "number": "6",
        "role": "starter",
        "ciri": "Bek kanan",
        "value": 12,
        "ovr": 75,
        "trend": "+1",
        "stats": {
          "pac": 70,
          "sho": 41,
          "pas": 63,
          "dri": 60,
          "def": 80,
          "phy": 76
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#2A1C12",
          "skin": "#E7B68E",
          "accessory": "none"
        }
      },
      {
        "id": "dcm-3",
        "name": "Dylan",
        "pos": "CB",
        "number": "4",
        "role": "starter",
        "ciri": "Bek tengah",
        "value": 14,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 75,
          "sho": 47,
          "pas": 64,
          "dri": 62,
          "def": 85,
          "phy": 82
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#2A1C12",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "tiktok": "dylanfaitrrohim"
      },
      {
        "id": "dcm-4",
        "name": "Athallah",
        "pos": "CB",
        "number": "11",
        "role": "starter",
        "ciri": "Ngaku \"OVR 89\" (katanya)",
        "value": 23,
        "ovr": 79,
        "trend": "+2",
        "stats": {
          "pac": 74,
          "sho": 47,
          "pas": 66,
          "dri": 62,
          "def": 79,
          "phy": 84
        },
        "look": {
          "hair": "curly",
          "hairColor": "#1B1A1F",
          "skin": "#C98B5E",
          "accessory": "none"
        },
        "featured": true,
        "tiktok": "athallah.1181"
      },
      {
        "id": "dcm-5",
        "name": "Roberto Gian",
        "pos": "LB",
        "number": "2",
        "role": "starter",
        "ciri": "Bek kiri",
        "value": 12,
        "ovr": 75,
        "trend": "+1",
        "stats": {
          "pac": 75,
          "sho": 42,
          "pas": 63,
          "dri": 55,
          "def": 79,
          "phy": 75
        },
        "look": {
          "hair": "curly",
          "hairColor": "#6E4424",
          "skin": "#8A5A34",
          "accessory": "none"
        }
      },
      {
        "id": "dcm-6",
        "name": "Cello",
        "pos": "CAM",
        "number": "10",
        "role": "starter",
        "ciri": "Gelandang serang",
        "value": 30,
        "ovr": 82,
        "trend": "+4",
        "stats": {
          "pac": 73,
          "sho": 74,
          "pas": 91,
          "dri": 80,
          "def": 68,
          "phy": 71
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#1B1A1F",
          "skin": "#E7B68E",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "dcm-7",
        "name": "Gerarrd",
        "pos": "CM",
        "number": "14",
        "role": "starter",
        "ciri": "Gelandang kanan",
        "value": 14,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 69,
          "sho": 63,
          "pas": 76,
          "dri": 76,
          "def": 63,
          "phy": 74
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#C9A227",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "dcm-8",
        "name": "Abdi",
        "pos": "CM",
        "number": "67",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 14,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 74,
          "sho": 67,
          "pas": 78,
          "dri": 77,
          "def": 61,
          "phy": 70
        },
        "look": {
          "hair": "fade",
          "hairColor": "#C9A227",
          "skin": "#C98B5E",
          "accessory": "none"
        },
        "tiktok": "i.love.youuu907"
      },
      {
        "id": "dcm-9",
        "name": "Dzakir",
        "pos": "LW",
        "number": "5",
        "role": "starter",
        "ciri": "Sayap kiri",
        "value": 14,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 86,
          "sho": 82,
          "pas": 71,
          "dri": 80,
          "def": 42,
          "phy": 70
        },
        "look": {
          "hair": "curly",
          "hairColor": "#C9A227",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "dcm-10",
        "name": "Yoga",
        "pos": "ST",
        "number": "9",
        "role": "starter",
        "ciri": "Striker",
        "value": 20,
        "ovr": 79,
        "trend": "+2",
        "stats": {
          "pac": 85,
          "sho": 87,
          "pas": 67,
          "dri": 83,
          "def": 42,
          "phy": 69
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#C9A227",
          "skin": "#C98B5E",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "dcm-11",
        "name": "San Maoelana",
        "pos": "RW",
        "number": "99",
        "role": "starter",
        "ciri": "2 gol di 2 laga (vs Ojol & Macan) · Kaki kiri, inverted winger",
        "value": 40,
        "ovr": 85,
        "trend": "+12",
        "stats": {
          "pac": 93,
          "sho": 92,
          "pas": 70,
          "dri": 90,
          "def": 40,
          "phy": 77
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#4A3020",
          "skin": "#6E4424",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "dcm-12",
        "name": "Tian",
        "pos": "GK",
        "number": "1",
        "role": "sub",
        "ciri": "Kiper cadangan",
        "value": 8,
        "ovr": 71,
        "trend": "+1",
        "stats": {
          "pac": 49,
          "sho": 33,
          "pas": 53,
          "dri": 45,
          "def": 71,
          "phy": 67
        },
        "look": {
          "hair": "short",
          "hairColor": "#C9A227",
          "skin": "#D9A272",
          "accessory": "gloves"
        }
      },
      {
        "id": "dcm-13",
        "name": "Gian",
        "pos": "LW",
        "number": "8",
        "role": "sub",
        "ciri": "Sayap kiri",
        "value": 11,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 83,
          "sho": 74,
          "pas": 65,
          "dri": 76,
          "def": 39,
          "phy": 68
        },
        "look": {
          "hair": "curly",
          "hairColor": "#4A3020",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "tiktok": "davitgiann88"
      },
      {
        "id": "dcm-14",
        "name": "Lucky",
        "pos": "GK",
        "number": "13",
        "role": "sub",
        "ciri": "Kiper cadangan",
        "value": 7,
        "ovr": 70,
        "trend": "+1",
        "stats": {
          "pac": 40,
          "sho": 33,
          "pas": 51,
          "dri": 43,
          "def": 74,
          "phy": 74
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#120F22",
          "skin": "#F7C99C",
          "accessory": "gloves"
        }
      },
      {
        "id": "gar-21",
        "name": "Arka",
        "pos": "RW",
        "number": "12",
        "role": "sub",
        "ciri": "Gol debut vs Macan (2-2) · Rekrutan dari Garuda Eleven FC (Rp 4 Jt) · Pelapis sayap",
        "value": 11,
        "ovr": 73,
        "trend": "+7",
        "stats": {
          "pac": 79,
          "sho": 78,
          "pas": 58,
          "dri": 78,
          "def": 34,
          "phy": 61
        },
        "look": {
          "hair": "fade",
          "hairColor": "#3B2A1E",
          "skin": "#E7B68E",
          "accessory": "none"
        },
        "newSigning": true
      },
      {
        "id": "dm-1",
        "name": "Parijal",
        "pos": "ST",
        "number": "19",
        "role": "sub",
        "ciri": "Striker, minta jadi penyerang utama · rekrutan baru via DM",
        "value": 9,
        "ovr": 72,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 80,
          "sho": 83,
          "pas": 64,
          "dri": 74,
          "def": 40,
          "phy": 74
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#1E1B1A",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "tiktok": "pajiral"
      },
      {
        "id": "dm-7",
        "name": "Skye Paz",
        "pos": "CAM",
        "number": "18",
        "role": "sub",
        "ciri": "Playmaker, spesialis bola mati, dribel lengket · rekrutan baru via DM",
        "value": 11,
        "ovr": 75,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 64,
          "sho": 59,
          "pas": 68,
          "dri": 74,
          "def": 35,
          "phy": 49
        },
        "look": {
          "hair": "middlepart",
          "hairColor": "#E8C25A",
          "skin": "#FBE3CF",
          "accessory": "none"
        },
        "tiktok": "muhammadskye88",
        "rumorText": "Hampir deal dengan Elang Gang Sempit"
      }
    ],
    "coach": {
      "name": "Coach Kenzo Sekulic",
      "tiktok": "barudakbandung6660",
      "note": "4-3-3 · \"tiki-taka rapat + serangan balik cepat\""
    }
  },
  {
    "id": "persatuan-ojol",
    "name": "Persatuan Ojol",
    "shortName": "OJL",
    "emoji": "🛵",
    "formation": "4-4-2",
    "tagline": "Antar Jemput Kilat",
    "playstyle": "Serangan balik secepat order masuk.",
    "stadium": "Pangkalan Hijau (bekas pangkalan ojek)",
    "colors": {
      "primary": "#2ECC71",
      "secondary": "#1E9C55",
      "accent": "#1E1A33",
      "gk": "#FF8A2A",
      "pattern": "jacket"
    },
    "record": "Belum bertemu Garuda",
    "players": [
      {
        "id": "ojl-1",
        "name": "Fariel",
        "pos": "GK",
        "number": "1",
        "role": "starter",
        "ciri": "Tinggi 197 cm, \"tembok\"",
        "value": 19,
        "ovr": 81,
        "trend": "+8",
        "stats": {
          "pac": 56,
          "sho": 40,
          "pas": 60,
          "dri": 53,
          "def": 84,
          "phy": 81
        },
        "look": {
          "hair": "messy",
          "hairColor": "#4A3020",
          "skin": "#E7B68E",
          "accessory": "gloves"
        },
        "featured": true,
        "tiktok": "rilzzsad"
      },
      {
        "id": "ojl-2",
        "name": "Arda",
        "pos": "RB",
        "number": "15",
        "role": "starter",
        "ciri": "Bek kanan",
        "value": 4,
        "ovr": 72,
        "trend": "+1",
        "stats": {
          "pac": 72,
          "sho": 43,
          "pas": 57,
          "dri": 58,
          "def": 74,
          "phy": 75
        },
        "look": {
          "hair": "messy",
          "hairColor": "#3B2A1E",
          "skin": "#6E4424",
          "accessory": "none"
        },
        "tiktok": "16balqis"
      },
      {
        "id": "ojl-3",
        "name": "Fauzan",
        "pos": "CB",
        "number": "4",
        "role": "starter",
        "ciri": "Bek tengah",
        "value": 5,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 72,
          "sho": 38,
          "pas": 58,
          "dri": 52,
          "def": 82,
          "phy": 78
        },
        "look": {
          "hair": "fade",
          "hairColor": "#4A3020",
          "skin": "#D9A272",
          "accessory": "none"
        }
      },
      {
        "id": "ojl-4",
        "name": "Aditzz",
        "pos": "CB",
        "number": "5",
        "role": "starter",
        "ciri": "Bek tengah",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 65,
          "sho": 40,
          "pas": 58,
          "dri": 53,
          "def": 80,
          "phy": 74
        },
        "look": {
          "hair": "fade",
          "hairColor": "#C9A227",
          "skin": "#6E4424",
          "accessory": "none"
        },
        "tiktok": "aditz_jipanggilankuu"
      },
      {
        "id": "ojl-5",
        "name": "Ismail",
        "pos": "LB",
        "number": "22",
        "role": "starter",
        "ciri": "Bisa RB/LB",
        "value": 4,
        "ovr": 72,
        "trend": "+1",
        "stats": {
          "pac": 66,
          "sho": 38,
          "pas": 58,
          "dri": 58,
          "def": 72,
          "phy": 74
        },
        "look": {
          "hair": "fade",
          "hairColor": "#2A1C12",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "tiktok": "ismail.agus93"
      },
      {
        "id": "ojl-6",
        "name": "Fatir",
        "pos": "RM",
        "number": "7",
        "role": "starter",
        "ciri": "Sayap kanan",
        "value": 5,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 66,
          "sho": 60,
          "pas": 81,
          "dri": 73,
          "def": 64,
          "phy": 71
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#C9A227",
          "skin": "#D9A272",
          "accessory": "none"
        }
      },
      {
        "id": "ojl-7",
        "name": "Alvarozz",
        "pos": "CM",
        "number": "77",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 5,
        "ovr": 74,
        "trend": "+1",
        "stats": {
          "pac": 71,
          "sho": 63,
          "pas": 77,
          "dri": 74,
          "def": 63,
          "phy": 72
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#120F22",
          "skin": "#B97E50",
          "accessory": "none"
        }
      },
      {
        "id": "ojl-8",
        "name": "Ramdani",
        "pos": "CM",
        "number": "11",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 69,
          "sho": 59,
          "pas": 74,
          "dri": 70,
          "def": 62,
          "phy": 63
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#3B2A1E",
          "skin": "#B97E50",
          "accessory": "none"
        }
      },
      {
        "id": "ojl-9",
        "name": "Alwi",
        "pos": "LM",
        "number": "17",
        "role": "starter",
        "ciri": "Sayap kiri",
        "value": 7,
        "ovr": 75,
        "trend": "+2",
        "stats": {
          "pac": 71,
          "sho": 65,
          "pas": 75,
          "dri": 76,
          "def": 62,
          "phy": 65
        },
        "look": {
          "hair": "messy",
          "hairColor": "#6E4424",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "ojl-10",
        "name": "Yafiq",
        "pos": "ST",
        "number": "8",
        "role": "starter",
        "ciri": "Ngaku \"OVR 89\" (katanya)",
        "value": 18,
        "ovr": 79,
        "trend": "+10",
        "stats": {
          "pac": 83,
          "sho": 85,
          "pas": 70,
          "dri": 81,
          "def": 42,
          "phy": 74
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#C9A227",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "ojl-11",
        "name": "Muzaki",
        "pos": "ST",
        "number": "10",
        "role": "starter",
        "ciri": "Ngaku \"OVR 100, tinggi 200\" (katanya)",
        "value": 8,
        "ovr": 72,
        "trend": "+5",
        "stats": {
          "pac": 72,
          "sho": 73,
          "pas": 59,
          "dri": 69,
          "def": 32,
          "phy": 68
        },
        "look": {
          "hair": "fade",
          "hairColor": "#3B2A1E",
          "skin": "#F7C99C",
          "accessory": "rocket"
        },
        "featured": true,
        "tiktok": "muzakiarkanpscp3"
      },
      {
        "id": "ojl-12",
        "name": "Wahyu",
        "pos": "GK",
        "number": "99",
        "role": "sub",
        "ciri": "Kiper cadangan",
        "value": 2,
        "ovr": 68,
        "trend": "+1",
        "stats": {
          "pac": 38,
          "sho": 30,
          "pas": 56,
          "dri": 43,
          "def": 70,
          "phy": 70
        },
        "look": {
          "hair": "short",
          "hairColor": "#2A1C12",
          "skin": "#E7B68E",
          "accessory": "gloves"
        }
      },
      {
        "id": "ojl-13",
        "name": "Aufar",
        "pos": "CB",
        "number": "2",
        "role": "sub",
        "ciri": "Tendangan jauh",
        "value": 3,
        "ovr": 69,
        "trend": "+1",
        "stats": {
          "pac": 61,
          "sho": 40,
          "pas": 51,
          "dri": 53,
          "def": 74,
          "phy": 72
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#120F22",
          "skin": "#E7B68E",
          "accessory": "none"
        },
        "tiktok": "subur.saja.aufar"
      },
      {
        "id": "ojl-14",
        "name": "Albi",
        "pos": "ST",
        "number": "19",
        "role": "sub",
        "ciri": "Striker",
        "value": 3,
        "ovr": 69,
        "trend": "+1",
        "stats": {
          "pac": 76,
          "sho": 76,
          "pas": 63,
          "dri": 75,
          "def": 28,
          "phy": 64
        },
        "look": {
          "hair": "fade",
          "hairColor": "#1B1A1F",
          "skin": "#C98B5E",
          "accessory": "none"
        }
      },
      {
        "id": "gar-20",
        "name": "Fathan Jr",
        "pos": "ST",
        "number": "20",
        "role": "sub",
        "ciri": "Gol debut vs Banteng (1-3) · Rekrutan dari Garuda Eleven FC (Rp 5 Jt) · Pelapis striker",
        "value": 11,
        "ovr": 73,
        "trend": "+6",
        "stats": {
          "pac": 82,
          "sho": 75,
          "pas": 63,
          "dri": 73,
          "def": 36,
          "phy": 61
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#3B2A1E",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "newSigning": true
      },
      {
        "id": "dm-6",
        "name": "Zicko",
        "pos": "GK",
        "number": "12",
        "role": "sub",
        "ciri": "Kiper refleks, spesialis menepis · rekrutan baru via DM",
        "value": 4,
        "ovr": 71,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 57,
          "sho": 47,
          "pas": 64,
          "dri": 54,
          "def": 78,
          "phy": 75
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#3B2A1E",
          "skin": "#E5B68D",
          "accessory": "gloves"
        },
        "tiktok": "ronaldo_fans790"
      },
      {
        "id": "dm-8",
        "name": "Florian Ikram",
        "pos": "CM",
        "number": "9",
        "role": "sub",
        "ciri": "Gelandang, bisa main CB juga · rekrutan baru via DM",
        "value": 5,
        "ovr": 73,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 63,
          "sho": 57,
          "pas": 67,
          "dri": 59,
          "def": 54,
          "phy": 60
        },
        "look": {
          "hair": "curly",
          "hairColor": "#1E1B1A",
          "accessory": "none"
        }
      }
    ],
    "coach": {
      "name": "Coach Putra",
      "tiktok": "goodwork224",
      "note": "4-4-2 · \"serangan balik cepat, manfaatkan error & jebakan offside · Pemalang\""
    }
  },
  {
    "id": "macan-kandang",
    "name": "Macan Kandang",
    "shortName": "MCK",
    "emoji": "🐯",
    "formation": "5-3-2",
    "tagline": "Raja Kandang",
    "playstyle": "Bertahan rapat lima bek, fisik keras. Hampir nggak pernah kalah di kandang.",
    "stadium": "Benteng Macan (lumpur & tembok bata)",
    "colors": {
      "primary": "#3A3550",
      "secondary": "#24203A",
      "accent": "#FF8A2A",
      "gk": "#1E9C55",
      "pattern": "tiger"
    },
    "record": "Belum bertemu Garuda",
    "players": [
      {
        "id": "mck-1",
        "name": "Nazhuan",
        "pos": "GK",
        "number": "1",
        "role": "starter",
        "ciri": "\"Paket lengkap\"",
        "value": 25,
        "ovr": 80,
        "trend": "+2",
        "stats": {
          "pac": 53,
          "sho": 38,
          "pas": 63,
          "dri": 54,
          "def": 80,
          "phy": 83
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#2A1C12",
          "skin": "#8A5A34",
          "accessory": "gloves"
        },
        "featured": true,
        "tiktok": "n42hu4n_4ja3"
      },
      {
        "id": "mck-2",
        "name": "Kanzul",
        "pos": "CB",
        "number": "5",
        "role": "starter",
        "ciri": "Bek tengah",
        "value": 19,
        "ovr": 78,
        "trend": "+2",
        "stats": {
          "pac": 78,
          "sho": 45,
          "pas": 60,
          "dri": 59,
          "def": 78,
          "phy": 81
        },
        "look": {
          "hair": "curly",
          "hairColor": "#120F22",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "featured": true,
        "tiktok": "khanzul.imani"
      },
      {
        "id": "mck-3",
        "name": "Weil",
        "pos": "CB",
        "number": "2",
        "role": "starter",
        "ciri": "Bek tengah",
        "value": 16,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 70,
          "sho": 46,
          "pas": 64,
          "dri": 58,
          "def": 77,
          "phy": 76
        },
        "look": {
          "hair": "short",
          "hairColor": "#3B2A1E",
          "skin": "#6E4424",
          "accessory": "none"
        },
        "tiktok": "wentull.123"
      },
      {
        "id": "mck-4",
        "name": "Delfin",
        "pos": "CB",
        "number": "3",
        "role": "starter",
        "ciri": "Bek",
        "value": 16,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 69,
          "sho": 41,
          "pas": 60,
          "dri": 57,
          "def": 77,
          "phy": 75
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#2A1C12",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "tiktok": "mhd.delfin0"
      },
      {
        "id": "mck-5",
        "name": "Faldiz",
        "pos": "LWB",
        "number": "14",
        "role": "starter",
        "ciri": "Bek sayap kiri",
        "value": 16,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 71,
          "sho": 41,
          "pas": 65,
          "dri": 59,
          "def": 82,
          "phy": 76
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#4A3020",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "tiktok": "editz.anime92"
      },
      {
        "id": "mck-6",
        "name": "Hasby",
        "pos": "RWB",
        "number": "17",
        "role": "starter",
        "ciri": "\"Tendangan sampai kotak penalti\"",
        "value": 22,
        "ovr": 79,
        "trend": "+2",
        "stats": {
          "pac": 74,
          "sho": 43,
          "pas": 65,
          "dri": 62,
          "def": 83,
          "phy": 85
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#120F22",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "featured": true
      },
      {
        "id": "mck-7",
        "name": "Hakim",
        "pos": "CM",
        "number": "33",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 16,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 73,
          "sho": 63,
          "pas": 82,
          "dri": 73,
          "def": 67,
          "phy": 67
        },
        "look": {
          "hair": "short",
          "hairColor": "#120F22",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "tiktok": ".kimm77"
      },
      {
        "id": "mck-8",
        "name": "Ggediit",
        "pos": "CM",
        "number": "10",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 16,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 76,
          "sho": 65,
          "pas": 83,
          "dri": 80,
          "def": 63,
          "phy": 73
        },
        "look": {
          "hair": "fade",
          "hairColor": "#2A1C12",
          "skin": "#F7C99C",
          "accessory": "none"
        }
      },
      {
        "id": "mck-9",
        "name": "M. Najid",
        "pos": "CM",
        "number": "6",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 16,
        "ovr": 77,
        "trend": "+1",
        "stats": {
          "pac": 72,
          "sho": 64,
          "pas": 77,
          "dri": 79,
          "def": 64,
          "phy": 72
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#4A3020",
          "skin": "#F7C99C",
          "accessory": "none"
        }
      },
      {
        "id": "mck-10",
        "name": "Alex",
        "pos": "ST",
        "number": "7",
        "role": "starter",
        "ciri": "2 gol di 2 laga (vs Real Madura & Cimol) · Tinggi 180, target man",
        "value": 37,
        "ovr": 84,
        "trend": "+11",
        "stats": {
          "pac": 85,
          "sho": 88,
          "pas": 73,
          "dri": 83,
          "def": 44,
          "phy": 77
        },
        "look": {
          "hair": "messy",
          "hairColor": "#1B1A1F",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "featured": true,
        "tiktok": "bloxzy_game"
      },
      {
        "id": "mck-11",
        "name": "Lonzzy",
        "pos": "ST",
        "number": "13",
        "role": "starter",
        "ciri": "Gol penyama menit 86 vs Cimol (2-2) · \"Posisi terserah\"",
        "value": 20,
        "ovr": 78,
        "trend": "+7",
        "stats": {
          "pac": 80,
          "sho": 85,
          "pas": 68,
          "dri": 75,
          "def": 38,
          "phy": 74
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#120F22",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "tiktok": "lonzzstecu057"
      },
      {
        "id": "mck-12",
        "name": "Akhtar",
        "pos": "GK",
        "number": "12",
        "role": "sub",
        "ciri": "Kiper cadangan",
        "value": 6,
        "ovr": 71,
        "trend": "+1",
        "stats": {
          "pac": 41,
          "sho": 30,
          "pas": 53,
          "dri": 47,
          "def": 75,
          "phy": 69
        },
        "look": {
          "hair": "fade",
          "hairColor": "#120F22",
          "skin": "#C98B5E",
          "accessory": "gloves"
        },
        "tiktok": "izan.x.mewing"
      },
      {
        "id": "mck-13",
        "name": "Wangwang",
        "pos": "CB",
        "number": "4",
        "role": "sub",
        "ciri": "Bek",
        "value": 9,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 68,
          "sho": 40,
          "pas": 62,
          "dri": 51,
          "def": 74,
          "phy": 72
        },
        "look": {
          "hair": "messy",
          "hairColor": "#C9A227",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "tiktok": "n4zzz_6"
      },
      {
        "id": "mck-14",
        "name": "Zikri",
        "pos": "CB",
        "number": "15",
        "role": "sub",
        "ciri": "Bek",
        "value": 9,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 69,
          "sho": 44,
          "pas": 61,
          "dri": 53,
          "def": 77,
          "phy": 78
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#4A3020",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "tiktok": "alfian.zikri34"
      },
      {
        "id": "gar-22",
        "name": "Al-dzikri",
        "pos": "CM",
        "number": "21",
        "role": "sub",
        "ciri": "Pakai nomor 21, sudah follow & kirim video · Rekrutan dari Garuda Eleven FC (Rp 3 Jt) · Pelapis lini tengah",
        "value": 3,
        "ovr": 68,
        "trend": "+1",
        "stats": {
          "pac": 60,
          "sho": 59,
          "pas": 75,
          "dri": 71,
          "def": 57,
          "phy": 58
        },
        "look": {
          "hair": "curly",
          "hairColor": "#3B2A1E",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "newSigning": true
      },
      {
        "id": "dm-2",
        "name": "Fatir Hernandez",
        "pos": "GK",
        "number": "22",
        "role": "sub",
        "ciri": "Kiper jangkung 190 cm · rekrutan baru via DM",
        "value": 9,
        "ovr": 74,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 52,
          "sho": 44,
          "pas": 58,
          "dri": 55,
          "def": 79,
          "phy": 71
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#1E1B1A",
          "skin": "#D9A272",
          "accessory": "gloves"
        },
        "tiktok": "network260611"
      }
    ],
    "coach": {
      "name": "Coach Farid",
      "tiktok": "azkiafarid0",
      "note": "5-3-2 · \"ilmu coach tarkam kampung, haram kalah di Benteng Macan\""
    }
  },
  {
    "id": "real-madura",
    "name": "Real Madura",
    "shortName": "RMD",
    "emoji": "👑",
    "formation": "4-3-3",
    "tagline": "Galacticos Tarkam",
    "playstyle": "Penuh nama legenda: Maldini, Beckenbauer, Cristiano. Iya, beneran itu nama mereka.",
    "stadium": "Santiago Bernamadura (karpet merah)",
    "cashNote": "+Rp 25 Jt sponsor Toko Emas",
    "colors": {
      "primary": "#FFFFFF",
      "secondary": "#C9C4DB",
      "accent": "#E8B64A",
      "gk": "#1E9C55",
      "pattern": "royal"
    },
    "record": "Belum bertemu Garuda",
    "players": [
      {
        "id": "rmd-1",
        "name": "Lionel",
        "pos": "GK",
        "number": "1",
        "role": "starter",
        "ciri": "Clean sheet 10-0 vs Kampret (baru kebobolan 1 di 2 laga) · Kiper",
        "value": 33,
        "ovr": 83,
        "trend": "+9",
        "stats": {
          "pac": 51,
          "sho": 39,
          "pas": 69,
          "dri": 56,
          "def": 84,
          "phy": 87
        },
        "look": {
          "hair": "messy",
          "hairColor": "#C9A227",
          "skin": "#E7B68E",
          "accessory": "gloves"
        },
        "featured": true,
        "tiktok": "lionelbweeee"
      },
      {
        "id": "rmd-2",
        "name": "Aqmar",
        "pos": "RB",
        "number": "5",
        "role": "starter",
        "ciri": "Bek kanan",
        "value": 13,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 68,
          "sho": 46,
          "pas": 62,
          "dri": 60,
          "def": 83,
          "phy": 75
        },
        "look": {
          "hair": "short",
          "hairColor": "#C9A227",
          "skin": "#8A5A34",
          "accessory": "none"
        }
      },
      {
        "id": "rmd-3",
        "name": "Alvon",
        "pos": "CB",
        "number": "9",
        "role": "starter",
        "ciri": "Bek",
        "value": 13,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 70,
          "sho": 42,
          "pas": 66,
          "dri": 57,
          "def": 79,
          "phy": 79
        },
        "look": {
          "hair": "fade",
          "hairColor": "#120F22",
          "skin": "#F7C99C",
          "accessory": "none"
        },
        "tiktok": "halamadrit429"
      },
      {
        "id": "rmd-4",
        "name": "Beckenbauer",
        "pos": "CB",
        "number": "2",
        "role": "starter",
        "ciri": "Namanya saja sudah legenda",
        "value": 32,
        "ovr": 83,
        "trend": "+4",
        "stats": {
          "pac": 80,
          "sho": 51,
          "pas": 72,
          "dri": 63,
          "def": 88,
          "phy": 86
        },
        "look": {
          "hair": "short",
          "hairColor": "#2A1C12",
          "skin": "#B97E50",
          "accessory": "crown"
        },
        "featured": true,
        "tiktok": "novani2658"
      },
      {
        "id": "rmd-5",
        "name": "Maldini",
        "pos": "LB",
        "number": "10",
        "role": "starter",
        "ciri": "\"Playstyle roket\"",
        "value": 32,
        "ovr": 83,
        "trend": "+4",
        "stats": {
          "pac": 79,
          "sho": 53,
          "pas": 72,
          "dri": 69,
          "def": 87,
          "phy": 81
        },
        "look": {
          "hair": "fade",
          "hairColor": "#2A1C12",
          "skin": "#8A5A34",
          "accessory": "rocket"
        },
        "featured": true,
        "tiktok": "maulana.radithya"
      },
      {
        "id": "rmd-6",
        "name": "Rizal",
        "pos": "CAM",
        "number": "6",
        "role": "starter",
        "ciri": "Pengatur serangan",
        "value": 16,
        "ovr": 78,
        "trend": "+2",
        "stats": {
          "pac": 77,
          "sho": 64,
          "pas": 78,
          "dri": 76,
          "def": 65,
          "phy": 76
        },
        "look": {
          "hair": "short",
          "hairColor": "#1B1A1F",
          "skin": "#B97E50",
          "accessory": "none"
        },
        "tiktok": "nozz879"
      },
      {
        "id": "rmd-7",
        "name": "Opay",
        "pos": "CM",
        "number": "8",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 13,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 76,
          "sho": 64,
          "pas": 78,
          "dri": 75,
          "def": 61,
          "phy": 73
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#6E4424",
          "skin": "#6E4424",
          "accessory": "none"
        },
        "tiktok": "romlahaja112"
      },
      {
        "id": "rmd-8",
        "name": "Roy",
        "pos": "CM",
        "number": "14",
        "role": "starter",
        "ciri": "Gelandang",
        "value": 13,
        "ovr": 76,
        "trend": "+1",
        "stats": {
          "pac": 71,
          "sho": 67,
          "pas": 82,
          "dri": 79,
          "def": 67,
          "phy": 71
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#C9A227",
          "skin": "#B97E50",
          "accessory": "none"
        }
      },
      {
        "id": "rmd-9",
        "name": "Ahmad",
        "pos": "LW",
        "number": "29",
        "role": "starter",
        "ciri": "2 gol vs Kampret (10-0) · \"Seimbang\"",
        "value": 26,
        "ovr": 81,
        "trend": "+10",
        "stats": {
          "pac": 90,
          "sho": 86,
          "pas": 73,
          "dri": 86,
          "def": 38,
          "phy": 70
        },
        "look": {
          "hair": "buzz",
          "hairColor": "#C9A227",
          "skin": "#D9A272",
          "accessory": "none"
        },
        "tiktok": "ahmad_ar58"
      },
      {
        "id": "rmd-10",
        "name": "Cristiano Vansz",
        "pos": "ST",
        "number": "7",
        "role": "starter",
        "ciri": "ON FIRE! 5 gol & MOTM vs Kampret (10-0), 6 gol di 2 laga · Striker, tentu saja nomor 7",
        "value": 68,
        "ovr": 89,
        "trend": "+17",
        "stats": {
          "pac": 97,
          "sho": 92,
          "pas": 77,
          "dri": 89,
          "def": 45,
          "phy": 79
        },
        "look": {
          "hair": "messy",
          "hairColor": "#120F22",
          "skin": "#6E4424",
          "accessory": "crown"
        },
        "featured": true
      },
      {
        "id": "rmd-11",
        "name": "Hazim",
        "pos": "RW",
        "number": "25",
        "role": "starter",
        "ciri": "1 gol vs Kampret (10-0) · Sayap kanan",
        "value": 23,
        "ovr": 80,
        "trend": "+7",
        "stats": {
          "pac": 88,
          "sho": 85,
          "pas": 71,
          "dri": 78,
          "def": 41,
          "phy": 68
        },
        "look": {
          "hair": "short",
          "hairColor": "#1B1A1F",
          "skin": "#8A5A34",
          "accessory": "none"
        }
      },
      {
        "id": "rmd-12",
        "name": "Iker Iqbal",
        "pos": "GK",
        "number": "99",
        "role": "sub",
        "ciri": "Kiper cadangan",
        "value": 8,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 51,
          "sho": 33,
          "pas": 60,
          "dri": 50,
          "def": 72,
          "phy": 69
        },
        "look": {
          "hair": "sidepart",
          "hairColor": "#2A1C12",
          "skin": "#D9A272",
          "accessory": "gloves"
        },
        "tiktok": "user738726943"
      },
      {
        "id": "rmd-13",
        "name": "Abdalah",
        "pos": "LW",
        "number": "77",
        "role": "sub",
        "ciri": "Sayap kiri",
        "value": 8,
        "ovr": 73,
        "trend": "+1",
        "stats": {
          "pac": 79,
          "sho": 78,
          "pas": 65,
          "dri": 73,
          "def": 33,
          "phy": 64
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#C9A227",
          "skin": "#8A5A34",
          "accessory": "none"
        },
        "tiktok": "abdalah0735"
      },
      {
        "id": "rmd-14",
        "name": "Alif Jr",
        "pos": "CM",
        "number": "16",
        "role": "sub",
        "ciri": "Gelandang",
        "value": 5,
        "ovr": 70,
        "trend": "+1",
        "stats": {
          "pac": 68,
          "sho": 61,
          "pas": 75,
          "dri": 72,
          "def": 56,
          "phy": 61
        },
        "look": {
          "hair": "fade",
          "hairColor": "#1B1A1F",
          "skin": "#B97E50",
          "accessory": "none"
        }
      },
      {
        "id": "gar-19",
        "name": "Kvaratskelia",
        "pos": "LW",
        "number": "11",
        "role": "sub",
        "ciri": "Gol debut vs Kampret (10-0) · Rekrutan dari Garuda Eleven FC (Rp 6 Jt) · Rebutan nomor 10 sama Shakes",
        "value": 14,
        "ovr": 75,
        "trend": "+8",
        "stats": {
          "pac": 77,
          "sho": 78,
          "pas": 64,
          "dri": 74,
          "def": 32,
          "phy": 67
        },
        "look": {
          "hair": "fade",
          "hairColor": "#4A3020",
          "skin": "#E7B68E",
          "accessory": "none"
        },
        "newSigning": true
      },
      {
        "id": "dm-3",
        "name": "Bie",
        "pos": "RW",
        "number": "17",
        "role": "sub",
        "ciri": "Winger, \"sayap paling gacor sepanjang karier\" · rekrutan baru via DM",
        "value": 11,
        "ovr": 73,
        "trend": "+1",
        "newSigning": true,
        "stats": {
          "pac": 82,
          "sho": 67,
          "pas": 64,
          "dri": 80,
          "def": 40,
          "phy": 63
        },
        "look": {
          "hair": "spiky",
          "hairColor": "#3B2A1E",
          "skin": "#E5B68D",
          "accessory": "none"
        }
      },
      {
        "id": "rmd-15",
        "name": "Hisyam",
        "pos": "CM",
        "number": "67",
        "role": "sub",
        "ciri": "Gol debut vs Kampret (10-0) · Serba bisa (apa aja bisa) · lari kencang dan gocekan manjur",
        "value": 17,
        "ovr": 77,
        "trend": "+8",
        "newSigning": true,
        "stats": {
          "pac": 87,
          "sho": 74,
          "pas": 74,
          "dri": 89,
          "def": 64,
          "phy": 70
        },
        "look": {
          "hair": "fade",
          "hairColor": "#14110F",
          "skin": "#D9A272",
          "accessory": "none"
        }
      },
      {
        "id": "rmd-16",
        "name": "Sanzz",
        "pos": "LW",
        "number": "–",
        "role": "sub",
        "ciri": "Sayap kiri eksplosif · rekrutan baru dari Free Agent (OVR 83)",
        "value": 31,
        "ovr": 83,
        "trend": "+5",
        "newSigning": true,
        "stats": {
          "pac": 90,
          "sho": 81,
          "pas": 79,
          "dri": 88,
          "def": 42,
          "phy": 72
        },
        "look": {
          "hair": "undercut",
          "hairColor": "#1E1B1A",
          "skin": "#E5B68D",
          "accessory": "none"
        },
        "tiktok": ".sanzz08"
      }
    ],
    "coach": {
      "name": "Coach Al Ferguson",
      "tiktok": "power_alzz",
      "note": "4-3-3 · \"operan dari belakang + long pass, pensiunan Persib · Bekasi\""
    }
  }
];

// Uang kas tiap klub (dalam juta Rupiah)
const CLUB_CASH = {
  'garuda-eleven': 21,
  'real-madura': 59,
  'banteng-cisalak': 35,
  'macan-kandang': 29,
  'dinamo-cimol': 24,
  'elang-gang-sempit': 16,
  'persatuan-ojol': 13,
  'kampret-united': 8,
};

// Normalize club players & compute club totals
CLUBS.forEach((club) => {
  club.cash = CLUB_CASH[club.id] ?? 10;
  club.totalValue = club.players.reduce((sum, p) => sum + p.value, 0);
  club.avgOvr = Math.round(
    club.players.reduce((sum, p) => sum + p.ovr, 0) / club.players.length
  );
  club.starters = club.starterOrder
    ? club.starterOrder.map((id) => club.players.find((p) => p.id === id))
    : club.players.filter((p) => p.role === 'starter');
  club.subs = club.players.filter((p) => p.role === 'sub');
});

// Played matches of Liga Tarkam Nusantara. The standings are computed from this list.
const MATCHES = [
  {
    round: 1,
    home: 'garuda-eleven',
    away: 'banteng-cisalak',
    hs: 4,
    as: 3,
    venue: 'Sayap Garuda Emas',
    goals: {
      home: [
        { player: 'Fizz', min: "19'", assist: 'Yoel' },
        { player: 'Fizz', min: "38'", assist: 'Yan Jr' },
        { player: 'Fizz', min: "67'", assist: 'Keenan Jr' },
        { player: 'Rega', min: "88'", assist: 'Daeng' },
      ],
      away: [
        { player: 'Cecep', min: "12'", assist: 'Ade' },
        { player: 'Ade', min: "29'", assist: 'Cecep' },
        { player: 'Cecep', min: "42'", assist: 'Iwan' },
      ],
    },
    note: 'Babak 1 Garuda tertinggal 2-3, comeback di babak 2. Fizz hattrick, Rega gol menit 88.',
  },
  {
    round: 1,
    home: 'kampret-united',
    away: 'elang-gang-sempit',
    hs: 0,
    as: 2,
    venue: 'Goa Kalong',
    goals: {
      home: [],
      away: [
        { player: 'Bariq', min: "34'", assist: 'Seno' },
        { player: 'Syamil', min: "79'", assist: 'Ryan' },
      ],
    },
    note: 'Elang menang di kandang lawan. Seno atur tempo di gelapnya Goa Kalong, Bariq cetak gol pertama, Syamil kunci kemenangan lewat serangan balik.',
  },
  {
    round: 1,
    home: 'persatuan-ojol',
    away: 'dinamo-cimol',
    hs: 3,
    as: 2,
    venue: 'Pangkalan Hijau',
    goals: {
      home: [
        { player: 'Yafiq', min: "14'", assist: 'Muzaki' },
        { player: 'Yafiq', min: "52'", assist: 'Fatir' },
        { player: 'Muzaki', min: "68'", assist: 'Yafiq' },
      ],
      away: [
        { player: 'San Maoelana', min: "37'", assist: 'Cello' },
        { player: 'Cello', min: "76'", assist: 'Dzakir' },
      ],
    },
    note: 'Serangan balik secepat order masuk: Yafiq 2 gol, Muzaki 1. Cimol sempat balas lewat San dan Cello, tapi kiper Fariel (197 cm) tutup peluang terakhir.',
  },
  {
    round: 1,
    home: 'macan-kandang',
    away: 'real-madura',
    hs: 1,
    as: 1,
    venue: 'Benteng Macan',
    goals: {
      home: [
        { player: 'Alex', min: "71'", assist: 'Lonzzy' },
      ],
      away: [
        { player: 'Cristiano Vansz', min: "23'", assist: 'Hazim' },
      ],
    },
    note: 'Cristiano Vansz buka skor, tapi lumpur Benteng Macan bikin Real Madura kehabisan napas. Alex menyamakan. Macan belum pernah kalah di kandang.',
  },
  {
    round: 2,
    home: 'elang-gang-sempit',
    away: 'garuda-eleven',
    hs: 3,
    as: 3,
    venue: 'Arena Gang Buntu',
    goals: {
      home: [
        { player: 'Bariq', min: "61'", assist: 'Syamil' },
        { player: 'Seno', min: "70'", assist: 'Ryan' },
        { player: 'Raka', min: "87'", assist: 'Abkar' },
      ],
      away: [
        { player: 'Yan Jr', min: "12'", assist: 'Yoel' },
        { player: 'Adrian', min: "30'", assist: 'Yan Jr' },
        { player: 'Daeng', min: "82'", assist: 'Keenan Jr' },
      ],
    },
    note: 'Garuda unggul 2-0 (Yan Jr MOTM babak 1). Fizz cedera dilanggar Jiyad, Elang balik 2-2. Daeng sundul 3-2, Raka (mantan Garuda) samakan 3-3. Seri pertama Garuda.',
  },
  {
    round: 2,
    home: 'real-madura',
    away: 'kampret-united',
    hs: 10,
    as: 0,
    venue: 'Santiago Bernamadura',
    goals: {
      home: [
        { player: 'Cristiano Vansz', min: "6'", assist: 'Ahmad' },
        { player: 'Cristiano Vansz', min: "18'", assist: 'Rizal' },
        { player: 'Ahmad', min: "24'", assist: 'Cristiano Vansz' },
        { player: 'Cristiano Vansz', min: "31'", assist: 'Hazim' },
        { player: 'Hazim', min: "41'", assist: 'Opay' },
        { player: 'Cristiano Vansz', min: "54'", assist: 'Ahmad' },
        { player: 'Ahmad', min: "63'", assist: 'Rizal' },
        { player: 'Kvaratskelia', min: "72'", assist: 'Roy' },
        { player: 'Cristiano Vansz', min: "77'", assist: 'Kvaratskelia' },
        { player: 'Hisyam', min: "85'", assist: 'Aqmar' },
      ],
      away: [],
    },
    note: 'Real Madura mengamuk 10-0 di Santiago Bernamadura! Cristiano Vansz (Man of the Match) borong 5 gol, Ahmad 2, Hazim 1, plus gol debut Kvaratskelia dan Hisyam (#67).',
  },
  {
    round: 2,
    home: 'banteng-cisalak',
    away: 'persatuan-ojol',
    hs: 3,
    as: 1,
    venue: 'Kandang Sapi Cisalak',
    goals: {
      home: [
        { player: 'Cecep', min: "16'", assist: 'Nana' },
        { player: 'Cecep', min: "64'", assist: 'Ade' },
        { player: 'Acil', min: "81'", assist: 'Cecep' },
      ],
      away: [
        { player: 'Fathan Jr', min: "44'", assist: 'Alwi' },
      ],
    },
    note: 'Juara bertahan bangkit di rumput tinggi Kandang Sapi Cisalak! Cecep cetak 2 gol dan Acil kunci kemenangan 3-1. Ojol sempat membalas lewat gol debut Fathan Jr.',
  },
  {
    round: 2,
    home: 'dinamo-cimol',
    away: 'macan-kandang',
    hs: 2,
    as: 2,
    venue: 'Alun-Alun Gerobak',
    goals: {
      home: [
        { player: 'San Maoelana', min: "21'", assist: 'Cello' },
        { player: 'Arka', min: "74'", assist: 'Gerarrd' },
      ],
      away: [
        { player: 'Alex', min: "39'", assist: 'Hakim' },
        { player: 'Lonzzy', min: "86'", assist: 'Hasby' },
      ],
    },
    note: 'Tiki-taka mini Cimol unggul dua kali lewat San Maoelana dan gol debut Arka, tapi Macan Kandang bangkit lewat Alex dan sundulan telat Lonzzy di menit 86.',
  },
];

// Log Bursa Transfer resmi Liga Tarkam Nusantara (terbaru di atas)
const TRANSFERS = [
  { playerId: 'egs-18', from: 'free-agent', to: 'elang-gang-sempit', fee: 0, period: 'Pekan 2', type: 'free', note: 'Promosi dari Free Agent (@ikoooo212) · gelandang pengatur tempo asal Samarinda gabung Elang' },
  { playerId: 'rmd-16', from: 'free-agent', to: 'real-madura', fee: 0, period: 'Pekan 2', type: 'free', note: 'Promosi dari Free Agent (@.sanzz08) · sayap kiri OVR 83 merapat ke Santiago Bernamadura' },
  { playerId: 'rmd-15', from: 'free-agent', to: 'real-madura', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan serba bisa #67 · langsung cetak gol debut vs Kampret (10-0)' },
  { playerId: 'gar-19', from: 'garuda-eleven', to: 'real-madura', fee: 6, period: 'Pekan 2', type: 'club', note: 'Paket jual 7 cadangan Garuda (kas lampu sorot) · gol debut vs Kampret' },
  { playerId: 'gar-17', from: 'garuda-eleven', to: 'elang-gang-sempit', fee: 6, period: 'Pekan 2', type: 'club', note: 'Cover CB · paket jual 7 cadangan Garuda' },
  { playerId: 'gar-20', from: 'garuda-eleven', to: 'persatuan-ojol', fee: 5, period: 'Pekan 2', type: 'club', note: 'Pelapis striker · langsung cetak gol debut vs Banteng' },
  { playerId: 'gar-21', from: 'garuda-eleven', to: 'dinamo-cimol', fee: 4, period: 'Pekan 2', type: 'club', note: 'Pelapis sayap · langsung cetak gol debut vs Macan Kandang' },
  { playerId: 'gar-23', from: 'garuda-eleven', to: 'kampret-united', fee: 4, period: 'Pekan 2', type: 'club', note: 'Kiper cadangan · paket jual 7 cadangan Garuda' },
  { playerId: 'gar-24', from: 'garuda-eleven', to: 'banteng-cisalak', fee: 3, period: 'Pekan 2', type: 'club', note: 'Kiper cadangan · paket jual 7 cadangan Garuda' },
  { playerId: 'gar-22', from: 'garuda-eleven', to: 'macan-kandang', fee: 3, period: 'Pekan 2', type: 'club', note: 'Pelapis lini tengah · paket jual 7 cadangan Garuda' },
  { playerId: 'dm-3', from: 'free-agent', to: 'real-madura', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · sayap kanan lincah' },
  { playerId: 'dm-7', from: 'free-agent', to: 'dinamo-cimol', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · playmaker spesialis bola mati' },
  { playerId: 'dm-1', from: 'free-agent', to: 'dinamo-cimol', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · striker pelapis' },
  { playerId: 'dm-5', from: 'free-agent', to: 'banteng-cisalak', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · bek kanan tambahan' },
  { playerId: 'dm-2', from: 'free-agent', to: 'macan-kandang', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · kiper jangkung 190 cm' },
  { playerId: 'dm-8', from: 'free-agent', to: 'persatuan-ojol', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · gelandang serba bisa CM/CB' },
  { playerId: 'dm-6', from: 'free-agent', to: 'persatuan-ojol', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · kiper refleks cepat' },
  { playerId: 'dm-4', from: 'free-agent', to: 'kampret-united', fee: 0, period: 'Pekan 2', type: 'free', note: 'Rekrutan via DM · RWB dari Jakarta Utara' },
  { playerId: 'gar-26', from: 'free-agent', to: 'garuda-eleven', fee: 0, period: 'Pekan 1', type: 'free', note: 'Rekrutan komentar · langsung MOTM babak 1 vs Elang' },
  { playerId: 'gar-27', from: 'free-agent', to: 'garuda-eleven', fee: 0, period: 'Pekan 1', type: 'free', note: 'Rekrutan komentar · gol keras ke tiang jauh vs Elang' },
  { playerId: 'btc-12', from: 'free-agent', to: 'banteng-cisalak', fee: 0, period: 'Pekan 1', type: 'free', note: 'Minta sendiri di komentar · gol perdana vs Ojol (3-1)' },
  { playerId: 'egs-5', from: 'garuda-eleven', to: 'elang-gang-sempit', fee: 0, period: 'Pra-Musim', type: 'club', note: 'Pembelot dari Garuda · hafal taktik lama & gol 3-3 menit 87' },
];

// Transfer rumours for club players (for fun, fixed per name): stars get chased by another club.
function clubRumor(p, club) {
  if (p.rumorText) return p.rumorText;
  if (p.injury) return 'Cedera, rumor transfer ditunda';
  let h = 0;
  for (const ch of p.name + club.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const others = CLUBS.filter((c) => c.id !== club.id);
  const rival = others[h % others.length].name;
  if (p.value >= 20) return `Diincar ${rival}`;
  if (p.value >= 12) return `Dipantau ${rival}`;
  if (h % 4 === 0) return `Katanya dilirik ${rival}`;
  return `Aman di ${club.name}`;
}
const ALL_PLAYERS = CLUBS.flatMap((club) =>
  club.players.map((p) => ({
    ...p,
    clubId: club.id,
    clubName: club.name,
    clubShort: club.shortName,
    clubEmoji: club.emoji,
    clubColors: club.colors,
    posGroup: posGroup(p.pos),
    rumor: clubRumor(p, club),
  }))
);
