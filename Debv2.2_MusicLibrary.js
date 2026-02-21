// =============================================================================
// Debv2.2 Music Library - Professional Collection
// DeathAIaus - from Death
// =============================================================================

const MUSIC_LIBRARY = {
  // ===================== PUNK / HARD ROCK (Debbie's Core) =====================
  punk: {
    weight: 30,
    tracks: [
      // Classic Punk
      { title: "Anarchy in the UK - Sex Pistols", search: "Sex Pistols Anarchy in the UK", mood: "anarchic" },
      { title: "God Save the Queen - Sex Pistols", search: "Sex Pistols God Save the Queen", mood: "rebellious" },
      { title: "London Calling - The Clash", search: "The Clash London Calling", mood: "urgent" },
      { title: "Should I Stay or Should I Go - The Clash", search: "The Clash Should I Stay or Should I Go", mood: "indecisive" },
      { title: "Rock the Casbah - The Clash", search: "The Clash Rock the Casbah", mood: "rebellious" },
      { title: "I Fought the Law - The Clash", search: "The Clash I Fought the Law", mood: "defiant" },
      { title: "Blitzkrieg Bop - Ramones", search: "Ramones Blitzkrieg Bop", mood: "energetic" },
      { title: "I Wanna Be Sedated - Ramones", search: "Ramones I Wanna Be Sedated", mood: "exhausted" },
      { title: "Pet Sematary - Ramones", search: "Ramones Pet Sematary", mood: "zombie" },
      { title: "Teenage Lobotomy - Ramones", search: "Ramones Teenage Lobotomy", mood: "chaotic" },
      // Aussie Punk
      { title: "Am I Ever Gonna See Your Face Again - The Angels", search: "The Angels Am I Ever Gonna See Your Face Again", mood: "nostalgic" },
      { title: "No Way Get Fucked Fuck Off - The Chats", search: "The Chats No Way Get Fucked Fuck Off", mood: "dismissive" },
      { title: "Pub Feed - The Chats", search: "The Chats Pub Feed", mood: "hungry" },
      { title: "Smoko - The Chats", search: "The Chats Smoko", mood: "break" },
      { title: "AC/DC - Highway to Hell", search: "AC/DC Highway to Hell", mood: "hellbound" },
      { title: "AC/DC - Thunderstruck", search: "AC/DC Thunderstruck", mood: "electric" },
      { title: "AC/DC - Back in Black", search: "AC/DC Back in Black", mood: "resurrection" },
      { title: "AC/DC - You Shook Me All Night Long", search: "AC/DC You Shook Me All Night Long", mood: "energetic" },
      { title: "The Living End - Prisoner of Society", search: "The Living End Prisoner of Society", mood: "rebellious" },
      { title: "Frenzal Rhomb - You Can't Move Into My House", search: "Frenzal Rhomb You Can't Move Into My House", mood: "territorial" },
      // Pop Punk
      { title: "All the Small Things - Blink-182", search: "Blink-182 All the Small Things", mood: "nostalgic" },
      { title: "What's My Age Again - Blink-182", search: "Blink-182 What's My Age Again", mood: "immature" },
      { title: "I Miss You - Blink-182", search: "Blink-182 I Miss You", mood: "longing" },
      { title: "Dammit - Blink-182", search: "Blink-182 Dammit", mood: "frustrated" },
      { title: "First Date - Blink-182", search: "Blink-182 First Date", mood: "nervous" },
      { title: "The Rock Show - Blink-182", search: "Blink-182 The Rock Show", mood: "energetic" },
      { title: "Basket Case - Green Day", search: "Green Day Basket Case", mood: "anxious" },
      { title: "American Idiot - Green Day", search: "Green Day American Idiot", mood: "political" },
      { title: "Good Riddance - Green Day", search: "Green Day Good Riddance Time of Your Life", mood: "nostalgic" },
      { title: "Wake Me Up When September Ends - Green Day", search: "Green Day Wake Me Up When September Ends", mood: "mournful" },
      { title: "Boulevard of Broken Dreams - Green Day", search: "Green Day Boulevard of Broken Dreams", mood: "lonely" },
      { title: "21 Guns - Green Day", search: "Green Day 21 Guns", mood: "surrender" },
      // Hardcore Punk
      { title: "Rise Above - Black Flag", search: "Black Flag Rise Above", mood: "defiant" },
      { title: "Nervous Breakdown - Black Flag", search: "Black Flag Nervous Breakdown", mood: "breakdown" },
      { title: "Six Pack - Black Flag", search: "Black Flag Six Pack", mood: "drinking" },
      { title: "Damaged I - Black Flag", search: "Black Flag Damaged", mood: "damaged" },
      { title: "Killing Time - Dead Kennedys", search: "Dead Kennedys Killing Time", mood: "political" },
      { title: "Holiday in Cambodia - Dead Kennedys", search: "Dead Kennedys Holiday in Cambodia", mood: "sarcastic" },
      { title: "California Über Alles - Dead Kennedys", search: "Dead Kennedys California Uber Alles", mood: "political" },
    ]
  },

  // Additional genres can be added here
};

// Helper: get total track count
function getTotalTracks() {
  return Object.values(MUSIC_LIBRARY).reduce((sum, genre) => sum + (genre.tracks ? genre.tracks.length : 0), 0);
}

// Helper: get random track from a specific genre
function getRandomTrack(genreName) {
  const genre = MUSIC_LIBRARY[genreName];
  if (!genre || !genre.tracks || !genre.tracks.length) return null;
  return genre.tracks[Math.floor(Math.random() * genre.tracks.length)];
}

// Helper: weighted random genre selection
function getWeightedRandomGenre() {
  const entries = Object.entries(MUSIC_LIBRARY).filter(([, g]) => g.tracks && g.tracks.length > 0);
  const totalWeight = entries.reduce((sum, [, g]) => sum + (g.weight || 10), 0);
  let random = Math.random() * totalWeight;

  for (const [genre, config] of entries) {
    random -= (config.weight || 10);
    if (random <= 0) {
      const track = config.tracks[Math.floor(Math.random() * config.tracks.length)];
      return { genre, track };
    }
  }

  // Fallback
  const fallbackGenre = entries[0];
  return { genre: fallbackGenre[0], track: fallbackGenre[1].tracks[0] };
}

// Helper: search tracks across all genres
function searchTracks(query) {
  if (!query || typeof query !== 'string') return [];
  const lower = query.toLowerCase().trim();
  if (!lower) return [];
  const results = [];
  for (const [genre, config] of Object.entries(MUSIC_LIBRARY)) {
    if (!config.tracks) continue;
    for (const track of config.tracks) {
      if (track.title.toLowerCase().includes(lower) || track.search.toLowerCase().includes(lower)) {
        results.push({ ...track, genre });
      }
    }
  }
  return results;
}

// Helper: get genre names
function getGenreNames() {
  return Object.keys(MUSIC_LIBRARY).filter(k => MUSIC_LIBRARY[k].tracks && MUSIC_LIBRARY[k].tracks.length > 0);
}

module.exports = {
  MUSIC_LIBRARY,
  getTotalTracks,
  getRandomTrack,
  getWeightedRandomGenre,
  searchTracks,
  getGenreNames
};
