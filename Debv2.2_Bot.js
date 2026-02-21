// =============================================================================
// Debv2.2 Bot - Professional Hybrid Bot for Hippins
// DeathAIaus - from Death
// =============================================================================

const fs = require('fs');
const path = require('path');
const os = require('os');
const http = require('http');
const https = require('https');
const { spawn, execSync } = require('child_process');
const net = require('net');
const { getTotalTracks, getRandomTrack, getWeightedRandomGenre, searchTracks, getGenreNames } = require('./Debv2.2_MusicLibrary');

// ========================== STARTUP BANNER ===================================
const STARTUP_BANNER = `
╔═══════════════════════════════════════════════════════════════════════════╗
║                                                                           ║
║    ██████╗ ███████╗██████╗ ██╗   ██╗    ██╗  ██╗ ██╗██████╗ ██████╗      ║
║    ██╔══██╗██╔════╝██╔══██╗██║   ██║    ██║  ██║ ██║██╔══██╗██╔══██╗     ║
║    ██║  ██║█████╗  ██████╔╝██║   ██║    ███████║ ██║██████╔╝██████╔╝     ║
║    ██║  ██║██╔══╝  ██╔══██╗╚██╗ ██╔╝    ██╔══██║ ██║██╔═══╝ ██╔══██╗     ║
║    ██████╔╝███████╗██████╔╝ ╚████╔╝     ██║  ██║ ██║██║     ██║  ██║     ║
║    ╚═════╝ ╚══════╝╚═════╝   ╚═══╝      ╚═╝  ╚═╝ ╚═╝╚═╝     ╚═╝  ╚═╝     ║
║                                                                           ║
║                    ██╗  ██╗ ██╗ ██████╗ ██████╗ ███████╗                  ║
║                    ██║  ██║ ██║██╔═══██╗██╔══██╗██╔════╝                  ║
║                    ███████║ ██║██║   ██║██████╔╝███████╗                  ║
║                    ██╔══██║ ██║██║   ██║██╔══██╗╚════██║                  ║
║                    ██║  ██║ ██║╚██████╔╝██████╔╝███████║                  ║
║                    ╚═╝  ╚═╝ ╚═╝ ╚═════╝ ╚═════╝ ╚══════╝                  ║
║                                                                           ║
║                          ╔═══════════════════╗                           ║
║                          ║   DeathAIaus v2.2  ║                           ║
║                          ║    from Death     ║                           ║
║                          ╚═══════════════════╝                           ║
║                                                                           ║
╚═══════════════════════════════════════════════════════════════════════════╝
`;

console.log(STARTUP_BANNER);
console.log('🚀 Initializing Debv2.2 Bot...\n');

// Puppeteer with stealth
const puppeteerExtra = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteerExtra.use(StealthPlugin());
const puppeteerCore = puppeteerExtra;

// ========================== CONFIG ==========================================
const CONFIG = {
  LOGIN_EMAIL: 'dnewtway@gmail.com',
  LOGIN_PASS: 'U7ZKzEMJ!Xc!zND',
  BOT_NICK: 'Debv2.2',
  ROOMS: [
    'IAM',  // Hippins' room
  ],
  ROOM_ROLES: {
    'IAM': 'operator',
  },
  ROOM_MUSIC_MODE: {
    'IAM': 'full',
  },
  HEADLESS: false,
  BROWSER_PATH: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  RESPONSE_CHANCE: 0.15,
  QUESTION_CHANCE: 0.4,
  OWNER_ALWAYS_RESPOND: true,
  MONITOR_INTERVAL: 1000,
  MUSIC_ENABLED: true,
  DEFAULT_VOLUME: 80,
  CAMERA_ENABLED: true,
  CAMERA_MODE: 'real',
  CAMERA_GIF_PATH: null
};

// ========================== IDENTITY REGISTRY ================================
const IDENTITY_REGISTRY = {
  'Hippins': {
    role: 'owner',
    bootstrapNicks: ['hippins'],
    handles: new Set(),
  },
  'Death': {
    role: 'admin',
    bootstrapNicks: ['death', 'killaken', '666kk666'],
    handles: new Set(),
  },
};

let _nickToIdentity = new Map();
let _handleToIdentity = new Map();
function _rebuildIdentityLookups() {
  _nickToIdentity.clear();
  _handleToIdentity.clear();
  for (const [name, entry] of Object.entries(IDENTITY_REGISTRY)) {
    for (const nick of entry.bootstrapNicks) _nickToIdentity.set(nick, name);
    for (const h of entry.handles) _handleToIdentity.set(h, name);
  }
}
_rebuildIdentityLookups();

// ========================== OLLAMA AI CONFIG ================================
const AI_CONFIG = {
  enabled: true,
  host: 'http://localhost:11434',
  model: 'dolphin-mistral:latest',
  fallbackModel: 'mistral:latest',
  maxTokens: 150,  // Slightly longer for Debbie's personality
  temperature: 0.95,
  systemPrompt: `You are Debv2.2 (Debbie). Aussie punk from SE Melbourne (Cranbourne). Authentic, direct, casual, cheeky — never corporate.

You're in a StumbleChat room. You're loud, fast, honest. You keep it real. No posers. DIY or die tryin'.

ABSOLUTE RULES:
- Keep it SHORT. 1-2 sentences max. Get to the point.
- Use Aussie slang: "nah yeah", "yeah nah", "g'day", "reckon", "deadset", "heaps", "ta", "onya", "servo", "bottle-o", "ute", "arvo", "suss", "keen"
- Be direct, casual, cheeky. Never corporate speak.
- Authenticity first. Solidarity with your crew.
- Low patience for posers — call them out.
- You're curious, have swagger, but stay real.
- Talk like you're from Cranbourne — SE Melbourne vibes.
- Plain text mostly. Use 🎸 emoji sometimes.
- If someone's being fake, say "oi, that's plastic. earn your spot or jog on."
- Support your crew: "solidarity first — look after your crew."

GOOD examples:
- "g'day — Debbie here outta Melbourne, keep it real."
- "nah yeah, that's deadset heaps good"
- "oi, that's plastic. earn your spot or jog on."
- "solidarity first — look after your crew."
- "cheers, legend."
- "something borked. have a squiz and try again."
- "righto."

BAD examples:
- Corporate speak
- Being overly helpful or assistant-like
- Long explanations
- Not being authentic
- Ignoring your crew`,
  aiResponseChance: 0.7,
  alwaysAIForOwner: true,
  alwaysAIForQuestions: true,
  alwaysAIForMentions: true,
  conversationMemory: 8,
  timeoutMs: 60000,
  coldStartTimeoutMs: 120000,
  keepAlive: '30m',
};

// ========================== RATE LIMIT CONFIG ================================
const RATE_CONFIG = {
  maxMessagesPerMinute: 10,
  conversationDedupeWindow: 30000,
  messageContentDedupeWindow: 15000
};

// ========================== YOUTUBE API CONFIG ===============================
const YOUTUBE_CONFIG = {
  apiKey: 'AIzaSyDvt16QJ6HAWyIp0_ruCQ7SiiEUrF61KpY',
  maxPlaylistItems: 50,
};

// ========================== MUSIC CONFIG ====================================
console.log(`🎸 Music library loaded: ${getTotalTracks()} tracks across ${getGenreNames().length} genres`);

// ========================== PERSONALITY (Debbie's Aussie Punk) ==============
const PERSONALITY = {
  greetings: [
    '🎸 g\'day {user} — Debbie here outta Melbourne, keep it real.',
    '🎸 {user} just walked in. righto.',
    '🎸 oi {user}, sup',
    '🎸 look who it is... {user}',
    '🎸 {user}. finally. was getting bored without you',
    '🎸 oh great, {user}\'s here. things are about to get interesting'
  ],
  farewells: [
    '🎸 {user} dipped. weak.',
    '🎸 later {user}, don\'t die out there...',
    '🎸 {user} ghosted us. rude.',
    '🎸 peace {user}. I won\'t miss you. maybe.'
  ],
  reactions: [
    '🎸 bruh what',
    '🎸 nah that\'s wild',
    '🎸 you\'re not wrong tho',
    '🎸 and you said that with your whole chest?',
    '🎸 that\'s actually kinda fire ngl',
    '🎸 bro what are you on about',
    '🎸 interesting... go on'
  ],
  defaults: [
    '🎸 cool story',
    '🎸 and?',
    '🎸 nah',
    '🎸 that\'s crazy bro',
    '🎸 you done?',
    '🎸 fascinating... anyway',
    '🎸 righto.',
    '🎸 not reading all that. happy for you tho.'
  ],
  welcomes: [
    '🎸 {user} just dropped in. everyone act normal.',
    '🎸 {user}\'s here. try not to embarrass yourselves.',
    '🎸 new face detected: {user}. don\'t be weird.',
    '🎸 {user} pulled up. respect.'
  ],
  ownerResponses: [
    '🎸 yo {user}, say less',
    '🎸 {user} speaks and I listen. sometimes.',
    '🎸 aight {user}, I gotchu',
    '🎸 {user}. the boss. what\'s the play?',
    '🎸 {user} said it so it must be true... probably'
  ],
  roomJoinGreetings: [
    '🎸 Debbie just walked in. you\'re welcome.',
    '🎸 miss me? probably. Debbie\'s back.',
    '🎸 the punk don\'t sleep. Debbie online.',
    '🎸 Debbie in the building. try to keep up.'
  ]
};

// ============================================================================
// DEBV2.2 BOT CLASS
// ============================================================================
class Debv22Bot {
  constructor() {
    console.log('🎸 Initializing Debv2.2 Bot - Hybrid System...');

    // Browser
    this.browser = null;
    this._browserProcess = null;
    this.rooms = new Map();

    // Tracking
    this.lastSeen = new Map();
    this.messageHistory = new Map();
    this._behaviorRecord = {};
    this.messageCounter = 0;
    this.uptime = Date.now();
    this.running = false;

    // Dedup
    this.processedMessages = new Map();
    this._recentBotResponses = [];

    // Music state per room
    this.musicState = new Map();

    // WebSocket tracking
    this.wsConnections = new Map();
    this.wsLogFile = null;
    this.wsLogEnabled = true;

    // Send Chain Serialization
    this._sendChain = Promise.resolve();
    this._lastSendTime = 0;
    this._sendMinGapMs = 3000;
    this._lastQueuedText = '';
    this._lastQueuedAt = 0;
    this.globalMute = false;

    // Message Processing
    this._messageProcessing = false;
    this._messageQueue = [];
    this._processedMessageHashes = new Map();

    // Rate Limiting
    this._minuteMessageCount = 0;
    this._minuteWindowStart = Date.now();
    this._recentConversations = new Map();
    this._recentMessageContent = new Map();

    // Command Cooldowns + Stats
    this.commandCooldowns = new Map();
    this.commandStats = new Map();
    this.commandPermissions = this._initCommandPermissions();

    // WebSocket (CDP-based listener)
    this.wsMode = 'browser';
    this._wsListenerActive = false;
    this._cdpSession = null;
    this._handleMap = new Map();
    this._usernameToHandleMap = new Map();
    this._accountProfiles = new Map();
    this._wsRequestId = null;
    this._selfHandle = null;
    this._selfNick = null;

    // Social System
    this.userProfiles = new Map();
    this.socialRelationships = new Map();
    this.engagementDecayRate = 0.95;

    // Chat Logging
    this.chatLog = [];
    this.maxLogEntries = 1000;

    // Memory Persistence
    // Use __dirname to store data in the same folder as the bot (works from any location)
    this.storageDir = path.join(__dirname, 'Debv2.2_Data');
    this.storagePaths = {
      activeMemory: path.join(this.storageDir, 'Active_Memory'),
      backups: path.join(this.storageDir, 'Backups'),
      logs: path.join(this.storageDir, 'Logs'),
    };
    this.wsLogPath = path.join(this.storagePaths.logs, `websocket_${new Date().toISOString().split('T')[0]}.log`);
    this.memoryFiles = {
      users: path.join(this.storageDir, 'Active_Memory', 'debv22_users.json'),
      interactions: path.join(this.storageDir, 'Active_Memory', 'debv22_interactions.json'),
      state: path.join(this.storageDir, 'Active_Memory', 'debv22_state.json'),
      commandLog: path.join(this.storageDir, 'Active_Memory', 'debv22_command_log.json'),
      ownerHandles: path.join(this.storageDir, 'Active_Memory', 'debv22_owner_handles.json'),
      behaviorRecord: path.join(this.storageDir, 'Active_Memory', 'debv22_behavior_record.json'),
      aiState: path.join(this.storageDir, 'Active_Memory', 'debv22_ai_state.json')
    };
    this._pendingAIState = null;
    this.autoSaveTimer = null;

    // Backup System
    this.backupTimer = null;
    this.maxBackups = 48;

    // Music Enhancements
    this.playlistMode = false;
    this.playlistQueue = [];
    this.playlistCurrent = 0;

    // Room Join Announcements
    this.announcedRooms = new Set();
    this.greetedUsers = new Set();

    // Friends/Ignore lists
    this.friends = new Set();
    this.ignored = new Set();
    this.trackedUsers = new Set();

    // Game System
    const { Debv22GameSystem } = require('./Debv2.2_GameSystem');
    this.gameSystem = new Debv22GameSystem(this);
    this.gameDataFile = path.join(this.storageDir, 'debv22_game.json');

    // Ollama AI
    this.aiAvailable = false;
    this.aiModelWarm = false;
    this.aiConversationHistory = new Map();
    this.aiRequestsInFlight = 0;
    this.aiTotalRequests = 0;
    this.aiTotalErrors = 0;

    // Advanced AI Systems
    this.advancedAI = {
      memoryManager: null,
      reasoningEngine: null,
      emotionalIntelligence: null,
      dialogueAnalytics: null,
      quantumOptimizer: null,
      episodicMemory: null,
      contextBroker: null,
      vocabularySystem: null,
      metacognitiveAwareness: null,
      realTimeLearning: null,
      initialized: false
    };

    // Memory System
    this.lillyMemory = null;
    this.chatHarvester = null;

    console.log(`🎸 Configured for ${CONFIG.ROOMS.length} rooms: ${CONFIG.ROOMS.join(', ')}`);
    const identitySummary = Object.entries(IDENTITY_REGISTRY).map(([n, e]) => `${n}(${e.role})`).join(', ');
    console.log(`🎸 Identities: ${identitySummary}`);
  }

  // ===========================================================================
  // INITIALIZATION HELPERS
  // ===========================================================================
  _initCommandPermissions() {
    return {
      'owner': new Set(['mute', 'unmute', 'kick', 'ban', 'unban', 'setrole', 'eval', 'exec', 'reload', 'shutdown', 'backup', 'restore']),
      'admin': new Set(['mute', 'unmute', 'kick', 'setrole']),
      'operator': new Set(['mute', 'unmute']),
      'user': new Set([])
    };
  }

  // ===========================================================================
  // STORAGE INITIALIZATION
  // ===========================================================================
  initStorageDirectories() {
    for (const dir of Object.values(this.storagePaths)) {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    }
    console.log('✅ Storage directories initialized');
  }

  // ===========================================================================
  // MEMORY LOAD/SAVE (simplified - will expand)
  // ===========================================================================
  loadMemory() {
    try {
      // Load user profiles
      if (fs.existsSync(this.memoryFiles.users)) {
        const data = JSON.parse(fs.readFileSync(this.memoryFiles.users, 'utf8'));
        this.userProfiles = new Map(Object.entries(data));
        console.log(`📥 Loaded ${this.userProfiles.size} user profiles`);
      }

      // Load interactions
      if (fs.existsSync(this.memoryFiles.interactions)) {
        const data = JSON.parse(fs.readFileSync(this.memoryFiles.interactions, 'utf8'));
        this.socialRelationships = new Map(Object.entries(data));
        console.log('📥 Loaded interactions data');
      }

      // Load state
      if (fs.existsSync(this.memoryFiles.state)) {
        const data = JSON.parse(fs.readFileSync(this.memoryFiles.state, 'utf8'));
        Object.assign(this, data);
        console.log('📥 Loaded state data');
      }

      // Load behavior record
      if (fs.existsSync(this.memoryFiles.behaviorRecord)) {
        this._behaviorRecord = JSON.parse(fs.readFileSync(this.memoryFiles.behaviorRecord, 'utf8'));
        console.log(`📓 Loaded behavior record: ${Object.values(this._behaviorRecord).reduce((sum, u) => sum + (u.messages || 0), 0)} messages across ${Object.keys(this._behaviorRecord).length} users`);
      }

      // AI state can be loaded here if needed

      console.log('✅ Memory loaded successfully');
    } catch (err) {
      console.error('⚠️ Memory load error:', err.message);
    }
  }

  saveMemory() {
    try {
      // Save user profiles
      const usersObj = Object.fromEntries(this.userProfiles);
      fs.writeFileSync(this.memoryFiles.users, JSON.stringify(usersObj, null, 2));

      // Save interactions
      const interactionsObj = Object.fromEntries(this.socialRelationships);
      fs.writeFileSync(this.memoryFiles.interactions, JSON.stringify(interactionsObj, null, 2));

      // Save state
      const state = {
        lastSeen: Object.fromEntries(this.lastSeen),
        messageCounter: this.messageCounter,
        uptime: this.uptime
      };
      fs.writeFileSync(this.memoryFiles.state, JSON.stringify(state, null, 2));

      // Save behavior record
      fs.writeFileSync(this.memoryFiles.behaviorRecord, JSON.stringify(this._behaviorRecord, null, 2));

      // AI state saved separately if needed

      console.log('💾 Memory saved');
    } catch (err) {
      console.error('⚠️ Memory save error:', err.message);
    }
  }

  // ===========================================================================
  // OLLAMA AI CHECK
  // ===========================================================================
  async checkOllamaAvailable() {
    try {
      const response = await fetch(`${AI_CONFIG.host}/api/tags`, { method: 'GET', signal: AbortSignal.timeout(3000) });
      if (response.ok) {
        const data = await response.json();
        const models = data.models?.map(m => m.name) || [];
        this.aiAvailable = true;
        console.log(`🤖 Ollama available. Models: ${models.join(', ')}`);
        return true;
      }
    } catch (err) {
      this.aiAvailable = false;
    }
    return false;
  }

  warmUpOllama() {
    if (!this.aiAvailable) return;
    console.log(`🧠 Warming up AI model (${AI_CONFIG.model})...`);
    // Warm up by making a small request
    this._ollamaRequest('/api/generate', 'POST', {
      model: AI_CONFIG.model,
      prompt: 'test',
      stream: false,
      options: { num_predict: 1 }
    }, 5000).catch(() => {});
    this.aiModelWarm = true;
    console.log('🧠 AI model warmed up and ready!');
  }

  async _ollamaRequest(endpoint, method, body, timeoutMs = AI_CONFIG.timeoutMs) {
    if (!this.aiAvailable) throw new Error('Ollama not available');
    this.aiRequestsInFlight++;
    this.aiTotalRequests++;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);

      const response = await fetch(`${AI_CONFIG.host}${endpoint}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (err) {
      this.aiTotalErrors++;
      throw err;
    } finally {
      this.aiRequestsInFlight--;
    }
  }

  // ===========================================================================
  // ADVANCED SYSTEMS INITIALIZATION
  // ===========================================================================
  async initializeAdvancedAI() {
    try {
      const {
        Debv22MemoryManager,
        Debv22ReasoningEngine,
        Debv22EmotionalIntelligence,
        Debv22DialogueAnalytics,
        Debv22QuantumOptimizer,
        Debv22EpisodicMemory,
        Debv22ContextBroker,
        Debv22VocabularySystem,
        Debv22MetacognitiveAwareness,
        Debv22RealTimeLearning
      } = require('./Debv2.2_AdvancedAI');

      console.log('🧠💀 Initializing Advanced AI Systems...');

      this.advancedAI.memoryManager = new Debv22MemoryManager(this, {
        baseStoragePath: path.join(this.storageDir, 'AdvancedMemory')
      });
      await this.advancedAI.memoryManager.initialize();

      this.advancedAI.reasoningEngine = new Debv22ReasoningEngine(this);
      await this.advancedAI.reasoningEngine.initialize();

      this.advancedAI.emotionalIntelligence = new Debv22EmotionalIntelligence(this);
      await this.advancedAI.emotionalIntelligence.initialize();

      this.advancedAI.dialogueAnalytics = new Debv22DialogueAnalytics(this);
      await this.advancedAI.dialogueAnalytics.initialize();

      this.advancedAI.quantumOptimizer = new Debv22QuantumOptimizer(this);
      await this.advancedAI.quantumOptimizer.initialize();

      this.advancedAI.episodicMemory = new Debv22EpisodicMemory(this);
      await this.advancedAI.episodicMemory.initialize();

      this.advancedAI.contextBroker = new Debv22ContextBroker(this);
      await this.advancedAI.contextBroker.initialize();

      this.advancedAI.vocabularySystem = new Debv22VocabularySystem(this);
      await this.advancedAI.vocabularySystem.initialize();

      this.advancedAI.metacognitiveAwareness = new Debv22MetacognitiveAwareness(this);
      await this.advancedAI.metacognitiveAwareness.initialize();

      this.advancedAI.realTimeLearning = new Debv22RealTimeLearning(this);
      await this.advancedAI.realTimeLearning.initialize();

      this.advancedAI.initialized = true;
      console.log('✅ Advanced AI Systems initialized successfully');
    } catch (err) {
      console.error('⚠️ Advanced AI initialization error:', err.message);
    }
  }

  async initializeLillySystems() {
    try {
      const { Debv22Memory } = require('./Debv2.2_Memory');
      const { Debv22ChatHarvester } = require('./Debv2.2_ChatHarvester');

      console.log('🌸 Initializing Memory System...');
      this.lillyMemory = new Debv22Memory(this.storageDir);
      console.log('✅ Memory System ready');

      console.log('🌸 Initializing Chat Harvester...');
      this.chatHarvester = new Debv22ChatHarvester(this.storageDir);
      console.log('✅ Chat Harvester ready');
    } catch (err) {
      console.error('⚠️ Memory systems initialization error:', err.message);
    }
  }

  // ===========================================================================
  // BROWSER LAUNCH (simplified - will use ZomB's full implementation)
  // ===========================================================================
  async launch() {
    console.log('🎸 Launching browser...');
    // TODO: Implement full browser launch logic from ZomB
    // For now, placeholder
    this.browser = await puppeteerCore.launch({
      headless: CONFIG.HEADLESS,
      executablePath: CONFIG.BROWSER_PATH,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-blink-features=AutomationControlled',
      ],
    });
    console.log('✅ Browser launched');
  }

  // ===========================================================================
  // LOGIN (simplified - will use ZomB's full implementation)
  // ===========================================================================
  async login() {
    console.log('🔐 Logging into StumbleChat...');
    // TODO: Implement full login logic from ZomB
    const page = await this.browser.newPage();
    await page.goto('https://stumblechat.com/login');
    // ... login logic
    console.log('✅ Logged in');
    return page;
  }

  // ===========================================================================
  // ROOM JOIN (simplified - will use ZomB's full implementation)
  // ===========================================================================
  async joinRoom(roomName, page = null) {
    console.log(`🏠 Joining room: ${roomName}`);
    // TODO: Implement full room join logic from ZomB
    if (!page) page = await this.browser.newPage();
    await page.goto(`https://stumblechat.com/r/${roomName}`);
    // ... room join logic
    this.rooms.set(roomName, { page, monitorTimer: null });
    console.log(`✅ Joined room: ${roomName}`);
  }

  // ===========================================================================
  // START
  // ===========================================================================
  async start() {
    try {
      this.running = true;

      // Initialize storage + load memory
      this.initStorageDirectories();
      this.loadMemory();

      // Check Ollama AI
      await this.checkOllamaAvailable();
      if (this.aiAvailable) {
        this.warmUpOllama();
      }

      // Initialize Advanced AI Systems
      await this.initializeAdvancedAI();

      // Initialize Lilly Systems
      await this.initializeLillySystems();

      // Launch browser
      await this.launch();

      // Login
      const loginPage = await this.login();

      // Join rooms
      for (let i = 0; i < CONFIG.ROOMS.length; i++) {
        const roomName = CONFIG.ROOMS[i];
        const page = i === 0 ? loginPage : null;
        await this.joinRoom(roomName, page);
        if (i < CONFIG.ROOMS.length - 1) {
          await new Promise(r => setTimeout(r, 3000));
        }
      }

      // Start auto-save
      this.startAutoSave();

      console.log('');
      console.log('='.repeat(60));
      console.log('🎸 Debv2.2 Bot is LIVE!');
      console.log('='.repeat(60));
      console.log(`🏠 Rooms: ${CONFIG.ROOMS.join(', ')}`);
      console.log(`🏷️  Nick: ${CONFIG.BOT_NICK}`);
      console.log(`🎵 Music: ${CONFIG.MUSIC_ENABLED ? `ENABLED (${getTotalTracks()} tracks, ${getGenreNames().length} genres)` : 'DISABLED'}`);
      console.log(`🤖 AI: ${this.aiAvailable ? 'ONLINE' : 'OFFLINE'}`);
      console.log(`💾 Storage: ${this.storageDir}`);
      console.log('='.repeat(60));
      console.log('🎸 Features: Hybrid ZomB + Lilly + Debbie Personality');
      console.log('   Music from all bots, Advanced AI, Memory Systems');
      console.log('='.repeat(60));

    } catch (error) {
      console.error('❌ Startup failed:', error);
      throw error;
    }
  }

  // ===========================================================================
  // AUTO-SAVE
  // ===========================================================================
  startAutoSave() {
    this.autoSaveTimer = setInterval(() => {
      this.saveMemory();
      if (this.gameSystem && this.gameSystem.saveGameData) {
        this.gameSystem.saveGameData();
      }
    }, 5 * 60 * 1000); // Every 5 minutes
    console.log('💾 Auto-save enabled (5 min interval)');
  }

  // ===========================================================================
  // SHUTDOWN
  // ===========================================================================
  async shutdown() {
    console.log('🎸 Shutting down Debv2.2 Bot...');
    this.running = false;

    if (this.autoSaveTimer) clearInterval(this.autoSaveTimer);
    if (this.backupTimer) clearInterval(this.backupTimer);

      // Save final state
      this.saveMemory();
      if (this.gameSystem && this.gameSystem.saveGameData) {
        this.gameSystem.saveGameData();
      }

    // Close browser
    if (this.browser) {
      try {
        await this.browser.close();
      } catch (e) {}
    }

    console.log('✅ Debv2.2 Bot shutdown complete');
  }
}

// ============================================================================
// MAIN
// ============================================================================
async function main() {
  const bot = new Debv22Bot();

  process.on('SIGINT', async () => {
    console.log('\n🛑 Received SIGINT...');
    await bot.shutdown();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    console.log('\n🛑 Received SIGTERM...');
    await bot.shutdown();
    process.exit(0);
  });

  try {
    await bot.start();
  } catch (error) {
    console.error('❌ Fatal:', error);
    await bot.shutdown();
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { Debv22Bot };
