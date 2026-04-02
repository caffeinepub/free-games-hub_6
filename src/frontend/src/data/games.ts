import { Platform } from "../backend";
import type { Game } from "../backend";

export type GameId = bigint;

export const SEED_GAMES: Omit<Game, "id">[] = [
  {
    title: "Fortnite",
    description:
      "Battle Royale phenomenon — build, fight, and outlast 100 players on a shrinking island. With regular seasons, crossovers, and a creative mode, Fortnite keeps reinventing itself.",
    genre: "Battle Royale",
    platform: Platform.Both,
    isFeatured: true,
    isNew: false,
  },
  {
    title: "Apex Legends",
    description:
      "Squad-based battle royale with unique hero abilities. Drop into a futuristic arena, master your Legend's powers, and be the last team standing.",
    genre: "Battle Royale",
    platform: Platform.Both,
    isFeatured: true,
    isNew: false,
  },
  {
    title: "Genshin Impact",
    description:
      "An open-world action RPG with breathtaking visuals and a vast elemental combat system. Explore Teyvat, collect characters, and uncover an epic story.",
    genre: "RPG",
    platform: Platform.Both,
    isFeatured: true,
    isNew: false,
  },
  {
    title: "Valorant",
    description:
      "Riot's 5v5 tactical shooter blends precise gunplay with unique agent abilities. Outsmart your opponents in high-stakes ranked matches.",
    genre: "Shooter",
    platform: Platform.PC,
    isFeatured: true,
    isNew: false,
  },
  {
    title: "League of Legends",
    description:
      "The world's most popular MOBA. Command powerful champions across Summoner's Rift in 5v5 strategic team battles.",
    genre: "MOBA",
    platform: Platform.PC,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Warframe",
    description:
      "Co-op third-person shooter set in an evolving sci-fi universe. Master agile space ninjas, build an arsenal of warframes, and wage war across the solar system.",
    genre: "Action",
    platform: Platform.Both,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Call of Duty: Warzone",
    description:
      "The iconic FPS franchise goes free to play. Drop into Verdansk with 150 players, loot loadouts, and fight to be the last squad alive.",
    genre: "Battle Royale",
    platform: Platform.Both,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Path of Exile",
    description:
      "A dark, deep action RPG with an astronomical item system and skill tree. Survive the brutal continent of Wraeclast and challenge endgame pinnacle bosses.",
    genre: "RPG",
    platform: Platform.PC,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Dota 2",
    description:
      "Valve's legendary MOBA with 120+ heroes and infinite strategic depth. Every match is a different story in the battle for the Ancient.",
    genre: "MOBA",
    platform: Platform.PC,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "PUBG Mobile",
    description:
      "The original Battle Royale arrives on mobile. Parachute onto iconic maps, scavenge weapons, and survive the deadly blue zone.",
    genre: "Battle Royale",
    platform: Platform.Mobile,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Free Fire",
    description:
      "Fast-paced 50-player Battle Royale designed for mobile. Quick 10-minute matches, a diverse roster of characters, and wild collaborations.",
    genre: "Battle Royale",
    platform: Platform.Mobile,
    isFeatured: false,
    isNew: true,
  },
  {
    title: "Among Us",
    description:
      "Social deduction party game aboard a space station. Complete tasks as a Crewmate — or sabotage and deceive as the Impostor.",
    genre: "Strategy",
    platform: Platform.Both,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Roblox",
    description:
      "A massive universe of user-created games and experiences. Build your own world or jump into millions of adventures created by the community.",
    genre: "Sandbox",
    platform: Platform.Both,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Brawl Stars",
    description:
      "Supercell's fast-paced multiplayer brawler. Choose from dozens of unique Brawlers and battle across gem grabs, heists, and showdowns.",
    genre: "Action",
    platform: Platform.Mobile,
    isFeatured: false,
    isNew: true,
  },
  {
    title: "Clash Royale",
    description:
      "Real-time strategy card game from Supercell. Build a deck, deploy troops, and destroy the enemy King's Tower before time runs out.",
    genre: "Strategy",
    platform: Platform.Mobile,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Destiny 2",
    description:
      "Epic shared-world shooter with RPG depth. Fight across planets as a Guardian, master exotic weapons, and tackle challenging raids with friends.",
    genre: "Shooter",
    platform: Platform.PC,
    isFeatured: false,
    isNew: true,
  },
  {
    title: "Honkai: Star Rail",
    description:
      "HoYoverse's latest turn-based RPG set aboard a cosmic express. Travel to exotic worlds, build your roster of Trailblazers, and unravel galactic mysteries.",
    genre: "RPG",
    platform: Platform.Both,
    isFeatured: false,
    isNew: true,
  },
  {
    title: "Team Fortress 2",
    description:
      "Valve's beloved class-based shooter stands the test of time. Choose from 9 distinct classes and battle across cartoonish, chaotic multiplayer maps.",
    genre: "Shooter",
    platform: Platform.PC,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Pokémon GO",
    description:
      "Catch Pokémon in the real world using augmented reality. Explore your neighborhood, hatch eggs, raid legendary Pokémon, and battle in gyms.",
    genre: "RPG",
    platform: Platform.Mobile,
    isFeatured: false,
    isNew: false,
  },
  {
    title: "Warhammer 40,000: Darktide",
    description:
      "Co-op melee & ranged action set in the grimdark 41st millennium. Battle hordes of heretics and terrifying bosses in intense urban combat.",
    genre: "Action",
    platform: Platform.PC,
    isFeatured: false,
    isNew: true,
  },
];

export const GENRES = [
  "All",
  "Action",
  "Battle Royale",
  "MOBA",
  "RPG",
  "Sandbox",
  "Shooter",
  "Strategy",
];

export const PLATFORMS = [
  { label: "All", value: "All" },
  { label: "PC", value: Platform.PC },
  { label: "Mobile", value: Platform.Mobile },
];

// Gradient palettes per genre for card art
export const GENRE_GRADIENTS: Record<string, string> = {
  "Battle Royale": "from-rose-900 via-orange-900 to-yellow-900",
  Action: "from-purple-900 via-indigo-900 to-blue-900",
  RPG: "from-emerald-900 via-teal-900 to-cyan-900",
  MOBA: "from-blue-900 via-violet-900 to-purple-900",
  Shooter: "from-slate-900 via-gray-800 to-zinc-900",
  Strategy: "from-amber-900 via-yellow-900 to-lime-900",
  Sandbox: "from-sky-900 via-blue-900 to-indigo-900",
  default: "from-gray-900 via-slate-800 to-gray-900",
};

export function getGenreGradient(genre: string): string {
  return GENRE_GRADIENTS[genre] || GENRE_GRADIENTS.default;
}

export function getGameInitials(title: string): string {
  return title
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}
