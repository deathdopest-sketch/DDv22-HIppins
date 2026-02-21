// =============================================================================
// Debv2.2 Memory — Persistent intelligence & user profiling
// DeathAIaus - from Death
// =============================================================================

const fs = require('fs');
const path = require('path');

class Debv22Memory {
  constructor(dataDir) {
    this.dataDir = dataDir;
    this.filePath = path.join(dataDir, 'Active_Memory', 'debv22_mission.json');

    // username.toLowerCase() → UserRecord
    this.users = {};

    // Room state tracking
    this.roomState = {};

    // Self-improvement — Lilly's own evolving behavioral lessons
    // Each lesson: { ts, lesson: "string", source: 'reflection'|'forensics' }
    this.selfLessons = [];

    // Bot accusation contexts — what preceded each detection event
    // Used by forensics AI to identify patterns
    this.botMoments = [];

    this._dirty = false;
    this._saveTimer = null;
  }

  // ===========================================================================
  // USER RECORD MANAGEMENT
  // ===========================================================================

  getOrCreate(username) {
    const key = username.toLowerCase();
    if (!this.users[key]) {
      this.users[key] = {
        username,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        lastContent: null,
        messageCount: 0,

        // How Lilly sees this person
        relationship: 'unknown',   // unknown | neutral | warm | ally | cold | hostile
        personality: null,         // AI-filled: "sarcastic but kind underneath, likes music"
        topics: [],                // things they've talked about / shown interest in
        musicTaste: [],            // music they've mentioned or reacted to positively
        notes: [],                 // specific things Lilly has noted about them

        // Mission tracking
        missionStatus: 'untouched', // untouched | engaged | warming | won_over | gave_up | hostile
        wonOverAt: null,
        engagedAt: null,
        interactions: 0,           // number of times Lilly has responded to them

        // How they've treated Lilly
        treatmentHistory: [],      // [{ ts, type: 'friendly'|'curious'|'rude'|'hostile'|'apologetic'|'flirty' }]
        botAccusations: 0,         // how many times they've called her a bot

        // Conversation memory
        lastTopics: [],            // last few topics discussed with Lilly
        lastInteractionSummary: null, // brief AI-generated summary of last convo
      };
    }
    return this.users[key];
  }

  // Called whenever a message is received from this user
  seen(username, content) {
    const p = this.getOrCreate(username);
    p.messageCount++;
    p.lastSeen = Date.now();
    p.lastContent = content;
    if (p.missionStatus === 'untouched') p.missionStatus = 'seen';
    this._dirty = true;
    return p;
  }

  // Called when Lilly actually responds to this user
  recordInteraction(username) {
    const p = this.getOrCreate(username);
    p.interactions++;
    p.engagedAt = p.engagedAt || Date.now();
    if (p.missionStatus === 'untouched' || p.missionStatus === 'seen') {
      p.missionStatus = 'engaged';
    }
    this._dirty = true;
  }

  // Update relationship status
  updateRelationship(username, status) {
    const p = this.getOrCreate(username);
    const old = p.relationship;
    if (old === status) return;
    p.relationship = status;

    if (status === 'won_over' || status === 'ally') {
      p.wonOverAt = p.wonOverAt || Date.now();
      p.missionStatus = 'won_over';
    } else if (status === 'hostile') {
      p.missionStatus = 'hostile';
    } else if (status === 'warm' && p.missionStatus === 'engaged') {
      p.missionStatus = 'warming';
    }

    this._dirty = true;
    console.log(`[LillyMemory] ${username}: relationship ${old} → ${status}`);
  }

  // Add a note about this user
  addNote(username, note) {
    if (!note || typeof note !== 'string' || note.trim().length < 3) return;
    const p = this.getOrCreate(username);
    p.notes.push({ ts: Date.now(), note: note.trim() });
    if (p.notes.length > 15) p.notes.shift();
    this._dirty = true;
  }

  // Record a topic they've shown interest in
  addTopic(username, topic) {
    if (!topic) return;
    const p = this.getOrCreate(username);
    const t = topic.toLowerCase().trim();
    if (!p.topics.includes(t)) {
      p.topics.push(t);
      if (p.topics.length > 12) p.topics.shift();
      this._dirty = true;
    }
  }

  // Record music they've responded to
  addMusicTaste(username, track) {
    if (!track) return;
    const p = this.getOrCreate(username);
    if (!p.musicTaste.includes(track)) {
      p.musicTaste.push(track);
      if (p.musicTaste.length > 8) p.musicTaste.shift();
      this._dirty = true;
    }
  }

  // Set/update AI-determined personality description
  setPersonality(username, desc) {
    if (!desc || desc.length < 3) return;
    const p = this.getOrCreate(username);
    p.personality = desc.trim();
    this._dirty = true;
  }

  // Record how this user treated Lilly in this interaction
  noteTreatment(username, treatment) {
    // Negative treatments (push toward cold/hostile)
    const negativeTypes = ['rude', 'hostile', 'aggressive', 'passive_aggressive', 'dismissive', 'trying_to_expose'];
    // Positive treatments (push toward warm/ally)
    const positiveTypes = ['friendly', 'flirty', 'complimentary', 'sweet', 'funny', 'playful', 'romantic', 'supportive', 'impressed'];
    // Neutral / special
    const neutralTypes = ['curious', 'neutral', 'apologetic', 'testing', 'philosophical', 'oversharing',
                          'bored', 'lonely', 'sad', 'excited', 'needy', 'weird', 'chill',
                          'sexually_forward', 'suspicious', 'sarcastic'];
    const allValid = [...negativeTypes, ...positiveTypes, ...neutralTypes];
    if (!allValid.includes(treatment)) return;

    const p = this.getOrCreate(username);
    p.treatmentHistory.push({ ts: Date.now(), type: treatment });
    if (p.treatmentHistory.length > 20) p.treatmentHistory.shift();

    // Track bot accusations
    if (treatment === 'suspicious' || treatment === 'trying_to_expose') p.botAccusations++;

    // Auto-adjust relationship based on recent pattern
    const recent = p.treatmentHistory.slice(-5).map(t => t.type);
    const hostileCount = recent.filter(t => negativeTypes.includes(t)).length;
    const friendlyCount = recent.filter(t => positiveTypes.includes(t)).length;

    if (hostileCount >= 3) {
      this.updateRelationship(username, 'hostile');
    } else if (hostileCount >= 2 && p.relationship !== 'hostile') {
      this.updateRelationship(username, 'cold');
    } else if (friendlyCount >= 4 && ['warm', 'neutral'].includes(p.relationship)) {
      this.updateRelationship(username, 'ally');
    } else if (friendlyCount >= 3 && p.relationship === 'neutral') {
      this.updateRelationship(username, 'warm');
    } else if (friendlyCount >= 2 && p.relationship === 'unknown') {
      this.updateRelationship(username, 'neutral');
    }

    // Apologetic can soften a cold relationship
    if (treatment === 'apologetic' && p.relationship === 'cold') {
      this.updateRelationship(username, 'neutral');
    }

    this._dirty = true;
  }

  // Set the summary of the last conversation
  setLastInteractionSummary(username, summary) {
    const p = this.getOrCreate(username);
    p.lastInteractionSummary = summary;
    this._dirty = true;
  }

  // Add to recent topics discussed with Lilly
  addLastTopic(username, topic) {
    const p = this.getOrCreate(username);
    if (!p.lastTopics.includes(topic)) {
      p.lastTopics.unshift(topic);
      if (p.lastTopics.length > 5) p.lastTopics.pop();
      this._dirty = true;
    }
  }

  // ===========================================================================
  // CONTEXT RETRIEVAL — for injecting into AI prompts
  // ===========================================================================

  getProfile(username) {
    return this.users[username.toLowerCase()] || null;
  }

  // Returns a concise string for AI system prompt injection
  getContextString(username) {
    const p = this.getProfile(username);
    if (!p || p.messageCount === 0) return null;

    const parts = [];

    if (p.relationship !== 'unknown') {
      parts.push(`relationship with ${username}: ${p.relationship}`);
    }

    if (p.missionStatus !== 'untouched' && p.missionStatus !== 'seen') {
      parts.push(`mission status: ${p.missionStatus}`);
    }

    if (p.personality) {
      parts.push(`${username}'s personality: ${p.personality}`);
    }

    if (p.topics.length > 0) {
      parts.push(`${username} likes talking about: ${p.topics.slice(-5).join(', ')}`);
    }

    if (p.musicTaste.length > 0) {
      parts.push(`${username}'s music taste: ${p.musicTaste.slice(-3).join(', ')}`);
    }

    const recentTreatment = p.treatmentHistory.slice(-3).map(t => t.type);
    if (recentTreatment.length > 0) {
      parts.push(`${username} has been ${recentTreatment.join(', ')} to you recently`);
    }

    if (p.botAccusations > 0) {
      parts.push(`${username} has called you a bot ${p.botAccusations} time(s) — stay sharp`);
    }

    if (p.lastInteractionSummary) {
      parts.push(`last convo with ${username}: ${p.lastInteractionSummary}`);
    }

    if (p.lastTopics.length > 0) {
      parts.push(`you two recently talked about: ${p.lastTopics.slice(0, 3).join(', ')}`);
    }

    const recentNotes = p.notes.slice(-2).map(n => n.note);
    if (recentNotes.length > 0) {
      parts.push(`notes: ${recentNotes.join('; ')}`);
    }

    return parts.length > 0 ? parts.join('\n') : null;
  }

  // ===========================================================================
  // MISSION INTELLIGENCE — for proactive behavior
  // ===========================================================================

  // Users Lilly hasn't engaged with yet (fresh targets)
  getUntouchedUsers() {
    return Object.values(this.users)
      .filter(p => ['untouched', 'seen'].includes(p.missionStatus))
      .sort((a, b) => b.lastSeen - a.lastSeen)
      .slice(0, 5);
  }

  // Users who are warming up (momentum to maintain)
  getWarmingUsers() {
    return Object.values(this.users)
      .filter(p => ['warm', 'warming', 'engaged'].includes(p.relationship) && p.missionStatus !== 'won_over')
      .sort((a, b) => b.lastSeen - a.lastSeen)
      .slice(0, 5);
  }

  // Users won over
  getWonOver() {
    return Object.values(this.users).filter(p => p.missionStatus === 'won_over');
  }

  // Users who are hostile / suspicious
  getHostile() {
    return Object.values(this.users).filter(p => ['hostile', 'cold'].includes(p.relationship));
  }

  // Full mission summary string (for PM to Death)
  getMissionSummary() {
    const all = Object.values(this.users).filter(p => p.messageCount > 0);
    const wonOver = this.getWonOver();
    const hostile = this.getHostile();
    const warming = this.getWarmingUsers();
    const untouched = this.getUntouchedUsers();

    let summary = `👑 MISSION REPORT (${all.length} users tracked)\n`;
    summary += `✅ Won over (${wonOver.length}): ${wonOver.map(p => p.username).join(', ') || 'none yet'}\n`;
    summary += `🔥 Warming up (${warming.length}): ${warming.map(p => `${p.username}(${p.relationship})`).join(', ') || 'none'}\n`;
    summary += `❄️ Cold/Hostile (${hostile.length}): ${hostile.map(p => `${p.username}(${p.relationship})`).join(', ') || 'none'}\n`;
    summary += `🎯 Untouched (${untouched.length}): ${untouched.map(p => p.username).join(', ') || 'none'}`;
    return summary;
  }

  // Get a brief context about recent room activity for the proactive AI prompt
  getRoomContextForAI(roomName, handleMap) {
    // Get users seen in the last 10 minutes
    const cutoff = Date.now() - 10 * 60 * 1000;
    const recentUsers = Object.values(this.users)
      .filter(p => p.lastSeen > cutoff)
      .sort((a, b) => b.lastSeen - a.lastSeen)
      .slice(0, 8);

    if (recentUsers.length === 0) return null;

    return recentUsers.map(p => {
      const parts = [p.username];
      if (p.relationship !== 'unknown') parts.push(`(${p.relationship})`);
      if (p.lastContent) parts.push(`- last said: "${p.lastContent.substring(0, 60)}"`);
      return parts.join(' ');
    }).join('\n');
  }

  // ===========================================================================
  // SELF-IMPROVEMENT — Lilly's own behavioral adaptation
  // ===========================================================================

  // Add an AI-generated behavioral lesson
  addSelfLesson(lesson, source = 'reflection') {
    if (!lesson || typeof lesson !== 'string' || lesson.trim().length < 5) return;
    this.selfLessons.push({ ts: Date.now(), lesson: lesson.trim(), source });
    // Keep last 10 lessons — older ones get dropped as new ones come in
    if (this.selfLessons.length > 10) this.selfLessons.shift();
    this._dirty = true;
    console.log(`🧠 [Self-lesson] (${source}): ${lesson.trim()}`);
  }

  // Record the context around a bot accusation for forensic analysis
  recordBotMoment(context) {
    if (!context) return;
    this.botMoments.push({ ts: Date.now(), context });
    if (this.botMoments.length > 8) this.botMoments.shift();
    this._dirty = true;
  }

  // Returns formatted self-lessons for injection into AI system prompt
  getSelfLessons() {
    if (this.selfLessons.length === 0) return null;
    const recent = this.selfLessons.slice(-6); // Last 6 lessons
    return recent.map(l => `- ${l.lesson}`).join('\n');
  }

  // Returns recent bot accusation contexts for forensic AI call
  getRecentBotMoments() {
    return this.botMoments.slice(-5);
  }

  // ===========================================================================
  // PERSISTENCE
  // ===========================================================================

  save() {
    try {
      const data = {
        users: this.users,
        selfLessons: this.selfLessons,
        botMoments: this.botMoments,
        savedAt: Date.now(),
      };
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
      this._dirty = false;
    } catch (e) {
      console.error('[LillyMemory] Save failed:', e.message);
    }
  }

  load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const data = JSON.parse(fs.readFileSync(this.filePath, 'utf8'));
        if (data.users) {
          this.users = data.users;
          const count = Object.keys(this.users).length;
          const wonOver = this.getWonOver().length;
          console.log(`📓 [LillyMemory] Loaded ${count} users (${wonOver} won over)`);
        }
        if (Array.isArray(data.selfLessons)) {
          this.selfLessons = data.selfLessons;
          console.log(`📓 [LillyMemory] Loaded ${this.selfLessons.length} self-lessons`);
        }
        if (Array.isArray(data.botMoments)) {
          this.botMoments = data.botMoments;
        }
      }
    } catch (e) {
      console.error('[LillyMemory] Load failed:', e.message);
    }
  }

  startAutoSave(intervalMs = 3 * 60 * 1000) {
    this._saveTimer = setInterval(() => {
      if (this._dirty) this.save();
    }, intervalMs);
  }

  shutdown() {
    if (this._saveTimer) clearInterval(this._saveTimer);
    if (this._dirty) this.save();
  }
}

module.exports = { Debv22Memory };
