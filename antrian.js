// Antrian pemain: daftar lewat komentar & DM TikTok @garudafc.id, belum masuk klub mana pun di Liga Tarkam Nusantara.
// Dibuat dari komentar 24 jam terakhir + message requests (29 Nov 2026). Nama saja, tanpa akun TikTok.
const FREE_AGENT_CLUB = {id: 'antrian', name: 'Antrian (Belum Ada Klub)', shortName: 'FA', emoji: '🧾', colors: {primary: '#64748B', secondary: '#475569', accent: '#E8B64A', gk: '#1E9C55', pattern: 'hoops'}};
const FREE_AGENTS = [
 {
  "id": "fa-1",
  "name": "Rasya",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Tutup peluang emas musuh dan menekel mus · asal Sebulu · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 43,
   "pas": 63,
   "dri": 54,
   "def": 82,
   "phy": 71
  },
  "asal": "Sebulu",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-2",
  "name": "Arel",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · asal Tulungagung jatim · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 75,
   "pas": 59,
   "dri": 66,
   "def": 42,
   "phy": 71
  },
  "asal": "Tulungagung jatim",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-3",
  "name": "Wisnu",
  "pos": "LW",
  "number": "8",
  "role": "free",
  "ciri": "ROAMING FLANK · asal Medan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 63,
   "pas": 62,
   "dri": 84,
   "def": 36,
   "phy": 62
  },
  "asal": "Medan",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-4",
  "name": "Juna",
  "pos": "GK",
  "number": "12",
  "role": "free",
  "ciri": "Kiper · asal Lembang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 54,
   "sho": 47,
   "pas": 57,
   "dri": 59,
   "def": 77,
   "phy": 70
  },
  "asal": "Lembang",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-5",
  "name": "Faisal",
  "pos": "LW",
  "number": "10",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 68,
   "pas": 73,
   "dri": 78,
   "def": 44,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-6",
  "name": "Firman",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Neymar · asal Pontianak · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 74,
   "pas": 67,
   "dri": 70,
   "def": 42,
   "phy": 70
  },
  "asal": "Pontianak",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-7",
  "name": "Faiz Pais",
  "pos": "GK",
  "number": "99",
  "role": "free",
  "ciri": "Tendangan setara Ederson lompatan setara · asal Jakarta · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 50,
   "sho": 52,
   "pas": 56,
   "dri": 63,
   "def": 75,
   "phy": 76
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-8",
  "name": "Ipang",
  "pos": "RB",
  "number": "6",
  "role": "free",
  "ciri": "Lari cepat · asal Bandung · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 47,
   "pas": 70,
   "dri": 59,
   "def": 73,
   "phy": 62
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-9",
  "name": "Aldouss",
  "pos": "CAM",
  "number": "7",
  "role": "free",
  "ciri": "Dribble Messi · asal Palu · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 62,
   "pas": 78,
   "dri": 79,
   "def": 41,
   "phy": 60
  },
  "asal": "Palu",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-10",
  "name": "Ardan",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Sundulan · asal Cilacap · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 61,
   "pas": 74,
   "dri": 65,
   "def": 55,
   "phy": 68
  },
  "asal": "Cilacap",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-11",
  "name": "Brilliant",
  "pos": "CAM",
  "number": "22",
  "role": "free",
  "ciri": "Tendangan Roberto Carlos · asal Pasuruan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 64,
   "pas": 79,
   "dri": 80,
   "def": 51,
   "phy": 67
  },
  "asal": "Pasuruan",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-12",
  "name": "Okhan",
  "pos": "CM",
  "number": "21",
  "role": "free",
  "ciri": "Fisik kuat · asal Surabaya · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 63,
   "pas": 70,
   "dri": 73,
   "def": 58,
   "phy": 65
  },
  "asal": "Surabaya",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-13",
  "name": "Bekham",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Akselerasi · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 53,
   "pas": 59,
   "dri": 63,
   "def": 73,
   "phy": 82
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-14",
  "name": "Abu",
  "pos": "RB",
  "number": "17",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 54,
   "pas": 69,
   "dri": 71,
   "def": 76,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-15",
  "name": "Rayyan",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 72,
   "pas": 63,
   "dri": 75,
   "def": 41,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-16",
  "name": "Khai",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 61,
   "pas": 75,
   "dri": 66,
   "def": 67,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-17",
  "name": "Razziq",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Rocket · asal Sarawak boleh ikut · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 65,
   "pas": 71,
   "dri": 73,
   "def": 41,
   "phy": 64
  },
  "asal": "Sarawak boleh ikut",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-18",
  "name": "Anom",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 60,
   "pas": 75,
   "dri": 66,
   "def": 57,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-19",
  "name": "Zineqa Ziqan",
  "pos": "CAM",
  "number": "20",
  "role": "free",
  "ciri": "Trickster · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 68,
   "pas": 81,
   "dri": 70,
   "def": 53,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-20",
  "name": "Awfa",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kiri · asal Banyuwangi · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 72,
   "pas": 75,
   "dri": 83,
   "def": 37,
   "phy": 60
  },
  "asal": "Banyuwangi",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-21",
  "name": "El Rama",
  "pos": "CM",
  "number": "67",
  "role": "free",
  "ciri": "Dribel setara Neymar shoot setara Robert · asal Bontang · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 59,
   "pas": 76,
   "dri": 69,
   "def": 62,
   "phy": 65
  },
  "asal": "Bontang",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-22",
  "name": "Ardana",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · asal Semarang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 71,
   "pas": 72,
   "dri": 80,
   "def": 36,
   "phy": 63
  },
  "asal": "Semarang",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-23",
  "name": "Danis",
  "pos": "CB",
  "number": "70",
  "role": "free",
  "ciri": "Tendangan pisang · asal Sukabumi · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 42,
   "pas": 58,
   "dri": 55,
   "def": 82,
   "phy": 81
  },
  "asal": "Sukabumi",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-24",
  "name": "Asdinata",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Dribeel · asal Yogyakarta · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 71,
   "pas": 67,
   "dri": 85,
   "def": 39,
   "phy": 58
  },
  "asal": "Yogyakarta",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-25",
  "name": "Air",
  "pos": "CB",
  "number": "93",
  "role": "free",
  "ciri": "Sliding bersih · asal Wonosobo · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 46,
   "pas": 64,
   "dri": 55,
   "def": 83,
   "phy": 75
  },
  "asal": "Wonosobo",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-26",
  "name": "Aryaaa",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Bisa build up tepisan sekelas Cassilas d · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 40,
   "pas": 64,
   "dri": 62,
   "def": 81,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-27",
  "name": "Fiandra",
  "pos": "LW",
  "number": "14",
  "role": "free",
  "ciri": "Sayap kiri · asal Bengkulu · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 67,
   "pas": 71,
   "dri": 77,
   "def": 36,
   "phy": 68
  },
  "asal": "Bengkulu",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-28",
  "name": "W Khanza",
  "pos": "CM",
  "number": "14",
  "role": "free",
  "ciri": "Gelandang · asal Maross · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 61,
   "pas": 75,
   "dri": 77,
   "def": 65,
   "phy": 72
  },
  "asal": "Maross",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-29",
  "name": "Bayu",
  "pos": "LW",
  "number": "37",
  "role": "free",
  "ciri": "Sayap kiri · asal Bekasi · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 67,
   "pas": 71,
   "dri": 72,
   "def": 44,
   "phy": 60
  },
  "asal": "Bekasi",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-30",
  "name": "Ciwiwi",
  "pos": "ST",
  "number": "45",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 78,
   "pas": 67,
   "dri": 65,
   "def": 45,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-31",
  "name": "Tsaqib",
  "pos": "CDM",
  "number": "–",
  "role": "free",
  "ciri": "Bulet pas physical trikster · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 56,
   "pas": 64,
   "dri": 69,
   "def": 67,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-32",
  "name": "Fadliz",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · asal Pekalongan · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 51,
   "pas": 60,
   "dri": 51,
   "def": 76,
   "phy": 83
  },
  "asal": "Pekalongan",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-33",
  "name": "Adam",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Tembakan keras dan jago dribble · asal Selangor · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 60,
   "pas": 71,
   "dri": 70,
   "def": 64,
   "phy": 64
  },
  "asal": "Selangor",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-34",
  "name": "Ryuji",
  "pos": "RB",
  "number": "27",
  "role": "free",
  "ciri": "Stamina ala prak ji sung · asal Samarinda · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 55,
   "pas": 63,
   "dri": 64,
   "def": 71,
   "phy": 69
  },
  "asal": "Samarinda",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-35",
  "name": "Zaki",
  "pos": "LB",
  "number": "49",
  "role": "free",
  "ciri": "Bek kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 54,
   "pas": 69,
   "dri": 70,
   "def": 66,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-36",
  "name": "Satria",
  "pos": "ST",
  "number": "23",
  "role": "free",
  "ciri": "Plesing · asal Jakarta · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 79,
   "pas": 55,
   "dri": 68,
   "def": 43,
   "phy": 69
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-37",
  "name": "Alfath",
  "pos": "GK",
  "number": "23",
  "role": "free",
  "ciri": "Kaki boleh lewat bola jangan · asal Kota Bekasi · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 53,
   "sho": 53,
   "pas": 68,
   "dri": 58,
   "def": 78,
   "phy": 70
  },
  "asal": "Kota Bekasi",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-38",
  "name": "Joko",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 51,
   "pas": 58,
   "dri": 53,
   "def": 78,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-39",
  "name": "Dava",
  "pos": "CM",
  "number": "1",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 66,
   "pas": 77,
   "dri": 74,
   "def": 57,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-40",
  "name": "Malik",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 75,
   "pas": 68,
   "dri": 70,
   "def": 40,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-41",
  "name": "Kenzie",
  "pos": "CM",
  "number": "16",
  "role": "free",
  "ciri": "Rocket · asal Sumatra barat : padang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 56,
   "pas": 79,
   "dri": 76,
   "def": 55,
   "phy": 60
  },
  "asal": "Sumatra barat : padang",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-42",
  "name": "Arkan",
  "pos": "CAM",
  "number": "–",
  "role": "free",
  "ciri": "Lari kencang/power shoot/ driblee sangat · asal Palembang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 64,
   "pas": 75,
   "dri": 71,
   "def": 50,
   "phy": 67
  },
  "asal": "Palembang",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-43",
  "name": "Rafa Jr",
  "pos": "LW",
  "number": "27",
  "role": "free",
  "ciri": "Plesing · asal Batang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 70,
   "pas": 69,
   "dri": 74,
   "def": 45,
   "phy": 65
  },
  "asal": "Batang",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-44",
  "name": "Zarr",
  "pos": "CM",
  "number": "99",
  "role": "free",
  "ciri": "Gelandang · asal Madiun · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 56,
   "pas": 70,
   "dri": 77,
   "def": 68,
   "phy": 67
  },
  "asal": "Madiun",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-45",
  "name": "Bayan",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 69,
   "pas": 76,
   "dri": 75,
   "def": 58,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-46",
  "name": "Rafka Jr",
  "pos": "RB",
  "number": "99",
  "role": "free",
  "ciri": "Umpan akurat · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 48,
   "pas": 70,
   "dri": 59,
   "def": 70,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-47",
  "name": "Thiago",
  "pos": "RW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 62,
   "pas": 68,
   "dri": 80,
   "def": 38,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-48",
  "name": "Mang",
  "pos": "CM",
  "number": "76",
  "role": "free",
  "ciri": "Intercept buat halang umpan terobosan · asal Malinau · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 59,
   "pas": 73,
   "dri": 67,
   "def": 67,
   "phy": 67
  },
  "asal": "Malinau",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-49",
  "name": "Ozil",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 46,
   "pas": 57,
   "dri": 50,
   "def": 76,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-50",
  "name": "Hasan",
  "pos": "CB",
  "number": "17",
  "role": "free",
  "ciri": "Kayak tembok Cina tanpa bisa di bobol · asal Tanjung Pandan · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 51,
   "pas": 63,
   "dri": 57,
   "def": 83,
   "phy": 80
  },
  "asal": "Tanjung Pandan",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-51",
  "name": "M Hannz",
  "pos": "CM",
  "number": "10",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 56,
   "pas": 74,
   "dri": 71,
   "def": 55,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-52",
  "name": "Agus",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "BISA MENEKEL · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 65,
   "pas": 69,
   "dri": 74,
   "def": 35,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-53",
  "name": "Vinno",
  "pos": "CB",
  "number": "11",
  "role": "free",
  "ciri": "Bisa maju dan mundur · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 43,
   "pas": 59,
   "dri": 53,
   "def": 79,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-54",
  "name": "Alfin",
  "pos": "CM",
  "number": "27",
  "role": "free",
  "ciri": "Lemparan arhan tendangan foli zidan · asal Kalimantan · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 65,
   "pas": 75,
   "dri": 77,
   "def": 63,
   "phy": 72
  },
  "asal": "Kalimantan",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-55",
  "name": "Nathan",
  "pos": "CAM",
  "number": "20",
  "role": "free",
  "ciri": "Dribble kaya messi · asal Ponorogo · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 74,
   "pas": 70,
   "dri": 81,
   "def": 51,
   "phy": 65
  },
  "asal": "Ponorogo",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-56",
  "name": "Zidane",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · asal Tasikmalaya · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 51,
   "sho": 49,
   "pas": 68,
   "dri": 53,
   "def": 72,
   "phy": 69
  },
  "asal": "Tasikmalaya",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-57",
  "name": "Abib",
  "pos": "ST",
  "number": "54",
  "role": "free",
  "ciri": "Pac · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 80,
   "pas": 55,
   "dri": 75,
   "def": 34,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-58",
  "name": "Elnino",
  "pos": "LW",
  "number": "99",
  "role": "free",
  "ciri": "Winger eksplosif yang mengandalkan kecep · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 69,
   "pas": 62,
   "dri": 79,
   "def": 46,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-59",
  "name": "Yuna Jr",
  "pos": "CAM",
  "number": "99",
  "role": "free",
  "ciri": "Bertahan seperti tembok umpan membelah p · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 75,
   "pas": 80,
   "dri": 73,
   "def": 49,
   "phy": 57
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-60",
  "name": "Ridwan",
  "pos": "ST",
  "number": "10",
  "role": "free",
  "ciri": "Shot power · asal Surabaya · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 70,
   "pas": 59,
   "dri": 70,
   "def": 37,
   "phy": 66
  },
  "asal": "Surabaya",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-61",
  "name": "Abayy",
  "pos": "ST",
  "number": "23",
  "role": "free",
  "ciri": "Counter attack · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 72,
   "pas": 68,
   "dri": 65,
   "def": 39,
   "phy": 79
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-62",
  "name": "Fadz",
  "pos": "CM",
  "number": "9",
  "role": "free",
  "ciri": "Crosing · asal Cipanas · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 68,
   "pas": 79,
   "dri": 75,
   "def": 66,
   "phy": 60
  },
  "asal": "Cipanas",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-63",
  "name": "James Owen",
  "pos": "CB",
  "number": "2",
  "role": "free",
  "ciri": "Disiplin · asal Medan · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 41,
   "pas": 60,
   "dri": 53,
   "def": 71,
   "phy": 75
  },
  "asal": "Medan",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-64",
  "name": "Atha",
  "pos": "ST",
  "number": "20",
  "role": "free",
  "ciri": "Heading ball · asal Depok · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 77,
   "pas": 68,
   "dri": 77,
   "def": 35,
   "phy": 76
  },
  "asal": "Depok",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-65",
  "name": "Rezky",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Umpan tarik · asal Manado · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 62,
   "pas": 64,
   "dri": 81,
   "def": 48,
   "phy": 61
  },
  "asal": "Manado",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-66",
  "name": "Arul Jr",
  "pos": "CAM",
  "number": "77",
  "role": "free",
  "ciri": "Gelandang serang · asal Cianjur · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 65,
   "pas": 72,
   "dri": 72,
   "def": 53,
   "phy": 55
  },
  "asal": "Cianjur",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-67",
  "name": "Aqeef",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Kekuatan Gaji seikut nya😁 · asal Malaysia · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 62,
   "pas": 80,
   "dri": 71,
   "def": 67,
   "phy": 69
  },
  "asal": "Malaysia",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-68",
  "name": "Rafdhan",
  "pos": "CM",
  "number": "99",
  "role": "free",
  "ciri": "Bisa tendangan bebas sama lari cepat sho · asal Jakarta timur · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 69,
   "pas": 81,
   "dri": 65,
   "def": 62,
   "phy": 64
  },
  "asal": "Jakarta timur",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-69",
  "name": "Lofi",
  "pos": "ST",
  "number": "19",
  "role": "free",
  "ciri": "Tendangan melengkung sama gocekan Neymar · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 82,
   "pas": 62,
   "dri": 76,
   "def": 32,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-70",
  "name": "Ceristian",
  "pos": "ST",
  "number": "10",
  "role": "free",
  "ciri": "Menggocek dan menggocek · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 74,
   "pas": 68,
   "dri": 67,
   "def": 35,
   "phy": 79
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-71",
  "name": "Enzo",
  "pos": "CB",
  "number": "71",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 43,
   "pas": 64,
   "dri": 57,
   "def": 76,
   "phy": 83
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-72",
  "name": "Daffa",
  "pos": "CAM",
  "number": "15",
  "role": "free",
  "ciri": "Mengatur serangan di tengah · asal Bandung · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 63,
   "pas": 76,
   "dri": 73,
   "def": 51,
   "phy": 57
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-73",
  "name": "Iffat",
  "pos": "ST",
  "number": "11",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 78,
   "pas": 58,
   "dri": 76,
   "def": 44,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-74",
  "name": "Azam",
  "pos": "ST",
  "number": "35",
  "role": "free",
  "ciri": "Shooting · asal Batam · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 82,
   "pas": 59,
   "dri": 68,
   "def": 32,
   "phy": 71
  },
  "asal": "Batam",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-75",
  "name": "Neymar",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Umpan silang lari otot berani tekel pls · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 72,
   "pas": 66,
   "dri": 84,
   "def": 37,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-76",
  "name": "Khoirul",
  "pos": "LB",
  "number": "77",
  "role": "free",
  "ciri": "Seperti Dony try pamungkas · asal Boyolali · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 57,
   "pas": 60,
   "dri": 65,
   "def": 70,
   "phy": 71
  },
  "asal": "Boyolali",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-77",
  "name": "Hilmi",
  "pos": "RW",
  "number": "53",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 63,
   "pas": 67,
   "dri": 73,
   "def": 39,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-78",
  "name": "Tulus",
  "pos": "CM",
  "number": "21",
  "role": "free",
  "ciri": "Umpan krosing melengkung dan umpan trobo · asal Bandung · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 67,
   "pas": 79,
   "dri": 64,
   "def": 58,
   "phy": 72
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-79",
  "name": "Ucup",
  "pos": "CM",
  "number": "24",
  "role": "free",
  "ciri": "Mbappe · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 69,
   "pas": 69,
   "dri": 69,
   "def": 58,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-80",
  "name": "Adnan",
  "pos": "CB",
  "number": "15",
  "role": "free",
  "ciri": "Menekan musuh merebut bola dan umpan ke · asal Pekanbaru · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 51,
   "pas": 59,
   "dri": 63,
   "def": 77,
   "phy": 70
  },
  "asal": "Pekanbaru",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-81",
  "name": "Aidil",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper agresif · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 54,
   "sho": 43,
   "pas": 62,
   "dri": 50,
   "def": 81,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-82",
  "name": "Agung",
  "pos": "CDM",
  "number": "6",
  "role": "free",
  "ciri": "Gelandang bertahan · asal Blitar · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 59,
   "pas": 65,
   "dri": 70,
   "def": 74,
   "phy": 77
  },
  "asal": "Blitar",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-83",
  "name": "Anugrah",
  "pos": "GK",
  "number": "99",
  "role": "free",
  "ciri": "Deflector · asal Banyuwangi · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 56,
   "sho": 51,
   "pas": 60,
   "dri": 53,
   "def": 78,
   "phy": 73
  },
  "asal": "Banyuwangi",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-84",
  "name": "Zidd",
  "pos": "CB",
  "number": "39",
  "role": "free",
  "ciri": "Antisipasi · asal Gorontalo · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 46,
   "pas": 66,
   "dri": 60,
   "def": 75,
   "phy": 81
  },
  "asal": "Gorontalo",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-85",
  "name": "Rayhan",
  "pos": "LB",
  "number": "14",
  "role": "free",
  "ciri": "Umpan akurat dan kecepatan · asal Malang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 51,
   "pas": 64,
   "dri": 58,
   "def": 70,
   "phy": 63
  },
  "asal": "Malang",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-86",
  "name": "Rizki",
  "pos": "LB",
  "number": "–",
  "role": "free",
  "ciri": "Bek kiri · asal Banten · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 50,
   "pas": 61,
   "dri": 68,
   "def": 74,
   "phy": 71
  },
  "asal": "Banten",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-87",
  "name": "Abyan",
  "pos": "CM",
  "number": "5",
  "role": "free",
  "ciri": "Tekel bersih · asal Gorontalo · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 56,
   "pas": 75,
   "dri": 67,
   "def": 59,
   "phy": 70
  },
  "asal": "Gorontalo",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-88",
  "name": "Messi",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 54,
   "sho": 44,
   "pas": 62,
   "dri": 51,
   "def": 77,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-89",
  "name": "Vayinz",
  "pos": "RB",
  "number": "8",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 55,
   "pas": 61,
   "dri": 65,
   "def": 67,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-90",
  "name": "Ziyad",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 52,
   "sho": 41,
   "pas": 57,
   "dri": 61,
   "def": 70,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-91",
  "name": "Azwar",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Save keras · asal Pulong Tenom · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 53,
   "sho": 41,
   "pas": 64,
   "dri": 55,
   "def": 76,
   "phy": 71
  },
  "asal": "Pulong Tenom",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-92",
  "name": "Falzz",
  "pos": "LW",
  "number": "42",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 68,
   "pas": 62,
   "dri": 81,
   "def": 43,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-93",
  "name": "Saad",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kiri · asal Kab Purwakarta · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 74,
   "pas": 64,
   "dri": 76,
   "def": 36,
   "phy": 61
  },
  "asal": "Kab Purwakarta",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-94",
  "name": "Faiq Ardika",
  "pos": "GK",
  "number": "3",
  "role": "free",
  "ciri": "Shot stopper · asal Banyuwangi · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 44,
   "pas": 68,
   "dri": 51,
   "def": 80,
   "phy": 65
  },
  "asal": "Banyuwangi",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-95",
  "name": "Nizam",
  "pos": "CM",
  "number": "3",
  "role": "free",
  "ciri": "Pemosisian · asal Bangka Belitung · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 57,
   "pas": 69,
   "dri": 73,
   "def": 60,
   "phy": 70
  },
  "asal": "Bangka Belitung",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-96",
  "name": "Paes",
  "pos": "CM",
  "number": "1",
  "role": "free",
  "ciri": "Kiper cadangan kalo ada kiper yg cidera · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 56,
   "pas": 80,
   "dri": 77,
   "def": 60,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-97",
  "name": "Zidan",
  "pos": "RW",
  "number": "17",
  "role": "free",
  "ciri": "Gocekan ronaldo · asal Surabaya · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 84,
   "sho": 64,
   "pas": 75,
   "dri": 78,
   "def": 35,
   "phy": 55
  },
  "asal": "Surabaya",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-98",
  "name": "Florentino Gilang",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 57,
   "pas": 78,
   "dri": 73,
   "def": 62,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-99",
  "name": "Agis",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Power shot · asal Bandung · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 59,
   "pas": 71,
   "dri": 77,
   "def": 57,
   "phy": 69
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-100",
  "name": "Zaky",
  "pos": "ST",
  "number": "10",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 79,
   "pas": 67,
   "dri": 77,
   "def": 39,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-101",
  "name": "Ashraf",
  "pos": "ST",
  "number": "10",
  "role": "free",
  "ciri": "Tendangan melengkung · asal Aceh · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 75,
   "pas": 68,
   "dri": 70,
   "def": 40,
   "phy": 68
  },
  "asal": "Aceh",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-102",
  "name": "Ucang",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 65,
   "pas": 75,
   "dri": 74,
   "def": 60,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-103",
  "name": "Tito",
  "pos": "LB",
  "number": "23",
  "role": "free",
  "ciri": "Tekel · asal Kendari · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 53,
   "pas": 60,
   "dri": 68,
   "def": 67,
   "phy": 74
  },
  "asal": "Kendari",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-104",
  "name": "Niko",
  "pos": "GK",
  "number": "16",
  "role": "free",
  "ciri": "Donnarumma + pembelok · asal Bandung · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 53,
   "pas": 67,
   "dri": 60,
   "def": 83,
   "phy": 77
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-105",
  "name": "Fan",
  "pos": "CM",
  "number": "7",
  "role": "free",
  "ciri": "Sprint cepat · asal Sulawesi Selatan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 57,
   "pas": 72,
   "dri": 75,
   "def": 66,
   "phy": 69
  },
  "asal": "Sulawesi Selatan",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-106",
  "name": "Bagas",
  "pos": "RW",
  "number": "17",
  "role": "free",
  "ciri": "Speed · asal Makassar · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 73,
   "pas": 68,
   "dri": 76,
   "def": 37,
   "phy": 57
  },
  "asal": "Makassar",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-107",
  "name": "Shazwan",
  "pos": "CM",
  "number": "19",
  "role": "free",
  "ciri": "Serangan balik yang mematikan · asal Tuban · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 56,
   "pas": 80,
   "dri": 64,
   "def": 61,
   "phy": 71
  },
  "asal": "Tuban",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-108",
  "name": "Buffon",
  "pos": "CM",
  "number": "1",
  "role": "free",
  "ciri": "Buffon stiap tendangan ke tepis lawan ti · asal Tanggerang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 64,
   "pas": 74,
   "dri": 66,
   "def": 63,
   "phy": 71
  },
  "asal": "Tanggerang",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-109",
  "name": "Ibrahim Baim",
  "pos": "CM",
  "number": "25",
  "role": "free",
  "ciri": "Tendangan Roberto karlos · asal kabupaten Lamongan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 65,
   "pas": 71,
   "dri": 76,
   "def": 64,
   "phy": 68
  },
  "asal": "kabupaten Lamongan",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-110",
  "name": "Fanzy",
  "pos": "LW",
  "number": "82",
  "role": "free",
  "ciri": "Shooting · asal Kendari · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 70,
   "pas": 69,
   "dri": 74,
   "def": 47,
   "phy": 68
  },
  "asal": "Kendari",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-111",
  "name": "Zyrex",
  "pos": "CDM",
  "number": "26",
  "role": "free",
  "ciri": "Playmaker/ jangkar · asal Gresik · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 55,
   "pas": 76,
   "dri": 64,
   "def": 78,
   "phy": 74
  },
  "asal": "Gresik",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-112",
  "name": "Ishaq",
  "pos": "CM",
  "number": "10",
  "role": "free",
  "ciri": "Buffon buang badan teplek cepat · asal JL Tambaksari · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 66,
   "pas": 78,
   "dri": 73,
   "def": 67,
   "phy": 68
  },
  "asal": "JL Tambaksari",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-113",
  "name": "Ibas",
  "pos": "CM",
  "number": "20",
  "role": "free",
  "ciri": "Cortuis kiper reflek · asal Lamongan · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 68,
   "pas": 71,
   "dri": 64,
   "def": 61,
   "phy": 65
  },
  "asal": "Lamongan",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-114",
  "name": "Ripaldi",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Tembakan klinis · asal kabupaten Badung barat · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 63,
   "pas": 62,
   "dri": 79,
   "def": 45,
   "phy": 59
  },
  "asal": "kabupaten Badung barat",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-115",
  "name": "Altan",
  "pos": "GK",
  "number": "9",
  "role": "free",
  "ciri": "Kiper · asal Jawa Tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 51,
   "sho": 42,
   "pas": 62,
   "dri": 54,
   "def": 82,
   "phy": 66
  },
  "asal": "Jawa Tengah",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-116",
  "name": "Raffa P",
  "pos": "ST",
  "number": "9",
  "role": "free",
  "ciri": "False 9 · asal Sidoarjo · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 73,
   "pas": 62,
   "dri": 73,
   "def": 41,
   "phy": 67
  },
  "asal": "Sidoarjo",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-117",
  "name": "Dyas",
  "pos": "LWB",
  "number": "18",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 46,
   "pas": 75,
   "dri": 70,
   "def": 73,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-118",
  "name": "Kazz",
  "pos": "ST",
  "number": "17",
  "role": "free",
  "ciri": "Dribble ala ala Neymar dan tendangan rok · asal Jakarta · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 81,
   "pas": 67,
   "dri": 72,
   "def": 41,
   "phy": 71
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-119",
  "name": "Santoxs",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Tendangan keras · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 70,
   "pas": 60,
   "dri": 65,
   "def": 33,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-120",
  "name": "Riski",
  "pos": "LW",
  "number": "7",
  "role": "free",
  "ciri": "Sayap kiri · asal Pekanbaru · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 74,
   "pas": 74,
   "dri": 84,
   "def": 42,
   "phy": 66
  },
  "asal": "Pekanbaru",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-121",
  "name": "Khaa Jr",
  "pos": "ST",
  "number": "99",
  "role": "free",
  "ciri": "Dribling · asal Pekanbaru · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 70,
   "pas": 67,
   "dri": 64,
   "def": 39,
   "phy": 71
  },
  "asal": "Pekanbaru",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-122",
  "name": "Sadim",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · asal Pontianak · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 57,
   "sho": 53,
   "pas": 59,
   "dri": 58,
   "def": 83,
   "phy": 67
  },
  "asal": "Pontianak",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-123",
  "name": "Naufal",
  "pos": "CAM",
  "number": "7",
  "role": "free",
  "ciri": "Dribble Neymar · asal Kendari · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 68,
   "pas": 72,
   "dri": 73,
   "def": 51,
   "phy": 55
  },
  "asal": "Kendari",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-124",
  "name": "Putra",
  "pos": "LW",
  "number": "7",
  "role": "free",
  "ciri": "Rapid dan Finiser · asal Manado · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 63,
   "pas": 66,
   "dri": 75,
   "def": 47,
   "phy": 64
  },
  "asal": "Manado",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-125",
  "name": "Abqori",
  "pos": "LWB",
  "number": "48",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 46,
   "pas": 70,
   "dri": 71,
   "def": 68,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-126",
  "name": "Tegar",
  "pos": "LW",
  "number": "28",
  "role": "free",
  "ciri": "Sayap kiri · asal Pemalang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 62,
   "pas": 72,
   "dri": 72,
   "def": 37,
   "phy": 60
  },
  "asal": "Pemalang",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-127",
  "name": "Jams Eliano",
  "pos": "RB",
  "number": "2",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 46,
   "pas": 65,
   "dri": 63,
   "def": 74,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-128",
  "name": "Dika",
  "pos": "CM",
  "number": "1",
  "role": "free",
  "ciri": "Casilas · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 61,
   "pas": 72,
   "dri": 77,
   "def": 68,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-129",
  "name": "Daffa",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 53,
   "sho": 42,
   "pas": 62,
   "dri": 61,
   "def": 71,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-130",
  "name": "Eka",
  "pos": "CM",
  "number": "6",
  "role": "free",
  "ciri": "Puyol tendangan bebas · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 69,
   "pas": 71,
   "dri": 71,
   "def": 66,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-131",
  "name": "Zhafran",
  "pos": "RW",
  "number": "28",
  "role": "free",
  "ciri": "Sayap kanan · asal Bone · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 62,
   "pas": 73,
   "dri": 84,
   "def": 35,
   "phy": 66
  },
  "asal": "Bone",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-132",
  "name": "Farhan",
  "pos": "ST",
  "number": "25",
  "role": "free",
  "ciri": "Lari cepat · asal Bandung · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 82,
   "pas": 62,
   "dri": 77,
   "def": 39,
   "phy": 73
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-133",
  "name": "Marvel",
  "pos": "GK",
  "number": "11",
  "role": "free",
  "ciri": "Jago nepis bola · asal Jember · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 41,
   "pas": 62,
   "dri": 59,
   "def": 78,
   "phy": 70
  },
  "asal": "Jember",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-134",
  "name": "AlRASYID",
  "pos": "CM",
  "number": "1",
  "role": "free",
  "ciri": "Bisa ngegol gawang lawan · asal Pekalongan · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 69,
   "pas": 71,
   "dri": 76,
   "def": 60,
   "phy": 67
  },
  "asal": "Pekalongan",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-135",
  "name": "Harvey",
  "pos": "CM",
  "number": "18",
  "role": "free",
  "ciri": "Pasing akurat dribel Hazard · asal TORAJA Utara · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 59,
   "pas": 68,
   "dri": 73,
   "def": 57,
   "phy": 70
  },
  "asal": "TORAJA Utara",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-136",
  "name": "Afif",
  "pos": "CB",
  "number": "23",
  "role": "free",
  "ciri": "Build · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 53,
   "pas": 66,
   "dri": 63,
   "def": 75,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-137",
  "name": "Raven",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Ganas · asal Malaysia · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 50,
   "pas": 57,
   "dri": 55,
   "def": 73,
   "phy": 74
  },
  "asal": "Malaysia",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-138",
  "name": "Baihaqi",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · asal Malambong · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 42,
   "pas": 64,
   "dri": 55,
   "def": 83,
   "phy": 67
  },
  "asal": "Malambong",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-139",
  "name": "Yaziz Al",
  "pos": "CB",
  "number": "76",
  "role": "free",
  "ciri": "Dribble tendangan ronaldo pisang · asal Bogor · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 53,
   "pas": 59,
   "dri": 55,
   "def": 81,
   "phy": 73
  },
  "asal": "Bogor",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-140",
  "name": "Amaaa",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Dribble olise · asal Cimahi · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 62,
   "pas": 80,
   "dri": 76,
   "def": 67,
   "phy": 72
  },
  "asal": "Cimahi",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-141",
  "name": "Prima Pongantung",
  "pos": "GK",
  "number": "24",
  "role": "free",
  "ciri": "Stoper kiper · asal Manado amurang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 52,
   "sho": 50,
   "pas": 61,
   "dri": 55,
   "def": 79,
   "phy": 72
  },
  "asal": "Manado amurang",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-142",
  "name": "Fazri",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 73,
   "pas": 62,
   "dri": 79,
   "def": 44,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-143",
  "name": "Riswan",
  "pos": "GK",
  "number": "12",
  "role": "free",
  "ciri": "Pojok · asal kabupaten Jawa barat · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 53,
   "pas": 63,
   "dri": 54,
   "def": 75,
   "phy": 65
  },
  "asal": "kabupaten Jawa barat",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-144",
  "name": "Loki",
  "pos": "CM",
  "number": "23",
  "role": "free",
  "ciri": "Dribble Neymar · asal Lubuklinggau · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 58,
   "pas": 69,
   "dri": 66,
   "def": 60,
   "phy": 72
  },
  "asal": "Lubuklinggau",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-145",
  "name": "Rasendriya",
  "pos": "ST",
  "number": "99",
  "role": "free",
  "ciri": "Penyelesaian fenomenal · asal Lamongan · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 76,
   "pas": 65,
   "dri": 72,
   "def": 36,
   "phy": 77
  },
  "asal": "Lamongan",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-146",
  "name": "Aqif",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Fitness expert · asal Malaysia · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 62,
   "pas": 69,
   "dri": 74,
   "def": 62,
   "phy": 66
  },
  "asal": "Malaysia",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-147",
  "name": "Aditya",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "TIKI TAKA · asal Makassar · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 61,
   "pas": 72,
   "dri": 76,
   "def": 56,
   "phy": 65
  },
  "asal": "Makassar",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-148",
  "name": "Fikri",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 72,
   "pas": 75,
   "dri": 73,
   "def": 48,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-149",
  "name": "Abid",
  "pos": "GK",
  "number": "25",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 54,
   "sho": 45,
   "pas": 59,
   "dri": 52,
   "def": 70,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-150",
  "name": "Gentur Jr",
  "pos": "CM",
  "number": "10",
  "role": "free",
  "ciri": "Shooting passing kecepatan · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 61,
   "pas": 68,
   "dri": 75,
   "def": 62,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-151",
  "name": "Partisi",
  "pos": "LW",
  "number": "26",
  "role": "free",
  "ciri": "Tembakan pisang dan super assist · asal Batu Bara · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 65,
   "pas": 69,
   "dri": 80,
   "def": 43,
   "phy": 58
  },
  "asal": "Batu Bara",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-152",
  "name": "Umar",
  "pos": "CAM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang serang · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 64,
   "pas": 81,
   "dri": 80,
   "def": 46,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-153",
  "name": "Aqil",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · asal Banten · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 73,
   "pas": 66,
   "dri": 71,
   "def": 39,
   "phy": 78
  },
  "asal": "Banten",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-154",
  "name": "Abi",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 57,
   "sho": 49,
   "pas": 57,
   "dri": 56,
   "def": 71,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-155",
  "name": "Irwan",
  "pos": "RB",
  "number": "22",
  "role": "free",
  "ciri": "Maju mundur · asal Sumatra Selatan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 58,
   "pas": 73,
   "dri": 64,
   "def": 68,
   "phy": 69
  },
  "asal": "Sumatra Selatan",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-156",
  "name": "Muara",
  "pos": "CB",
  "number": "4",
  "role": "free",
  "ciri": "Body kuat · asal Medan · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 49,
   "pas": 67,
   "dri": 56,
   "def": 79,
   "phy": 80
  },
  "asal": "Medan",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-157",
  "name": "Van De Sar",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 65,
   "pas": 75,
   "dri": 64,
   "def": 59,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-158",
  "name": "Lionel De Ramos",
  "pos": "LW",
  "number": "21",
  "role": "free",
  "ciri": "Gocekan · asal Jakarta · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 70,
   "pas": 73,
   "dri": 81,
   "def": 44,
   "phy": 61
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-159",
  "name": "Mathew",
  "pos": "CM",
  "number": "21",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 68,
   "pas": 78,
   "dri": 71,
   "def": 61,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-160",
  "name": "Herdi",
  "pos": "CB",
  "number": "12",
  "role": "free",
  "ciri": "Lari cepat · asal Barru · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 46,
   "pas": 55,
   "dri": 58,
   "def": 70,
   "phy": 71
  },
  "asal": "Barru",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-161",
  "name": "Fikri",
  "pos": "CM",
  "number": "30",
  "role": "free",
  "ciri": "Umpan akurat dan gocek lincah · asal Cilacap · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 64,
   "pas": 81,
   "dri": 66,
   "def": 64,
   "phy": 61
  },
  "asal": "Cilacap",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-162",
  "name": "Ahza",
  "pos": "CB",
  "number": "2",
  "role": "free",
  "ciri": "Miripin Ramos kadang kadang r9 · asal Bekasi · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 43,
   "pas": 60,
   "dri": 57,
   "def": 73,
   "phy": 76
  },
  "asal": "Bekasi",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-163",
  "name": "Hamka",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 57,
   "sho": 45,
   "pas": 68,
   "dri": 52,
   "def": 80,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-164",
  "name": "Gavyn",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 50,
   "sho": 48,
   "pas": 57,
   "dri": 58,
   "def": 74,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-165",
  "name": "Danz",
  "pos": "LB",
  "number": "–",
  "role": "free",
  "ciri": "Bek kiri · asal Purwokerto · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 48,
   "pas": 72,
   "dri": 58,
   "def": 68,
   "phy": 68
  },
  "asal": "Purwokerto",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-166",
  "name": "Akil Fatur",
  "pos": "RB",
  "number": "2",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 46,
   "pas": 65,
   "dri": 61,
   "def": 64,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-167",
  "name": "Junior Paris",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Dribling lincah umpan silang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 80,
   "pas": 58,
   "dri": 64,
   "def": 32,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-168",
  "name": "Ahsa",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 51,
   "sho": 46,
   "pas": 67,
   "dri": 59,
   "def": 75,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-169",
  "name": "Ardhafa",
  "pos": "CM",
  "number": "9",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 67,
   "pas": 71,
   "dri": 69,
   "def": 60,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-170",
  "name": "Buzz",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 44,
   "pas": 63,
   "dri": 60,
   "def": 79,
   "phy": 81
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-171",
  "name": "EzzI",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kiri · asal Bogor · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 84,
   "sho": 75,
   "pas": 73,
   "dri": 83,
   "def": 36,
   "phy": 63
  },
  "asal": "Bogor",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-172",
  "name": "Raha",
  "pos": "CM",
  "number": "45",
  "role": "free",
  "ciri": "Umpan akurat · asal Riau dumai · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 67,
   "pas": 78,
   "dri": 69,
   "def": 61,
   "phy": 70
  },
  "asal": "Riau dumai",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-173",
  "name": "Ikky",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 40,
   "pas": 68,
   "dri": 50,
   "def": 73,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-174",
  "name": "Athfi",
  "pos": "RW",
  "number": "7",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 71,
   "pas": 67,
   "dri": 77,
   "def": 41,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-175",
  "name": "Vann",
  "pos": "GK",
  "number": "16",
  "role": "free",
  "ciri": "Epik blok · asal Cimahi · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 52,
   "pas": 55,
   "dri": 57,
   "def": 78,
   "phy": 76
  },
  "asal": "Cimahi",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-176",
  "name": "Ata",
  "pos": "GK",
  "number": "25",
  "role": "free",
  "ciri": "Refleks · asal Palembang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 45,
   "pas": 63,
   "dri": 59,
   "def": 80,
   "phy": 78
  },
  "asal": "Palembang",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-177",
  "name": "Ervan",
  "pos": "CDM",
  "number": "23",
  "role": "free",
  "ciri": "Trivela · asal Sukabumi · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 56,
   "pas": 72,
   "dri": 59,
   "def": 66,
   "phy": 74
  },
  "asal": "Sukabumi",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-178",
  "name": "Najib",
  "pos": "GK",
  "number": "99",
  "role": "free",
  "ciri": "Reflek kilat · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 50,
   "sho": 43,
   "pas": 61,
   "dri": 61,
   "def": 76,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-179",
  "name": "Lamine Zinki",
  "pos": "LW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kiri · asal Bangka · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 64,
   "pas": 70,
   "dri": 81,
   "def": 42,
   "phy": 67
  },
  "asal": "Bangka",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-180",
  "name": "Rafardhan",
  "pos": "CAM",
  "number": "8",
  "role": "free",
  "ciri": "Gelandang serang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 62,
   "pas": 77,
   "dri": 72,
   "def": 43,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-181",
  "name": "Arief",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 67,
   "pas": 77,
   "dri": 74,
   "def": 60,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-182",
  "name": "Kian",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 51,
   "pas": 59,
   "dri": 52,
   "def": 71,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-183",
  "name": "Tangguh",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · asal Pintianak · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 50,
   "pas": 56,
   "dri": 60,
   "def": 76,
   "phy": 65
  },
  "asal": "Pintianak",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-184",
  "name": "Aksha",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Tendangan roket · asal Juwana · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 70,
   "pas": 55,
   "dri": 66,
   "def": 37,
   "phy": 75
  },
  "asal": "Juwana",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-185",
  "name": "Karell",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 66,
   "pas": 74,
   "dri": 76,
   "def": 59,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-186",
  "name": "Kala",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 45,
   "pas": 61,
   "dri": 61,
   "def": 81,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-187",
  "name": "Tasbi",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kiri · asal Sulawesi · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 70,
   "pas": 62,
   "dri": 84,
   "def": 45,
   "phy": 57
  },
  "asal": "Sulawesi",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-188",
  "name": "Firaz",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Pawer syut · asal Karawang Jawa Barat · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 73,
   "pas": 56,
   "dri": 70,
   "def": 34,
   "phy": 79
  },
  "asal": "Karawang Jawa Barat",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-189",
  "name": "Izzud Jr",
  "pos": "RW",
  "number": "10",
  "role": "free",
  "ciri": "SPRINT · asal Malang · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 64,
   "pas": 72,
   "dri": 78,
   "def": 41,
   "phy": 60
  },
  "asal": "Malang",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-190",
  "name": "Agam",
  "pos": "CB",
  "number": "19",
  "role": "free",
  "ciri": "Bek tengah · asal Demak · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 51,
   "pas": 67,
   "dri": 59,
   "def": 81,
   "phy": 72
  },
  "asal": "Demak",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-191",
  "name": "Wanneymar",
  "pos": "LW",
  "number": "42",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 67,
   "pas": 66,
   "dri": 78,
   "def": 37,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-192",
  "name": "Ferdinanddx",
  "pos": "CB",
  "number": "5",
  "role": "free",
  "ciri": "GK Reflex · asal Sukabumii · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 49,
   "pas": 57,
   "dri": 50,
   "def": 83,
   "phy": 82
  },
  "asal": "Sukabumii",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-193",
  "name": "Abyan",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 41,
   "pas": 55,
   "dri": 57,
   "def": 78,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-194",
  "name": "Shahrul",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Destroyer · asal Malaysia · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 41,
   "pas": 60,
   "dri": 55,
   "def": 80,
   "phy": 70
  },
  "asal": "Malaysia",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-195",
  "name": "Kenn",
  "pos": "ST",
  "number": "11",
  "role": "free",
  "ciri": "Tendangan roket · asal Kudus Jawa tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 74,
   "pas": 57,
   "dri": 75,
   "def": 36,
   "phy": 71
  },
  "asal": "Kudus Jawa tengah",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-196",
  "name": "Nugi",
  "pos": "LW",
  "number": "7",
  "role": "free",
  "ciri": "Memotong ke arah tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 66,
   "pas": 70,
   "dri": 72,
   "def": 40,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-197",
  "name": "Dzaki",
  "pos": "RW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 62,
   "pas": 71,
   "dri": 76,
   "def": 37,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-198",
  "name": "Alzam",
  "pos": "GK",
  "number": "16",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 51,
   "sho": 40,
   "pas": 57,
   "dri": 53,
   "def": 82,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-199",
  "name": "Hafiz",
  "pos": "RW",
  "number": "37",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 64,
   "pas": 68,
   "dri": 75,
   "def": 46,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-200",
  "name": "Abqary",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Pasing · asal Jakarta · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 67,
   "pas": 81,
   "dri": 68,
   "def": 56,
   "phy": 62
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-201",
  "name": "Athar",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Tinggi dan umpan presisi · asal Banten Rajeg · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 45,
   "pas": 57,
   "dri": 56,
   "def": 77,
   "phy": 75
  },
  "asal": "Banten Rajeg",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-202",
  "name": "Juninho",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 64,
   "pas": 78,
   "dri": 65,
   "def": 55,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-203",
  "name": "Topan",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 45,
   "pas": 55,
   "dri": 60,
   "def": 78,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-204",
  "name": "Lutfan",
  "pos": "GK",
  "number": "99",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 44,
   "pas": 67,
   "dri": 50,
   "def": 77,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-205",
  "name": "Raz",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 40,
   "pas": 61,
   "dri": 56,
   "def": 72,
   "phy": 81
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-206",
  "name": "Alga",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Umpan silang melengkung · asal Gorontalo · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 58,
   "pas": 74,
   "dri": 74,
   "def": 60,
   "phy": 65
  },
  "asal": "Gorontalo",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-207",
  "name": "Sepz",
  "pos": "RW",
  "number": "27",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 64,
   "pas": 68,
   "dri": 85,
   "def": 36,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-208",
  "name": "Baw",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 43,
   "pas": 59,
   "dri": 54,
   "def": 81,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-209",
  "name": "Giorgio",
  "pos": "RB",
  "number": "3",
  "role": "free",
  "ciri": "Fisik level 2 · asal Manado · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 47,
   "pas": 62,
   "dri": 70,
   "def": 65,
   "phy": 65
  },
  "asal": "Manado",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-210",
  "name": "Zany",
  "pos": "CM",
  "number": "28",
  "role": "free",
  "ciri": "Gelandang · asal Bekasi · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 67,
   "pas": 81,
   "dri": 65,
   "def": 66,
   "phy": 61
  },
  "asal": "Bekasi",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-211",
  "name": "Vitra",
  "pos": "CAM",
  "number": "96",
  "role": "free",
  "ciri": "Tendagan melengkung · asal Tidore · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 64,
   "pas": 77,
   "dri": 79,
   "def": 44,
   "phy": 65
  },
  "asal": "Tidore",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-212",
  "name": "Nino",
  "pos": "CM",
  "number": "17",
  "role": "free",
  "ciri": "Main cepat dan tendangan keras main tota · asal Palembang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 57,
   "pas": 80,
   "dri": 74,
   "def": 68,
   "phy": 66
  },
  "asal": "Palembang",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-213",
  "name": "Virza",
  "pos": "ST",
  "number": "28",
  "role": "free",
  "ciri": "Penyerang · asal Samarinda · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 81,
   "pas": 67,
   "dri": 75,
   "def": 44,
   "phy": 72
  },
  "asal": "Samarinda",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-214",
  "name": "M Syauqi",
  "pos": "CAM",
  "number": "10",
  "role": "free",
  "ciri": "Sundulan sama 💪 · asal Kabupaten Lumajang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 65,
   "pas": 70,
   "dri": 76,
   "def": 44,
   "phy": 62
  },
  "asal": "Kabupaten Lumajang",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-215",
  "name": "Fadli",
  "pos": "LW",
  "number": "10",
  "role": "free",
  "ciri": "Gocek lawan dan mencetak gol · asal Mandar · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 75,
   "pas": 72,
   "dri": 74,
   "def": 39,
   "phy": 68
  },
  "asal": "Mandar",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-216",
  "name": "Ridwan",
  "pos": "CM",
  "number": "23",
  "role": "free",
  "ciri": "False 9 · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 65,
   "pas": 69,
   "dri": 65,
   "def": 66,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-217",
  "name": "Radit",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 61,
   "pas": 71,
   "dri": 65,
   "def": 63,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-218",
  "name": "YIdz",
  "pos": "ST",
  "number": "20",
  "role": "free",
  "ciri": "Tendangan melengkung · asal Depok · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 71,
   "pas": 63,
   "dri": 65,
   "def": 32,
   "phy": 78
  },
  "asal": "Depok",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-219",
  "name": "Khairan",
  "pos": "LW",
  "number": "20",
  "role": "free",
  "ciri": "LINCAH · asal Garut · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 75,
   "pas": 69,
   "dri": 83,
   "def": 38,
   "phy": 67
  },
  "asal": "Garut",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-220",
  "name": "Jefa",
  "pos": "LW",
  "number": "9",
  "role": "free",
  "ciri": "Knuckle ball · asal Palangkaraya · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 66,
   "pas": 75,
   "dri": 79,
   "def": 36,
   "phy": 62
  },
  "asal": "Palangkaraya",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-221",
  "name": "LiPp",
  "pos": "CM",
  "number": "22",
  "role": "free",
  "ciri": "Gelandang · asal Sulsel bantaeng · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 57,
   "pas": 71,
   "dri": 66,
   "def": 65,
   "phy": 63
  },
  "asal": "Sulsel bantaeng",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-222",
  "name": "Iker Ngeles",
  "pos": "LW",
  "number": "16",
  "role": "free",
  "ciri": "Crossing · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 68,
   "pas": 72,
   "dri": 83,
   "def": 35,
   "phy": 59
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-223",
  "name": "AlGEZET",
  "pos": "LW",
  "number": "19",
  "role": "free",
  "ciri": "Tendangan keras ke gawang · asal Padang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 84,
   "sho": 70,
   "pas": 72,
   "dri": 80,
   "def": 36,
   "phy": 67
  },
  "asal": "Padang",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-224",
  "name": "Zada",
  "pos": "RB",
  "number": "13",
  "role": "free",
  "ciri": "Shooting · asal Jogja · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 57,
   "pas": 71,
   "dri": 65,
   "def": 76,
   "phy": 75
  },
  "asal": "Jogja",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-225",
  "name": "Fadlan Jr",
  "pos": "GK",
  "number": "21",
  "role": "free",
  "ciri": "Reflek bagus · asal Banten · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 46,
   "pas": 56,
   "dri": 57,
   "def": 76,
   "phy": 78
  },
  "asal": "Banten",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-226",
  "name": "Reno",
  "pos": "GK",
  "number": "21",
  "role": "free",
  "ciri": "Anti boboll · asal Surabaya(Jatim) · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 51,
   "pas": 68,
   "dri": 61,
   "def": 72,
   "phy": 68
  },
  "asal": "Surabaya(Jatim)",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-227",
  "name": "Abizar",
  "pos": "RW",
  "number": "23",
  "role": "free",
  "ciri": "Sayap kanan · asal Kalimantan Selatan · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 66,
   "pas": 72,
   "dri": 84,
   "def": 47,
   "phy": 61
  },
  "asal": "Kalimantan Selatan",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-228",
  "name": "Aditya",
  "pos": "LW",
  "number": "10",
  "role": "free",
  "ciri": "Sayap kiri · asal Makassar · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 70,
   "pas": 70,
   "dri": 78,
   "def": 39,
   "phy": 66
  },
  "asal": "Makassar",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-229",
  "name": "Rulxz",
  "pos": "CAM",
  "number": "21",
  "role": "free",
  "ciri": "Pemburu celah · asal Sumut · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 71,
   "pas": 76,
   "dri": 75,
   "def": 44,
   "phy": 56
  },
  "asal": "Sumut",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-230",
  "name": "Rezky",
  "pos": "CDM",
  "number": "31",
  "role": "free",
  "ciri": "Gelandang bertahan · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 59,
   "pas": 70,
   "dri": 61,
   "def": 73,
   "phy": 81
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-231",
  "name": "Iker Casillas",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "DEFLEKTOR · asal Malaysia · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 41,
   "pas": 64,
   "dri": 62,
   "def": 70,
   "phy": 67
  },
  "asal": "Malaysia",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-232",
  "name": "Apis",
  "pos": "CB",
  "number": "21",
  "role": "free",
  "ciri": "Umpan silang · asal Jawatimur · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 48,
   "pas": 65,
   "dri": 60,
   "def": 78,
   "phy": 78
  },
  "asal": "Jawatimur",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-233",
  "name": "Azel",
  "pos": "CB",
  "number": "5",
  "role": "free",
  "ciri": "Long ball · asal Sidoarjo · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 51,
   "pas": 67,
   "dri": 56,
   "def": 80,
   "phy": 80
  },
  "asal": "Sidoarjo",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-234",
  "name": "Baim",
  "pos": "RB",
  "number": "29",
  "role": "free",
  "ciri": "💪 · asal Jawa Barat · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 52,
   "pas": 67,
   "dri": 61,
   "def": 65,
   "phy": 68
  },
  "asal": "Jawa Barat",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-235",
  "name": "Fajar",
  "pos": "RW",
  "number": "7",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 64,
   "pas": 71,
   "dri": 77,
   "def": 41,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-236",
  "name": "Defa",
  "pos": "CM",
  "number": "20",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 59,
   "pas": 68,
   "dri": 76,
   "def": 56,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-237",
  "name": "Alfatah",
  "pos": "CM",
  "number": "13",
  "role": "free",
  "ciri": "Umpan lambung · asal Garut · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 63,
   "pas": 80,
   "dri": 71,
   "def": 58,
   "phy": 70
  },
  "asal": "Garut",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-238",
  "name": "Aby",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Lincah · asal Sukosewu · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 84,
   "sho": 71,
   "pas": 73,
   "dri": 75,
   "def": 47,
   "phy": 55
  },
  "asal": "Sukosewu",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-239",
  "name": "Cahyo",
  "pos": "CAM",
  "number": "97",
  "role": "free",
  "ciri": "Pelari · asal Jakarta · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 64,
   "pas": 82,
   "dri": 77,
   "def": 52,
   "phy": 65
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-240",
  "name": "Lando",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 73,
   "pas": 74,
   "dri": 77,
   "def": 36,
   "phy": 55
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-241",
  "name": "Lev Kafka",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 54,
   "sho": 40,
   "pas": 64,
   "dri": 63,
   "def": 77,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-242",
  "name": "Daffa",
  "pos": "CM",
  "number": "15",
  "role": "free",
  "ciri": "Lincah · asal Kuningan · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 68,
   "pas": 76,
   "dri": 75,
   "def": 62,
   "phy": 67
  },
  "asal": "Kuningan",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-243",
  "name": "Desta",
  "pos": "CM",
  "number": "47",
  "role": "free",
  "ciri": "Classic · asal Cilacap · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 69,
   "pas": 73,
   "dri": 76,
   "def": 68,
   "phy": 69
  },
  "asal": "Cilacap",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-244",
  "name": "Kykyy",
  "pos": "LW",
  "number": "13",
  "role": "free",
  "ciri": "Dribling · asal Sulawesi Tengah kab buol · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 75,
   "pas": 64,
   "dri": 83,
   "def": 48,
   "phy": 60
  },
  "asal": "Sulawesi Tengah kab buol",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-245",
  "name": "Malik",
  "pos": "LW",
  "number": "77",
  "role": "free",
  "ciri": "Tendangan pisang · asal Bogor · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 74,
   "pas": 74,
   "dri": 72,
   "def": 38,
   "phy": 62
  },
  "asal": "Bogor",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-246",
  "name": "Arsyil",
  "pos": "CM",
  "number": "12",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 65,
   "pas": 77,
   "dri": 75,
   "def": 60,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-247",
  "name": "Reynan",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 81,
   "pas": 61,
   "dri": 77,
   "def": 45,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-248",
  "name": "Fachru",
  "pos": "LW",
  "number": "26",
  "role": "free",
  "ciri": "Akurasi pas · asal Jakarta utara · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 63,
   "pas": 69,
   "dri": 79,
   "def": 38,
   "phy": 64
  },
  "asal": "Jakarta utara",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-249",
  "name": "Iker Wenses",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · asal Palopo · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 55,
   "sho": 49,
   "pas": 68,
   "dri": 63,
   "def": 74,
   "phy": 69
  },
  "asal": "Palopo",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-250",
  "name": "Nugiewww",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · asal Tanggerang Banten · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 57,
   "sho": 51,
   "pas": 60,
   "dri": 50,
   "def": 77,
   "phy": 75
  },
  "asal": "Tanggerang Banten",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-251",
  "name": "adiL",
  "pos": "LW",
  "number": "10",
  "role": "free",
  "ciri": "Tendangan pisang · asal Mojokertoo · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 84,
   "sho": 66,
   "pas": 63,
   "dri": 85,
   "def": 41,
   "phy": 65
  },
  "asal": "Mojokertoo",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-252",
  "name": "Kai",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 80,
   "pas": 56,
   "dri": 66,
   "def": 36,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-253",
  "name": "Arno",
  "pos": "LB",
  "number": "18",
  "role": "free",
  "ciri": "Stamina · asal Indramayu kecamatan terisi · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 54,
   "pas": 71,
   "dri": 61,
   "def": 72,
   "phy": 64
  },
  "asal": "Indramayu kecamatan terisi",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-254",
  "name": "Alfa",
  "pos": "CB",
  "number": "3",
  "role": "free",
  "ciri": "Intersepsi bola/ badan kekar · asal Bogor Jawa Barat · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 48,
   "pas": 55,
   "dri": 51,
   "def": 76,
   "phy": 79
  },
  "asal": "Bogor Jawa Barat",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-255",
  "name": "Za Jr",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 56,
   "sho": 42,
   "pas": 62,
   "dri": 62,
   "def": 82,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-256",
  "name": "Aimar",
  "pos": "ST",
  "number": "9",
  "role": "free",
  "ciri": "Penyerang · asal jakarta Selatan · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 77,
   "pas": 61,
   "dri": 67,
   "def": 45,
   "phy": 66
  },
  "asal": "jakarta Selatan",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-257",
  "name": "Baits",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 47,
   "pas": 58,
   "dri": 51,
   "def": 74,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-258",
  "name": "Reymar",
  "pos": "CM",
  "number": "29",
  "role": "free",
  "ciri": "Umpan silang · asal Aceh · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 58,
   "pas": 73,
   "dri": 77,
   "def": 57,
   "phy": 60
  },
  "asal": "Aceh",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-259",
  "name": "Emperor",
  "pos": "CDM",
  "number": "14",
  "role": "free",
  "ciri": "Gelandang bertahan · asal Jambi · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 51,
   "pas": 69,
   "dri": 65,
   "def": 69,
   "phy": 78
  },
  "asal": "Jambi",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-260",
  "name": "Faisal",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Lompat · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 55,
   "sho": 43,
   "pas": 66,
   "dri": 57,
   "def": 70,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-261",
  "name": "Irfan Jr",
  "pos": "CB",
  "number": "9",
  "role": "free",
  "ciri": "Bek tengah · asal Solo · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 43,
   "pas": 63,
   "dri": 51,
   "def": 81,
   "phy": 79
  },
  "asal": "Solo",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-262",
  "name": "Aripp",
  "pos": "RW",
  "number": "10",
  "role": "free",
  "ciri": "Pencuri celah · asal Gorontalo · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 72,
   "pas": 63,
   "dri": 78,
   "def": 39,
   "phy": 68
  },
  "asal": "Gorontalo",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-263",
  "name": "Fidelis",
  "pos": "CB",
  "number": "5",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 49,
   "pas": 62,
   "dri": 61,
   "def": 71,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-264",
  "name": "Azril",
  "pos": "LW",
  "number": "7",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 63,
   "pas": 64,
   "dri": 83,
   "def": 47,
   "phy": 59
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-265",
  "name": "ysTiyan",
  "pos": "GK",
  "number": "28",
  "role": "free",
  "ciri": "Kiper · asal Kebumen · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 40,
   "pas": 62,
   "dri": 57,
   "def": 75,
   "phy": 71
  },
  "asal": "Kebumen",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-266",
  "name": "Ilham",
  "pos": "ST",
  "number": "6",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 80,
   "pas": 67,
   "dri": 74,
   "def": 38,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-267",
  "name": "Fikri",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 62,
   "pas": 65,
   "dri": 82,
   "def": 35,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-268",
  "name": "Dika",
  "pos": "CAM",
  "number": "12",
  "role": "free",
  "ciri": "Playmaker · asal Jakarta · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 73,
   "pas": 72,
   "dri": 70,
   "def": 47,
   "phy": 60
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-269",
  "name": "Khai",
  "pos": "ST",
  "number": "19",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 79,
   "pas": 62,
   "dri": 74,
   "def": 35,
   "phy": 79
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-270",
  "name": "Ali",
  "pos": "GK",
  "number": "25",
  "role": "free",
  "ciri": "Perisai · asal Sidoarjo · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 53,
   "sho": 45,
   "pas": 59,
   "dri": 62,
   "def": 79,
   "phy": 73
  },
  "asal": "Sidoarjo",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-271",
  "name": "Branzz",
  "pos": "CM",
  "number": "4",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 57,
   "pas": 76,
   "dri": 77,
   "def": 62,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-272",
  "name": "Ziyan",
  "pos": "CM",
  "number": "97",
  "role": "free",
  "ciri": "Memiliki speed kencang dan memiliki stre · asal riau/Sorek 1 · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 65,
   "pas": 71,
   "dri": 64,
   "def": 63,
   "phy": 73
  },
  "asal": "riau/Sorek 1",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-273",
  "name": "Idho",
  "pos": "CM",
  "number": "17",
  "role": "free",
  "ciri": "Gelandang · asal Sukabumi Jawa barat · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 61,
   "pas": 81,
   "dri": 68,
   "def": 66,
   "phy": 62
  },
  "asal": "Sukabumi Jawa barat",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-274",
  "name": "Ahmada",
  "pos": "CDM",
  "number": "17",
  "role": "free",
  "ciri": "Belokir umpan lawan kuat fisik jago sund · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 50,
   "pas": 66,
   "dri": 62,
   "def": 75,
   "phy": 81
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-275",
  "name": "Amir",
  "pos": "CB",
  "number": "3",
  "role": "free",
  "ciri": "Menyundul · asal Kebumen · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 43,
   "pas": 68,
   "dri": 59,
   "def": 72,
   "phy": 78
  },
  "asal": "Kebumen",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-276",
  "name": "Ghifar",
  "pos": "LW",
  "number": "77",
  "role": "free",
  "ciri": "Sayap kiri · asal Jawa Barat · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 64,
   "pas": 64,
   "dri": 85,
   "def": 36,
   "phy": 66
  },
  "asal": "Jawa Barat",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-277",
  "name": "Skye",
  "pos": "CAM",
  "number": "23",
  "role": "free",
  "ciri": "Playmaker · asal Bogor · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 62,
   "pas": 74,
   "dri": 76,
   "def": 49,
   "phy": 60
  },
  "asal": "Bogor",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-278",
  "name": "Danz",
  "pos": "CM",
  "number": "27",
  "role": "free",
  "ciri": "Umpat terobos/umpan krosing · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 57,
   "pas": 70,
   "dri": 77,
   "def": 55,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-279",
  "name": "Nazril",
  "pos": "ST",
  "number": "3",
  "role": "free",
  "ciri": "Tendangan Roket · asal Karawang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 76,
   "pas": 60,
   "dri": 64,
   "def": 32,
   "phy": 71
  },
  "asal": "Karawang",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-280",
  "name": "Emir",
  "pos": "CAM",
  "number": "7",
  "role": "free",
  "ciri": "Gelandang serang · asal Australia · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 68,
   "pas": 83,
   "dri": 76,
   "def": 44,
   "phy": 63
  },
  "asal": "Australia",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-281",
  "name": "Putra",
  "pos": "ST",
  "number": "10",
  "role": "free",
  "ciri": "Penyerang · asal Jakarta · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 74,
   "pas": 66,
   "dri": 66,
   "def": 38,
   "phy": 67
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-282",
  "name": "Fariz",
  "pos": "GK",
  "number": "2",
  "role": "free",
  "ciri": "Kiper · asal Jakarta Timur · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 52,
   "pas": 56,
   "dri": 53,
   "def": 71,
   "phy": 65
  },
  "asal": "Jakarta Timur",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-283",
  "name": "Tommoy",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "𝐁𝐎𝐗 𝐓𝐎 𝐁𝐎𝐗 𝐓𝐄𝐍𝐃𝐀𝐍𝐆𝐀𝐍 𝐌 · asal 𝐒𝐔𝐑𝐀𝐁𝐀𝐘𝐀 · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 59,
   "pas": 74,
   "dri": 71,
   "def": 61,
   "phy": 72
  },
  "asal": "𝐒𝐔𝐑𝐀𝐁𝐀𝐘𝐀",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-284",
  "name": "Ibrah",
  "pos": "GK",
  "number": "22",
  "role": "free",
  "ciri": "Nepis tendangan Ramos · asal Palembang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 49,
   "pas": 64,
   "dri": 52,
   "def": 79,
   "phy": 65
  },
  "asal": "Palembang",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-285",
  "name": "Umay",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Nepis tendangan · asal Lumajang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 53,
   "sho": 45,
   "pas": 56,
   "dri": 51,
   "def": 79,
   "phy": 77
  },
  "asal": "Lumajang",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-286",
  "name": "Michael Zorc",
  "pos": "CAM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang serang · asal Madura · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 75,
   "pas": 72,
   "dri": 83,
   "def": 53,
   "phy": 59
  },
  "asal": "Madura",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-287",
  "name": "Raleon",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · asal Bojonegoro · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 43,
   "pas": 64,
   "dri": 62,
   "def": 82,
   "phy": 79
  },
  "asal": "Bojonegoro",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-288",
  "name": "Hahu",
  "pos": "LB",
  "number": "22",
  "role": "free",
  "ciri": "Bek kiri · asal Pare Pare Sulsel · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 45,
   "pas": 72,
   "dri": 67,
   "def": 76,
   "phy": 66
  },
  "asal": "Pare Pare Sulsel",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-289",
  "name": "Zein",
  "pos": "LW",
  "number": "22",
  "role": "free",
  "ciri": "Sayap kiri · asal Nganjuk · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 64,
   "pas": 72,
   "dri": 85,
   "def": 41,
   "phy": 60
  },
  "asal": "Nganjuk",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-290",
  "name": "Raffa",
  "pos": "LB",
  "number": "5",
  "role": "free",
  "ciri": "Bek kiri · asal Jateng · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 47,
   "pas": 60,
   "dri": 61,
   "def": 70,
   "phy": 62
  },
  "asal": "Jateng",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-291",
  "name": "Reza",
  "pos": "CM",
  "number": "6",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 62,
   "pas": 69,
   "dri": 69,
   "def": 64,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-292",
  "name": "Richardo",
  "pos": "CM",
  "number": "22",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 57,
   "pas": 78,
   "dri": 72,
   "def": 57,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-293",
  "name": "Alam",
  "pos": "CAM",
  "number": "28",
  "role": "free",
  "ciri": "Gelandang serang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 70,
   "pas": 77,
   "dri": 74,
   "def": 53,
   "phy": 57
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-294",
  "name": "Gav",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 56,
   "sho": 45,
   "pas": 59,
   "dri": 55,
   "def": 83,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-295",
  "name": "Zaki",
  "pos": "ST",
  "number": "15",
  "role": "free",
  "ciri": "Penyerang · asal Jakarta · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 76,
   "pas": 55,
   "dri": 71,
   "def": 35,
   "phy": 68
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-296",
  "name": "Kydsi",
  "pos": "CM",
  "number": "88",
  "role": "free",
  "ciri": "Umpan silang on point · asal Jakarta · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 56,
   "pas": 81,
   "dri": 72,
   "def": 60,
   "phy": 65
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-297",
  "name": "Athaya",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 61,
   "pas": 73,
   "dri": 66,
   "def": 60,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-298",
  "name": "Bilal",
  "pos": "CM",
  "number": "99",
  "role": "free",
  "ciri": "Gelandang · asal Ciamis · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 67,
   "pas": 74,
   "dri": 68,
   "def": 59,
   "phy": 61
  },
  "asal": "Ciamis",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-299",
  "name": "Fikar Jr",
  "pos": "CB",
  "number": "4",
  "role": "free",
  "ciri": "Bek tengah · asal Sulawesi · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 53,
   "pas": 64,
   "dri": 56,
   "def": 81,
   "phy": 77
  },
  "asal": "Sulawesi",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-300",
  "name": "Hafis",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 56,
   "pas": 72,
   "dri": 64,
   "def": 61,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-301",
  "name": "Enzo",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 74,
   "pas": 57,
   "dri": 77,
   "def": 37,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-302",
  "name": "Zafran",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 80,
   "pas": 61,
   "dri": 72,
   "def": 40,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-303",
  "name": "Byizzz",
  "pos": "ST",
  "number": "26",
  "role": "free",
  "ciri": "Penyerang · asal Solo · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 70,
   "pas": 61,
   "dri": 69,
   "def": 42,
   "phy": 77
  },
  "asal": "Solo",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-304",
  "name": "Sultan",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 50,
   "sho": 50,
   "pas": 57,
   "dri": 52,
   "def": 71,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-305",
  "name": "Rafael",
  "pos": "CAM",
  "number": "10",
  "role": "free",
  "ciri": "Gelandang serang · asal Kulon Progo · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 62,
   "pas": 81,
   "dri": 80,
   "def": 45,
   "phy": 65
  },
  "asal": "Kulon Progo",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-306",
  "name": "Hisyam",
  "pos": "LW",
  "number": "99",
  "role": "free",
  "ciri": "Double touch · asal Sidoarjo · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 62,
   "pas": 63,
   "dri": 75,
   "def": 43,
   "phy": 58
  },
  "asal": "Sidoarjo",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-307",
  "name": "Gazt",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 49,
   "pas": 68,
   "dri": 59,
   "def": 81,
   "phy": 80
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-308",
  "name": "Arif Jr",
  "pos": "CM",
  "number": "6",
  "role": "free",
  "ciri": "Plessing/tendangan pisang · asal Pemalang · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 59,
   "pas": 71,
   "dri": 72,
   "def": 66,
   "phy": 73
  },
  "asal": "Pemalang",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-309",
  "name": "Kevin",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Tendangan roket · asal Demak · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 60,
   "pas": 70,
   "dri": 66,
   "def": 55,
   "phy": 72
  },
  "asal": "Demak",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-310",
  "name": "Brillian",
  "pos": "CDM",
  "number": "85",
  "role": "free",
  "ciri": "Kemampuan mengontrol tempo · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 52,
   "pas": 67,
   "dri": 63,
   "def": 73,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-311",
  "name": "Akbar",
  "pos": "GK",
  "number": "28",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 47,
   "pas": 66,
   "dri": 58,
   "def": 75,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-312",
  "name": "Kenz",
  "pos": "LB",
  "number": "3",
  "role": "free",
  "ciri": "Tendangn keras · asal Wonosobo · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 45,
   "pas": 67,
   "dri": 65,
   "def": 65,
   "phy": 74
  },
  "asal": "Wonosobo",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-313",
  "name": "Tsafiq",
  "pos": "CM",
  "number": "6",
  "role": "free",
  "ciri": "Gelandang · asal Bogor · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 67,
   "pas": 71,
   "dri": 72,
   "def": 61,
   "phy": 65
  },
  "asal": "Bogor",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-314",
  "name": "Reyzz",
  "pos": "CM",
  "number": "17",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 67,
   "pas": 80,
   "dri": 70,
   "def": 68,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-315",
  "name": "Rheevan Jr",
  "pos": "CB",
  "number": "3",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 52,
   "pas": 64,
   "dri": 54,
   "def": 81,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-316",
  "name": "Falz",
  "pos": "GK",
  "number": "37",
  "role": "free",
  "ciri": "Footwork · asal karawang Jawa Barat · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 51,
   "sho": 51,
   "pas": 68,
   "dri": 51,
   "def": 79,
   "phy": 77
  },
  "asal": "karawang Jawa Barat",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-317",
  "name": "Fathur Jr",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "SPEED · asal Jakarta Timur · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 75,
   "pas": 67,
   "dri": 69,
   "def": 36,
   "phy": 71
  },
  "asal": "Jakarta Timur",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-318",
  "name": "Allan",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Lari cepat · asal Jepara · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 65,
   "pas": 67,
   "dri": 85,
   "def": 46,
   "phy": 56
  },
  "asal": "Jepara",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-319",
  "name": "Tahfidz",
  "pos": "CM",
  "number": "17",
  "role": "free",
  "ciri": "Stamina · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 58,
   "pas": 80,
   "dri": 73,
   "def": 57,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-320",
  "name": "Friza",
  "pos": "RW",
  "number": "7",
  "role": "free",
  "ciri": "Lari kenceng · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 65,
   "pas": 75,
   "dri": 76,
   "def": 48,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-321",
  "name": "Danzz",
  "pos": "RW",
  "number": "27",
  "role": "free",
  "ciri": "Cepat · asal Banjarmasin · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 74,
   "pas": 69,
   "dri": 76,
   "def": 42,
   "phy": 67
  },
  "asal": "Banjarmasin",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-322",
  "name": "Rajab",
  "pos": "RB",
  "number": "5",
  "role": "free",
  "ciri": "Bek kanan · asal Kaltim · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 48,
   "pas": 61,
   "dri": 63,
   "def": 65,
   "phy": 71
  },
  "asal": "Kaltim",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-323",
  "name": "Ashraf",
  "pos": "GK",
  "number": "99",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 54,
   "sho": 52,
   "pas": 68,
   "dri": 59,
   "def": 75,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-324",
  "name": "Abid",
  "pos": "ST",
  "number": "12",
  "role": "free",
  "ciri": "Gocek gocek sama tiki taka · asal Tangerang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 74,
   "pas": 66,
   "dri": 76,
   "def": 42,
   "phy": 77
  },
  "asal": "Tangerang",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-325",
  "name": "Daffa Aditya",
  "pos": "ST",
  "number": "77",
  "role": "free",
  "ciri": "Penyerang · asal Bandung · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 79,
   "pas": 59,
   "dri": 72,
   "def": 44,
   "phy": 73
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-326",
  "name": "Panji",
  "pos": "CB",
  "number": "25",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 44,
   "pas": 64,
   "dri": 51,
   "def": 78,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-327",
  "name": "Yasir",
  "pos": "ST",
  "number": "17",
  "role": "free",
  "ciri": "Kecepatan dan tendang ronaldo · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 78,
   "pas": 68,
   "dri": 71,
   "def": 34,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-328",
  "name": "Madali",
  "pos": "CM",
  "number": "12",
  "role": "free",
  "ciri": "Umpan tajam · asal Sidoarjo · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 65,
   "pas": 72,
   "dri": 73,
   "def": 68,
   "phy": 62
  },
  "asal": "Sidoarjo",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-329",
  "name": "Adul",
  "pos": "ST",
  "number": "4",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 77,
   "pas": 65,
   "dri": 76,
   "def": 32,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-330",
  "name": "Hajjam",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Blok tendang lawan · asal Banywangi · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 50,
   "pas": 55,
   "dri": 55,
   "def": 81,
   "phy": 78
  },
  "asal": "Banywangi",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-331",
  "name": "Hafizh",
  "pos": "CB",
  "number": "4",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 46,
   "pas": 64,
   "dri": 50,
   "def": 78,
   "phy": 80
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-332",
  "name": "Rafan",
  "pos": "LW",
  "number": "27",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 73,
   "pas": 73,
   "dri": 85,
   "def": 48,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-333",
  "name": "Air",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Pelatihan cepat · asal Karanganyar · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 82,
   "pas": 63,
   "dri": 66,
   "def": 34,
   "phy": 72
  },
  "asal": "Karanganyar",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-334",
  "name": "Sabil Jr",
  "pos": "CAM",
  "number": "28",
  "role": "free",
  "ciri": "Gelandang serang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 62,
   "pas": 77,
   "dri": 83,
   "def": 44,
   "phy": 59
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-335",
  "name": "Fardhan",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 68,
   "pas": 76,
   "dri": 69,
   "def": 62,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-336",
  "name": "Farzan",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 67,
   "pas": 78,
   "dri": 64,
   "def": 60,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-337",
  "name": "Makalele",
  "pos": "RW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 71,
   "pas": 66,
   "dri": 85,
   "def": 35,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-338",
  "name": "Alden",
  "pos": "GK",
  "number": "99",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 51,
   "sho": 45,
   "pas": 58,
   "dri": 50,
   "def": 81,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-339",
  "name": "Arsyad",
  "pos": "ST",
  "number": "20",
  "role": "free",
  "ciri": "Sundulan crosing · asal Jakarta Selatan(Jaksel) · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 76,
   "pas": 57,
   "dri": 69,
   "def": 36,
   "phy": 79
  },
  "asal": "Jakarta Selatan(Jaksel)",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-340",
  "name": "Regil",
  "pos": "LB",
  "number": "4",
  "role": "free",
  "ciri": "Bek kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 50,
   "pas": 66,
   "dri": 61,
   "def": 68,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-341",
  "name": "Kenzi",
  "pos": "RW",
  "number": "9",
  "role": "free",
  "ciri": "Gocek² · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 75,
   "pas": 63,
   "dri": 78,
   "def": 39,
   "phy": 55
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-342",
  "name": "Rifky",
  "pos": "LW",
  "number": "9",
  "role": "free",
  "ciri": "Lari gocek umpan silang dh folow · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 67,
   "pas": 71,
   "dri": 72,
   "def": 46,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-343",
  "name": "Jagad",
  "pos": "ST",
  "number": "72",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 75,
   "pas": 65,
   "dri": 66,
   "def": 36,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-344",
  "name": "Rifai",
  "pos": "CM",
  "number": "7",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 60,
   "pas": 78,
   "dri": 74,
   "def": 55,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-345",
  "name": "Azkk Jr",
  "pos": "RW",
  "number": "7",
  "role": "free",
  "ciri": "Stamina kuat · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 70,
   "pas": 75,
   "dri": 79,
   "def": 47,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-346",
  "name": "Alvian",
  "pos": "LW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kiri · asal Kab · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 71,
   "pas": 73,
   "dri": 85,
   "def": 47,
   "phy": 58
  },
  "asal": "Kab",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-347",
  "name": "Zidan",
  "pos": "CB",
  "number": "19",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 40,
   "pas": 65,
   "dri": 59,
   "def": 74,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-348",
  "name": "Ghaly Jr",
  "pos": "CM",
  "number": "34",
  "role": "free",
  "ciri": "Box to box · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 67,
   "pas": 74,
   "dri": 75,
   "def": 66,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-349",
  "name": "Rohman",
  "pos": "LW",
  "number": "6",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 72,
   "pas": 66,
   "dri": 73,
   "def": 39,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-350",
  "name": "Alfarizi",
  "pos": "ST",
  "number": "23",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 75,
   "pas": 64,
   "dri": 77,
   "def": 43,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-351",
  "name": "Adrian",
  "pos": "LW",
  "number": "9",
  "role": "free",
  "ciri": "Sayap kiri · asal Pekanbaru · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 74,
   "pas": 66,
   "dri": 76,
   "def": 44,
   "phy": 61
  },
  "asal": "Pekanbaru",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-352",
  "name": "Reza",
  "pos": "CB",
  "number": "13",
  "role": "free",
  "ciri": "Bek tengah · asal Tegal · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 41,
   "pas": 58,
   "dri": 52,
   "def": 75,
   "phy": 70
  },
  "asal": "Tegal",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-353",
  "name": "Ziaulhaq",
  "pos": "CM",
  "number": "9",
  "role": "free",
  "ciri": "Gelandang · asal Sulawesi · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 68,
   "pas": 74,
   "dri": 70,
   "def": 66,
   "phy": 70
  },
  "asal": "Sulawesi",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-354",
  "name": "Putra",
  "pos": "CAM",
  "number": "8",
  "role": "free",
  "ciri": "UMPAN MEMBELAH LAUTAN · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 74,
   "pas": 74,
   "dri": 76,
   "def": 41,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-355",
  "name": "Sarfaraz",
  "pos": "CM",
  "number": "9",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 66,
   "pas": 78,
   "dri": 64,
   "def": 55,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-356",
  "name": "Avdin",
  "pos": "ST",
  "number": "8",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 77,
   "pas": 64,
   "dri": 65,
   "def": 45,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-357",
  "name": "Sean",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 61,
   "pas": 78,
   "dri": 68,
   "def": 63,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-358",
  "name": "Vandi",
  "pos": "RWB",
  "number": "–",
  "role": "free",
  "ciri": "Kuat · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 47,
   "pas": 63,
   "dri": 71,
   "def": 68,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-359",
  "name": "Jibril",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 74,
   "pas": 71,
   "dri": 75,
   "def": 38,
   "phy": 57
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-360",
  "name": "Ridhwan",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kiri · asal Malaysia · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 66,
   "pas": 62,
   "dri": 75,
   "def": 42,
   "phy": 59
  },
  "asal": "Malaysia",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-361",
  "name": "Neymar",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 68,
   "pas": 73,
   "dri": 73,
   "def": 42,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-362",
  "name": "Zhafran",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · asal Pamekasan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 49,
   "pas": 61,
   "dri": 56,
   "def": 83,
   "phy": 79
  },
  "asal": "Pamekasan",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-363",
  "name": "Rifki",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 67,
   "pas": 69,
   "dri": 74,
   "def": 60,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-364",
  "name": "Arasya",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 74,
   "pas": 59,
   "dri": 73,
   "def": 44,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-365",
  "name": "Amar",
  "pos": "LW",
  "number": "99",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 74,
   "pas": 63,
   "dri": 83,
   "def": 48,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-366",
  "name": "Farisy",
  "pos": "GK",
  "number": "9",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 57,
   "sho": 41,
   "pas": 62,
   "dri": 60,
   "def": 82,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-367",
  "name": "Eyza",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 54,
   "sho": 52,
   "pas": 65,
   "dri": 61,
   "def": 83,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-368",
  "name": "Farhan Jr",
  "pos": "LB",
  "number": "–",
  "role": "free",
  "ciri": "Bek kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 54,
   "pas": 70,
   "dri": 61,
   "def": 65,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-369",
  "name": "Fredi",
  "pos": "RB",
  "number": "22",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 49,
   "pas": 60,
   "dri": 64,
   "def": 67,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-370",
  "name": "Daniel",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · asal Manado · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 65,
   "pas": 68,
   "dri": 76,
   "def": 61,
   "phy": 68
  },
  "asal": "Manado",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-371",
  "name": "Redo",
  "pos": "LW",
  "number": "12",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 68,
   "pas": 75,
   "dri": 85,
   "def": 47,
   "phy": 58
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-372",
  "name": "Ata",
  "pos": "LWB",
  "number": "23",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 56,
   "pas": 73,
   "dri": 64,
   "def": 72,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-373",
  "name": "Syahmib",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · asal Tanjung Enim Freestyle Salto · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 83,
   "pas": 55,
   "dri": 76,
   "def": 41,
   "phy": 72
  },
  "asal": "Tanjung Enim Freestyle Salto",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-374",
  "name": "Daffa",
  "pos": "RWB",
  "number": "9",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 45,
   "pas": 68,
   "dri": 70,
   "def": 65,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-375",
  "name": "Radit",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 53,
   "pas": 58,
   "dri": 58,
   "def": 74,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-376",
  "name": "Nelson",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 82,
   "pas": 58,
   "dri": 72,
   "def": 37,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-377",
  "name": "Fathian",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 75,
   "pas": 68,
   "dri": 76,
   "def": 38,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-378",
  "name": "Alfarabi",
  "pos": "RW",
  "number": "13",
  "role": "free",
  "ciri": "Sayap kanan · asal serang main kaya Toni Kroos · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 70,
   "pas": 74,
   "dri": 78,
   "def": 38,
   "phy": 60
  },
  "asal": "serang main kaya Toni Kroos",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-379",
  "name": "Reyhan",
  "pos": "CAM",
  "number": "44",
  "role": "free",
  "ciri": "Sped level 1 ama rakun level 2 · asal Jepara · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 71,
   "pas": 75,
   "dri": 72,
   "def": 48,
   "phy": 64
  },
  "asal": "Jepara",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-380",
  "name": "Ramdan",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 63,
   "pas": 72,
   "dri": 64,
   "def": 64,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-381",
  "name": "Samsul",
  "pos": "ST",
  "number": "21",
  "role": "free",
  "ciri": "2 · asal Cilacap · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 74,
   "pas": 60,
   "dri": 73,
   "def": 38,
   "phy": 69
  },
  "asal": "Cilacap",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-382",
  "name": "Fahad",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 69,
   "pas": 80,
   "dri": 69,
   "def": 66,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-383",
  "name": "Sergio Lenzzy",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 84,
   "sho": 62,
   "pas": 75,
   "dri": 77,
   "def": 43,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-384",
  "name": "Rasya",
  "pos": "RW",
  "number": "17",
  "role": "free",
  "ciri": "Dribling · asal Kuningan · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 65,
   "pas": 75,
   "dri": 81,
   "def": 40,
   "phy": 60
  },
  "asal": "Kuningan",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-385",
  "name": "Ravi",
  "pos": "RW",
  "number": "15",
  "role": "free",
  "ciri": "Dribel · asal Denpasar · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 65,
   "pas": 62,
   "dri": 77,
   "def": 39,
   "phy": 66
  },
  "asal": "Denpasar",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-386",
  "name": "Matox",
  "pos": "ST",
  "number": "10",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 83,
   "pas": 67,
   "dri": 75,
   "def": 39,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-387",
  "name": "Zicko",
  "pos": "GK",
  "number": "13",
  "role": "free",
  "ciri": "Menepis dan refelx · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 57,
   "sho": 51,
   "pas": 66,
   "dri": 51,
   "def": 75,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-388",
  "name": "Julid",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 40,
   "pas": 68,
   "dri": 62,
   "def": 77,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-389",
  "name": "Yanzz",
  "pos": "CM",
  "number": "97",
  "role": "free",
  "ciri": "Target men dan power shoot · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 69,
   "pas": 70,
   "dri": 75,
   "def": 65,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-390",
  "name": "Khaizan",
  "pos": "ST",
  "number": "9",
  "role": "free",
  "ciri": "Kecepatan kilat · asal Pontianak timur · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 72,
   "pas": 65,
   "dri": 73,
   "def": 38,
   "phy": 76
  },
  "asal": "Pontianak timur",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-391",
  "name": "Ilyas",
  "pos": "RW",
  "number": "11",
  "role": "free",
  "ciri": "Tendangan melengkung · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 69,
   "pas": 69,
   "dri": 79,
   "def": 44,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-392",
  "name": "Luckyy",
  "pos": "CM",
  "number": "89",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 63,
   "pas": 75,
   "dri": 75,
   "def": 66,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-393",
  "name": "Tanzz Jr",
  "pos": "RWB",
  "number": "31",
  "role": "free",
  "ciri": "Umpan ciamik · asal Purwokerto · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 56,
   "pas": 63,
   "dri": 66,
   "def": 68,
   "phy": 66
  },
  "asal": "Purwokerto",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-394",
  "name": "Adli",
  "pos": "RWB",
  "number": "7",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 53,
   "pas": 73,
   "dri": 70,
   "def": 72,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-395",
  "name": "Sava",
  "pos": "RWB",
  "number": "6",
  "role": "free",
  "ciri": "Lwb:pinged pass sama whipped pas · asal Bandar Lampung · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 47,
   "pas": 64,
   "dri": 64,
   "def": 68,
   "phy": 67
  },
  "asal": "Bandar Lampung",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-396",
  "name": "Ramzz",
  "pos": "LW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kiri · asal Jawa barat · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 64,
   "pas": 71,
   "dri": 80,
   "def": 43,
   "phy": 57
  },
  "asal": "Jawa barat",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-397",
  "name": "Danis",
  "pos": "RW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 75,
   "pas": 64,
   "dri": 79,
   "def": 48,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-398",
  "name": "Saka",
  "pos": "CB",
  "number": "3",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 47,
   "pas": 62,
   "dri": 53,
   "def": 79,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-399",
  "name": "Abizar",
  "pos": "CB",
  "number": "13",
  "role": "free",
  "ciri": "Bek tengah · asal Makassar · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 46,
   "pas": 66,
   "dri": 55,
   "def": 71,
   "phy": 82
  },
  "asal": "Makassar",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-400",
  "name": "Husnul",
  "pos": "GK",
  "number": "17",
  "role": "free",
  "ciri": "Kiper · asal Lombok Timur · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 56,
   "sho": 46,
   "pas": 56,
   "dri": 55,
   "def": 79,
   "phy": 74
  },
  "asal": "Lombok Timur",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-401",
  "name": "Bufon",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · asal Jawa Timur · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 43,
   "pas": 65,
   "dri": 62,
   "def": 71,
   "phy": 71
  },
  "asal": "Jawa Timur",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-402",
  "name": "Deniss",
  "pos": "RWB",
  "number": "4",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 51,
   "pas": 67,
   "dri": 63,
   "def": 74,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-403",
  "name": "Arkan",
  "pos": "RW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 84,
   "sho": 63,
   "pas": 70,
   "dri": 75,
   "def": 44,
   "phy": 57
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-404",
  "name": "Narendra",
  "pos": "LWB",
  "number": "12",
  "role": "free",
  "ciri": "Bek sayap kiri · asal Medan · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 58,
   "pas": 64,
   "dri": 71,
   "def": 64,
   "phy": 66
  },
  "asal": "Medan",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-405",
  "name": "Alfin",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 66,
   "pas": 72,
   "dri": 83,
   "def": 37,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-406",
  "name": "Rehan",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 52,
   "pas": 68,
   "dri": 63,
   "def": 79,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-407",
  "name": "Dhoni",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 67,
   "pas": 80,
   "dri": 66,
   "def": 68,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-408",
  "name": "Karvin",
  "pos": "CM",
  "number": "29",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 57,
   "pas": 70,
   "dri": 76,
   "def": 60,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-409",
  "name": "Reno",
  "pos": "LWB",
  "number": "77",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 57,
   "pas": 65,
   "dri": 68,
   "def": 68,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-410",
  "name": "Denny",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Tiki taka/sundulan keras · asal Indramayu · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 66,
   "pas": 80,
   "dri": 66,
   "def": 66,
   "phy": 64
  },
  "asal": "Indramayu",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-411",
  "name": "Rey",
  "pos": "CM",
  "number": "7",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 66,
   "pas": 81,
   "dri": 69,
   "def": 61,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-412",
  "name": "Raska",
  "pos": "LWB",
  "number": "16",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 53,
   "pas": 64,
   "dri": 63,
   "def": 73,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-413",
  "name": "Alfaris",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 60,
   "pas": 81,
   "dri": 77,
   "def": 62,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-414",
  "name": "Nawwaf",
  "pos": "CM",
  "number": "14",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 66,
   "pas": 75,
   "dri": 73,
   "def": 64,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-415",
  "name": "Satya",
  "pos": "CM",
  "number": "8",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 58,
   "pas": 71,
   "dri": 73,
   "def": 61,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-416",
  "name": "Alfarez",
  "pos": "RW",
  "number": "16",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 71,
   "pas": 72,
   "dri": 83,
   "def": 35,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-417",
  "name": "Rais",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 47,
   "pas": 55,
   "dri": 51,
   "def": 83,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-418",
  "name": "Hafidz",
  "pos": "CB",
  "number": "7",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 64,
   "sho": 52,
   "pas": 60,
   "dri": 58,
   "def": 83,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-419",
  "name": "Siradj",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 63,
   "pas": 78,
   "dri": 68,
   "def": 64,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-420",
  "name": "Najib",
  "pos": "RW",
  "number": "7",
  "role": "free",
  "ciri": "Lincah · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 62,
   "pas": 65,
   "dri": 81,
   "def": 40,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-421",
  "name": "Arya",
  "pos": "RWB",
  "number": "–",
  "role": "free",
  "ciri": "Bek sayap kanan · asal Depok · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 58,
   "pas": 66,
   "dri": 67,
   "def": 63,
   "phy": 62
  },
  "asal": "Depok",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-422",
  "name": "Atep",
  "pos": "CB",
  "number": "4",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 46,
   "pas": 61,
   "dri": 60,
   "def": 79,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-423",
  "name": "Rizieq",
  "pos": "GK",
  "number": "27",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 50,
   "pas": 56,
   "dri": 54,
   "def": 78,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-424",
  "name": "Arden",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 63,
   "pas": 71,
   "dri": 70,
   "def": 58,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-425",
  "name": "Julian",
  "pos": "ST",
  "number": "35",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 72,
   "pas": 66,
   "dri": 65,
   "def": 39,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-426",
  "name": "Rizqy",
  "pos": "CM",
  "number": "99",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 66,
   "pas": 72,
   "dri": 68,
   "def": 61,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-427",
  "name": "Drajat",
  "pos": "LWB",
  "number": "12",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 57,
   "pas": 64,
   "dri": 64,
   "def": 71,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-428",
  "name": "Khayya",
  "pos": "RB",
  "number": "3",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 46,
   "pas": 72,
   "dri": 64,
   "def": 73,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-429",
  "name": "Fahri",
  "pos": "RW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 68,
   "pas": 70,
   "dri": 83,
   "def": 38,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-430",
  "name": "Elvano Jr",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 55,
   "sho": 53,
   "pas": 59,
   "dri": 58,
   "def": 74,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-431",
  "name": "Rafael",
  "pos": "GK",
  "number": "5",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 41,
   "pas": 62,
   "dri": 52,
   "def": 75,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-432",
  "name": "Eza",
  "pos": "CM",
  "number": "15",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 64,
   "pas": 68,
   "dri": 70,
   "def": 59,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-433",
  "name": "Tazz",
  "pos": "RW",
  "number": "48",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 64,
   "pas": 67,
   "dri": 73,
   "def": 48,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-434",
  "name": "Kenzie",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Musang dan lari cepat(btw gw pake b indo · asal Jakarta Selatan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 45,
   "pas": 68,
   "dri": 58,
   "def": 72,
   "phy": 81
  },
  "asal": "Jakarta Selatan",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-435",
  "name": "Andra",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 44,
   "pas": 64,
   "dri": 57,
   "def": 79,
   "phy": 80
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-436",
  "name": "Alden",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 66,
   "pas": 80,
   "dri": 72,
   "def": 67,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-437",
  "name": "Ilmi",
  "pos": "CM",
  "number": "44",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 68,
   "pas": 76,
   "dri": 73,
   "def": 61,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-438",
  "name": "Zami",
  "pos": "LW",
  "number": "11",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 71,
   "pas": 73,
   "dri": 81,
   "def": 44,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-439",
  "name": "Bima",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Seimbang · asal Tangerang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 55,
   "sho": 47,
   "pas": 66,
   "dri": 50,
   "def": 73,
   "phy": 66
  },
  "asal": "Tangerang",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-440",
  "name": "Yudha",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Tendangan melengkung · asal Surabaya · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 66,
   "pas": 72,
   "dri": 67,
   "def": 58,
   "phy": 71
  },
  "asal": "Surabaya",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-441",
  "name": "Alby",
  "pos": "LW",
  "number": "7",
  "role": "free",
  "ciri": "ROAMING FLANK · asal Medan · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 66,
   "pas": 71,
   "dri": 77,
   "def": 39,
   "phy": 63
  },
  "asal": "Medan",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-442",
  "name": "Yogusta",
  "pos": "CM",
  "number": "98",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 58,
   "pas": 68,
   "dri": 72,
   "def": 59,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-443",
  "name": "Ibram",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 82,
   "pas": 59,
   "dri": 65,
   "def": 44,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-444",
  "name": "Adrian",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 61,
   "pas": 73,
   "dri": 77,
   "def": 67,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-445",
  "name": "Hamizan",
  "pos": "CM",
  "number": "18",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 61,
   "pas": 69,
   "dri": 65,
   "def": 56,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-446",
  "name": "Adli",
  "pos": "CB",
  "number": "12",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 49,
   "pas": 57,
   "dri": 58,
   "def": 71,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-447",
  "name": "Rafif",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · asal Medan marelan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 63,
   "pas": 70,
   "dri": 66,
   "def": 67,
   "phy": 67
  },
  "asal": "Medan marelan",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-448",
  "name": "Arz",
  "pos": "ST",
  "number": "18",
  "role": "free",
  "ciri": "Lari kencang sama body kuat · asal Bandung Jember · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 70,
   "pas": 57,
   "dri": 75,
   "def": 37,
   "phy": 79
  },
  "asal": "Bandung Jember",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-449",
  "name": "Alvaro",
  "pos": "CM",
  "number": "10",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 63,
   "pas": 80,
   "dri": 70,
   "def": 56,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-450",
  "name": "Zuok",
  "pos": "CAM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang serang · asal Tebingtinggi · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 70,
   "pas": 78,
   "dri": 80,
   "def": 47,
   "phy": 56
  },
  "asal": "Tebingtinggi",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-451",
  "name": "Idann Jr",
  "pos": "ST",
  "number": "77",
  "role": "free",
  "ciri": "Tiki taka · asal Bandung · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 78,
   "pas": 62,
   "dri": 77,
   "def": 45,
   "phy": 71
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-452",
  "name": "Arjuna",
  "pos": "ST",
  "number": "17",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 75,
   "pas": 67,
   "dri": 64,
   "def": 33,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-453",
  "name": "Nizar",
  "pos": "GK",
  "number": "20",
  "role": "free",
  "ciri": "Kiper · asal Karangayar · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 51,
   "sho": 44,
   "pas": 59,
   "dri": 50,
   "def": 73,
   "phy": 65
  },
  "asal": "Karangayar",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-454",
  "name": "Arfan",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 59,
   "pas": 75,
   "dri": 70,
   "def": 65,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-455",
  "name": "Fatih",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 65,
   "pas": 79,
   "dri": 75,
   "def": 60,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-456",
  "name": "Arvan",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 81,
   "pas": 61,
   "dri": 72,
   "def": 39,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-457",
  "name": "Arkha",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 56,
   "sho": 46,
   "pas": 59,
   "dri": 51,
   "def": 80,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-458",
  "name": "M Rafa Mp",
  "pos": "LW",
  "number": "10",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 69,
   "pas": 68,
   "dri": 75,
   "def": 40,
   "phy": 58
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-459",
  "name": "Desnan",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 50,
   "pas": 56,
   "dri": 56,
   "def": 73,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-460",
  "name": "Vaize",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 63,
   "pas": 81,
   "dri": 64,
   "def": 60,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-461",
  "name": "Sultan",
  "pos": "CB",
  "number": "90",
  "role": "free",
  "ciri": "Box to box · asal Tangerang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 40,
   "pas": 65,
   "dri": 59,
   "def": 71,
   "phy": 74
  },
  "asal": "Tangerang",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-462",
  "name": "Ramos",
  "pos": "CB",
  "number": "4",
  "role": "free",
  "ciri": "Bek tengah · asal Bali Tabanan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 46,
   "pas": 55,
   "dri": 59,
   "def": 70,
   "phy": 70
  },
  "asal": "Bali Tabanan",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-463",
  "name": "Zeal",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · asal Bandung · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 62,
   "pas": 77,
   "dri": 75,
   "def": 67,
   "phy": 66
  },
  "asal": "Bandung",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-464",
  "name": "Lusky",
  "pos": "CDM",
  "number": "99",
  "role": "free",
  "ciri": "Box to box · asal Cirebon · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 61,
   "pas": 70,
   "dri": 59,
   "def": 72,
   "phy": 68
  },
  "asal": "Cirebon",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-465",
  "name": "Enong",
  "pos": "CB",
  "number": "11",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 51,
   "pas": 67,
   "dri": 63,
   "def": 75,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-466",
  "name": "Ridho",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Gocek mesin gol dan tendangan trivela · asal Jakarta · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 57,
   "pas": 72,
   "dri": 72,
   "def": 58,
   "phy": 61
  },
  "asal": "Jakarta",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-467",
  "name": "Syafi",
  "pos": "LW",
  "number": "10",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 66,
   "pas": 68,
   "dri": 79,
   "def": 38,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-468",
  "name": "Raffa",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 66,
   "sho": 56,
   "pas": 69,
   "dri": 75,
   "def": 68,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-469",
  "name": "Adzki",
  "pos": "LWB",
  "number": "99",
  "role": "free",
  "ciri": "Bek sayap kiri · asal Ciherang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 46,
   "pas": 70,
   "dri": 70,
   "def": 64,
   "phy": 67
  },
  "asal": "Ciherang",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-470",
  "name": "Fikri",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 49,
   "pas": 61,
   "dri": 62,
   "def": 74,
   "phy": 79
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-471",
  "name": "Priya",
  "pos": "CB",
  "number": "30",
  "role": "free",
  "ciri": "Dribble zig zah · asal Wonosobo dieng · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 41,
   "pas": 64,
   "dri": 62,
   "def": 76,
   "phy": 71
  },
  "asal": "Wonosobo dieng",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-472",
  "name": "Zuna",
  "pos": "RB",
  "number": "3",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 53,
   "pas": 62,
   "dri": 64,
   "def": 64,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-473",
  "name": "Yafi",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 52,
   "pas": 66,
   "dri": 55,
   "def": 83,
   "phy": 79
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-474",
  "name": "Abis",
  "pos": "RB",
  "number": "89",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 51,
   "pas": 64,
   "dri": 61,
   "def": 67,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-475",
  "name": "Alvin",
  "pos": "RB",
  "number": "17",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 52,
   "pas": 68,
   "dri": 58,
   "def": 77,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-476",
  "name": "Arziki",
  "pos": "RWB",
  "number": "22",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 47,
   "pas": 68,
   "dri": 63,
   "def": 62,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-477",
  "name": "Kelvan",
  "pos": "CB",
  "number": "74",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 47,
   "pas": 62,
   "dri": 54,
   "def": 75,
   "phy": 81
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-478",
  "name": "Alvaro",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 79,
   "pas": 57,
   "dri": 70,
   "def": 33,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-479",
  "name": "Dafa",
  "pos": "CB",
  "number": "17",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 45,
   "pas": 66,
   "dri": 63,
   "def": 72,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-480",
  "name": "Romerz",
  "pos": "LWB",
  "number": "22",
  "role": "free",
  "ciri": "Bek sayap kiri yang lincah dan pengumpan · asal Banjarmasin · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 56,
   "pas": 65,
   "dri": 68,
   "def": 71,
   "phy": 70
  },
  "asal": "Banjarmasin",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-481",
  "name": "Sigit",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 80,
   "pas": 56,
   "dri": 70,
   "def": 42,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-482",
  "name": "Samuel",
  "pos": "RWB",
  "number": "17",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 48,
   "pas": 73,
   "dri": 66,
   "def": 73,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-483",
  "name": "Abizar",
  "pos": "LW",
  "number": "15",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 71,
   "pas": 72,
   "dri": 81,
   "def": 41,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-484",
  "name": "Faqih",
  "pos": "GK",
  "number": "5",
  "role": "free",
  "ciri": "Kiper · asal Banjarnegara · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 44,
   "pas": 55,
   "dri": 59,
   "def": 83,
   "phy": 67
  },
  "asal": "Banjarnegara",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-485",
  "name": "FadHiL",
  "pos": "LW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kiri · asal Kalimantan Tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 63,
   "pas": 68,
   "dri": 77,
   "def": 45,
   "phy": 58
  },
  "asal": "Kalimantan Tengah",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-486",
  "name": "Bani",
  "pos": "LWB",
  "number": "–",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 48,
   "pas": 68,
   "dri": 72,
   "def": 62,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-487",
  "name": "Safaraz",
  "pos": "RWB",
  "number": "33",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 58,
   "pas": 73,
   "dri": 72,
   "def": 68,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-488",
  "name": "Gunzz",
  "pos": "CAM",
  "number": "33",
  "role": "free",
  "ciri": "Plesing · asal Cianjur · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 65,
   "pas": 74,
   "dri": 74,
   "def": 43,
   "phy": 60
  },
  "asal": "Cianjur",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-489",
  "name": "Jeri",
  "pos": "RW",
  "number": "9",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 74,
   "pas": 73,
   "dri": 85,
   "def": 37,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-490",
  "name": "Rafiqi",
  "pos": "CAM",
  "number": "8",
  "role": "free",
  "ciri": "Gelandang serang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 71,
   "pas": 83,
   "dri": 82,
   "def": 51,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-491",
  "name": "Vikry M",
  "pos": "RB",
  "number": "57",
  "role": "free",
  "ciri": "Bek kanan · asal Banggai · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 47,
   "pas": 66,
   "dri": 68,
   "def": 76,
   "phy": 64
  },
  "asal": "Banggai",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-492",
  "name": "Kenzi",
  "pos": "CB",
  "number": "16",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 46,
   "pas": 62,
   "dri": 61,
   "def": 82,
   "phy": 81
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-493",
  "name": "Resky",
  "pos": "GK",
  "number": "14",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 46,
   "pas": 60,
   "dri": 61,
   "def": 83,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-494",
  "name": "Zain",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 83,
   "pas": 58,
   "dri": 70,
   "def": 38,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-495",
  "name": "Jemal",
  "pos": "ST",
  "number": "11",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 70,
   "pas": 59,
   "dri": 66,
   "def": 32,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-496",
  "name": "Zuan Jr",
  "pos": "CM",
  "number": "12",
  "role": "free",
  "ciri": "Tendangan rocket · asal Bojonegoro · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 64,
   "pas": 70,
   "dri": 77,
   "def": 64,
   "phy": 64
  },
  "asal": "Bojonegoro",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-497",
  "name": "Sultan",
  "pos": "RW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 68,
   "pas": 73,
   "dri": 79,
   "def": 40,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-498",
  "name": "Angga",
  "pos": "CB",
  "number": "5",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 45,
   "pas": 63,
   "dri": 56,
   "def": 72,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-499",
  "name": "Muji",
  "pos": "GK",
  "number": "2",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 58,
   "sho": 49,
   "pas": 57,
   "dri": 55,
   "def": 72,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-500",
  "name": "Kelvin",
  "pos": "CB",
  "number": "4",
  "role": "free",
  "ciri": "Bek tengah · asal Bogor · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 41,
   "pas": 65,
   "dri": 54,
   "def": 80,
   "phy": 71
  },
  "asal": "Bogor",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-501",
  "name": "Fahril",
  "pos": "ST",
  "number": "77",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 78,
   "pas": 61,
   "dri": 67,
   "def": 33,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-502",
  "name": "Enan",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 64,
   "pas": 74,
   "dri": 75,
   "def": 59,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-503",
  "name": "Fahmi",
  "pos": "RWB",
  "number": "17",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 47,
   "pas": 71,
   "dri": 71,
   "def": 73,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-504",
  "name": "Ibam",
  "pos": "CB",
  "number": "32",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 42,
   "pas": 62,
   "dri": 56,
   "def": 75,
   "phy": 83
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-505",
  "name": "kanZz",
  "pos": "CB",
  "number": "15",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 49,
   "pas": 56,
   "dri": 51,
   "def": 78,
   "phy": 79
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-506",
  "name": "Zaheer",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 60,
   "pas": 68,
   "dri": 65,
   "def": 60,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-507",
  "name": "Ahsan",
  "pos": "LWB",
  "number": "98",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 54,
   "pas": 62,
   "dri": 64,
   "def": 65,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-508",
  "name": "Alevan Albiyansah",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 60,
   "pas": 78,
   "dri": 74,
   "def": 57,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-509",
  "name": "Coki Jr",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 75,
   "pas": 74,
   "dri": 85,
   "def": 35,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-510",
  "name": "Widay",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 52,
   "pas": 66,
   "dri": 61,
   "def": 77,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-511",
  "name": "Faiz",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 66,
   "pas": 70,
   "dri": 74,
   "def": 61,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-512",
  "name": "Mdevino",
  "pos": "LW",
  "number": "77",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 71,
   "pas": 75,
   "dri": 79,
   "def": 38,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-513",
  "name": "Gaza",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 64,
   "pas": 68,
   "dri": 75,
   "def": 66,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-514",
  "name": "Qiflan",
  "pos": "RWB",
  "number": "19",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 54,
   "pas": 73,
   "dri": 72,
   "def": 68,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-515",
  "name": "Hafiz",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 56,
   "sho": 53,
   "pas": 56,
   "dri": 53,
   "def": 77,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-516",
  "name": "Variq",
  "pos": "RW",
  "number": "2",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 67,
   "pas": 63,
   "dri": 84,
   "def": 37,
   "phy": 59
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-517",
  "name": "Adnan",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 77,
   "pas": 65,
   "dri": 77,
   "def": 42,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-518",
  "name": "Galang",
  "pos": "RWB",
  "number": "18",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 50,
   "pas": 71,
   "dri": 67,
   "def": 70,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-519",
  "name": "Rafa",
  "pos": "LWB",
  "number": "–",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 45,
   "pas": 70,
   "dri": 61,
   "def": 74,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-520",
  "name": "Hanzz",
  "pos": "LWB",
  "number": "27",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 54,
   "pas": 63,
   "dri": 64,
   "def": 74,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-521",
  "name": "Zulmi",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 48,
   "pas": 58,
   "dri": 62,
   "def": 83,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-522",
  "name": "Adam",
  "pos": "RWB",
  "number": "11",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 50,
   "pas": 67,
   "dri": 65,
   "def": 63,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-523",
  "name": "Beang",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 41,
   "pas": 63,
   "dri": 52,
   "def": 80,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-524",
  "name": "Ramli Jr",
  "pos": "CM",
  "number": "17",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 57,
   "pas": 79,
   "dri": 68,
   "def": 67,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-525",
  "name": "Yonam",
  "pos": "RWB",
  "number": "–",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 49,
   "pas": 67,
   "dri": 67,
   "def": 74,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-526",
  "name": "Dico",
  "pos": "RW",
  "number": "17",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 74,
   "pas": 74,
   "dri": 80,
   "def": 43,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-527",
  "name": "Dafa Am",
  "pos": "GK",
  "number": "2",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 50,
   "sho": 49,
   "pas": 56,
   "dri": 53,
   "def": 78,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-528",
  "name": "Hanz",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 57,
   "pas": 80,
   "dri": 75,
   "def": 55,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-529",
  "name": "Mulyadi",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 60,
   "pas": 73,
   "dri": 69,
   "def": 63,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#1E1B1A",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-530",
  "name": "Zamz",
  "pos": "GK",
  "number": "7",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 48,
   "pas": 60,
   "dri": 57,
   "def": 70,
   "phy": 77
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-531",
  "name": "Caya",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 40,
   "pas": 62,
   "dri": 57,
   "def": 82,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-532",
  "name": "Arsya",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 65,
   "pas": 69,
   "dri": 70,
   "def": 67,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-533",
  "name": "Ario",
  "pos": "ST",
  "number": "17",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 74,
   "pas": 67,
   "dri": 65,
   "def": 35,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-534",
  "name": "Aidil",
  "pos": "RWB",
  "number": "10",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 52,
   "pas": 65,
   "dri": 66,
   "def": 70,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#4A3426",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-535",
  "name": "Zee",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 42,
   "pas": 67,
   "dri": 55,
   "def": 72,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-536",
  "name": "Zain",
  "pos": "LW",
  "number": "77",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 74,
   "pas": 75,
   "dri": 75,
   "def": 43,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-537",
  "name": "Alfat",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 74,
   "pas": 57,
   "dri": 74,
   "def": 41,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-538",
  "name": "Razza Jr",
  "pos": "CM",
  "number": "12",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 64,
   "pas": 81,
   "dri": 67,
   "def": 55,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-539",
  "name": "Veroz",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 62,
   "pas": 80,
   "dri": 69,
   "def": 61,
   "phy": 66
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-540",
  "name": "Rahmat",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 67,
   "pas": 78,
   "dri": 65,
   "def": 57,
   "phy": 61
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-541",
  "name": "Faiz",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 74,
   "pas": 68,
   "dri": 66,
   "def": 40,
   "phy": 68
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-542",
  "name": "Sarip",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 52,
   "sho": 53,
   "pas": 62,
   "dri": 63,
   "def": 71,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-543",
  "name": "Alpaz",
  "pos": "CM",
  "number": "7",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 65,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 61,
   "pas": 78,
   "dri": 77,
   "def": 63,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-544",
  "name": "RAJKa",
  "pos": "RWB",
  "number": "6",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 48,
   "pas": 69,
   "dri": 69,
   "def": 70,
   "phy": 62
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-545",
  "name": "Baim",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 72,
   "sho": 66,
   "pas": 68,
   "dri": 75,
   "def": 56,
   "phy": 63
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-546",
  "name": "Galih",
  "pos": "CB",
  "number": "16",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 65,
   "sho": 44,
   "pas": 61,
   "dri": 56,
   "def": 73,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-547",
  "name": "Syafiq",
  "pos": "RW",
  "number": "13",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 75,
   "pas": 62,
   "dri": 75,
   "def": 48,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-548",
  "name": "Kenzi",
  "pos": "RWB",
  "number": "10",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 81,
   "sho": 57,
   "pas": 63,
   "dri": 61,
   "def": 71,
   "phy": 71
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-549",
  "name": "Gilby",
  "pos": "ST",
  "number": "30",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 77,
   "pas": 59,
   "dri": 71,
   "def": 36,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#14110F",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-550",
  "name": "Izzul",
  "pos": "LWB",
  "number": "5",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 47,
   "pas": 64,
   "dri": 68,
   "def": 70,
   "phy": 67
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-551",
  "name": "Syahdan",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 50,
   "pas": 64,
   "dri": 56,
   "def": 79,
   "phy": 70
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "sidepart",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-552",
  "name": "Bara",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 83,
   "pas": 60,
   "dri": 74,
   "def": 35,
   "phy": 72
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-553",
  "name": "Iynn",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 43,
   "pas": 63,
   "dri": 53,
   "def": 71,
   "phy": 81
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-554",
  "name": "Janz Hafert",
  "pos": "RWB",
  "number": "15",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 57,
   "pas": 72,
   "dri": 64,
   "def": 62,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-555",
  "name": "Galang",
  "pos": "ST",
  "number": "55",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 75,
   "pas": 57,
   "dri": 66,
   "def": 43,
   "phy": 79
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-556",
  "name": "Vando",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 71,
   "pas": 66,
   "dri": 73,
   "def": 37,
   "phy": 69
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-557",
  "name": "Davin",
  "pos": "LW",
  "number": "78",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 73,
   "pas": 68,
   "dri": 85,
   "def": 42,
   "phy": 56
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-558",
  "name": "Apis",
  "pos": "LW",
  "number": "10",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 73,
   "pas": 68,
   "dri": 78,
   "def": 35,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "spiky",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-559",
  "name": "Radit",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 71,
   "pas": 65,
   "dri": 69,
   "def": 40,
   "phy": 76
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1A33",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-560",
  "name": "Ilham",
  "pos": "GK",
  "number": "12",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 52,
   "sho": 47,
   "pas": 60,
   "dri": 56,
   "def": 77,
   "phy": 73
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#A86E45",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-561",
  "name": "Raziq",
  "pos": "RWB",
  "number": "11",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 46,
   "pas": 73,
   "dri": 66,
   "def": 72,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-562",
  "name": "Helzz",
  "pos": "ST",
  "number": "9",
  "role": "free",
  "ciri": "Penyerang · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 81,
   "pas": 61,
   "dri": 64,
   "def": 42,
   "phy": 78
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-563",
  "name": "Fatar",
  "pos": "RWB",
  "number": "24",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat komentar",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 45,
   "pas": 75,
   "dri": 71,
   "def": 64,
   "phy": 64
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-564",
  "name": "Alvin",
  "pos": "LWB",
  "number": "99",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat komentar",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 48,
   "pas": 72,
   "dri": 70,
   "def": 68,
   "phy": 60
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-565",
  "name": "Eja",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat komentar",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 68,
   "sho": 46,
   "pas": 59,
   "dri": 56,
   "def": 78,
   "phy": 74
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "curly",
   "hairColor": "#2A1C12",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-566",
  "name": "Zalfa",
  "pos": "CM",
  "number": "16",
  "role": "free",
  "ciri": "Gelandang · daftar lewat komentar",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 67,
   "sho": 61,
   "pas": 72,
   "dri": 66,
   "def": 55,
   "phy": 65
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-567",
  "name": "Padli",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat komentar",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 50,
   "pas": 65,
   "dri": 54,
   "def": 81,
   "phy": 75
  },
  "asal": "",
  "src": "komentar",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#F2C9A0",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-568",
  "name": "Vito",
  "pos": "CB",
  "number": "99",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat DM",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 60,
   "sho": 40,
   "pas": 57,
   "dri": 52,
   "def": 78,
   "phy": 70
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "fade",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-569",
  "name": "Aliando Pacho",
  "pos": "CDM",
  "number": "–",
  "role": "free",
  "ciri": "Pemimpin tegas & disiplin, bisa CB/LB/RB · daftar lewat DM",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 70,
   "sho": 50,
   "pas": 72,
   "dri": 66,
   "def": 70,
   "phy": 71
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "spiky",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-570",
  "name": "Baiz",
  "pos": "RW",
  "number": "29",
  "role": "free",
  "ciri": "Umpan terobosan & lambung · asal Pemalang · daftar lewat DM",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 77,
   "sho": 71,
   "pas": 75,
   "dri": 85,
   "def": 48,
   "phy": 60
  },
  "asal": "Pemalang",
  "src": "DM",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-571",
  "name": "Zeyhan",
  "pos": "CM",
  "number": "11",
  "role": "free",
  "ciri": "Gelandang · daftar lewat DM",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 71,
   "sho": 57,
   "pas": 80,
   "dri": 70,
   "def": 63,
   "phy": 62
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-572",
  "name": "Keenann Kinan",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Kecepatan & dribel, \"kang ombak dari selatan · daftar lewat DM",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 85,
   "sho": 73,
   "pas": 68,
   "dri": 75,
   "def": 39,
   "phy": 68
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "curly",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-573",
  "name": "Tengguh",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · asal Pontianak · daftar lewat DM",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 55,
   "sho": 41,
   "pas": 57,
   "dri": 59,
   "def": 77,
   "phy": 73
  },
  "asal": "Pontianak",
  "src": "DM",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-574",
  "name": "Qoirul",
  "pos": "GK",
  "number": "12",
  "role": "free",
  "ciri": "Kiper · daftar lewat DM",
  "value": 1,
  "ovr": 63,
  "trend": "+1",
  "stats": {
   "pac": 55,
   "sho": 50,
   "pas": 60,
   "dri": 56,
   "def": 71,
   "phy": 68
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#2A1C12",
   "skin": "#C98B5E",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-575",
  "name": "Dimas",
  "pos": "GK",
  "number": "–",
  "role": "free",
  "ciri": "Kiper · daftar lewat DM",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 61,
   "sho": 41,
   "pas": 68,
   "dri": 60,
   "def": 75,
   "phy": 71
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "curly",
   "hairColor": "#4A3426",
   "skin": "#E5B68D",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-576",
  "name": "Fadhil",
  "pos": "ST",
  "number": "40",
  "role": "free",
  "ciri": "Penyerang · daftar lewat DM",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 72,
   "pas": 59,
   "dri": 64,
   "def": 39,
   "phy": 71
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "sidepart",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-577",
  "name": "Bie",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Penyerang sayap · daftar lewat DM",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 86,
   "sho": 67,
   "pas": 63,
   "dri": 78,
   "def": 38,
   "phy": 62
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-578",
  "name": "Doue",
  "pos": "RW",
  "number": "10",
  "role": "free",
  "ciri": "Gocekan, tendangan pisang · daftar lewat DM",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 65,
   "pas": 70,
   "dri": 73,
   "def": 42,
   "phy": 58
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-579",
  "name": "Richy",
  "pos": "ST",
  "number": "–",
  "role": "free",
  "ciri": "Siap gantiin Daeng · daftar lewat DM",
  "value": 3,
  "ovr": 71,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 73,
   "pas": 58,
   "dri": 68,
   "def": 35,
   "phy": 68
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-580",
  "name": "Raffli",
  "pos": "CB",
  "number": "24",
  "role": "free",
  "ciri": "Pengen jadi Ramos · daftar lewat DM",
  "value": 2,
  "ovr": 70,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 47,
   "pas": 57,
   "dri": 51,
   "def": 73,
   "phy": 78
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "buzz",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-581",
  "name": "Alfayat",
  "pos": "LW",
  "number": "–",
  "role": "free",
  "ciri": "Speed · asal Ende, NTT · daftar lewat DM",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 66,
   "pas": 63,
   "dri": 79,
   "def": 45,
   "phy": 62
  },
  "asal": "Ende, NTT",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#4A3426",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-582",
  "name": "Jagad Nordiansyah",
  "pos": "ST",
  "number": "72",
  "role": "free",
  "ciri": "Cepat, lincah, kuat · asal Surabaya · daftar lewat DM",
  "value": 1,
  "ovr": 62,
  "trend": "+1",
  "stats": {
   "pac": 80,
   "sho": 73,
   "pas": 57,
   "dri": 75,
   "def": 34,
   "phy": 77
  },
  "asal": "Surabaya",
  "src": "DM",
  "look": {
   "hair": "buzz",
   "hairColor": "#14110F",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-583",
  "name": "Sandi",
  "pos": "ST",
  "number": "5",
  "role": "free",
  "ciri": "Bisa jadi kiper · daftar lewat DM",
  "value": 1,
  "ovr": 61,
  "trend": "+1",
  "stats": {
   "pac": 78,
   "sho": 81,
   "pas": 67,
   "dri": 77,
   "def": 34,
   "phy": 77
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#D9A272",
   "accessory": "none"
  }
 },
 {
  "id": "fa-584",
  "name": "Said",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat DM",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 65,
   "pas": 81,
   "dri": 72,
   "def": 64,
   "phy": 70
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#3B2A1E",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-585",
  "name": "Alif Fahmi",
  "pos": "CM",
  "number": "–",
  "role": "free",
  "ciri": "Gelandang · daftar lewat DM",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 69,
   "sho": 60,
   "pas": 80,
   "dri": 73,
   "def": 56,
   "phy": 69
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-586",
  "name": "Affan",
  "pos": "ST",
  "number": "7",
  "role": "free",
  "ciri": "Penyerang · daftar lewat DM",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 72,
   "pas": 68,
   "dri": 67,
   "def": 37,
   "phy": 67
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-587",
  "name": "Wizzam",
  "pos": "RW",
  "number": "13",
  "role": "free",
  "ciri": "Sayap kanan · asal Bogor · daftar lewat DM",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 83,
   "sho": 68,
   "pas": 73,
   "dri": 84,
   "def": 36,
   "phy": 58
  },
  "asal": "Bogor",
  "src": "DM",
  "look": {
   "hair": "messy",
   "hairColor": "#4A3426",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-588",
  "name": "Jr Ari",
  "pos": "CB",
  "number": "19",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat DM",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 62,
   "sho": 40,
   "pas": 68,
   "dri": 56,
   "def": 70,
   "phy": 80
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "curly",
   "hairColor": "#14110F",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-589",
  "name": "Alfin",
  "pos": "CB",
  "number": "–",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat DM",
  "value": 3,
  "ovr": 72,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 53,
   "pas": 68,
   "dri": 62,
   "def": 72,
   "phy": 70
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "messy",
   "hairColor": "#1E1B1A",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-590",
  "name": "Chispear",
  "pos": "LW",
  "number": "22",
  "role": "free",
  "ciri": "Sayap kiri · daftar lewat DM",
  "value": 1,
  "ovr": 60,
  "trend": "+1",
  "stats": {
   "pac": 87,
   "sho": 74,
   "pas": 63,
   "dri": 78,
   "def": 47,
   "phy": 64
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "fade",
   "hairColor": "#14110F",
   "skin": "#F2C9A0",
   "accessory": "none"
  }
 },
 {
  "id": "fa-591",
  "name": "Dhevan",
  "pos": "CB",
  "number": "13",
  "role": "free",
  "ciri": "Bisa penyerang sayap · daftar lewat DM",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 63,
   "sho": 46,
   "pas": 55,
   "dri": 60,
   "def": 81,
   "phy": 76
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#E5B68D",
   "accessory": "none"
  }
 },
 {
  "id": "fa-592",
  "name": "Affin",
  "pos": "GK",
  "number": "1",
  "role": "free",
  "ciri": "Kiper · daftar lewat DM",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 59,
   "sho": 51,
   "pas": 62,
   "dri": 63,
   "def": 76,
   "phy": 73
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "short",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "gloves"
  }
 },
 {
  "id": "fa-593",
  "name": "Ano",
  "pos": "LB",
  "number": "17",
  "role": "free",
  "ciri": "Bek kiri · daftar lewat DM",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 58,
   "pas": 61,
   "dri": 66,
   "def": 77,
   "phy": 63
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1A33",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-594",
  "name": "Azkanio",
  "pos": "RW",
  "number": "14",
  "role": "free",
  "ciri": "Sayap kanan/kiri · daftar lewat DM",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 76,
   "sho": 73,
   "pas": 70,
   "dri": 72,
   "def": 38,
   "phy": 67
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "spiky",
   "hairColor": "#3B2A1E",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-595",
  "name": "Febri",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat DM",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 62,
   "pas": 65,
   "dri": 80,
   "def": 39,
   "phy": 58
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "fade",
   "hairColor": "#1E1A33",
   "skin": "#A86E45",
   "accessory": "none"
  }
 },
 {
  "id": "fa-596",
  "name": "Narendra",
  "pos": "RWB",
  "number": "5",
  "role": "free",
  "ciri": "Bek sayap kanan · daftar lewat DM",
  "value": 2,
  "ovr": 67,
  "trend": "+1",
  "stats": {
   "pac": 75,
   "sho": 48,
   "pas": 74,
   "dri": 61,
   "def": 65,
   "phy": 60
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "undercut",
   "hairColor": "#1E1B1A",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-597",
  "name": "Zergio Jr",
  "pos": "CB",
  "number": "25",
  "role": "free",
  "ciri": "Bek tengah · daftar lewat DM",
  "value": 2,
  "ovr": 69,
  "trend": "+1",
  "stats": {
   "pac": 73,
   "sho": 51,
   "pas": 55,
   "dri": 54,
   "def": 82,
   "phy": 80
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "short",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-598",
  "name": "Saidi Junior",
  "pos": "LWB",
  "number": "4",
  "role": "free",
  "ciri": "Bek sayap kiri · daftar lewat DM",
  "value": 1,
  "ovr": 66,
  "trend": "+1",
  "stats": {
   "pac": 82,
   "sho": 57,
   "pas": 69,
   "dri": 72,
   "def": 64,
   "phy": 65
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "fade",
   "hairColor": "#3B2A1E",
   "skin": "#C98B5E",
   "accessory": "none"
  }
 },
 {
  "id": "fa-599",
  "name": "Arbani",
  "pos": "RW",
  "number": "–",
  "role": "free",
  "ciri": "Sayap kanan · daftar lewat DM",
  "value": 2,
  "ovr": 68,
  "trend": "+1",
  "stats": {
   "pac": 79,
   "sho": 70,
   "pas": 74,
   "dri": 74,
   "def": 48,
   "phy": 62
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "buzz",
   "hairColor": "#4A3426",
   "skin": "#8A5A34",
   "accessory": "none"
  }
 },
 {
  "id": "fa-600",
  "name": "Zaky Erlangga",
  "pos": "RB",
  "number": "20",
  "role": "free",
  "ciri": "Bek kanan · daftar lewat DM",
  "value": 1,
  "ovr": 64,
  "trend": "+1",
  "stats": {
   "pac": 74,
   "sho": 50,
   "pas": 67,
   "dri": 68,
   "def": 70,
   "phy": 75
  },
  "asal": "",
  "src": "DM",
  "look": {
   "hair": "messy",
   "hairColor": "#2A1C12",
   "skin": "#A86E45",
   "accessory": "none"
  }
 }
].map((p) => ({
  ...p,
  clubId: FREE_AGENT_CLUB.id,
  clubName: FREE_AGENT_CLUB.name,
  clubShort: FREE_AGENT_CLUB.shortName,
  clubEmoji: FREE_AGENT_CLUB.emoji,
  clubColors: FREE_AGENT_CLUB.colors,
  posGroup: posGroup(p.pos),
}));
const MARKET_PLAYERS = ALL_PLAYERS.concat(FREE_AGENTS);
