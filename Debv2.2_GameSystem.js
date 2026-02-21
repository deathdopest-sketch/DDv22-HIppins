// =============================================================================
// Debv2.2 Game System v1.0 - Professional Game Engine
// DeathAIaus - from Death
// =============================================================================

const fs = require('fs');
const path = require('path');

// ========================== SHOP ITEMS ======================================
const SHOP_ITEMS = {
  'rot potion':       { cost: 50,    emoji: '🧪', description: '+200 Rot Points',                    effect: 'rot_potion' },
  'bone armor':       { cost: 100,   emoji: '🦴', description: '+10% PvP defense for 1hr',           effect: 'bone_armor' },
  'brain juice':      { cost: 75,    emoji: '🧠', description: '+25% XP for 30min',                  effect: 'brain_juice' },
  'grave dirt':       { cost: 150,   emoji: '🪦', description: '+15% earning bonus for 1hr',         effect: 'grave_dirt' },
  'music request':    { cost: 200,   emoji: '🎵', description: 'Unlocks 1 .play use',                effect: 'music_request' },
  'mod-for-a-day':    { cost: 2000,  emoji: '🛡️', description: 'Mod permissions for 24hrs',          effect: 'mod_day' },
  'super-for-a-day':  { cost: 5000,  emoji: '⚡', description: 'Super/admin permissions for 24hrs',  effect: 'super_day' },
  'resurrection token': { cost: 3000, emoji: '💀', description: 'Prestige reset with bonuses',       effect: 'resurrection' },
  'horde banner':     { cost: 1000,  emoji: '🏴', description: 'Required to create a Horde',         effect: 'horde_banner' },
  // New consumables
  'zombie coffee':    { cost: 80,    emoji: '☕', description: '+20% speed for 1hr',                  effect: 'zombie_coffee' },
  'rot burger':        { cost: 120,   emoji: '🍔', description: '+300 Rot Points + 50 XP',           effect: 'rot_burger' },
  'soul elixir':       { cost: 250,   emoji: '🧪', description: '+50% XP for 1hr',                    effect: 'soul_elixir' },
  'death candy':       { cost: 60,    emoji: '🍬', description: '+100 Rot Points',                    effect: 'death_candy' },
  // Equipment
  'rusty blade':      { cost: 500,   emoji: '🗡️', description: 'Weapon: +5 attack power',             effect: 'weapon', stats: { attack: 5 } },
  'bone sword':        { cost: 1500,  emoji: '⚔️', description: 'Weapon: +15 attack power',          effect: 'weapon', stats: { attack: 15 } },
  'skull mace':        { cost: 3000,  emoji: '🔨', description: 'Weapon: +30 attack power',          effect: 'weapon', stats: { attack: 30 } },
  'zombie armor':      { cost: 800,   emoji: '🛡️', description: 'Armor: +10 defense',                effect: 'armor', stats: { defense: 10 } },
  'grave plate':       { cost: 2000,  emoji: '🛡️', description: 'Armor: +25 defense',               effect: 'armor', stats: { defense: 25 } },
  'necrotic helm':     { cost: 1200,  emoji: '⛑️', description: 'Helmet: +15 defense',               effect: 'helmet', stats: { defense: 15 } },
  // Legendary Weapons
  'deaths glock 17':   { cost: 8000,  emoji: '🔫', description: 'Weapon: +50 attack — Deaths personal sidearm',   effect: 'weapon', stats: { attack: 50 } },
  'nighthawks .45':    { cost: 6000,  emoji: '🔫', description: 'Weapon: +40 attack — Nighthawks revolver, never misses', effect: 'weapon', stats: { attack: 40 } },
  'killaroos didgeridoo': { cost: 7000, emoji: '🪈', description: 'Weapon: +45 attack — See-through sonic blaster from down under', effect: 'weapon', stats: { attack: 45 } },
  'reapers scythe':    { cost: 10000, emoji: '⚔️', description: 'Weapon: +60 attack — Harvester of souls',        effect: 'weapon', stats: { attack: 60 } },
  'cursed katana':     { cost: 5000,  emoji: '🗡️', description: 'Weapon: +35 attack — Whispers to its wielder',   effect: 'weapon', stats: { attack: 35 } },
  // Legendary Armor
  'nates beanie':      { cost: 4000,  emoji: '🧢', description: 'Helmet: +30 defense — Nates legendary beanie, +10% XP', effect: 'helmet', stats: { defense: 30 } },
  'bambies breastplate': { cost: 6000, emoji: '👙', description: 'Armor: +40 defense — Forged from pure audacity', effect: 'armor', stats: { defense: 40 } },
  'plague doctor coat': { cost: 5000, emoji: '🧥', description: 'Armor: +35 defense — Smells like death, looks fire', effect: 'armor', stats: { defense: 35 } },
  'bone crown':        { cost: 7000,  emoji: '👑', description: 'Helmet: +40 defense — Crown of the undead king',  effect: 'helmet', stats: { defense: 40 } },
  'rotting chainmail':  { cost: 3500,  emoji: '🛡️', description: 'Armor: +30 defense — Rusted but unbreakable',   effect: 'armor', stats: { defense: 30 } },
  // Collectibles
  'rare bone':         { cost: 5000,  emoji: '🦴', description: 'Rare collectible',                  effect: 'collectible' },
  'ancient skull':       { cost: 10000, emoji: '💀', description: 'Ancient collectible',            effect: 'collectible' },
  'cursed artifact':   { cost: 15000, emoji: '🔮', description: 'Legendary collectible',             effect: 'collectible' },
  'u_us hard drive':   { cost: 12000, emoji: '💾', description: 'Legendary collectible — Contains forbidden knowledge', effect: 'collectible' },
  'zombs brain jar':   { cost: 20000, emoji: '🧠', description: 'Mythic collectible — ZomBs consciousness backup',     effect: 'collectible' },
  'golden rot tooth':  { cost: 8000,  emoji: '🦷', description: 'Rare collectible — Pulled from a zombie kings mouth',  effect: 'collectible' },
  'haunted mixtape':   { cost: 6000,  emoji: '📼', description: 'Rare collectible — Plays horrorcore from beyond the grave', effect: 'collectible' },
  'necronomicon page': { cost: 25000, emoji: '📜', description: 'Mythic collectible — A page from the book of the dead',    effect: 'collectible' },
};

// ========================== ZOMBIE POWERS ====================================
const ZOMBIE_POWERS = {
  'Brain Hunting':     { source: 'brainhunt' },
  'Infection':         { source: 'infect' },
  'Grave Robbing':     { source: 'loot' },
  'Corpse Stitching':  { source: 'stitch' },
  'Zombie Moaning':    { source: 'moan' },
  'Bone Throwing':     { source: 'pvp' },
  'Shambling':         { source: 'wander' },
  'Necromancy':        { source: 'necro' },
  'Death Grip':        { source: 'bind' },
  'Plague Spreading':  { source: 'infect_chain' },
  'Rot Resistance':    { source: 'combat' },
  'Undead Charisma':   { source: 'social' },
};

// ========================== BOSS DATA ========================================
const BOSSES = [
  { name: 'Grave Keeper',  hp: 100, attack: 15, reward: [100, 200], xp: 50 },
  { name: 'Skeleton King',  hp: 200, attack: 25, reward: [150, 300], xp: 80 },
  { name: 'Lich Lord',      hp: 350, attack: 40, reward: [200, 400], xp: 120 },
  { name: 'Plague Doctor',  hp: 500, attack: 55, reward: [300, 450], xp: 160 },
  { name: 'Death Knight',   hp: 700, attack: 70, reward: [400, 500], xp: 200 },
];

const CRYPT_MONSTERS = [
  { name: 'Skeleton', hp: 30, attack: 8, reward: [25, 50], xp: 15 },
  { name: 'Ghoul',    hp: 50, attack: 12, reward: [30, 60], xp: 20 },
  { name: 'Wraith',   hp: 70, attack: 18, reward: [40, 80], xp: 30 },
  { name: 'Banshee',  hp: 90, attack: 22, reward: [50, 100], xp: 40 },
  { name: 'Revenant', hp: 120, attack: 30, reward: [60, 120], xp: 50 },
];

// ========================== SLOT SYMBOLS =====================================
const SLOT_SYMBOLS = ['🧟', '💀', '🦴', '🧠', '🪦', '⚰️'];

// ========================== TRIVIA QUESTIONS =================================
const TRIVIA_QUESTIONS = [
  { q: 'What is the traditional way to kill a zombie?', a: ['destroy the brain', 'brain', 'headshot', 'head'] },
  { q: 'What year was Night of the Living Dead released?', a: ['1968'] },
  { q: 'Who directed Dawn of the Dead (1978)?', a: ['george romero', 'romero'] },
  { q: 'What is the zombie virus called in The Walking Dead?', a: ['wildfire', 'ts-19'] },
  { q: 'In Resident Evil, what corporation created the T-virus?', a: ['umbrella', 'umbrella corporation'] },
  { q: 'What country does the movie Train to Busan take place?', a: ['south korea', 'korea'] },
  { q: 'What organ do zombies crave most?', a: ['brains', 'brain'] },
  { q: 'What is a group of zombies called?', a: ['horde', 'herd', 'swarm'] },
  { q: 'In 28 Days Later, the infected are caused by what?', a: ['rage virus', 'rage'] },
  { q: 'What plants fight zombies in the popular game?', a: ['plants vs zombies', 'peashooter', 'sunflower'] },
  { q: 'Who wrote the novel World War Z?', a: ['max brooks', 'brooks'] },
  { q: 'What is the name of Ash Williams chainsaw hand from?', a: ['evil dead', 'army of darkness'] },
  { q: 'What board game has zombies in a mall?', a: ['zombicide', 'dead of winter', 'mall madness'] },
  { q: 'In Shaun of the Dead, what pub do they go to?', a: ['the winchester', 'winchester'] },
  { q: 'What is the zombie-creating substance in Return of the Living Dead?', a: ['trioxin', '245 trioxin'] },
  { q: 'What is a voodoo zombie controlled by?', a: ['bokor', 'sorcerer', 'priest', 'voodoo priest'] },
  { q: 'What zombie movie is set in a Costco-like store?', a: ['dawn of the dead', 'army of the dead'] },
  { q: 'In Left 4 Dead, what special infected vomits on you?', a: ['boomer'] },
  { q: 'What do you call a freshly turned zombie?', a: ['fresh', 'newborn', 'newly turned', 'walker'] },
  { q: 'What metal band has an album called Zombie Inc?', a: ['in flames', 'zombie inc'] },
];

// ========================== RIDDLES ==========================================
const RIDDLES = [
  { q: 'I rise but never fall, I walk but never run. What am I?', a: ['zombie', 'the undead', 'undead'] },
  { q: 'I have a body but no life, a mouth but no voice. What am I?', a: ['corpse', 'dead body', 'zombie'] },
  { q: 'I eat brains but have none of my own. What am I?', a: ['zombie'] },
  { q: 'I was once alive, now I walk the earth. Death was not my end. What am I?', a: ['zombie', 'undead', 'revenant'] },
  { q: 'I have no heartbeat but I still hunger. What am I?', a: ['zombie', 'undead', 'vampire'] },
  { q: 'The more of me there are, the less safe you feel. What am I?', a: ['zombie', 'zombies', 'horde'] },
  { q: 'I can spread without moving. I grow without eating. What am I?', a: ['infection', 'plague', 'virus', 'disease'] },
  { q: 'I protect the living but house the dead. What am I?', a: ['coffin', 'casket', 'grave', 'cemetery'] },
  { q: 'I have arms and legs but cannot feel. What am I?', a: ['zombie', 'corpse', 'skeleton'] },
  { q: 'I have no soul but I walk among you. What am I?', a: ['zombie', 'undead'] },
  { q: 'I am strongest at night and weakest at dawn. What am I?', a: ['darkness', 'night', 'fear', 'zombie'] },
  { q: 'I bite but do not chew. I infect but am not sick. What am I?', a: ['zombie'] },
  { q: 'Made of bone, I hold nothing but air. What am I?', a: ['skull', 'skeleton', 'ribcage'] },
  { q: 'I am dug in the earth but am not a seed. What am I?', a: ['grave', 'hole', 'tomb'] },
  { q: 'I moan but feel no pain. What am I?', a: ['zombie', 'ghost', 'undead'] },
  { q: 'I decay but am not food. What am I?', a: ['corpse', 'body', 'zombie', 'flesh'] },
  { q: 'I was buried once but walk again. What am I?', a: ['zombie', 'undead', 'revenant'] },
  { q: 'I have teeth but cannot eat properly. What am I?', a: ['skull', 'zombie', 'skeleton'] },
  { q: 'Living things run from me but I never chase fast. What am I?', a: ['zombie'] },
  { q: 'I come in hordes but have no leader. What am I?', a: ['zombie', 'zombies'] },
];

// ========================== PROPHECIES =======================================
const PROPHECIES = [
  '🔮 The graveyard stirs... your earnings shall multiply!',
  '🔮 A dark omen: the dead favor you today.',
  '🔮 The bones whisper of great fortune ahead.',
  '🔮 An ancient curse blesses your rot... paradoxically.',
  '🔮 The plague winds blow in your favor.',
  '🔮 A spectral hand guides your path to riches.',
  '🔮 The moon is blood-red... your powers surge!',
  '🔮 The crypt reveals hidden treasures to you.',
  '🔮 Death smiles upon your endeavors today.',
  '🔮 The undead council has blessed your journey.',
];

// ========================== DEATH VISIONS ====================================
const DEATH_VISIONS = [
  '💀 You see a vision of yourself... ruling the horde.',
  '💀 A death vision reveals the secrets of the crypt.',
  '💀 The void speaks... and it speaks of power.',
  '💀 You glimpse the other side... and return stronger.',
  '💀 A vision of the first zombie... ancient and powerful.',
  '💀 The death realm shows you untold riches.',
  '💀 Your third eye opens to the world of the dead.',
  '💀 A nightmare becomes prophecy... of great things.',
  '💀 The reaper whispers your name... with respect.',
  '💀 You see through death\'s eyes... and gain wisdom.',
];

// ========================== PLAGUE FORECASTS ==================================
const PLAGUE_FORECASTS = [
  { name: 'Bone Storm',       emoji: '🦴', bonus: 1.3, description: 'Bones rain from the sky! +30% earnings' },
  { name: 'Blood Moon',       emoji: '🌑', bonus: 1.5, description: 'The moon bleeds! +50% earnings' },
  { name: 'Plague Wind',      emoji: '🌫️', bonus: 1.2, description: 'Infectious winds blow! +20% earnings' },
  { name: 'Rot Season',       emoji: '🍂', bonus: 0.8, description: 'Everything decays faster... -20% earnings' },
  { name: 'Graveyard Fog',    emoji: '🌁', bonus: 1.1, description: 'Thick fog covers the graves. +10% earnings' },
  { name: 'Zombie Outbreak',  emoji: '🧟', bonus: 1.4, description: 'Mass outbreak! +40% earnings' },
  { name: 'Corpse Rain',      emoji: '☔', bonus: 1.25, description: 'It rains corpses! +25% earnings' },
  { name: 'Dead Calm',        emoji: '🏜️', bonus: 0.9, description: 'The dead rest... -10% earnings' },
  { name: 'Necrotic Eclipse',  emoji: '🌘', bonus: 1.35, description: 'Eclipse of death! +35% earnings' },
  { name: 'Spectral Aurora',  emoji: '🌌', bonus: 1.15, description: 'Ghost lights dance! +15% earnings' },
];

// ========================== EXPLORE EVENTS ===================================
const EXPLORE_EVENTS = [
  { text: '🦴 You found a pile of bones! Sold for {amount} Rot Points.', reward: [50, 150], xp: 15 },
  { text: '🧠 A fresh brain! Worth {amount} Rot Points on the black market.', reward: [80, 200], xp: 20 },
  { text: '⚰️ An abandoned coffin with {amount} Rot Points inside!', reward: [100, 250], xp: 25 },
  { text: '🪦 An old gravestone had {amount} Rot Points hidden beneath it.', reward: [60, 180], xp: 15 },
  { text: '💀 A skeleton dropped {amount} Rot Points as it crumbled.', reward: [40, 120], xp: 10 },
  { text: '🧟 You stumbled into a zombie... but it dropped {amount} Rot Points!', reward: [70, 200], xp: 20 },
  { text: '🔮 A mystical artifact! You sell it for {amount} Rot Points.', reward: [150, 350], xp: 35 },
  { text: '🏚️ An abandoned crypt yielded {amount} Rot Points.', reward: [90, 220], xp: 20 },
  { text: '⚗️ Alchemist remains... and {amount} Rot Points worth of potions.', reward: [110, 280], xp: 30 },
  { text: '🗡️ A cursed blade! Sold for {amount} Rot Points.', reward: [120, 300], xp: 30 },
];

// ========================== DYNAMIC EVENTS ===================================
const DYNAMIC_EVENTS = [
  { name: 'Zombie Horde Attack', emoji: '🧟', chance: 0.15, reward: [200, 500], xp: 50, description: 'A horde attacks! Fight them off and loot the remains.' },
  { name: 'Survivor Encounter', emoji: '🏃', chance: 0.12, reward: [150, 400], xp: 40, description: 'You encounter survivors... they drop loot as they flee.' },
  { text: 'Loot Drop', emoji: '💎', chance: 0.20, reward: [100, 300], xp: 30, description: 'A mysterious loot drop appears!' },
  { name: 'Boss Spawn', emoji: '👹', chance: 0.05, reward: [500, 1000], xp: 100, description: 'A rare boss appears! Defeat it for massive rewards.' },
  { name: 'Treasure Chest', emoji: '📦', chance: 0.18, reward: [250, 600], xp: 60, description: 'You discover a hidden treasure chest!' },
];

// ========================== DAILY CHALLENGES =================================
const DAILY_CHALLENGES = [
  { name: 'Zombie Slayer', description: 'Kill 5 players in PvP', target: 5, type: 'pvp_kills', reward: 1000, xp: 200 },
  { name: 'Grave Robber', description: 'Loot 10 graves', target: 10, type: 'loot_count', reward: 800, xp: 150 },
  { name: 'Brain Collector', description: 'Complete 5 brain hunts', target: 5, type: 'brainhunt_count', reward: 750, xp: 140 },
  { name: 'Boss Hunter', description: 'Defeat 3 bosses', target: 3, type: 'boss_kills', reward: 1500, xp: 300 },
  { name: 'Crypt Crawler', description: 'Complete 5 crypt runs', target: 5, type: 'crypt_count', reward: 1200, xp: 250 },
  { name: 'Earning Spree', description: 'Earn 5000 Rot Points', target: 5000, type: 'earn_rot', reward: 2000, xp: 400 },
  { name: 'Social Butterfly', description: 'Interact with 10 different users', target: 10, type: 'social_interactions', reward: 600, xp: 120 },
];

// ========================== SKILL TREES ======================================
const SKILL_TREES = {
  'Combat': {
    'Zombie Brawler': { cost: 5, effect: '+10% PvP attack', requires: null },
    'Bone Breaker': { cost: 10, effect: '+20% PvP attack', requires: 'Zombie Brawler' },
    'Death Strike': { cost: 20, effect: '+30% PvP attack, chance to insta-kill', requires: 'Bone Breaker' },
    'Rot Armor': { cost: 5, effect: '+10% PvP defense', requires: null },
    'Necrotic Shield': { cost: 10, effect: '+20% PvP defense', requires: 'Rot Armor' },
    'Immortal Shell': { cost: 20, effect: '+30% PvP defense, damage reflection', requires: 'Necrotic Shield' },
  },
  'Economy': {
    'Scavenger': { cost: 5, effect: '+10% earning bonus', requires: null },
    'Grave Master': { cost: 10, effect: '+20% earning bonus', requires: 'Scavenger' },
    'Rot King': { cost: 20, effect: '+30% earning bonus, double daily bonus', requires: 'Grave Master' },
    'XP Hunter': { cost: 5, effect: '+10% XP gain', requires: null },
    'Brain Eater': { cost: 10, effect: '+20% XP gain', requires: 'XP Hunter' },
    'Soul Devourer': { cost: 20, effect: '+30% XP gain, bonus on level up', requires: 'Brain Eater' },
  },
  'Social': {
    'Pack Leader': { cost: 5, effect: '+10% horde bonuses', requires: null },
    'Horde Master': { cost: 10, effect: '+20% horde bonuses', requires: 'Pack Leader' },
    'Zombie King': { cost: 20, effect: '+30% horde bonuses, command respect', requires: 'Horde Master' },
    'Soul Binder': { cost: 5, effect: '+10% soul bond bonuses', requires: null },
    'Eternal Bond': { cost: 10, effect: '+20% soul bond bonuses', requires: 'Soul Binder' },
    'Undead Union': { cost: 20, effect: '+30% soul bond bonuses, shared powers', requires: 'Eternal Bond' },
  },
};

// ========================== PRESTIGE REWARDS ====================================
const PRESTIGE_REWARDS = {
  1: { title: 'Risen', bonus: 1.1, description: '+10% all earnings' },
  2: { title: 'Revenant', bonus: 1.15, description: '+15% all earnings' },
  3: { title: 'Lich', bonus: 1.2, description: '+20% all earnings' },
  4: { title: 'Death Lord', bonus: 1.25, description: '+25% all earnings' },
  5: { title: 'Necromancer', bonus: 1.3, description: '+30% all earnings' },
  10: { title: 'Zombie King', bonus: 1.5, description: '+50% all earnings, legendary status' },
};

// ========================== EXPANDED ACHIEVEMENTS ============================
const ACHIEVEMENTS = [
  { id: 'first_rot', name: 'First Rot', description: 'Earn your first 100 Rot Points', reward: 50 },
  { id: 'level_5', name: 'Rising Dead', description: 'Reach level 5', reward: 200 },
  { id: 'level_10', name: 'Veteran Zombie', description: 'Reach level 10', reward: 500 },
  { id: 'level_20', name: 'Elite Undead', description: 'Reach level 20', reward: 1000 },
  { id: 'pvp_10', name: 'Zombie Warrior', description: 'Win 10 PvP fights', reward: 800 },
  { id: 'pvp_50', name: 'Death Dealer', description: 'Win 50 PvP fights', reward: 2000 },
  { id: 'boss_10', name: 'Boss Slayer', description: 'Defeat 10 bosses', reward: 1500 },
  { id: 'prestige_1', name: 'Risen', description: 'Complete first prestige', reward: 1000 },
  { id: 'prestige_5', name: 'Master of Death', description: 'Complete 5 prestiges', reward: 5000 },
  { id: 'horde_leader', name: 'Horde Leader', description: 'Create a horde', reward: 500 },
  { id: 'soulbond', name: 'Eternal Bond', description: 'Form a soul bond', reward: 300 },
  { id: 'millionaire', name: 'Rot Millionaire', description: 'Earn 1 million Rot Points', reward: 2000 },
  { id: 'collector', name: 'Collector', description: 'Collect 10 rare items', reward: 1500 },
  { id: 'skill_master', name: 'Skill Master', description: 'Max out a skill tree', reward: 3000 },
];

// ========================== QUEST SYSTEM =====================================
const DAILY_QUESTS = [
  { id: 'daily_work', name: 'Daily Grind', description: 'Complete 5 work commands', target: 5, type: 'work', reward: 500, xp: 100 },
  { id: 'daily_explore', name: 'Wanderer', description: 'Explore 3 times', target: 3, type: 'explore', reward: 400, xp: 80 },
  { id: 'daily_pvp', name: 'Fighter', description: 'Win 2 PvP battles', target: 2, type: 'pvp_win', reward: 600, xp: 120 },
  { id: 'daily_boss', name: 'Boss Hunter', description: 'Defeat 1 boss', target: 1, type: 'boss_kill', reward: 800, xp: 150 },
];

const STORY_CHAPTERS = [
  { id: 1, name: 'The Awakening', description: 'You rise from the grave...', unlockLevel: 1, reward: 200, xp: 50 },
  { id: 2, name: 'First Hunt', description: 'Your first brain hunt begins...', unlockLevel: 3, reward: 400, xp: 100 },
  { id: 3, name: 'Grave Secrets', description: 'The crypts call to you...', unlockLevel: 5, reward: 600, xp: 150 },
  { id: 4, name: 'Horde Formation', description: 'You gather the undead...', unlockLevel: 7, reward: 800, xp: 200 },
  { id: 5, name: 'Boss Confrontation', description: 'Face the Grave Keeper...', unlockLevel: 10, reward: 1000, xp: 250 },
];

const BOSS_LORE = {
  'Grave Keeper': 'The ancient guardian of the cemetery, risen to protect the dead from the living.',
  'Skeleton King': 'A fallen monarch whose bones still remember the throne.',
  'Lich Lord': 'A powerful necromancer who achieved immortality through dark magic.',
  'Plague Doctor': 'A healer who became death itself, spreading disease instead of cure.',
  'Death Knight': 'The ultimate warrior of the undead, wielding death itself as a weapon.',
};

class Debv22GameSystem {
  constructor(botInstance) {
    this.bot = botInstance;
    this.gameData = new Map(); // username -> userData
    this.hordes = new Map();   // hordeName -> hordeData
    this.soulBondRequests = new Map(); // username -> targetUsername (pending proposals)
    this.activeTrivia = new Map(); // username -> { question, answers, prize, xpPrize }
    this.activeBlackjack = new Map(); // username -> { playerHand, dealerHand, bet, roomName }
    this.pendingModExpiry = new Map(); // username -> { tier, expiry, announced }
    // New systems
    this.activeDuels = new Map(); // username -> { challenger, target, stake, roomName, accepted }
    this.tradeRequests = new Map(); // username -> { from, to, items, roomName }
    this.activeEvents = []; // Currently active dynamic events
    // Minigames
    this.activeDice = new Map(); // username -> { bet, roomName }
    this.activeRaces = new Map(); // raceId -> { participants, bet, roomName }
    this.activePoker = new Map(); // username -> { hand, bet, roomName }
    this.activeQuizzes = new Map(); // username -> { question, answers, prize, xpPrize }

    // Auto-cleanup expired interactions every 60s
    setInterval(() => this._cleanupExpiredInteractions(), 60 * 1000);
  }

  _cleanupExpiredInteractions() {
    const now = Date.now();

    // Duels — refund challenger's stake
    for (const [key, duel] of this.activeDuels) {
      if (duel.expiresAt && duel.expiresAt < now) {
        const challengerUd = this.gameData.get(duel.challenger.toLowerCase());
        if (challengerUd && !this.isOwner(duel.challenger)) {
          challengerUd.rotPoints += duel.stake;
        }
        this.activeDuels.delete(key);
      }
    }

    // Trade requests — no rot deducted, just expire
    for (const [key, trade] of this.tradeRequests) {
      if (trade.expiresAt && trade.expiresAt < now) {
        this.tradeRequests.delete(key);
      }
    }

    // Soul bond proposals — no rot, just expire
    for (const [key, bond] of this.soulBondRequests) {
      if (bond && bond.expiresAt && bond.expiresAt < now) {
        this.soulBondRequests.delete(key);
      }
    }

    // Trivia / riddle — no rot, just expire
    for (const [key, trivia] of this.activeTrivia) {
      if (trivia.expiresAt && trivia.expiresAt < now) {
        this.activeTrivia.delete(key);
      }
    }

    // Quizzes — no rot, just expire
    for (const [key, quiz] of this.activeQuizzes) {
      if (quiz.expiresAt && quiz.expiresAt < now) {
        this.activeQuizzes.delete(key);
      }
    }

    // Blackjack — refund bet
    for (const [key, bj] of this.activeBlackjack) {
      if (bj.expiresAt && bj.expiresAt < now) {
        const ud = this.gameData.get(key);
        if (ud && !this.isOwner(bj.username)) ud.rotPoints += bj.bet;
        this.activeBlackjack.delete(key);
      }
    }

    // Poker — refund bet
    for (const [key, game] of this.activePoker) {
      if (game.expiresAt && game.expiresAt < now) {
        const ud = this.gameData.get(key);
        if (ud && !this.isOwner(game.username)) ud.rotPoints += game.bet;
        this.activePoker.delete(key);
      }
    }

    // Races — refund all participants' bets
    for (const [raceId, race] of this.activeRaces) {
      if (race.expiresAt && race.expiresAt < now) {
        for (const p of race.participants) {
          const ud = this.gameData.get(p.username.toLowerCase());
          if (ud && !this.isOwner(p.username)) ud.rotPoints += p.bet;
        }
        this.activeRaces.delete(raceId);
      }
    }

    // Dice — resolves instantly, just clean up stale entries
    for (const [key, dice] of this.activeDice) {
      if (dice.expiresAt && dice.expiresAt < now) {
        this.activeDice.delete(key);
      }
    }
  }

  // ========================== OWNER CHECK ====================================
  isOwner(username) {
    if (!username) return false;
    return this.bot.isOwner(username);
  }

  // ========================== USER DATA ======================================
  getUser(username) {
    const key = username.toLowerCase();
    if (!this.gameData.has(key)) {
      this.gameData.set(key, this._createNewUser(username));
    }
    return this.gameData.get(key);
  }

  _createNewUser(username) {
    const powers = {};
    for (const name of Object.keys(ZOMBIE_POWERS)) {
      powers[name] = { level: 1, xp: 0, maxXp: 100 };
    }
    return {
      username: username,
      rotPoints: 1000,
      totalEarned: 0,
      level: 1,
      xp: 0,
      xpToNext: 120,  // level * 100 * 1.2^level
      prestige: 0,
      powers: powers,
      pvpStats: { wins: 0, losses: 0, rating: 1000 },
      inventory: {},
      equipment: { weapon: null, armor: null, helmet: null }, // Equipment slots
      collectibles: [], // Rare collectible items
      friends: [],
      mentor: null,
      students: [],
      mentorCount: 0,
      soulBond: null,
      soulBondDate: null,
      horde: null,
      hordeRank: null,
      musicTokens: 0,
      tempMod: null,      // { tier: 'mod'|'super', expiry: timestamp }
      // New systems
      skillPoints: 0,     // Points to spend in skill trees
      skills: {},         // Unlocked skills { 'Combat.Zombie Brawler': true }
      dailyChallenge: null, // Current daily challenge { id, progress, completed }
      dailyChallengeProgress: {}, // Progress tracking
      quests: [],         // Active quests
      completedQuests: [], // Completed quest IDs
      storyProgress: 0,  // Current story chapter
      eventPoints: 0,    // Seasonal event currency
      lastEventCheck: 0, // Last time events were checked
      // Interactive features
      pendingDuel: null,  // { challenger, target, stake, roomName }
      activeBets: [],     // Active bets
      tradeRequests: [],  // Pending trade requests
      // Cooldowns
      lastDaily: 0,
      lastWork: 0,
      lastBrainhunt: 0,
      lastLoot: 0,
      lastStitch: 0,
      lastNecro: 0,
      lastMoan: 0,
      lastInfect: 0,
      lastGroan: 0,
      lastHaunt: 0,
      lastPvP: 0,
      lastRaid: 0,
      lastCrypt: 0,
      lastExplore: 0,
      lastProphecy: 0,
      lastVision: 0,
      lastPlague: 0,
      lastSlots: 0,
      lastRoulette: 0,
      lastLottery: 0,
      // Active buffs
      prophecyBonus: 0,
      prophecyExpiry: 0,
      visionBonus: 0,
      visionExpiry: 0,
      plagueBonus: 0,
      plagueExpiry: 0,
      plagueType: null,
      boneArmorExpiry: 0,
      brainJuiceExpiry: 0,
      graveDirtExpiry: 0,
      // Stats
      joinDate: Date.now(),
      achievements: [],
      totalPvPFights: 0,
    };
  }

  // ========================== XP / LEVELING ==================================
  _xpForLevel(level) {
    return Math.floor(level * 100 * Math.pow(1.2, level));
  }

  addXP(username, userData, amount) {
    const bonuses = this.calculateBonuses(username, userData);
    // Brain Juice buff: +25% XP
    if (userData.brainJuiceExpiry > Date.now()) {
      amount = Math.floor(amount * 1.25);
    }
    const finalXP = Math.floor(amount * bonuses.xpMultiplier);
    userData.xp += finalXP;
    let leveledUp = false;
    while (userData.xp >= userData.xpToNext) {
      userData.xp -= userData.xpToNext;
      userData.level++;
      userData.xpToNext = this._xpForLevel(userData.level);
      // Grant skill points on level up (1 per level, 2 every 5 levels, 3 every 10 levels)
      const skillPointsGained = userData.level % 10 === 0 ? 3 : (userData.level % 5 === 0 ? 2 : 1);
      userData.skillPoints = (userData.skillPoints || 0) + skillPointsGained;
      leveledUp = true;
    }
    return { finalXP, leveledUp, newLevel: userData.level };
  }

  // ========================== POWER LEVELING =================================
  addPowerXP(userData, powerName, xpGain) {
    const power = userData.powers[powerName];
    if (!power || power.level >= 10) return null;
    power.xp += xpGain;
    let leveledUp = false;
    while (power.xp >= power.maxXp && power.level < 10) {
      power.xp -= power.maxXp;
      power.level++;
      power.maxXp = Math.floor(100 * Math.pow(1.2, power.level));
      leveledUp = true;
    }
    return leveledUp ? power.level : null;
  }

  // ========================== SOCIAL BONUSES =================================
  calculateBonuses(username, userData) {
    const bonuses = { rotMultiplier: 1.0, xpMultiplier: 1.0, sources: [] };
    const now = Date.now();

    // Owner 2x bonus
    if (this.isOwner(username)) {
      bonuses.rotMultiplier *= 2.0;
      bonuses.xpMultiplier *= 1.5;
      bonuses.sources.push('👑 Owner (2x Rot, 1.5x XP)');
    }

    // Horde: +50% Rot, +30% XP
    if (userData.horde) {
      bonuses.rotMultiplier += 0.50;
      bonuses.xpMultiplier += 0.30;
      bonuses.sources.push('🏴 Horde (+50% Rot, +30% XP)');
    }

    // Soul Bond: +25% Rot, +15% XP
    if (userData.soulBond) {
      bonuses.rotMultiplier += 0.25;
      bonuses.xpMultiplier += 0.15;
      bonuses.sources.push('💀 Soul Bond (+25% Rot, +15% XP)');
    }

    // Friends: +2% per friend (max +20%)
    if (userData.friends && userData.friends.length > 0) {
      const friendBonus = Math.min(userData.friends.length * 0.02, 0.20);
      bonuses.rotMultiplier += friendBonus;
      bonuses.xpMultiplier += friendBonus * 0.5;
      bonuses.sources.push(`🧟 Friends (+${Math.round(friendBonus * 100)}% Rot)`);
    }

    // Mentor: +5% per session (max 25% XP)
    if (userData.mentorCount > 0) {
      const mentorBonus = Math.min(userData.mentorCount * 0.05, 0.25);
      bonuses.xpMultiplier += mentorBonus;
      bonuses.sources.push(`📖 Mentor (+${Math.round(mentorBonus * 100)}% XP)`);
    }

    // Prophecy buff
    if (userData.prophecyBonus > 0 && userData.prophecyExpiry > now) {
      bonuses.rotMultiplier *= userData.prophecyBonus;
      bonuses.xpMultiplier *= userData.prophecyBonus;
      bonuses.sources.push(`🔮 Prophecy (${userData.prophecyBonus}x)`);
    }

    // Death Vision buff
    if (userData.visionBonus > 0 && userData.visionExpiry > now) {
      bonuses.rotMultiplier *= userData.visionBonus;
      bonuses.xpMultiplier *= userData.visionBonus;
      bonuses.sources.push(`💀 Death Vision (${userData.visionBonus}x)`);
    }

    // Plague Forecast buff
    if (userData.plagueBonus > 0 && userData.plagueExpiry > now) {
      bonuses.rotMultiplier *= userData.plagueBonus;
      bonuses.sources.push(`${userData.plagueType || '🌫️'} Plague (${userData.plagueBonus}x)`);
    }

    // Grave Dirt buff: +15%
    if (userData.graveDirtExpiry > now) {
      bonuses.rotMultiplier *= 1.15;
      bonuses.sources.push('🪦 Grave Dirt (+15%)');
    }

    return bonuses;
  }

  // ========================== COOLDOWN CHECK =================================
  _checkCooldown(userData, field, cooldownMs, username) {
    if (this.isOwner(username)) return true; // Owner bypasses all cooldowns
    const now = Date.now();
    if (now - userData[field] < cooldownMs) {
      return false;
    }
    return true;
  }

  _formatCooldown(userData, field, cooldownMs) {
    const remaining = cooldownMs - (Date.now() - userData[field]);
    if (remaining <= 0) return 'Ready!';
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    if (mins > 0) return `${mins}m ${secs}s`;
    return `${secs}s`;
  }

  // ========================== PROGRESS TRACKING ================================

  // Track quest and daily challenge progress for a given action type.
  // Returns an extra suffix string (e.g. "🎯 Challenge complete!") or ''.
  _trackProgress(username, ud, type, amount = 1) {
    let suffix = '';

    // Daily challenge
    if (ud.dailyChallenge && !ud.dailyChallenge.completed && ud.dailyChallenge.type === type) {
      ud.dailyChallenge.progress = Math.min(
        ud.dailyChallenge.progress + amount,
        ud.dailyChallenge.target
      );
      if (ud.dailyChallenge.progress >= ud.dailyChallenge.target) {
        ud.dailyChallenge.completed = true;
        ud.rotPoints += ud.dailyChallenge.reward;
        const xpResult = this.addXP(username, ud, ud.dailyChallenge.xp);
        suffix += ` 🎯 **Challenge complete: ${ud.dailyChallenge.name}!** +${ud.dailyChallenge.reward}🦴 +${xpResult.finalXP}XP`;
      }
    }

    // Active quests
    const completedNow = [];
    for (const q of ud.quests || []) {
      if (!q.completed && q.type === type) {
        q.progress = Math.min((q.progress || 0) + amount, q.target);
        if (q.progress >= q.target) {
          q.completed = true;
          ud.rotPoints += q.reward;
          const xpResult = this.addXP(username, ud, q.xp);
          suffix += ` 📜 **Quest complete: ${q.name}!** +${q.reward}🦴 +${xpResult.finalXP}XP`;
          completedNow.push(q);
        }
      }
    }
    // Move finished quests to completedQuests and remove from active list
    if (completedNow.length > 0) {
      if (!ud.completedQuests) ud.completedQuests = [];
      for (const q of completedNow) {
        ud.completedQuests.push({ name: q.name, completedAt: Date.now() });
      }
      ud.quests = (ud.quests || []).filter(q => !q.completed);
    }

    return suffix;
  }

  // Randomly trigger a dynamic event (adds to activeEvents with expiry).
  // Returns a broadcast string if triggered, otherwise ''.
  _checkAndTriggerEvent() {
    // Clean up expired events
    const now = Date.now();
    this.activeEvents = this.activeEvents.filter(e => e.expiresAt > now);

    // Only trigger if no current event active
    if (this.activeEvents.length > 0) return '';

    for (const def of DYNAMIC_EVENTS) {
      if (Math.random() < (def.chance || 0.05)) {
        const eventName = def.name || def.text || 'Mysterious Event';
        const event = {
          ...def,
          name: eventName,
          triggeredAt: now,
          expiresAt: now + 30 * 60 * 1000, // 30 minutes
        };
        this.activeEvents.push(event);
        return ` 🌟 **EVENT: ${eventName}** — ${def.description} Use .events to claim! (30 min)`;
      }
    }
    return '';
  }

  // ========================== EARNING COMMANDS ================================

  _earnCommand(username, userData, opts) {
    const { field, cooldownMs, baseReward, levelScale, baseXP, xpScale, powerName, flavorText, actionType } = opts;
    if (!this._checkCooldown(userData, field, cooldownMs, username)) {
      return `🦴 ${username}, you need to wait ${this._formatCooldown(userData, field, cooldownMs)} before ${flavorText} again.`;
    }
    userData[field] = Date.now();

    const bonuses = this.calculateBonuses(username, userData);
    let reward = baseReward + (userData.level * levelScale);
    reward = Math.floor(reward * bonuses.rotMultiplier);

    userData.rotPoints += reward;
    userData.totalEarned += reward;

    let response = `🦴 ${username} ${flavorText} and earned **${reward} Rot Points**!`;

    // XP
    if (baseXP > 0) {
      const xpAmount = baseXP + (userData.level * (xpScale || 0));
      const xpResult = this.addXP(username, userData, xpAmount);
      response += ` (+${xpResult.finalXP} XP)`;
      if (xpResult.leveledUp) {
        response += ` 🎉 **LEVEL UP! You are now level ${xpResult.newLevel}!**`;
      }
    }

    // Power XP
    if (powerName && userData.powers[powerName]) {
      const powerXP = 10 + userData.level * 2;
      const powerLevelUp = this.addPowerXP(userData, powerName, powerXP);
      if (powerLevelUp) {
        response += ` ⚡ ${powerName} reached level ${powerLevelUp}!`;
      }
    }

    // Quest / challenge progress
    if (actionType) response += this._trackProgress(username, userData, actionType);
    response += this._trackProgress(username, userData, 'earn_rot', reward);

    // Random event trigger (low chance)
    if (Math.random() < 0.08) response += this._checkAndTriggerEvent();

    return response;
  }

  cmdBalance(username) {
    const ud = this.getUser(username);
    const tokens = ud.musicTokens || 0;
    return `🦴 ${username} | Rot Points: **${ud.rotPoints}** | Level: ${ud.level} | XP: ${ud.xp}/${ud.xpToNext} | Music Tokens: ${tokens} | Prestige: ${ud.prestige}`;
  }

  cmdDaily(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastDaily', cooldownMs: 24 * 60 * 60 * 1000,
      baseReward: 1000, levelScale: 100, baseXP: 50, xpScale: 5,
      powerName: null, flavorText: 'collected daily rot'
    });
  }

  cmdWork(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastWork', cooldownMs: 15 * 60 * 1000,
      baseReward: 500, levelScale: 50, baseXP: 30, xpScale: 3,
      powerName: null, flavorText: 'scavenged the wasteland', actionType: 'work'
    });
  }

  cmdBrainhunt(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastBrainhunt', cooldownMs: 15 * 60 * 1000,
      baseReward: 200, levelScale: 20, baseXP: 50, xpScale: 5,
      powerName: 'Brain Hunting', flavorText: 'went brain hunting', actionType: 'brainhunt_count'
    });
  }

  cmdLoot(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastLoot', cooldownMs: 8 * 60 * 1000,
      baseReward: 150, levelScale: 15, baseXP: 40, xpScale: 4,
      powerName: 'Grave Robbing', flavorText: 'looted graves', actionType: 'loot_count'
    });
  }

  cmdStitch(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastStitch', cooldownMs: 15 * 60 * 1000,
      baseReward: 300, levelScale: 30, baseXP: 75, xpScale: 7,
      powerName: 'Corpse Stitching', flavorText: 'stitched body parts together'
    });
  }

  cmdNecro(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastNecro', cooldownMs: 35 * 60 * 1000,
      baseReward: 500, levelScale: 50, baseXP: 125, xpScale: 12,
      powerName: 'Necromancy', flavorText: 'performed a necromancy ritual'
    });
  }

  cmdMoan(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastMoan', cooldownMs: 20 * 60 * 1000,
      baseReward: 180, levelScale: 18, baseXP: 45, xpScale: 4,
      powerName: 'Zombie Moaning', flavorText: 'moaned into the void'
    });
  }

  cmdInfect(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastInfect', cooldownMs: 12 * 60 * 1000,
      baseReward: 350, levelScale: 35, baseXP: 85, xpScale: 8,
      powerName: 'Infection', flavorText: 'spread the infection'
    });
  }

  cmdGroan(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastGroan', cooldownMs: 6 * 60 * 1000,
      baseReward: 120, levelScale: 12, baseXP: 30, xpScale: 3,
      powerName: 'Undead Charisma', flavorText: 'groaned a message to the living'
    });
  }

  cmdProjectHaunt(username) {
    const ud = this.getUser(username);
    return this._earnCommand(username, ud, {
      field: 'lastHaunt', cooldownMs: 30 * 60 * 1000,
      baseReward: 400, levelScale: 40, baseXP: 100, xpScale: 10,
      powerName: 'Shambling', flavorText: 'haunted the living world'
    });
  }

  // ========================== SHOP ==========================================
  cmdShop(username, roomName) {
    const items = Object.entries(SHOP_ITEMS);
    
    // Split into categories
    const consumables = items.filter(([name, item]) => !item.stats && item.effect !== 'collectible' && !['mod-for-a-day', 'super-for-a-day', 'resurrection token', 'horde banner'].includes(name));
    const equipment = items.filter(([name, item]) => item.stats);
    const collectibles = items.filter(([name, item]) => item.effect === 'collectible');
    const special = items.filter(([name]) => ['mod-for-a-day', 'super-for-a-day', 'resurrection token', 'horde banner'].includes(name));
    
    // Send first message immediately
    const firstMsg = `🏪 **Zombie Shop** — .buy <item name>${this.isOwner(username) ? ' (Free!)' : ''}`;
    
    // Queue remaining messages with delays (like .help does)
    const messages = [];
    
    if (consumables.length > 0) {
      const consumableLines = [];
      for (let i = 0; i < consumables.length; i += 3) {
        const chunk = consumables.slice(i, i + 3).map(([name, item]) => `${item.emoji} ${name}: ${item.cost}🦴`).join(' | ');
        consumableLines.push(chunk);
      }
      messages.push('**Consumables:** ' + consumableLines.join(' || '));
    }
    
    if (equipment.length > 0) {
      const equipmentLines = [];
      for (let i = 0; i < equipment.length; i += 3) {
        const chunk = equipment.slice(i, i + 3).map(([name, item]) => `${item.emoji} ${name}: ${item.cost}🦴`).join(' | ');
        equipmentLines.push(chunk);
      }
      messages.push('**Equipment:** ' + equipmentLines.join(' || '));
    }
    
    if (collectibles.length > 0) {
      const collectibleLines = [];
      for (let i = 0; i < collectibles.length; i += 3) {
        const chunk = collectibles.slice(i, i + 3).map(([name, item]) => `${item.emoji} ${name}: ${item.cost}🦴`).join(' | ');
        collectibleLines.push(chunk);
      }
      messages.push('**Collectibles:** ' + collectibleLines.join(' || '));
    }
    
    if (special.length > 0) {
      const specialLines = [];
      for (let i = 0; i < special.length; i += 3) {
        const chunk = special.slice(i, i + 3).map(([name, item]) => `${item.emoji} ${name}: ${item.cost}🦴`).join(' | ');
        specialLines.push(chunk);
      }
      messages.push('**Special:** ' + specialLines.join(' || '));
    }
    
    // Queue additional messages with delays
    for (let i = 0; i < messages.length; i++) {
      setTimeout(() => {
        this.bot.queueMessage(roomName, messages[i], { force: true, username });
      }, (i + 1) * 1500);
    }
    
    return firstMsg;
  }

  cmdBuy(username, args) {
    if (args.length === 0) return '🦴 Usage: .buy <item name>';
    const itemName = args.join(' ').toLowerCase();
    const item = SHOP_ITEMS[itemName];
    if (!item) return `🦴 Item "${itemName}" not found. Use .shop to see available items.`;

    const ud = this.getUser(username);
    const isFree = this.isOwner(username);

    if (!isFree && ud.rotPoints < item.cost) {
      return `🦴 Not enough Rot Points! You need ${item.cost} but have ${ud.rotPoints}.`;
    }

    if (!isFree) {
      ud.rotPoints -= item.cost;
    }

    // Apply effect
    const now = Date.now();
    switch (item.effect) {
      case 'rot_potion':
        ud.rotPoints += 200;
        ud.inventory['Rot Potion'] = (ud.inventory['Rot Potion'] || 0) + 1;
        return `🧪 ${username} drank a Rot Potion! +200 Rot Points. Balance: ${ud.rotPoints} 🦴`;

      case 'bone_armor':
        ud.boneArmorExpiry = now + 60 * 60 * 1000; // 1hr
        ud.inventory['Bone Armor'] = (ud.inventory['Bone Armor'] || 0) + 1;
        return `🦴 ${username} equipped Bone Armor! +10% PvP defense for 1 hour.`;

      case 'brain_juice':
        ud.brainJuiceExpiry = now + 30 * 60 * 1000; // 30min
        ud.inventory['Brain Juice'] = (ud.inventory['Brain Juice'] || 0) + 1;
        return `🧠 ${username} chugged Brain Juice! +25% XP for 30 minutes.`;

      case 'grave_dirt':
        ud.graveDirtExpiry = now + 60 * 60 * 1000; // 1hr
        ud.inventory['Grave Dirt'] = (ud.inventory['Grave Dirt'] || 0) + 1;
        return `🪦 ${username} rubbed Grave Dirt on themselves! +15% earning bonus for 1 hour.`;

      case 'music_request':
        ud.musicTokens = (ud.musicTokens || 0) + 1;
        ud.inventory['Music Request'] = (ud.inventory['Music Request'] || 0) + 1;
        return `🎵 ${username} purchased a Music Request token! Tokens: ${ud.musicTokens}. Use .play to play music.`;

      case 'mod_day': {
        ud.tempMod = { tier: 'mod', expiry: now + 24 * 60 * 60 * 1000 };
        this.pendingModExpiry.set(username.toLowerCase(), ud.tempMod);
        return `🛡️ ${username} is now a **Mod-for-a-Day**! Mod permissions granted for 24 hours.`;
      }

      case 'super_day': {
        ud.tempMod = { tier: 'super', expiry: now + 24 * 60 * 60 * 1000 };
        this.pendingModExpiry.set(username.toLowerCase(), ud.tempMod);
        return `⚡ ${username} is now a **Super-for-a-Day**! Super permissions granted for 24 hours.`;
      }

      case 'resurrection': {
        // Prestige reset
        const oldLevel = ud.level;
        ud.prestige++;
        ud.level = 1;
        ud.xp = 0;
        ud.xpToNext = this._xpForLevel(1);
        ud.rotPoints += 5000 * ud.prestige; // Bonus for prestige
        ud.inventory['Resurrection Token'] = (ud.inventory['Resurrection Token'] || 0) + 1;
        return `💀 ${username} has been **RESURRECTED**! Prestige ${ud.prestige} achieved! Reset from level ${oldLevel} to 1 with +${5000 * ud.prestige} bonus Rot Points!`;
      }

      case 'horde_banner':
        ud.inventory['Horde Banner'] = (ud.inventory['Horde Banner'] || 0) + 1;
        return `🏴 ${username} purchased a Horde Banner! Use .horde create <name> to create your Horde.`;

      // New consumables
      case 'zombie_coffee':
        ud.inventory['Zombie Coffee'] = (ud.inventory['Zombie Coffee'] || 0) + 1;
        return `☕ ${username} purchased Zombie Coffee! +20% speed for 1hr. Use from inventory.`;

      case 'rot_burger':
        ud.rotPoints += 300;
        const xpResult = this.addXP(username, ud, 50);
        ud.inventory['Rot Burger'] = (ud.inventory['Rot Burger'] || 0) + 1;
        return `🍔 ${username} ate a Rot Burger! +300🦴 +50 XP${xpResult.leveledUp ? ` 🎉 **LEVEL UP!**` : ''}`;

      case 'soul_elixir':
        ud.inventory['Soul Elixir'] = (ud.inventory['Soul Elixir'] || 0) + 1;
        return `🧪 ${username} purchased Soul Elixir! +50% XP for 1hr. Use from inventory.`;

      case 'death_candy':
        ud.rotPoints += 100;
        ud.inventory['Death Candy'] = (ud.inventory['Death Candy'] || 0) + 1;
        return `🍬 ${username} ate Death Candy! +100🦴`;

      // Equipment - check if item has stats (weapon/armor/helmet)
      default:
        if (item.stats) {
          // This is equipment
          const actualItemName = Object.keys(SHOP_ITEMS).find(k => SHOP_ITEMS[k] === item);
          if (item.stats.attack) {
            // Weapon
            ud.equipment = ud.equipment || { weapon: null, armor: null, helmet: null };
            ud.equipment.weapon = { name: actualItemName, stats: item.stats };
            return `🗡️ ${username} equipped ${actualItemName}! +${item.stats.attack} attack power.`;
          } else if (item.stats.defense && actualItemName.toLowerCase().includes('helmet')) {
            // Helmet
            ud.equipment = ud.equipment || { weapon: null, armor: null, helmet: null };
            ud.equipment.helmet = { name: actualItemName, stats: item.stats };
            return `⛑️ ${username} equipped ${actualItemName}! +${item.stats.defense} defense.`;
          } else if (item.stats.defense) {
            // Armor
            ud.equipment = ud.equipment || { weapon: null, armor: null, helmet: null };
            ud.equipment.armor = { name: actualItemName, stats: item.stats };
            return `🛡️ ${username} equipped ${actualItemName}! +${item.stats.defense} defense.`;
          }
        }
        // Fall through to default case for collectibles
        if (item.effect === 'collectible') {
          ud.collectibles = ud.collectibles || [];
          const actualItemName = Object.keys(SHOP_ITEMS).find(k => SHOP_ITEMS[k] === item);
          ud.collectibles.push(actualItemName);
          ud.inventory[actualItemName] = (ud.inventory[actualItemName] || 0) + 1;
          return `💎 ${username} obtained rare collectible: ${actualItemName}!`;
        }
        return `🦴 Purchased ${itemName}.`;
    }
  }

  // ========================== INVENTORY ======================================
  cmdInventory(username) {
    const ud = this.getUser(username);
    const items = Object.entries(ud.inventory).filter(([, count]) => count > 0);
    const lines = [];
    
    // Equipment
    if (ud.equipment && (ud.equipment.weapon || ud.equipment.armor || ud.equipment.helmet)) {
      lines.push('⚔️ **Equipped:**');
      if (ud.equipment.weapon) lines.push(`🗡️ Weapon: ${ud.equipment.weapon.name} (+${ud.equipment.weapon.stats.attack} attack)`);
      if (ud.equipment.armor) lines.push(`🛡️ Armor: ${ud.equipment.armor.name} (+${ud.equipment.armor.stats.defense} defense)`);
      if (ud.equipment.helmet) lines.push(`⛑️ Helmet: ${ud.equipment.helmet.name} (+${ud.equipment.helmet.stats.defense} defense)`);
    }
    
    // Items
    if (items.length > 0) {
      const itemList = items.map(([name, count]) => `${name}: x${count}`).join(' | ');
      lines.push(`🎒 **Items:** ${itemList}`);
    }
    
    // Collectibles
    if (ud.collectibles && ud.collectibles.length > 0) {
      lines.push(`💎 **Collectibles:** ${ud.collectibles.join(', ')}`);
    }
    
    if (lines.length === 0) return `🦴 ${username}'s inventory is empty. Visit .shop!`;
    return lines.join(' || ');
  }

  cmdGive(username, args) {
    if (args.length < 2) return '🦴 Usage: .give <user> <item>';
    const target = args[0];
    const itemName = args.slice(1).join(' ');
    const ud = this.getUser(username);
    const td = this.getUser(target);

    // Find item in inventory (case-insensitive)
    const invKey = Object.keys(ud.inventory).find(k => k.toLowerCase() === itemName.toLowerCase());
    if (!invKey || ud.inventory[invKey] <= 0) {
      return `🦴 You don't have "${itemName}" in your inventory.`;
    }

    ud.inventory[invKey]--;
    td.inventory[invKey] = (td.inventory[invKey] || 0) + 1;
    return `🦴 ${username} gave **${invKey}** to ${target}!`;
  }

  // ========================== LEVEL / STATS ==================================
  cmdLevel(username) {
    const ud = this.getUser(username);
    const bar = this._progressBar(ud.xp, ud.xpToNext, 15);
    return `🧟 ${username} | Level **${ud.level}** | XP: ${ud.xp}/${ud.xpToNext} ${bar} | Prestige: ${ud.prestige}`;
  }

  cmdStats(username) {
    const ud = this.getUser(username);
    const pvp = ud.pvpStats;
    let msg = `🧟 **${username}** | Lv${ud.level} | XP: ${ud.xp}/${ud.xpToNext} | Prestige: ${ud.prestige} | ${ud.rotPoints}🦴 (${ud.totalEarned} total) | PvP: ${pvp.wins}W/${pvp.losses}L Rating:${pvp.rating} | Horde: ${ud.horde || 'None'} | Bond: ${ud.soulBond || 'None'} | Friends: ${ud.friends.length} | Tokens: ${ud.musicTokens || 0}`;
    if (ud.tempMod && ud.tempMod.expiry > Date.now()) {
      const remaining = Math.floor((ud.tempMod.expiry - Date.now()) / 60000);
      msg += ` | ${ud.tempMod.tier === 'super' ? '⚡' : '🛡️'} ${ud.tempMod.tier}: ${remaining}m left`;
    }
    return msg;
  }

  // ========================== ZOMBIE POWERS ==================================
  cmdPowers(username) {
    const ud = this.getUser(username);
    const powerList = Object.entries(ud.powers).map(([name, data]) => `${name}: Lv${data.level}`).join(' | ');
    return `⚡ **${username}'s Zombie Powers** — ${powerList}`;
  }

  // ========================== PVP COMBAT =====================================
  cmdAttack(username, args, roomName) {
    if (args.length === 0) return '🦴 Usage: .attack <username>';
    const target = args[0];
    if (target.toLowerCase() === username.toLowerCase()) return '🧟 You can\'t attack yourself!';

    const attacker = this.getUser(username);
    const defender = this.getUser(target);

    // Cooldown check (5 min)
    if (!this._checkCooldown(attacker, 'lastPvP', 5 * 60 * 1000, username)) {
      return `🦴 ${username}, wait ${this._formatCooldown(attacker, 'lastPvP', 5 * 60 * 1000)} before attacking again.`;
    }

    // Cost
    if (attacker.rotPoints < 30 && !this.isOwner(username)) {
      return `🦴 You need 30 Rot Points to attack! You have ${attacker.rotPoints}.`;
    }
    if (!this.isOwner(username)) attacker.rotPoints -= 30;
    attacker.lastPvP = Date.now();
    attacker.totalPvPFights++;

    // Calculate damage
    const boneThrow = attacker.powers['Bone Throwing']?.level || 1;
    const rotResist = defender.powers['Rot Resistance']?.level || 1;

    let attackPower = (attacker.level * 10) + (boneThrow * 15) + Math.floor(Math.random() * 50);
    let defensePower = (defender.level * 8) + (rotResist * 12) + Math.floor(Math.random() * 40);

    // Owner damage bonus
    if (this.isOwner(username)) attackPower = Math.floor(attackPower * 1.5);

    // Bone Armor buff
    if (defender.boneArmorExpiry > Date.now()) defensePower = Math.floor(defensePower * 1.1);

    const attackerWins = attackPower > defensePower;
    const lootAmount = 50 + Math.floor(Math.random() * 151); // 50-200

    // ELO calculation
    const expectedA = 1 / (1 + Math.pow(10, (defender.pvpStats.rating - attacker.pvpStats.rating) / 400));
    const kFactor = 32;

    // Power XP for combat
    this.addPowerXP(attacker, 'Bone Throwing', 15);
    this.addPowerXP(defender, 'Rot Resistance', 10);

    if (attackerWins) {
      const actualLoot = Math.min(lootAmount, defender.rotPoints);
      attacker.rotPoints += actualLoot;
      defender.rotPoints = Math.max(0, defender.rotPoints - actualLoot);
      attacker.pvpStats.wins++;
      defender.pvpStats.losses++;
      attacker.pvpStats.rating = Math.round(attacker.pvpStats.rating + kFactor * (1 - expectedA));
      defender.pvpStats.rating = Math.round(defender.pvpStats.rating + kFactor * (0 - (1 - expectedA)));
      const xpResult = this.addXP(username, attacker, 40);
      const pvpProgress = this._trackProgress(username, attacker, 'pvp_win') + this._trackProgress(username, attacker, 'pvp_kills');
      return `⚔️ ${username} attacked ${target}! **${username} WINS!** 💀 Looted ${actualLoot} Rot Points! (ATK: ${attackPower} vs DEF: ${defensePower}) +${xpResult.finalXP} XP | Rating: ${attacker.pvpStats.rating}${xpResult.leveledUp ? ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**` : ''}${pvpProgress}`;
    } else {
      attacker.pvpStats.losses++;
      defender.pvpStats.wins++;
      attacker.pvpStats.rating = Math.round(attacker.pvpStats.rating + kFactor * (0 - expectedA));
      defender.pvpStats.rating = Math.round(defender.pvpStats.rating + kFactor * (1 - (1 - expectedA)));
      return `⚔️ ${username} attacked ${target}! **${target} DEFENDS!** 🛡️ (ATK: ${attackPower} vs DEF: ${defensePower}) | ${username} rating: ${attacker.pvpStats.rating}`;
    }
  }

  cmdPvP(username) {
    const ud = this.getUser(username);
    const pvp = ud.pvpStats;
    const winRate = pvp.wins + pvp.losses > 0 ? Math.round((pvp.wins / (pvp.wins + pvp.losses)) * 100) : 0;
    return `⚔️ **${username}'s PvP Stats** | Wins: ${pvp.wins} | Losses: ${pvp.losses} | Win Rate: ${winRate}% | Rating: ${pvp.rating} | Total Fights: ${ud.totalPvPFights}`;
  }

  // ========================== BOSS RAIDS =====================================
  cmdRaid(username) {
    const ud = this.getUser(username);
    if (!this._checkCooldown(ud, 'lastRaid', 10 * 60 * 1000, username)) {
      return `🦴 ${username}, wait ${this._formatCooldown(ud, 'lastRaid', 10 * 60 * 1000)} before raiding again.`;
    }
    if (ud.rotPoints < 30 && !this.isOwner(username)) {
      return `🦴 You need 30 Rot Points to raid! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= 30;
    ud.lastRaid = Date.now();

    // Scale boss to level
    const bossIndex = Math.min(Math.floor(ud.level / 5), BOSSES.length - 1);
    const boss = BOSSES[bossIndex];

    // Combat
    const playerPower = (ud.level * 12) + Math.floor(Math.random() * 60) + (ud.powers['Necromancy']?.level || 1) * 8;
    const bossPower = boss.hp + Math.floor(Math.random() * boss.attack * 2);

    if (playerPower >= bossPower * 0.6) {
      // Win
      const reward = boss.reward[0] + Math.floor(Math.random() * (boss.reward[1] - boss.reward[0]));
      const bonuses = this.calculateBonuses(username, ud);
      const finalReward = Math.floor(reward * bonuses.rotMultiplier);
      ud.rotPoints += finalReward;
      ud.totalEarned += finalReward;
      const xpResult = this.addXP(username, ud, boss.xp);
      const bossProgress = this._trackProgress(username, ud, 'boss_kill') + this._trackProgress(username, ud, 'boss_kills');
      return `⚔️ **RAID: ${boss.name}** | ${username} DEFEATS the ${boss.name}! 💀 +${finalReward} Rot Points, +${xpResult.finalXP} XP! (Power: ${playerPower} vs Boss: ${bossPower})${xpResult.leveledUp ? ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**` : ''}${bossProgress}`;
    } else {
      return `⚔️ **RAID: ${boss.name}** | The ${boss.name} crushes ${username}! 💀 (Power: ${playerPower} vs Boss: ${bossPower}) Better luck next time.`;
    }
  }

  // ========================== CRYPT CRAWL ====================================
  cmdCrypt(username) {
    const ud = this.getUser(username);
    if (!this._checkCooldown(ud, 'lastCrypt', 10 * 60 * 1000, username)) {
      return `🦴 ${username}, wait ${this._formatCooldown(ud, 'lastCrypt', 10 * 60 * 1000)} before entering the crypt again.`;
    }
    if (ud.rotPoints < 25 && !this.isOwner(username)) {
      return `🦴 You need 25 Rot Points to enter the crypt! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= 25;
    ud.lastCrypt = Date.now();

    let totalReward = 0;
    let totalXP = 0;
    const encounters = [];

    for (let i = 0; i < 3; i++) {
      const monster = CRYPT_MONSTERS[Math.floor(Math.random() * CRYPT_MONSTERS.length)];
      const playerPower = (ud.level * 10) + Math.floor(Math.random() * 40);
      const monsterPower = monster.hp + Math.floor(Math.random() * monster.attack);

      if (playerPower >= monsterPower * 0.5) {
        const reward = monster.reward[0] + Math.floor(Math.random() * (monster.reward[1] - monster.reward[0]));
        totalReward += reward;
        totalXP += monster.xp;
        encounters.push(`${monster.name}✓+${reward}🦴`);
      } else {
        encounters.push(`${monster.name}✗`);
      }
    }

    const bonuses = this.calculateBonuses(username, ud);
    totalReward = Math.floor(totalReward * bonuses.rotMultiplier);
    ud.rotPoints += totalReward;
    ud.totalEarned += totalReward;
    const xpResult = this.addXP(username, ud, totalXP);
    let log = `⚰️ **CRYPT CRAWL** — ${username}: ${encounters.join(' | ')} — Total: +${totalReward}🦴 +${xpResult.finalXP}XP`;
    if (xpResult.leveledUp) log += ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**`;
    log += this._trackProgress(username, ud, 'crypt_count');
    log += this._trackProgress(username, ud, 'earn_rot', totalReward);
    return log;
  }

  // ========================== EXPLORE / WANDER ===============================
  cmdExplore(username) {
    const ud = this.getUser(username);
    if (!this._checkCooldown(ud, 'lastExplore', 5 * 60 * 1000, username)) {
      return `🦴 ${username}, wait ${this._formatCooldown(ud, 'lastExplore', 5 * 60 * 1000)} before exploring again.`;
    }
    ud.lastExplore = Date.now();

    const event = EXPLORE_EVENTS[Math.floor(Math.random() * EXPLORE_EVENTS.length)];
    const reward = event.reward[0] + Math.floor(Math.random() * (event.reward[1] - event.reward[0]));
    const bonuses = this.calculateBonuses(username, ud);
    const finalReward = Math.floor(reward * bonuses.rotMultiplier);

    ud.rotPoints += finalReward;
    ud.totalEarned += finalReward;
    const xpResult = this.addXP(username, ud, event.xp);

    // Power XP for Shambling
    this.addPowerXP(ud, 'Shambling', 10);

    let msg = event.text.replace('{amount}', finalReward);
    msg += ` (+${xpResult.finalXP} XP)`;
    if (xpResult.leveledUp) msg += ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**`;
    msg += this._trackProgress(username, ud, 'explore');
    msg += this._trackProgress(username, ud, 'earn_rot', finalReward);
    return msg;
  }

  // ========================== HORDE SYSTEM ===================================
  cmdHorde(username, args) {
    if (args.length === 0) return '🏴 Usage: .horde <create|join|leave|info|members|upgrade> [name]';
    const action = args[0].toLowerCase();
    const ud = this.getUser(username);

    switch (action) {
      case 'create': {
        const hordeName = args.slice(1).join(' ');
        if (!hordeName) return '🏴 Usage: .horde create <name>';
        if (ud.horde) return `🏴 You're already in horde "${ud.horde}". Leave first.`;
        if (this.hordes.has(hordeName.toLowerCase())) return '🏴 That horde name is taken!';

        // Check for Horde Banner in inventory (owners bypass)
        if (!this.isOwner(username)) {
          if (!ud.inventory['Horde Banner'] || ud.inventory['Horde Banner'] <= 0) {
            return '🏴 You need a **Horde Banner** from the .shop to create a Horde!';
          }
          ud.inventory['Horde Banner']--;
        }

        this.hordes.set(hordeName.toLowerCase(), {
          name: hordeName,
          leader: username,
          members: [username],
          level: 1,
          created: Date.now(),
        });
        ud.horde = hordeName;
        ud.hordeRank = 'Leader';
        return `🏴 **${hordeName}** has risen! ${username} is the Horde Leader! All members get +50% Rot Points and +30% XP!`;
      }

      case 'join': {
        const joinName = args.slice(1).join(' ');
        if (!joinName) return '🏴 Usage: .horde join <name>';
        if (ud.horde) return `🏴 You're already in horde "${ud.horde}". Leave first.`;

        const horde = this._findHorde(joinName);
        if (!horde) return `🏴 Horde "${joinName}" not found.`;

        horde.members.push(username);
        ud.horde = horde.name;
        ud.hordeRank = 'Member';
        return `🏴 ${username} joined **${horde.name}**! Welcome to the horde!`;
      }

      case 'leave': {
        if (!ud.horde) return '🏴 You\'re not in a horde.';
        const horde = this._findHorde(ud.horde);
        if (horde) {
          horde.members = horde.members.filter(m => m.toLowerCase() !== username.toLowerCase());
          if (horde.members.length === 0) {
            this.hordes.delete(ud.horde.toLowerCase());
          } else if (horde.leader.toLowerCase() === username.toLowerCase()) {
            horde.leader = horde.members[0];
            const newLeader = this.getUser(horde.members[0]);
            newLeader.hordeRank = 'Leader';
          }
        }
        const oldHorde = ud.horde;
        ud.horde = null;
        ud.hordeRank = null;
        return `🏴 ${username} left **${oldHorde}**.`;
      }

      case 'info': {
        if (!ud.horde) return '🏴 You\'re not in a horde. Use .horde join <name> or .horde create <name>';
        const horde = this._findHorde(ud.horde);
        if (!horde) return '🏴 Horde data not found.';
        return `🏴 **${horde.name}** | Leader: ${horde.leader} | Members: ${horde.members.length} | Level: ${horde.level} | Bonuses: +50% Rot, +30% XP`;
      }

      case 'members': {
        if (!ud.horde) return '🏴 You\'re not in a horde.';
        const horde = this._findHorde(ud.horde);
        if (!horde) return '🏴 Horde data not found.';
        return `🏴 **${horde.name}** Members: ${horde.members.join(', ')}`;
      }

      case 'upgrade': {
        if (!ud.horde) return '🏴 You\'re not in a horde.';
        const horde = this._findHorde(ud.horde);
        if (!horde) return '🏴 Horde data not found.';
        if (horde.leader.toLowerCase() !== username.toLowerCase() && !this.isOwner(username)) {
          return '🏴 Only the Horde Leader can upgrade!';
        }
        const cost = 5000 * horde.level;
        if (ud.rotPoints < cost && !this.isOwner(username)) {
          return `🏴 Upgrade costs ${cost} Rot Points. You have ${ud.rotPoints}.`;
        }
        if (!this.isOwner(username)) ud.rotPoints -= cost;
        horde.level++;
        return `🏴 **${horde.name}** upgraded to level ${horde.level}! Enhanced horde perks unlocked!`;
      }

      default:
        return '🏴 Usage: .horde <create|join|leave|info|members|upgrade> [name]';
    }
  }

  _findHorde(name) {
    return this.hordes.get(name.toLowerCase()) || null;
  }

  // ========================== SOUL BOND (MARRIAGE) ===========================
  cmdSoulBond(username, args) {
    if (args.length === 0) return '💀 Usage: .soulbond <username>';
    const target = args[0];
    if (target.toLowerCase() === username.toLowerCase()) return '💀 You can\'t soul bond with yourself!';

    const ud = this.getUser(username);
    const td = this.getUser(target);

    if (ud.soulBond) return `💀 You're already soul bonded with ${ud.soulBond}!`;
    if (td.soulBond) return `💀 ${target} is already soul bonded with ${td.soulBond}!`;

    // Check if target has a pending request from this user
    const existingBond = this.soulBondRequests.get(target.toLowerCase());
    if (existingBond?.target === username.toLowerCase()) {
      // Target already proposed to this user — accept!
      ud.soulBond = target;
      ud.soulBondDate = Date.now();
      td.soulBond = username;
      td.soulBondDate = Date.now();
      this.soulBondRequests.delete(target.toLowerCase());
      return `💀⚡ **SOUL BOND FORGED!** ${username} and ${target} are now bound for eternity! The dead bear witness! Both gain +25% Rot Points and +15% XP!`;
    }

    // Send proposal
    this.soulBondRequests.set(username.toLowerCase(), { target: target.toLowerCase(), expiresAt: Date.now() + 10 * 60 * 1000 });
    return `💀 ${username} proposes a **Soul Bond** to ${target}! ${target}, type .soulbond ${username} to accept!`;
  }

  cmdUnbond(username) {
    const ud = this.getUser(username);
    if (!ud.soulBond) return '💀 You have no soul bond to break.';

    const partner = ud.soulBond;
    const td = this.getUser(partner);
    ud.soulBond = null;
    ud.soulBondDate = null;
    td.soulBond = null;
    td.soulBondDate = null;
    return `💀💔 The soul bond between ${username} and ${partner} has been **SHATTERED**. The dead weep.`;
  }

  // ========================== MINIGAMES ======================================

  // --- SLOTS ---
  cmdSlots(username, args) {
    const ud = this.getUser(username);
    const betAmount = args.length > 0 ? parseInt(args[0]) : 50;
    if (isNaN(betAmount) || betAmount < 50) {
      return '🎰 Usage: .slots [amount] | Minimum bet: 50 Rot Points';
    }
    if (ud.rotPoints < betAmount && !this.isOwner(username)) {
      return `🎰 You need ${betAmount} Rot Points to play slots! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= betAmount;

    const r1 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
    const r2 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
    const r3 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];

    let msg = `🎰 [ ${r1} | ${r2} | ${r3} ] `;

    if (r1 === r2 && r2 === r3) {
      const jackpot = betAmount * 20; // 20x multiplier for jackpot
      ud.rotPoints += jackpot;
      msg += `**JACKPOT!** 💀🎉 +${jackpot} Rot Points! Balance: ${ud.rotPoints} 🦴`;
    } else if (r1 === r2 || r2 === r3 || r1 === r3) {
      const win = betAmount * 2; // 2x multiplier for two match
      ud.rotPoints += win;
      msg += `Two match! +${win} Rot Points. Balance: ${ud.rotPoints} 🦴`;
    } else {
      msg += `No match. Better luck next time. Balance: ${ud.rotPoints} 🦴`;
    }

    this.addXP(username, ud, 10);
    return msg;
  }

  // --- BLACKJACK ---
  cmdBlackjack(username, args) {
    const ud = this.getUser(username);
    const betAmount = args.length > 0 ? parseInt(args[0]) : 50;
    if (isNaN(betAmount) || betAmount < 50) {
      return '🃏 Usage: .blackjack [amount] | Minimum bet: 50 Rot Points';
    }
    if (ud.rotPoints < betAmount && !this.isOwner(username)) {
      return `🃏 You need ${betAmount} Rot Points to play Blackjack! You have ${ud.rotPoints}.`;
    }
    if (this.activeBlackjack.has(username.toLowerCase())) {
      return '🃏 You already have an active hand! Use .hit or .stand';
    }
    if (!this.isOwner(username)) ud.rotPoints -= betAmount;

    const deck = this._createDeck();
    const playerHand = [deck.pop(), deck.pop()];
    const dealerHand = [deck.pop(), deck.pop()];

    const playerTotal = this._handValue(playerHand);

    // Check for natural blackjack
    if (playerTotal === 21) {
      const win = Math.floor(betAmount * 3); // 3x for natural blackjack
      ud.rotPoints += win;
      return `🃏 **BLACKJACK!** Your hand: ${this._formatHand(playerHand)} (21) | Dealer: ${this._formatHand(dealerHand)} | +${win} Rot Points! Balance: ${ud.rotPoints} 🦴`;
    }

    this.activeBlackjack.set(username.toLowerCase(), {
      playerHand, dealerHand, deck, bet: betAmount, username, expiresAt: Date.now() + 10 * 60 * 1000
    });

    return `🃏 Your hand: ${this._formatHand(playerHand)} (${playerTotal}) | Dealer shows: ${this._formatCard(dealerHand[0])} [?] | .hit or .stand`;
  }

  cmdHit(username) {
    const game = this.activeBlackjack.get(username.toLowerCase());
    if (!game) return '🃏 No active Blackjack game. Start with .blackjack';

    game.playerHand.push(game.deck.pop());
    const total = this._handValue(game.playerHand);

    if (total > 21) {
      this.activeBlackjack.delete(username.toLowerCase());
      return `🃏 ${this._formatHand(game.playerHand)} (${total}) — **BUST!** 💀 You lose. Balance: ${this.getUser(username).rotPoints} 🦴`;
    }
    if (total === 21) {
      return this.cmdStand(username); // Auto-stand on 21
    }
    return `🃏 Your hand: ${this._formatHand(game.playerHand)} (${total}) | .hit or .stand`;
  }

  cmdStand(username) {
    const game = this.activeBlackjack.get(username.toLowerCase());
    if (!game) return '🃏 No active Blackjack game. Start with .blackjack';

    this.activeBlackjack.delete(username.toLowerCase());
    const ud = this.getUser(username);

    // Dealer draws to 17
    while (this._handValue(game.dealerHand) < 17) {
      game.dealerHand.push(game.deck.pop());
    }

    const playerTotal = this._handValue(game.playerHand);
    const dealerTotal = this._handValue(game.dealerHand);

    let result;
    const betAmount = game.bet || 50; // Get bet from game, default to 50 for old games
    if (dealerTotal > 21 || playerTotal > dealerTotal) {
      const win = Math.floor(betAmount * 2); // 2x for win
      ud.rotPoints += win;
      result = `**YOU WIN!** +${win} Rot Points!`;
    } else if (playerTotal === dealerTotal) {
      ud.rotPoints += betAmount; // Return bet
      result = `**PUSH!** Bet returned.`;
    } else {
      result = `**DEALER WINS!** 💀`;
    }

    this.addXP(username, ud, 15);
    return `🃏 You: ${this._formatHand(game.playerHand)} (${playerTotal}) | Dealer: ${this._formatHand(game.dealerHand)} (${dealerTotal}) | ${result} Balance: ${ud.rotPoints} 🦴`;
  }

  // --- ROULETTE / 6SHOOTER ---
  cmdRoulette(username, args) {
    const ud = this.getUser(username);
    const betAmount = args.length > 0 ? parseInt(args[0]) : 50;
    if (isNaN(betAmount) || betAmount < 50) {
      return '🎡 Usage: .roulette [amount] | Minimum bet: 50 Rot Points';
    }
    if (ud.rotPoints < betAmount && !this.isOwner(username)) {
      return `🎡 You need ${betAmount} Rot Points to play Roulette! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= betAmount;

    const number = Math.floor(Math.random() * 37); // 0-36
    const color = number === 0 ? '🟢 Green' : (number % 2 === 0 ? '🔴 Red' : '⚫ Black');

    let msg = `🎡 The wheel spins... **${number}** ${color}! `;

    if (number === 7) {
      const win = betAmount * 20;
      ud.rotPoints += win;
      msg += `💀 **LUCKY 7 JACKPOT!** +${win} Rot Points!`;
    } else if (number === 13) {
      const win = betAmount * 10;
      ud.rotPoints += win;
      msg += `🦴 **Unlucky 13... or is it?** +${win} Rot Points!`;
    } else if (number === 0) {
      const win = betAmount * 4;
      ud.rotPoints += win;
      msg += `Zero! +${win} Rot Points!`;
    } else if (number % 2 === 0) {
      const win = Math.floor(betAmount * 1.5);
      ud.rotPoints += win;
      msg += `Red wins! +${win} Rot Points.`;
    } else {
      msg += `Black... no win this time.`;
    }

    msg += ` Balance: ${ud.rotPoints} 🦴`;
    this.addXP(username, ud, 10);
    return msg;
  }

  // --- LOTTERY ---
  cmdLottery(username) {
    const ud = this.getUser(username);
    if (ud.rotPoints < 25 && !this.isOwner(username)) {
      return `🎫 You need 25 Rot Points to play the lottery! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= 25;

    const playerNums = Array.from({ length: 6 }, () => Math.floor(Math.random() * 49) + 1);
    const winningNums = Array.from({ length: 6 }, () => Math.floor(Math.random() * 49) + 1);
    const matches = playerNums.filter(n => winningNums.includes(n)).length;

    let msg = `🎫 Your numbers: [${playerNums.join(', ')}] | Winning: [${winningNums.join(', ')}] | Matches: ${matches} `;

    if (matches >= 5) {
      ud.rotPoints += 5000;
      msg += `🎉 **JACKPOT!** +5000 Rot Points!`;
    } else if (matches >= 4) {
      ud.rotPoints += 1000;
      msg += `+1000 Rot Points!`;
    } else if (matches >= 3) {
      ud.rotPoints += 250;
      msg += `+250 Rot Points!`;
    } else if (matches >= 2) {
      ud.rotPoints += 50;
      msg += `+50 Rot Points.`;
    } else {
      msg += `No luck this time.`;
    }

    msg += ` Balance: ${ud.rotPoints} 🦴`;
    this.addXP(username, ud, 10);
    return msg;
  }

  // --- TRIVIA ---
  cmdTrivia(username) {
    if (this.activeTrivia.has(username.toLowerCase())) {
      return '🧠 You already have an active question! Answer with .answer <response>';
    }
    const q = TRIVIA_QUESTIONS[Math.floor(Math.random() * TRIVIA_QUESTIONS.length)];
    this.activeTrivia.set(username.toLowerCase(), {
      answers: q.a, prize: 50, xpPrize: 25, type: 'trivia', expiresAt: Date.now() + 5 * 60 * 1000
    });
    return `🧠 **Zombie Trivia:** ${q.q} — Answer with .answer <your answer>`;
  }

  // --- RIDDLE ---
  cmdRiddle(username) {
    if (this.activeTrivia.has(username.toLowerCase())) {
      return '💀 You already have an active question! Answer with .answer <response>';
    }
    const r = RIDDLES[Math.floor(Math.random() * RIDDLES.length)];
    this.activeTrivia.set(username.toLowerCase(), {
      answers: r.a, prize: 75, xpPrize: 30, type: 'riddle', expiresAt: Date.now() + 5 * 60 * 1000
    });
    return `💀 **Zombie Riddle:** ${r.q} — Answer with .answer <your answer>`;
  }

  // --- ANSWER ---
  cmdAnswer(username, args) {
    if (args.length === 0) return '🦴 Usage: .answer <your answer>';
    const active = this.activeTrivia.get(username.toLowerCase());
    if (!active) return '🦴 No active trivia or riddle. Start one with .trivia or .riddle';

    const answer = args.join(' ').toLowerCase().trim();
    // Exact full match OR any individual word equals an accepted answer (prevents "brainstorm" matching "brain")
    const answerWords = answer.split(/\s+/);
    const isCorrect = active.answers.some(a => {
      const al = a.toLowerCase();
      return answer === al || answerWords.includes(al);
    });

    this.activeTrivia.delete(username.toLowerCase());
    const ud = this.getUser(username);

    if (isCorrect) {
      ud.rotPoints += active.prize;
      ud.totalEarned += active.prize;
      const xpResult = this.addXP(username, ud, active.xpPrize);
      this.addPowerXP(ud, 'Undead Charisma', 8);
      return `✅ **CORRECT!** +${active.prize} Rot Points, +${xpResult.finalXP} XP! Balance: ${ud.rotPoints} 🦴${xpResult.leveledUp ? ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**` : ''}`;
    } else {
      return `❌ Wrong! The answer was: ${active.answers[0]}. Better luck next time!`;
    }
  }

  // --- PROPHECY ---
  cmdProphecy(username) {
    const ud = this.getUser(username);
    if (!this._checkCooldown(ud, 'lastProphecy', 30 * 60 * 1000, username)) {
      return `🔮 ${username}, wait ${this._formatCooldown(ud, 'lastProphecy', 30 * 60 * 1000)} before seeking another prophecy.`;
    }
    ud.lastProphecy = Date.now();

    const prophecy = PROPHECIES[Math.floor(Math.random() * PROPHECIES.length)];
    const bonus = 1.1 + Math.random() * 0.4; // 1.1x - 1.5x
    const durationMin = 15 + Math.floor(Math.random() * 16); // 15-30 min

    ud.prophecyBonus = Math.round(bonus * 100) / 100;
    ud.prophecyExpiry = Date.now() + durationMin * 60 * 1000;

    return `${prophecy} **${ud.prophecyBonus}x bonus** for ${durationMin} minutes!`;
  }

  // --- DEATH VISION ---
  cmdVision(username) {
    const ud = this.getUser(username);
    if (!this._checkCooldown(ud, 'lastVision', 60 * 60 * 1000, username)) {
      return `💀 ${username}, wait ${this._formatCooldown(ud, 'lastVision', 60 * 60 * 1000)} before another death vision.`;
    }
    ud.lastVision = Date.now();

    const vision = DEATH_VISIONS[Math.floor(Math.random() * DEATH_VISIONS.length)];
    const bonus = 1.2 + Math.random() * 0.4; // 1.2x - 1.6x
    const durationMin = 60 + Math.floor(Math.random() * 121); // 60-180 min

    ud.visionBonus = Math.round(bonus * 100) / 100;
    ud.visionExpiry = Date.now() + durationMin * 60 * 1000;

    const xpResult = this.addXP(username, ud, 30);
    return `${vision} **${ud.visionBonus}x bonus** for ${durationMin} minutes! (+${xpResult.finalXP} XP)${xpResult.leveledUp ? ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**` : ''}`;
  }

  // --- PLAGUE FORECAST ---
  cmdPlague(username) {
    const ud = this.getUser(username);
    if (!this._checkCooldown(ud, 'lastPlague', 30 * 60 * 1000, username)) {
      return `🌫️ ${username}, wait ${this._formatCooldown(ud, 'lastPlague', 30 * 60 * 1000)} before checking the plague forecast.`;
    }
    ud.lastPlague = Date.now();

    const forecast = PLAGUE_FORECASTS[Math.floor(Math.random() * PLAGUE_FORECASTS.length)];
    ud.plagueBonus = forecast.bonus;
    ud.plagueExpiry = Date.now() + 30 * 60 * 1000;
    ud.plagueType = forecast.emoji;

    return `${forecast.emoji} **Plague Forecast: ${forecast.name}** — ${forecast.description} (30 minutes)`;
  }

  // ========================== SOCIAL COMMANDS =================================

  // --- BONUSES ---
  cmdBonuses(username) {
    const ud = this.getUser(username);
    const bonuses = this.calculateBonuses(username, ud);
    if (bonuses.sources.length === 0) {
      return `🦴 ${username} has no active bonuses.`;
    }
    const srcList = bonuses.sources.join(' | ');
    const msg = `🦴 **${username}'s Bonuses:** ${srcList} — **Total: ${bonuses.rotMultiplier.toFixed(2)}x Rot, ${bonuses.xpMultiplier.toFixed(2)}x XP**`;
    return msg;
  }

  // --- FRIENDS ---
  cmdFriends(username, args) {
    const ud = this.getUser(username);
    if (args.length === 0 || args[0] === 'list') {
      if (ud.friends.length === 0) return `🧟 ${username} has no friends yet. Use .friends add <user>`;
      return `🧟 **${username}'s Friends (${ud.friends.length}):** ${ud.friends.join(', ')} | Bonus: +${Math.min(ud.friends.length * 2, 20)}% Rot Points`;
    }

    const action = args[0].toLowerCase();
    const target = args[1];
    if (!target) return '🧟 Usage: .friends add/remove <user>';

    if (action === 'add') {
      if (ud.friends.some(f => f.toLowerCase() === target.toLowerCase())) return `🧟 ${target} is already your friend!`;
      if (ud.friends.length >= 10) return '🧟 Max friends reached (10).';
      ud.friends.push(target);
      // Add social power XP
      this.addPowerXP(ud, 'Undead Charisma', 5);
      return `🧟 ${username} added ${target} as a friend! (+2% Rot bonus)`;
    }

    if (action === 'remove') {
      const idx = ud.friends.findIndex(f => f.toLowerCase() === target.toLowerCase());
      if (idx === -1) return `🧟 ${target} isn't in your friends list.`;
      ud.friends.splice(idx, 1);
      return `🧟 ${username} removed ${target} from friends.`;
    }

    return '🧟 Usage: .friends add/remove/list <user>';
  }

  // --- MENTOR ---
  cmdMentor(username, args) {
    if (args.length === 0) return '📖 Usage: .mentor <user>';
    const target = args[0];
    if (target.toLowerCase() === username.toLowerCase()) return '📖 You can\'t mentor yourself!';

    const ud = this.getUser(username);
    if (ud.rotPoints < 100 && !this.isOwner(username)) {
      return `📖 Mentoring costs 100 Rot Points. You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= 100;

    const td = this.getUser(target);
    ud.mentorCount = (ud.mentorCount || 0) + 1;
    td.mentor = username;

    this.addPowerXP(ud, 'Undead Charisma', 10);

    return `📖 ${username} is now mentoring ${target}! ${username}: +5% XP bonus (${Math.min(ud.mentorCount * 5, 25)}% total). ${target}: +20% XP from mentor.`;
  }

  // --- CONSUMABLES ---
  cmdCoffee(username) {
    const ud = this.getUser(username);
    if (ud.rotPoints < 25 && !this.isOwner(username)) return `☕ Coffee costs 25 Rot Points. You have ${ud.rotPoints}.`;
    if (!this.isOwner(username)) ud.rotPoints -= 25;
    const xpResult = this.addXP(username, ud, 15);
    return `☕ ${username} drinks zombie coffee! The undead feel a jolt. +${xpResult.finalXP} XP. Balance: ${ud.rotPoints} 🦴`;
  }

  cmdBrains(username) {
    const ud = this.getUser(username);
    if (ud.rotPoints < 40 && !this.isOwner(username)) return `🧠 Brains cost 40 Rot Points. You have ${ud.rotPoints}.`;
    if (!this.isOwner(username)) ud.rotPoints -= 40;
    const xpResult = this.addXP(username, ud, 25);
    return `🧠 ${username} devours fresh brains! Delicious. +${xpResult.finalXP} XP. Balance: ${ud.rotPoints} 🦴`;
  }

  cmdBile(username) {
    const ud = this.getUser(username);
    if (ud.rotPoints < 50 && !this.isOwner(username)) return `🤮 Bile costs 50 Rot Points. You have ${ud.rotPoints}.`;
    if (!this.isOwner(username)) ud.rotPoints -= 50;
    const xpResult = this.addXP(username, ud, 35);
    return `🤮 ${username} drinks toxic bile! Revolting but empowering. +${xpResult.finalXP} XP. Balance: ${ud.rotPoints} 🦴`;
  }

  // --- ACHIEVEMENTS ---
  cmdAchievements(username) {
    const ud = this.getUser(username);
    // Check and grant achievements
    this._checkAchievements(username, ud);
    if (ud.achievements.length === 0) return `🏆 ${username} has no achievements yet. Keep playing!`;
    return `🏆 **${username}'s Achievements:** ${ud.achievements.join(', ')}`;
  }

  _checkAchievements(username, ud) {
    const checks = [
      { name: 'First Blood', condition: ud.totalPvPFights >= 1 },
      { name: 'Gladiator', condition: ud.pvpStats.wins >= 10 },
      { name: 'Hoarder', condition: ud.totalEarned >= 10000 },
      { name: 'Millionaire', condition: ud.totalEarned >= 100000 },
      { name: 'Social Butterfly', condition: ud.friends.length >= 5 },
      { name: 'Soul Bound', condition: !!ud.soulBond },
      { name: 'Horde Member', condition: !!ud.horde },
      { name: 'Level 10', condition: ud.level >= 10 },
      { name: 'Level 25', condition: ud.level >= 25 },
      { name: 'Level 50', condition: ud.level >= 50 },
      { name: 'Resurrected', condition: ud.prestige >= 1 },
      { name: 'Power Master', condition: Object.values(ud.powers).some(p => p.level >= 10) },
    ];
    for (const check of checks) {
      if (check.condition && !ud.achievements.includes(check.name)) {
        ud.achievements.push(check.name);
      }
    }
  }

  // ========================== MUSIC TOKEN CHECK ==============================
  checkMusicToken(username) {
    if (this.isOwner(username)) return true; // Owner unlimited
    const ud = this.getUser(username);
    if (ud.musicTokens > 0) {
      ud.musicTokens--;
      return true;
    }
    return false;
  }

  getMusicTokenDeniedMessage(username) {
    return `🎵 ${username}, you need a Music Request token to play music! Buy one from .shop (200 🦴) or earn more Rot Points.`;
  }

  // ========================== TEMP MOD CHECK =================================
  checkTempMod(username) {
    const ud = this.getUser(username);
    if (!ud.tempMod) return null;
    if (ud.tempMod.expiry > Date.now()) {
      return ud.tempMod.tier; // 'mod' or 'super'
    }
    // Expired
    ud.tempMod = null;
    this.pendingModExpiry.delete(username.toLowerCase());
    return null;
  }

  getExpiredModUsers() {
    const expired = [];
    for (const [username, modData] of this.pendingModExpiry) {
      if (modData.expiry <= Date.now()) {
        expired.push({ username, tier: modData.tier });
        this.pendingModExpiry.delete(username);
        const ud = this.getUser(username);
        ud.tempMod = null;
      }
    }
    return expired;
  }

  // ========================== CARD HELPERS ===================================
  _createDeck() {
    const suits = ['♠', '♥', '♦', '♣'];
    const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const deck = [];
    for (const s of suits) for (const v of values) deck.push({ suit: s, value: v });
    // Shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  _handValue(hand) {
    let value = 0;
    let aces = 0;
    for (const card of hand) {
      if (card.value === 'A') { aces++; value += 11; }
      else if (['K', 'Q', 'J'].includes(card.value)) value += 10;
      else value += parseInt(card.value);
    }
    while (value > 21 && aces > 0) { value -= 10; aces--; }
    return value;
  }

  _formatCard(card) { return `${card.value}${card.suit}`; }
  _formatHand(hand) { return hand.map(c => this._formatCard(c)).join(' '); }

  // ========================== PROGRESS BAR ===================================
  _progressBar(current, max, length) {
    const ratio = Math.min(current / max, 1);
    const filled = Math.round(ratio * length);
    return '█'.repeat(filled) + '░'.repeat(length - filled);
  }

  // ========================== OWNER ADMIN ====================================
  _parseAmount(str) {
    if (!str) return NaN;
    const s = str.toLowerCase().replace(/,/g, '');
    const suffixes = { k: 1_000, m: 1_000_000, b: 1_000_000_000 };
    const match = s.match(/^(\d+(?:\.\d+)?)\s*([kmb])?$/);
    if (!match) return NaN;
    const num = parseFloat(match[1]);
    const mult = match[2] ? suffixes[match[2]] : 1;
    return Math.floor(num * mult);
  }

  cmdSetRot(username, args) {
    if (!this.isOwner(username)) return '🦴 Only the master can set Rot Points.';
    if (args.length < 2) return '🦴 Usage: .setrot <user> <amount> (supports 1k, 1m, 1b)';
    const target = args[0];
    const amount = this._parseAmount(args[1]);
    if (isNaN(amount)) return '🦴 Invalid amount. Use numbers like 500, 1k, 2.5m, 1b';
    const ud = this.getUser(target);
    ud.rotPoints = amount;
    return `🦴 Set ${target}'s Rot Points to **${amount.toLocaleString()}**.`;
  }

  cmdGiveRot(username, args) {
    if (!this.isOwner(username)) return '🦴 Only the master can give Rot Points.';
    if (args.length < 2) return '🦴 Usage: .giverot <user> <amount> (supports 1k, 1m, 1b)';
    const target = args[0];
    const amount = this._parseAmount(args[1]);
    if (isNaN(amount)) return '🦴 Invalid amount. Use numbers like 500, 1k, 2.5m, 1b';
    const ud = this.getUser(target);
    ud.rotPoints += amount;
    ud.totalEarned += amount;
    return `🦴 Gave ${target} **${amount.toLocaleString()} Rot Points**! New balance: ${ud.rotPoints.toLocaleString()}`;
  }

  // ========================== NEW MINIGAMES ====================================
  cmdDice(username, args, roomName) {
    const ud = this.getUser(username);
    const bet = args[0] ? parseInt(args[0]) : 50;
    if (isNaN(bet) || bet < 10) return '🎲 Usage: .dice [bet] (minimum 10)';
    if (ud.rotPoints < bet && !this.isOwner(username)) {
      return `🎲 You need ${bet} Rot Points to play! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= bet;

    const playerRoll = Math.floor(Math.random() * 6) + 1;
    const botRoll = Math.floor(Math.random() * 6) + 1;

    let result, winAmount = 0;
    if (playerRoll === 6 && botRoll === 6) {
      // Both roll 6: jackpot 3x
      winAmount = bet * 3;
      ud.rotPoints += winAmount;
      result = `🎲 **JACKPOT!** Both rolled 6! You win **${winAmount}**🦴`;
    } else if (playerRoll > botRoll) {
      winAmount = bet * 2;
      ud.rotPoints += winAmount;
      result = `🎲 You rolled **${playerRoll}** vs Bot **${botRoll}** | **WIN!** +${winAmount}🦴`;
    } else if (playerRoll === botRoll) {
      winAmount = bet;
      ud.rotPoints += winAmount;
      result = `🎲 You rolled **${playerRoll}** vs Bot **${botRoll}** | **PUSH** — bet returned`;
    } else {
      result = `🎲 You rolled **${playerRoll}** vs Bot **${botRoll}** | **LOSS** — lost ${bet}🦴`;
    }
    result += this._trackProgress(username, ud, 'earn_rot', winAmount);
    return result;
  }

  cmdRace(username, args, roomName) {
    const ud = this.getUser(username);
    const bet = args[0] ? parseInt(args[0]) : 100;
    if (isNaN(bet) || bet < 50) return '🏁 Usage: .race [bet] (minimum 50)';
    if (ud.rotPoints < bet && !this.isOwner(username)) {
      return `🏁 You need ${bet} Rot Points to race! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= bet;

    const ZOMBIE_RACERS = ['Rotbone', 'GraveGulp', 'SlimeShuffle', 'DeadDash'];
    const playerSpeed = Math.random() * 100;
    const bots = ZOMBIE_RACERS.map(name => ({ name, speed: Math.random() * 100 }));
    const all = [{ name: username, speed: playerSpeed, isPlayer: true }, ...bots];
    all.sort((a, b) => b.speed - a.speed);

    const place = all.findIndex(r => r.isPlayer) + 1;
    const suffix = ['st', 'nd', 'rd', 'th'];
    const placeStr = `${place}${suffix[Math.min(place - 1, 3)]}`;
    const results = all.map((r, i) => `${i + 1}. ${r.name} (${r.speed.toFixed(1)})`).join(' | ');

    let msg = `🏁 **RACE RESULTS** | ${results} `;
    if (place === 1) {
      const prize = bet * all.length;
      ud.rotPoints += prize;
      msg += `| 🥇 ${username} wins! +${prize}🦴`;
      msg += this._trackProgress(username, ud, 'earn_rot', prize);
    } else if (place === 2) {
      const prize = Math.floor(bet * 0.5);
      ud.rotPoints += prize;
      msg += `| 🥈 ${placeStr} place — partial refund +${prize}🦴`;
    } else {
      msg += `| 💀 ${placeStr} place — lost ${bet}🦴`;
    }
    return msg;
  }

  cmdPoker(username, args, roomName) {
    const ud = this.getUser(username);
    const key = username.toLowerCase();
    const sub = args[0] ? args[0].toLowerCase() : null;

    // Subcommands for active game
    if (this.activePoker.has(key)) {
      const game = this.activePoker.get(key);
      if (sub === 'fold') {
        this.activePoker.delete(key);
        return `🃏 ${username} folded. Lost ${game.bet}🦴. Coward.`;
      }
      if (sub === 'call') {
        // Draw third card and resolve
        const third = Math.floor(Math.random() * 13) + 1;
        const hand = [...game.hand, third];
        const FACES = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };
        const fmt = c => FACES[c] || String(c);
        const handStr = hand.map(fmt).join(', ');

        // Evaluate
        const counts = hand.reduce((acc, c) => { acc[c] = (acc[c] || 0) + 1; return acc; }, {});
        const vals = Object.values(counts);
        const hasThreeOfKind = vals.includes(3);
        const hasPair = vals.includes(2);
        const highCard = Math.max(...hand);

        let mult = 0, label = '';
        if (hasThreeOfKind) { mult = 5; label = '🎰 THREE OF A KIND'; }
        else if (hasPair)    { mult = 2; label = '✌️ PAIR'; }
        else if (highCard >= 11) { mult = 1.5; label = '👑 HIGH CARD WIN'; }

        this.activePoker.delete(key);
        if (mult > 0) {
          const win = Math.floor(game.bet * mult);
          ud.rotPoints += win;
          const profit = win - game.bet;
          return `🃏 ${handStr} | **${label}!** ${username} wins ${win}🦴 (+${profit} profit)`;
        } else {
          return `🃏 ${handStr} | **BUST** — lost ${game.bet}🦴`;
        }
      }
      return `🃏 You have cards: ${game.hand.join(', ')} | .poker call (draw) or .poker fold`;
    }

    // Start a new game
    const bet = sub && !isNaN(parseInt(sub)) ? parseInt(sub) : (args[0] ? parseInt(args[0]) : 100);
    if (isNaN(bet) || bet < 50) return '🃏 Usage: .poker [bet] (min 50) | In-game: .poker call / .poker fold';
    if (ud.rotPoints < bet && !this.isOwner(username)) {
      return `🃏 You need ${bet} Rot Points to play! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= bet;
    const FACES = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };
    const hand = [Math.floor(Math.random() * 13) + 1, Math.floor(Math.random() * 13) + 1];
    const handStr = hand.map(c => FACES[c] || c).join(', ');
    this.activePoker.set(key, { hand, bet, roomName, username, expiresAt: Date.now() + 10 * 60 * 1000 });
    return `🃏 ${username} | Cards: **${handStr}** | Bet: ${bet}🦴 | .poker call (draw 3rd) or .poker fold`;
  }

  cmdQuickQuiz(username, roomName) {
    const ud = this.getUser(username);
    if (this.activeQuizzes.has(username.toLowerCase())) {
      return '❓ You already have an active quiz!';
    }
    const questions = TRIVIA_QUESTIONS.slice(0, 5);
    const q = questions[Math.floor(Math.random() * questions.length)];
    const prize = 100 + Math.floor(Math.random() * 200);
    this.activeQuizzes.set(username.toLowerCase(), { question: q.q, answers: q.a, prize, xpPrize: 20, roomName, expiresAt: Date.now() + 5 * 60 * 1000 });
    return `❓ Quick Quiz: ${q.q} | Prize: ${prize}🦴 + 20 XP | Answer with .answer <your answer>`;
  }

  // ========================== LEADERBOARDS ====================================
  cmdLeaderboard(username, args) {
    const type = args[0] ? args[0].toLowerCase() : 'rot';
    const allUsers = Array.from(this.gameData.values());
    
    let sorted = [];
    let title = '';
    
    switch (type) {
      case 'rot':
      case 'balance':
        sorted = allUsers.sort((a, b) => b.rotPoints - a.rotPoints).slice(0, 10);
        title = '💰 Rot Points Leaderboard';
        break;
      case 'pvp':
      case 'wins':
        sorted = allUsers.sort((a, b) => b.pvpStats.wins - a.pvpStats.wins).slice(0, 10);
        title = '⚔️ PvP Wins Leaderboard';
        break;
      case 'level':
      case 'xp':
        sorted = allUsers.sort((a, b) => {
          if (b.level !== a.level) return b.level - a.level;
          return b.xp - a.xp;
        }).slice(0, 10);
        title = '📈 Level Leaderboard';
        break;
      case 'prestige':
        sorted = allUsers.sort((a, b) => b.prestige - a.prestige).slice(0, 10);
        title = '💀 Prestige Leaderboard';
        break;
      default:
        return '📊 Usage: .leaderboard [rot|pvp|level|prestige]';
    }
    
    if (sorted.length === 0) return '📊 No players found.';
    
    const lines = [title];
    sorted.forEach((u, i) => {
      let value = '';
      if (type === 'rot' || type === 'balance') value = `${u.rotPoints.toLocaleString()}🦴`;
      else if (type === 'pvp' || type === 'wins') value = `${u.pvpStats.wins} wins`;
      else if (type === 'level' || type === 'xp') value = `Level ${u.level} (${u.xp} XP)`;
      else if (type === 'prestige') value = `Prestige ${u.prestige}`;
      lines.push(`${i + 1}. ${u.username}: ${value}`);
    });
    
    return lines.join(' || ');
  }

  // ========================== SKILL SYSTEM ====================================
  cmdSkills(username, args) {
    const ud = this.getUser(username);
    if (args.length === 0) {
      // Show skill trees
      const lines = ['🌳 **Skill Trees** — Use .skills <tree> to view, .skills buy <tree> <skill> to unlock'];
      Object.keys(SKILL_TREES).forEach(tree => {
        lines.push(`**${tree}**: ${Object.keys(SKILL_TREES[tree]).length} skills`);
      });
      lines.push(`💀 You have ${ud.skillPoints || 0} skill points available.`);
      return lines.join(' || ');
    }
    
    if (args[0].toLowerCase() === 'buy' && args.length >= 3) {
      const tree = args[1];
      const skillName = args.slice(2).join(' ');
      if (!SKILL_TREES[tree] || !SKILL_TREES[tree][skillName]) {
        return `🌳 Skill "${skillName}" not found in ${tree} tree.`;
      }
      const skill = SKILL_TREES[tree][skillName];
      const skillKey = `${tree}.${skillName}`;
      if (ud.skills[skillKey]) {
        return `🌳 You already have ${skillName}!`;
      }
      if (skill.requires && !ud.skills[`${tree}.${skill.requires}`]) {
        return `🌳 You need to unlock ${skill.requires} first!`;
      }
      if (ud.skillPoints < skill.cost && !this.isOwner(username)) {
        return `🌳 You need ${skill.cost} skill points! You have ${ud.skillPoints}.`;
      }
      if (!this.isOwner(username)) ud.skillPoints -= skill.cost;
      ud.skills[skillKey] = true;
      return `🌳 Unlocked **${skillName}**! Effect: ${skill.effect}`;
    }
    
    const tree = args[0];
    if (!SKILL_TREES[tree]) {
      return `🌳 Tree "${tree}" not found. Available: ${Object.keys(SKILL_TREES).join(', ')}`;
    }
    const lines = [`🌳 **${tree} Skill Tree**`];
    Object.entries(SKILL_TREES[tree]).forEach(([name, skill]) => {
      const skillKey = `${tree}.${name}`;
      const unlocked = ud.skills[skillKey] ? '✅' : '🔒';
      const req = skill.requires ? ` (Requires: ${skill.requires})` : '';
      lines.push(`${unlocked} ${name} [${skill.cost}pts]: ${skill.effect}${req}`);
    });
    return lines.join(' || ');
  }

  cmdSkillPoints(username) {
    const ud = this.getUser(username);
    return `💀 ${username}, you have **${ud.skillPoints} skill points** available. Earn more by leveling up!`;
  }

  // ========================== QUEST SYSTEM ====================================
  cmdQuests(username, args) {
    const ud = this.getUser(username);
    if (args.length === 0) {
      const activeQuests = (ud.quests || []).filter(q => !q.completed);
      const doneCount = (ud.completedQuests || []).length;
      const lines = [`📜 **Your Quests** | Completed: ${doneCount}`];
      if (activeQuests.length === 0) {
        lines.push('No active quests. Use .quests daily to grab one!');
      } else {
        activeQuests.forEach(q => {
          lines.push(`- ${q.name}: ${q.description} (${q.progress || 0}/${q.target})`);
        });
      }
      return lines.join(' || ');
    }
    
    if (args[0].toLowerCase() === 'daily') {
      ud.quests = ud.quests || [];
      // Prevent assigning same daily quest if one is already active
      const alreadyActive = (ud.quests).some(q => !q.completed && DAILY_QUESTS.some(dq => dq.name === q.name));
      if (alreadyActive) return '📜 You already have an active daily quest! Use .quests to see it.';
      const daily = DAILY_QUESTS[Math.floor(Math.random() * DAILY_QUESTS.length)];
      ud.quests.push({ ...daily, progress: 0 });
      return `📜 Daily quest assigned: **${daily.name}** — ${daily.description} | Reward: ${daily.reward}🦴 + ${daily.xp} XP`;
    }
    
    return '📜 Usage: .quests [daily]';
  }

  cmdStory(username) {
    const ud = this.getUser(username);
    const currentChapter = STORY_CHAPTERS.find(c => c.id === ud.storyProgress + 1);
    if (!currentChapter) {
      return `📖 You've completed all story chapters! Current progress: ${ud.storyProgress}/${STORY_CHAPTERS.length}`;
    }
    if (ud.level < currentChapter.unlockLevel) {
      return `📖 Next chapter: **${currentChapter.name}** — Unlocks at level ${currentChapter.unlockLevel} (You're level ${ud.level})`;
    }
    // Unlock and complete chapter
    ud.storyProgress++;
    ud.rotPoints += currentChapter.reward;
    const xpResult = this.addXP(username, ud, currentChapter.xp);
    return `📖 **${currentChapter.name}** — ${currentChapter.description} | Reward: ${currentChapter.reward}🦴 + ${currentChapter.xp} XP${xpResult.leveledUp ? ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**` : ''}`;
  }

  cmdLore(username, args) {
    if (args.length === 0) {
      return '📚 Usage: .lore <boss name> | Available: ' + Object.keys(BOSS_LORE).join(', ');
    }
    const bossName = args.join(' ').toLowerCase();
    // Case-insensitive search with partial matching
    const found = Object.keys(BOSS_LORE).find(key => 
      key.toLowerCase() === bossName || key.toLowerCase().includes(bossName) || bossName.includes(key.toLowerCase())
    );
    if (found) {
      return `📚 **${found}**: ${BOSS_LORE[found]}`;
    }
    return `📚 Boss "${args.join(' ')}" not found. Available: ${Object.keys(BOSS_LORE).join(', ')}`;
  }

  // ========================== INTERACTIVE FEATURES ============================
  cmdDuel(username, args, roomName) {
    if (args.length === 0) return '⚔️ Usage: .duel <user> [stake]';
    const target = args[0];
    if (target.toLowerCase() === username.toLowerCase()) {
      return '⚔️ You can\'t duel yourself!';
    }
    const stake = args[1] ? parseInt(args[1]) : 100;
    if (isNaN(stake) || stake < 50) return '⚔️ Minimum stake is 50 Rot Points.';
    
    const ud = this.getUser(username);
    if (ud.rotPoints < stake && !this.isOwner(username)) {
      return `⚔️ You need ${stake} Rot Points to duel! You have ${ud.rotPoints}.`;
    }
    
    const targetUd = this.getUser(target);
    if (this.activeDuels.has(target.toLowerCase())) {
      return `⚔️ ${target} already has a pending duel!`;
    }
    
    this.activeDuels.set(target.toLowerCase(), { challenger: username, target, stake, roomName, accepted: false, expiresAt: Date.now() + 5 * 60 * 1000 });
    if (!this.isOwner(username)) ud.rotPoints -= stake;
    
    return `⚔️ ${username} challenges ${target} to a duel! Stake: ${stake}🦴 | ${target} can .accept or .decline`;
  }

  cmdAccept(username, args, roomName) {
    // Check for trade first
    const trade = this.tradeRequests.get(username.toLowerCase());
    if (trade && (args.length === 0 || (args.length > 0 && args[0].toLowerCase() === 'trade'))) {
      const ud = this.getUser(username);
      const fromUd = this.getUser(trade.from);
      
      if (trade.type === 'currency_for_item') {
        // Trade: they give currency, we give item
        if (!ud.inventory[trade.wantItem] || ud.inventory[trade.wantItem] < 1) {
          return `🔄 You don't have ${trade.wantItem} anymore!`;
        }
        // Transfer currency from them to us
        if (!this.isOwner(trade.from)) fromUd.rotPoints -= trade.giveAmount;
        ud.rotPoints += trade.giveAmount;
        // Transfer item from us to them
        ud.inventory[trade.wantItem]--;
        if (ud.inventory[trade.wantItem] === 0) delete ud.inventory[trade.wantItem];
        if (!fromUd.inventory[trade.wantItem]) fromUd.inventory[trade.wantItem] = 0;
        fromUd.inventory[trade.wantItem]++;
        
        this.tradeRequests.delete(username.toLowerCase());
        return `🔄 **TRADE ACCEPTED!** You gave ${trade.wantItem} to ${trade.from} and received ${trade.giveAmount}🦴`;
      } else if (trade.type === 'item_for_item') {
        // Trade: they give item, we give item
        if (!ud.inventory[trade.wantItem] || ud.inventory[trade.wantItem] < 1) {
          return `🔄 You don't have ${trade.wantItem} anymore!`;
        }
        if (!fromUd.inventory[trade.giveItem] || fromUd.inventory[trade.giveItem] < 1) {
          return `🔄 ${trade.from} doesn't have ${trade.giveItem} anymore!`;
        }
        // Swap items
        ud.inventory[trade.wantItem]--;
        if (ud.inventory[trade.wantItem] === 0) delete ud.inventory[trade.wantItem];
        if (!fromUd.inventory[trade.wantItem]) fromUd.inventory[trade.wantItem] = 0;
        fromUd.inventory[trade.wantItem]++;
        
        fromUd.inventory[trade.giveItem]--;
        if (fromUd.inventory[trade.giveItem] === 0) delete fromUd.inventory[trade.giveItem];
        if (!ud.inventory[trade.giveItem]) ud.inventory[trade.giveItem] = 0;
        ud.inventory[trade.giveItem]++;
        
        this.tradeRequests.delete(username.toLowerCase());
        return `🔄 **TRADE ACCEPTED!** You gave ${trade.wantItem} to ${trade.from} and received ${trade.giveItem}`;
      }
    }
    
    // Check for duel
    const duel = this.activeDuels.get(username.toLowerCase());
    if (!duel) return '⚔️ You have no pending duel or trade!';
    if (duel.accepted) return '⚔️ This duel was already accepted!';
    
    const ud = this.getUser(username);
    if (ud.rotPoints < duel.stake && !this.isOwner(username)) {
      return `⚔️ You need ${duel.stake} Rot Points to accept! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= duel.stake;
    
    duel.accepted = true;
    // Simulate duel
    const challengerPower = this.getUser(duel.challenger).level + Math.random() * 10;
    const defenderPower = ud.level + Math.random() * 10;
    const winner = challengerPower > defenderPower ? duel.challenger : username;
    const loser = winner === duel.challenger ? username : duel.challenger;
    
    const winnerUd = this.getUser(winner);
    winnerUd.rotPoints += duel.stake * 2;
    this.activeDuels.delete(username.toLowerCase());
    
    return `⚔️ **DUEL ACCEPTED!** ${duel.challenger} vs ${username} | Winner: **${winner}** | ${winner} wins ${duel.stake * 2}🦴`;
  }

  cmdDecline(username, args) {
    const duel = this.activeDuels.get(username.toLowerCase());
    if (!duel) return '⚔️ You have no pending duel!';
    
    const challengerUd = this.getUser(duel.challenger);
    challengerUd.rotPoints += duel.stake; // Return stake
    this.activeDuels.delete(username.toLowerCase());
    
    return `⚔️ ${username} declined the duel. ${duel.challenger}'s stake has been returned.`;
  }

  cmdBet(username, args, roomName) {
    if (args.length < 2) return '🎲 Usage: .bet <type> <amount> | Types: coinflip, dice, random';
    const type = args[0].toLowerCase();
    const amount = parseInt(args[1]);
    if (isNaN(amount) || amount < 50) return '🎲 Minimum bet is 50 Rot Points.';
    
    const ud = this.getUser(username);
    if (ud.rotPoints < amount && !this.isOwner(username)) {
      return `🎲 You need ${amount} Rot Points to bet! You have ${ud.rotPoints}.`;
    }
    if (!this.isOwner(username)) ud.rotPoints -= amount;
    
    let result = '';
    let win = false;
    
    switch (type) {
      case 'coinflip':
        win = Math.random() > 0.5;
        result = win ? `🎲 **WIN!** You won ${amount * 2}🦴` : `🎲 **LOSS!** You lost ${amount}🦴`;
        if (win) ud.rotPoints += amount * 2;
        break;
      case 'dice':
        const roll = Math.floor(Math.random() * 6) + 1;
        win = roll >= 4;
        result = `🎲 Rolled ${roll} | ${win ? `**WIN!** You won ${amount * 2}🦴` : `**LOSS!** You lost ${amount}🦴`}`;
        if (win) ud.rotPoints += amount * 2;
        break;
      case 'random':
        win = Math.random() > 0.4;
        result = win ? `🎲 **WIN!** You won ${amount * 2}🦴` : `🎲 **LOSS!** You lost ${amount}🦴`;
        if (win) ud.rotPoints += amount * 2;
        break;
      default:
        return '🎲 Invalid bet type. Use: coinflip, dice, random';
    }
    
    return result;
  }

  cmdTrade(username, args, roomName) {
    if (args.length < 2) return '🔄 Usage: .trade <user> <amount> OR .trade <user> <give item> <want item>';
    
    const target = args[0];
    const ud = this.getUser(username);
    const targetUd = this.getUser(target);
    
    // Check if trading Rot Points (currency) - parse the amount
    const amount = this._parseAmount(args[1]);
    if (!isNaN(amount) && amount > 0) {
      // This is a currency trade
      if (ud.rotPoints < amount && !this.isOwner(username)) {
        return `🔄 You don't have ${amount} Rot Points! You have ${ud.rotPoints}.`;
      }
      
      // Check if they want something in return (args.length >= 3 and contains "for")
      const fullArgs = args.join(' ').toLowerCase();
      const forIndex = fullArgs.indexOf(' for ');
      if (forIndex !== -1 && args.length >= 3) {
        // Trade request: give amount, want item
        const wantItem = args.slice(args.findIndex(a => a.toLowerCase() === 'for') + 1).join(' ');
        if (!targetUd.inventory[wantItem] || targetUd.inventory[wantItem] < 1) {
          return `🔄 ${target} doesn't have ${wantItem}!`;
        }
        this.tradeRequests.set(target.toLowerCase(), {
          from: username,
          to: target,
          giveAmount: amount,
          wantItem,
          roomName,
          type: 'currency_for_item',
          expiresAt: Date.now() + 5 * 60 * 1000
        });
        return `🔄 Trade request sent to ${target}: Your ${amount}🦴 for their ${wantItem} | ${target} can .accept trade`;
      } else {
        // Direct transfer (gift)
        if (!this.isOwner(username)) ud.rotPoints -= amount;
        targetUd.rotPoints += amount;
        return `🔄 ${username} gave ${amount}🦴 to ${target}! ${target} now has ${targetUd.rotPoints}🦴`;
      }
    }
    
    // Item trading (original functionality)
    if (args.length < 3) return '🔄 Usage: .trade <user> <give item> <want item>';
    const giveItem = args[1];
    const wantItem = args.slice(2).join(' ');
    
    if (!ud.inventory[giveItem] || ud.inventory[giveItem] < 1) {
      return `🔄 You don't have ${giveItem}!`;
    }
    
    if (!targetUd.inventory[wantItem] || targetUd.inventory[wantItem] < 1) {
      return `🔄 ${target} doesn't have ${wantItem}!`;
    }
    
    this.tradeRequests.set(target.toLowerCase(), {
      from: username,
      to: target,
      giveItem,
      wantItem,
      roomName,
      type: 'item_for_item',
      expiresAt: Date.now() + 5 * 60 * 1000
    });
    return `🔄 Trade request sent to ${target}: Your ${giveItem} for their ${wantItem} | ${target} can .accept trade`;
  }

  // ========================== DYNAMIC EVENTS ==================================
  cmdEvents(username, args) {
    // Clean expired events first
    const now = Date.now();
    this.activeEvents = this.activeEvents.filter(e => e.expiresAt > now);

    if (this.activeEvents.length === 0) {
      return '📅 No active events right now. Stay active — they trigger randomly!';
    }

    const sub = args && args[0] ? args[0].toLowerCase() : null;

    if (sub === 'claim') {
      const event = this.activeEvents[0]; // claim the first active event
      if (!event.claimedBy) event.claimedBy = new Set();
      if (event.claimedBy.has(username.toLowerCase())) {
        const minsLeft = Math.ceil((event.expiresAt - now) / 60000);
        return `📅 You already claimed **${event.name}**! (${minsLeft}m remaining)`;
      }
      event.claimedBy.add(username.toLowerCase());
      const ud = this.getUser(username);
      const reward = event.reward[0] + Math.floor(Math.random() * (event.reward[1] - event.reward[0]));
      ud.rotPoints += reward;
      const xpResult = this.addXP(username, ud, event.xp || 30);
      return `${event.emoji} **${event.name}** claimed! ${event.description} | +${reward}🦴 +${xpResult.finalXP}XP${xpResult.leveledUp ? ` 🎉 **LEVEL UP to ${xpResult.newLevel}!**` : ''}`;
    }

    const lines = ['📅 **Active Events** — use .events claim to collect'];
    this.activeEvents.forEach(e => {
      const minsLeft = Math.ceil((e.expiresAt - now) / 60000);
      const claimed = e.claimedBy ? e.claimedBy.size : 0;
      lines.push(`${e.emoji} **${e.name}**: ${e.description} | Reward: ${e.reward[0]}-${e.reward[1]}🦴 | ${minsLeft}m left | ${claimed} claimed`);
    });
    return lines.join(' || ');
  }

  // ========================== DAILY CHALLENGES ================================
  cmdDailyChallenge(username) {
    const ud = this.getUser(username);
    const todayDay = Math.floor(Date.now() / 86400000); // Days since epoch

    // Reset challenge if completed and a new calendar day has begun
    if (ud.dailyChallenge && ud.dailyChallenge.completed && (ud.lastChallengeDay || 0) < todayDay) {
      ud.dailyChallenge = null;
      ud.lastChallengeDay = todayDay;
    }

    if (!ud.dailyChallenge) {
      // Assign new challenge and stamp the day
      const challenge = DAILY_CHALLENGES[Math.floor(Math.random() * DAILY_CHALLENGES.length)];
      ud.dailyChallenge = { ...challenge, progress: 0, completed: false };
      ud.dailyChallengeProgress = {};
      ud.lastChallengeDay = todayDay;
      return `🎯 **Daily Challenge**: ${challenge.name} — ${challenge.description} | Reward: ${challenge.reward}🦴 + ${challenge.xp} XP`;
    }

    if (ud.dailyChallenge.completed) {
      return `🎯 Challenge completed! Come back tomorrow for a new one.`;
    }

    return `🎯 **Current Challenge**: ${ud.dailyChallenge.name} — ${ud.dailyChallenge.description} | Progress: ${ud.dailyChallenge.progress}/${ud.dailyChallenge.target} | Reward: ${ud.dailyChallenge.reward}🦴 + ${ud.dailyChallenge.xp} XP`;
  }

  // ========================== SAVE / LOAD ====================================
  save(filePath) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

      const data = {
        users: Object.fromEntries(this.gameData),
        hordes: Object.fromEntries(this.hordes),
        savedAt: Date.now(),
      };
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      console.log('🦴 Game data saved');
    } catch (err) {
      console.error('❌ Game save error:', err.message);
    }
  }

  load(filePath) {
    try {
      if (!fs.existsSync(filePath)) {
        console.log('🦴 No game data found, starting fresh');
        return;
      }
      const raw = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(raw);

      if (data.users) {
        for (const [key, userData] of Object.entries(data.users)) {
          // Merge with defaults so new fields get added
          const defaults = this._createNewUser(userData.username || key);
          this.gameData.set(key, { ...defaults, ...userData });
        }
      }
      if (data.hordes) {
        for (const [key, hordeData] of Object.entries(data.hordes)) {
          this.hordes.set(key, hordeData);
        }
      }
      console.log(`🦴 Game data loaded: ${this.gameData.size} players, ${this.hordes.size} hordes`);
    } catch (err) {
      console.error('❌ Game load error:', err.message);
    }
  }

  // ========================== MAIN COMMAND ROUTER ============================
  handleGameCommand(roomName, username, command, args) {
    try {
      console.log(`🎮 [Game Command] ${command} by ${username} with args:`, args);
      switch (command) {
      // Economy
      case 'balance': case 'rot': return this.cmdBalance(username);
      case 'daily': return this.cmdDaily(username);
      case 'work': case 'scavenge': return this.cmdWork(username);
      case 'brainhunt': return this.cmdBrainhunt(username);
      case 'loot': case 'gather': return this.cmdLoot(username);
      case 'stitch': case 'craft': return this.cmdStitch(username);
      case 'necro': case 'necromancy': return this.cmdNecro(username);
      case 'moan': case 'wail': return this.cmdMoan(username);
      case 'infect': case 'bind': return this.cmdInfect(username);
      case 'groan': case 'communicate': return this.cmdGroan(username);
      case 'haunt': case 'project': return this.cmdProjectHaunt(username);

      // Shop
      case 'shop': return this.cmdShop(username, roomName);
      case 'buy': return this.cmdBuy(username, args);
      case 'inventory': case 'inv': return this.cmdInventory(username);
      case 'give': return this.cmdGive(username, args);

      // Level / Stats
      case 'level': case 'xp': return this.cmdLevel(username);
      case 'gamestats': return this.cmdStats(username);
      case 'powers': return this.cmdPowers(username);

      // PvP
      case 'attack': return this.cmdAttack(username, args, roomName);
      case 'pvp': return this.cmdPvP(username);

      // Boss / Crypt
      case 'raid': return this.cmdRaid(username);
      case 'crypt': return this.cmdCrypt(username);
      case 'explore': case 'wander': return this.cmdExplore(username);

      // Horde
      case 'horde': case 'guild': return this.cmdHorde(username, args);

      // Soul Bond
      case 'soulbond': case 'marry': return this.cmdSoulBond(username, args);
      case 'unbond': case 'divorce': return this.cmdUnbond(username);

      // Minigames
      case 'slots': case 'slot': return this.cmdSlots(username, args);
      case 'blackjack': case 'bj': return this.cmdBlackjack(username, args);
      case 'hit': return this.cmdHit(username);
      case 'stand': return this.cmdStand(username);
      case 'roulette': case '6shooter': return this.cmdRoulette(username, args);
      case 'lottery': return this.cmdLottery(username);
      case 'trivia': return this.cmdTrivia(username);
      case 'riddle': return this.cmdRiddle(username);
      case 'answer': return this.cmdAnswer(username, args);

      // Prophecy / Vision / Plague
      case 'prophecy': case 'fortune': return this.cmdProphecy(username);
      case 'vision': case 'dream': return this.cmdVision(username);
      case 'plague': case 'weather': return this.cmdPlague(username);

      // Social
      case 'bonuses': return this.cmdBonuses(username);
      case 'friends': return this.cmdFriends(username, args);
      case 'mentor': return this.cmdMentor(username, args);
      case 'achievements': return this.cmdAchievements(username);

      // Consumables
      case 'coffee': return this.cmdCoffee(username);
      case 'brains': return this.cmdBrains(username);
      case 'bile': return this.cmdBile(username);

      // Owner admin
      case 'setrot': return this.cmdSetRot(username, args);
      case 'giverot': return this.cmdGiveRot(username, args);

      // New minigames
      case 'zombiedice': case 'dice': return this.cmdDice(username, args, roomName);
      case 'zombierace': case 'race': return this.cmdRace(username, args, roomName);
      case 'zombiepoker': case 'poker': return this.cmdPoker(username, args, roomName);
      case 'zombiequiz': case 'quickquiz': return this.cmdQuickQuiz(username, roomName);

      // Leaderboards
      case 'leaderboard': case 'lb': return this.cmdLeaderboard(username, args);

      // Skill system
      case 'skills': case 'skilltree': return this.cmdSkills(username, args);
      case 'skillpoints': return this.cmdSkillPoints(username);

      // Quest system
      case 'quest': case 'quests': return this.cmdQuests(username, args);
      case 'story': return this.cmdStory(username);
      case 'lore': return this.cmdLore(username, args);

      // Interactive features
      case 'duel': return this.cmdDuel(username, args, roomName);
      case 'accept': return this.cmdAccept(username, args, roomName);
      case 'decline': return this.cmdDecline(username, args);
      case 'bet': return this.cmdBet(username, args, roomName);
      case 'trade': return this.cmdTrade(username, args, roomName);

      // Dynamic events
      case 'events': return this.cmdEvents(username, args);

      // Daily challenges
      case 'challenge': return this.cmdDailyChallenge(username);

      default: return null; // Not a game command
      }
    } catch (err) {
      console.error(`⚠️ [Game Command Error] ${command} by ${username}:`, err);
      return `🦴 Error: ${err.message || 'Unknown error'}`;
    }
  }
}

module.exports = { Debv22GameSystem };
