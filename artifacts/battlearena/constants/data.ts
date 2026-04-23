export type GameId = "freefire" | "bgmi" | "cod";

export type Game = {
  id: GameId;
  name: string;
  short: string;
  color: string;
  gradient: [string, string];
};

export const GAMES: Game[] = [
  {
    id: "freefire",
    name: "Free Fire",
    short: "FF",
    color: "#FF8A1F",
    gradient: ["#FF8A1F", "#FF3D71"],
  },
  {
    id: "bgmi",
    name: "BGMI",
    short: "BGMI",
    color: "#F9C74F",
    gradient: ["#F9C74F", "#F3722C"],
  },
  {
    id: "cod",
    name: "COD Mobile",
    short: "COD",
    color: "#00F0FF",
    gradient: ["#00F0FF", "#1F8DFF"],
  },
];

export type Mode = "Solo" | "Duo" | "Squad";

export type Tournament = {
  id: string;
  title: string;
  game: GameId;
  mode: Mode;
  entryFee: number;
  prizePool: number;
  perKill: number;
  startsAt: number; // ms epoch
  slotsTotal: number;
  slotsFilled: number;
  map: string;
  featured?: boolean;
  prizes: { rank: string; amount: number }[];
  rules: string[];
  roomId?: string;
  roomPass?: string;
};

const HOUR = 3600 * 1000;
const now = Date.now();

export const TOURNAMENTS: Tournament[] = [
  {
    id: "t1",
    title: "Apex Showdown — Squad Royale",
    game: "bgmi",
    mode: "Squad",
    entryFee: 50,
    prizePool: 10000,
    perKill: 15,
    startsAt: now + HOUR * 0.25,
    slotsTotal: 100,
    slotsFilled: 78,
    map: "Erangel",
    featured: true,
    prizes: [
      { rank: "1st", amount: 5000 },
      { rank: "2nd", amount: 2500 },
      { rank: "3rd", amount: 1500 },
      { rank: "4-10", amount: 100 },
    ],
    rules: [
      "Only registered players allowed in lobby",
      "Emulators are strictly prohibited",
      "Submit screenshot within 15 minutes of match end",
      "Decision of admin is final",
    ],
    roomId: "8742916",
    roomPass: "ARENA",
  },
  {
    id: "t2",
    title: "Booyah Blitz — Duo Cup",
    game: "freefire",
    mode: "Duo",
    entryFee: 20,
    prizePool: 4000,
    perKill: 10,
    startsAt: now + HOUR * 1.5,
    slotsTotal: 48,
    slotsFilled: 31,
    map: "Bermuda",
    prizes: [
      { rank: "1st", amount: 2000 },
      { rank: "2nd", amount: 1000 },
      { rank: "3rd", amount: 500 },
    ],
    rules: [
      "TPP mode, 2x scope max",
      "No teaming with other duos",
      "Result based on kills + position",
    ],
  },
  {
    id: "t3",
    title: "Sniper Solo Series",
    game: "cod",
    mode: "Solo",
    entryFee: 30,
    prizePool: 3500,
    perKill: 12,
    startsAt: now + HOUR * 4,
    slotsTotal: 60,
    slotsFilled: 22,
    map: "Isolated",
    prizes: [
      { rank: "1st", amount: 1500 },
      { rank: "2nd", amount: 750 },
      { rank: "3rd", amount: 500 },
    ],
    rules: ["Snipers + secondaries only", "No vehicles permitted"],
  },
  {
    id: "t4",
    title: "Mega Prize Royale ₹50K",
    game: "bgmi",
    mode: "Squad",
    entryFee: 200,
    prizePool: 50000,
    perKill: 25,
    startsAt: now + HOUR * 28,
    slotsTotal: 100,
    slotsFilled: 64,
    map: "Miramar",
    featured: true,
    prizes: [
      { rank: "1st", amount: 25000 },
      { rank: "2nd", amount: 12000 },
      { rank: "3rd", amount: 6000 },
      { rank: "4-10", amount: 700 },
    ],
    rules: [
      "Verified players only",
      "Stream sniping = permanent ban",
      "Anti-cheat verification mandatory",
    ],
  },
  {
    id: "t5",
    title: "Free Entry Friday — Solo",
    game: "freefire",
    mode: "Solo",
    entryFee: 0,
    prizePool: 1000,
    perKill: 5,
    startsAt: now + HOUR * 6,
    slotsTotal: 50,
    slotsFilled: 12,
    map: "Kalahari",
    prizes: [
      { rank: "1st", amount: 500 },
      { rank: "2nd", amount: 300 },
      { rank: "3rd", amount: 200 },
    ],
    rules: ["Free entry with valid Gamer ID"],
  },
  {
    id: "t6",
    title: "Night Ops — COD Squad",
    game: "cod",
    mode: "Squad",
    entryFee: 100,
    prizePool: 12000,
    perKill: 20,
    startsAt: now + HOUR * 50,
    slotsTotal: 80,
    slotsFilled: 41,
    map: "Blackout",
    prizes: [
      { rank: "1st", amount: 6000 },
      { rank: "2nd", amount: 3000 },
      { rank: "3rd", amount: 1500 },
    ],
    rules: ["TPP only", "Discord lobby mandatory"],
  },
];

export type LeaderEntry = {
  rank: number;
  name: string;
  tag: string;
  kills: number;
  wins: number;
  earnings: number;
};

export const LEADERBOARD: LeaderEntry[] = [
  { rank: 1, name: "Ghost_Rider", tag: "GR★", kills: 1284, wins: 96, earnings: 84200 },
  { rank: 2, name: "ScoutKing", tag: "SK", kills: 1102, wins: 88, earnings: 71500 },
  { rank: 3, name: "PhantomX", tag: "PX", kills: 988, wins: 71, earnings: 62100 },
  { rank: 4, name: "ToxicVibez", tag: "TV", kills: 920, wins: 66, earnings: 54800 },
  { rank: 5, name: "NinjaHaze", tag: "NH", kills: 884, wins: 62, earnings: 49000 },
  { rank: 6, name: "Reaper99", tag: "R9", kills: 812, wins: 58, earnings: 41200 },
  { rank: 7, name: "BladeRunner", tag: "BR", kills: 770, wins: 54, earnings: 38900 },
  { rank: 8, name: "CrimsonAce", tag: "CA", kills: 712, wins: 49, earnings: 33500 },
  { rank: 9, name: "Vortex_OP", tag: "VX", kills: 690, wins: 47, earnings: 30100 },
  { rank: 10, name: "ShadowHunt", tag: "SH", kills: 644, wins: 44, earnings: 27600 },
  { rank: 11, name: "ZeroChill", tag: "ZC", kills: 612, wins: 40, earnings: 24500 },
  { rank: 12, name: "FireFox", tag: "FF", kills: 588, wins: 38, earnings: 22000 },
];

export const gameById = (id: GameId): Game =>
  GAMES.find((g) => g.id === id) ?? GAMES[0];
