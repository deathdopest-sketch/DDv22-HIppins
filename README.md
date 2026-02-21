# Debv2.2 Bot - Complete Setup Guide

**Hybrid Bot for Hippins** - Combines ZomB, Lilly, and Debbie features with Debbie's Aussie Punk personality

---

## 🚀 Quick Start

1. **Copy the Debv2.2 folder to your Desktop:**
   - Copy `Debv2.2` folder → `C:\Users\YourName\Desktop\Debv2.2`
   - (Replace `YourName` with your Windows username)

2. **Install dependencies:**
   ```powershell
   cd "C:\Users\YourName\Desktop\Debv2.2"
   npm install
   ```

3. **Edit `Debv2.2_Bot.js`** - Set your email, password, and room name

4. **Install Ollama** and download a model (see [Ollama Setup](#ollama-setup--model-selection))

5. **Launch:** Double-click `launch.bat` or run `node Debv2.2_Bot.js`

**That's it!** Everything you need is in the Debv2.2 folder. See full instructions below for details.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Ollama Setup & Model Selection](#ollama-setup--model-selection)
4. [Windows Script Execution Setup](#windows-script-execution-setup)
5. [Configuration](#configuration)
6. [Launching the Bot](#launching-the-bot)
7. [Troubleshooting](#troubleshooting)
8. [Customizing the Bot](#customizing-the-bot)
9. [File Structure](#file-structure)

---

## Prerequisites

Before you start, make sure you have:

- **Windows 10/11** (or Windows Server)
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **Google Chrome** or **Brave Browser** installed
- **Git** (optional, for cloning) - [Download here](https://git-scm.com/)
- **At least 8GB RAM** (16GB+ recommended for larger models)
- **Stable internet connection**

---

## Installation

### Step 1: Copy the Bot Folder to Your Desktop

**Simple setup:** Just copy the entire **Debv2.2** folder to your Desktop.

**Steps:**
1. Copy the **Debv2.2** folder to `C:\Users\YourName\Desktop\Debv2.2`
   - Replace `YourName` with your Windows username
   - You can put it anywhere, but Desktop is easiest

**Example Desktop structure:**
```
Desktop/
└── Debv2.2/        ← Your bot folder (everything is here)
    ├── Debv2.2_Bot.js
    ├── Debv2.2_MusicLibrary.js
    ├── ZomB_GameSystem.js
    ├── ZomB_AdvancedAI.js
    ├── ZomB_MusicLibrary.js
    ├── Lilly_Memory.js
    ├── Lilly_ChatHarvester.js
    ├── Lilly_MusicLibrary.js
    ├── package.json
    ├── launch.bat
    └── README.md
```

**Note:** All required files are already included in the Debv2.2 folder - no need to copy anything from DethAIepik!

### Step 2: Install Node.js Dependencies

Open **PowerShell** or **Command Prompt** and navigate to the bot directory:

```powershell
cd "C:\Users\YourName\Desktop\Debv2.2"  # Replace YourName with your Windows username
npm install
```

**Tip:** You can also right-click in the `Debv2.2` folder, select "Open in Terminal" or "Open PowerShell window here"

**Note:** If you set up the folder structure correctly (DethAIepik and Debv2.2 both on Desktop), the bot will automatically find all required files. No need to copy anything!

This will install all required packages:
- `puppeteer-extra`
- `puppeteer-extra-plugin-stealth`
- `fs`, `path`, `http`, `https` (built-in Node.js modules)

### Step 3: Verify Installation

Check that Node.js is installed:
```powershell
node --version
# Should show v18.x.x or higher

npm --version
# Should show 9.x.x or higher
```

---

## Ollama Setup & Model Selection

### Step 1: Download Ollama

1. Go to [https://ollama.ai/download](https://ollama.ai/download)
2. Download **Ollama for Windows**
3. Run the installer
4. Ollama will start automatically as a service

### Step 2: Choose the Right Model for Your PC

**Model Size Guide:**

| PC Specs | Recommended Model | RAM Needed | Speed |
|----------|------------------|------------|-------|
| **Low-end** (8GB RAM, basic CPU) | `mistral:7b` | ~6GB | Fast |
| **Mid-range** (16GB RAM, decent CPU) | `dolphin-mistral:7b` | ~8GB | Fast |
| **High-end** (32GB+ RAM, good CPU) | `dolphin-mistral:latest` | ~12GB | Very Fast |
| **Gaming PC** (32GB+ RAM, high-end CPU) | `mistral:latest` | ~16GB | Fastest |

**For Debv2.2, we recommend:**
- **Minimum:** `mistral:7b` (works on most PCs)
- **Recommended:** `dolphin-mistral:latest` (better responses, uncensored)
- **Best:** `mistral:latest` (if you have 32GB+ RAM)

### Step 3: Download Your Model

Open **PowerShell** and run:

```powershell
# For low-end PCs (8GB RAM)
ollama pull mistral:7b

# For mid-range PCs (16GB RAM) - RECOMMENDED
ollama pull dolphin-mistral:latest

# For high-end PCs (32GB+ RAM)
ollama pull mistral:latest
```

**Download time:** Models can be 4-13GB, so this may take 10-30 minutes depending on your internet.

### Step 4: Verify Ollama is Running

```powershell
ollama list
# Should show your downloaded models

ollama serve
# If it says "already running", you're good!
```

### Step 5: Test Ollama

```powershell
ollama run mistral:7b "Hello, test"
# Or replace with your chosen model
```

If it responds, Ollama is working! Press `Ctrl+C` to exit.

---

## Windows Script Execution Setup

Windows blocks scripts by default for security. Here's how to enable them:

### Method 1: Enable Scripts for Current User (Recommended)

1. Open **PowerShell as Administrator**:
   - Press `Win + X`
   - Select "Windows PowerShell (Admin)" or "Terminal (Admin)"

2. Check current policy:
   ```powershell
   Get-ExecutionPolicy
   ```

3. Set execution policy:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

4. Type `Y` when prompted

5. Verify:
   ```powershell
   Get-ExecutionPolicy
   # Should show "RemoteSigned"
   ```

### Method 2: Bypass for Single Session (Temporary)

If you don't want to change system settings:

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

This only works for the current PowerShell window.

### Method 3: Run Node.js Directly (No Script Policy Needed)

You can always run the bot directly with Node.js:

```powershell
node Debv2.2_Bot.js
```

This bypasses PowerShell script execution entirely.

---

## Configuration

### Step 1: Edit Bot Settings

Open `Debv2.2_Bot.js` in a text editor (VS Code, Notepad++, etc.)

**Find this section (around line 40-60):**

```javascript
const CONFIG = {
  LOGIN_EMAIL: 'your-email@example.com',  // ← Change to YOUR StumbleChat email
  LOGIN_PASS: 'your-password-here',       // ← Change to YOUR StumbleChat password
  BOT_NICK: 'Debv2.2',                    // ← Change to YOUR bot name
  ROOMS: [
    'IAM',  // ← Your room name
  ],
  // ... rest of config
};
```

**Important settings to change:**
- `LOGIN_EMAIL`: Your StumbleChat email
- `LOGIN_PASS`: Your StumbleChat password
- `BOT_NICK`: What name the bot uses in chat
- `ROOMS`: Your room name(s)

### Step 2: Choose Your AI Model

Find this section (around line 100):

```javascript
const AI_CONFIG = {
  enabled: true,
  host: 'http://localhost:11434',
  model: 'dolphin-mistral:latest',  // ← Change to your model
  // ...
};
```

**Change `model` to match what you downloaded:**
- `'mistral:7b'` - for low-end PCs
- `'dolphin-mistral:latest'` - recommended
- `'mistral:latest'` - for high-end PCs

### Step 3: Set Browser Path (if needed)

If Chrome isn't in the default location, update:

```javascript
BROWSER_PATH: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
```

Or if using Brave:
```javascript
BROWSER_PATH: 'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
```

---

## Launching the Bot

### Method 1: Direct Node.js Launch (Easiest)

1. Open **PowerShell** or **Command Prompt**
2. Navigate to bot directory:
   ```powershell
   cd "C:\Users\YourName\Desktop\Debv2.2"  # Replace YourName with your Windows username
   ```
3. Make sure Ollama is running:
   ```powershell
   ollama serve
   ```
   (If it says "already running", close this and continue)

4. Launch the bot:
   ```powershell
   node Debv2.2_Bot.js
   ```

### Method 2: Use the Launch Script (Easiest)

The bot comes with `launch.bat` - just **double-click it** to start the bot!

**Note:** Make sure you're in the `Debv2.2` folder when you double-click it.

### Method 3: PowerShell Launch Script

The bot also comes with `launch.ps1`. Right-click it and select "Run with PowerShell", or run:

```powershell
cd "C:\Users\YourName\Desktop\Debv2.2"
.\launch.ps1
```

### What to Expect

When the bot starts, you should see:

```
🎸 Initializing Debv2.2 Bot - Hybrid System...
🎸 Configured for 1 rooms: IAM
🎸 Identities: Hippins(owner), Death(admin)
🎵 Music library loaded: [X] tracks across [Y] genres
[puppeteer] Using puppeteer-extra with stealth plugin
✅ Storage directories initialized
📥 Loaded [X] user profiles
🤖 Ollama available. Models: dolphin-mistral:latest, ...
🧠 Warming up AI model...
🎸 Launching browser...
✅ Browser launched
🔐 Logging into StumbleChat...
✅ Logged in
🏠 Joining room: IAM
✅ Joined room: IAM
🎸 Debv2.2 Bot is LIVE!
```

A Chrome window will open and the bot will join your room automatically.

---

## Troubleshooting

### Problem: "Ollama not available" or "Connection refused"

**Solution:**
1. Make sure Ollama is running:
   ```powershell
   ollama serve
   ```
2. Check if Ollama is on port 11434:
   ```powershell
   curl http://localhost:11434/api/tags
   ```
3. If it fails, restart Ollama:
   - Close all Ollama windows
   - Restart Ollama service or run `ollama serve` again

### Problem: "Failed to launch browser" or "No browser found"

**Solution:**
1. Make sure Chrome or Brave is installed
2. Update `BROWSER_PATH` in `Debv2.2_Bot.js` to the correct path
3. Check if the path exists:
   ```powershell
   Test-Path "C:\Program Files\Google\Chrome\Application\chrome.exe"
   ```

### Problem: "Cannot find module" errors

**Solution:**
1. Make sure you ran `npm install`:
   ```powershell
   cd "C:\Users\YourName\Desktop\Debv2.2"  # Replace YourName with your Windows username
   npm install
   ```
2. If still failing, delete `node_modules` and reinstall:
   ```powershell
   Remove-Item -Recurse -Force node_modules
   npm install
   ```

### Problem: Bot doesn't respond to messages

**Solution:**
1. Check if WebSocket is connected (look for `[WS]` messages in console)
2. Check if AI is available:
   ```powershell
   ollama list
   ```
3. Check bot's response chance in config (should be > 0)
4. Make sure you're not muted: check `globalMute` in code

### Problem: "Execution Policy" error when running scripts

**Solution:**
See [Windows Script Execution Setup](#windows-script-execution-setup) section above.

### Problem: Bot crashes or freezes

**Solution:**
1. Check console for error messages
2. Make sure you have enough RAM (close other programs)
3. Try a smaller AI model (e.g., `mistral:7b` instead of `mistral:latest`)
4. Check if Chrome is using too much memory (close other Chrome windows)

### Problem: Bot can't login

**Solution:**
1. Double-check email and password in `CONFIG`
2. Make sure StumbleChat account is active
3. Try logging in manually in Chrome first to verify credentials
4. Check if 2FA is enabled (may need to disable temporarily)

### Problem: Model is too slow

**Solution:**
1. Use a smaller model (`mistral:7b` instead of `mistral:latest`)
2. Close other programs to free up RAM
3. Reduce `maxTokens` in `AI_CONFIG` (makes responses shorter/faster)
4. Check CPU usage (models are CPU-intensive)

---

## Customizing the Bot

### Changing the Bot's Personality

Edit the `systemPrompt` in `AI_CONFIG` (around line 100):

```javascript
systemPrompt: `You are Debv2.2 (Debbie). Aussie punk from SE Melbourne...
```

Change the personality description to match what you want.

### Changing Response Style

Edit `PERSONALITY` object (around line 200):

```javascript
const PERSONALITY = {
  greetings: [
    '🎸 g\'day {user} — Debbie here...',
    // Add your own greetings here
  ],
  // ...
};
```

### Changing Music Preferences

Edit `Debv2.2_MusicLibrary.js` to add/remove tracks or genres.

**Note:** The bot automatically loads the full music library from ZomB and Lilly (all files are included in the Debv2.2 folder).

You can also add your own music directly to the `MUSIC_LIBRARY` object in `Debv2.2_MusicLibrary.js`.

### Changing Commands

Commands are handled in the `handleCommand` method. Find it in the code and modify as needed.

### Changing Response Frequency

Edit `CONFIG`:

```javascript
RESPONSE_CHANCE: 0.15,  // 15% chance to respond (0.0 to 1.0)
QUESTION_CHANCE: 0.4,  // 40% chance to respond to questions
```

### Changing AI Model Settings

Edit `AI_CONFIG`:

```javascript
maxTokens: 150,        // Max response length (lower = shorter)
temperature: 0.95,     // Creativity (0.0-1.0, higher = more creative)
conversationMemory: 8, // How many messages to remember
```

### Adding New Rooms

Edit `CONFIG.ROOMS`:

```javascript
ROOMS: [
  'IAM',
  'anotherroom',  // Add more rooms here
],
ROOM_ROLES: {
  'IAM': 'operator',
  'anotherroom': 'user',  // Set role for each room
},
```

---

## File Structure

```
Debv2.2/
├── Debv2.2_Bot.js          # Main bot file
├── Debv2.2_MusicLibrary.js # Combined music library
├── ZomB_GameSystem.js      # Game system (included)
├── ZomB_AdvancedAI.js      # Advanced AI systems (included)
├── ZomB_MusicLibrary.js    # ZomB's music (included)
├── Lilly_Memory.js         # Lilly's memory system (included)
├── Lilly_ChatHarvester.js  # Chat harvester (included)
├── Lilly_MusicLibrary.js   # Lilly's music (included)
├── Debv2.2_Data/           # Data directory (auto-created)
│   ├── Active_Memory/      # User profiles, interactions, state
│   ├── Backups/            # Automatic backups
│   └── Logs/               # WebSocket and chat logs
├── node_modules/           # Dependencies (after npm install)
├── package.json            # Node.js dependencies list
├── launch.bat              # Launch script (double-click to run)
├── launch.ps1              # PowerShell launch script
└── README.md               # This file
```

### Important Files to Know

- **Debv2.2_Bot.js**: Main bot code - edit this to change behavior
- **Debv2.2_MusicLibrary.js**: Music tracks - edit to change music
- **Debv2.2_Data/**: All saved data - don't delete unless you want to reset

---

## Quick Reference

### Start Ollama
```powershell
ollama serve
```

### Download Model
```powershell
ollama pull dolphin-mistral:latest
```

### Launch Bot
```powershell
cd "C:\Users\YourName\Desktop\Debv2.2"  # Replace YourName with your Windows username
node Debv2.2_Bot.js
```

Or use the launch scripts (`launch.bat` or `launch.ps1`) - just double-click `launch.bat` from the bot folder.

### Stop Bot
Press `Ctrl+C` in the console

### Check Ollama Models
```powershell
ollama list
```

### Test Ollama
```powershell
ollama run dolphin-mistral:latest "Hello"
```

---

## Getting Help

If you're stuck:

1. **Check the console output** - errors usually show what's wrong
2. **Check this README** - most common issues are covered
3. **Check Ollama is running** - `ollama serve` or `ollama list`
4. **Check Node.js version** - `node --version` (need v18+)
5. **Check Chrome is installed** - bot needs a browser
6. **Check your config** - Make sure you've set your email, password, and room name in `Debv2.2_Bot.js`

---

## Tips for Best Performance

1. **Use the right model size** - Don't use `mistral:latest` on 8GB RAM
2. **Close other programs** - AI models use a lot of RAM
3. **Keep Chrome updated** - Bot uses Chrome for automation
4. **Monitor RAM usage** - Task Manager → Performance → Memory
5. **Start with smaller model** - Test with `mistral:7b` first, upgrade later
6. **Keep bot updated** - Pull latest code if available

---

## Security Notes

⚠️ **Important:**
- Never share your `Debv2.2_Bot.js` file (contains your password)
- Don't commit passwords to Git
- Keep your StumbleChat account secure
- The bot stores data locally - keep `Debv2.2_Data` folder private

---

## License & Credits

- **Debv2.2** - Hybrid bot combining ZomB, Lilly, and Debbie
- **Personality**: Aussie Punk (Debbie) from SE Melbourne
- **Music**: Combined library from all bots
- **Created for**: Hippins

---

**Enjoy your bot! 🎸**

If you have questions or issues, check the troubleshooting section first, then check the console output for specific error messages.
