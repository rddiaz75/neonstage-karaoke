const os = require("os");

const CATALOG = [
  {
    id: 1,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    duration: "05:54",
    totalSec: 354,
    lyrics: [
      { t: 0, line: "“Is this the real life? Is this just fantasy?”", next: "Caught in a landslide, no escape from reality..." },
      { t: 140, line: "“Open your eyes, look up to the skies and see...”", next: "I'm just a poor boy, I need no sympathy..." },
      { t: 165, line: "“Mama, just killed a man...”", next: "Put a gun against his head, pulled my trigger, now he's dead..." },
      { t: 210, line: "“I see a little silhouetto of a man...”", next: "Scaramouche, Scaramouche, will you do the Fandango!" },
    ],
  },
  {
    id: 2,
    title: "La Bikina",
    artist: "Luis Miguel",
    duration: "02:58",
    totalSec: 178,
    lyrics: [
      { t: 0, line: "“Solitaria camina la Bikina...”", next: "La gente se pone a murmurar..." },
      { t: 25, line: "“Dicen que tiene una pena...”", next: "Que la hace llorar..." },
      { t: 55, line: "“Altanera, preciosa y orgullosa...”", next: "No permite la quieran consolar..." },
    ],
  },
  {
    id: 3,
    title: "De Música Ligera",
    artist: "Soda Stereo",
    duration: "03:32",
    totalSec: 212,
    lyrics: [
      { t: 0, line: "“Ella durmió al calor de las masas...”", next: "Y yo desperté queriendo soñarla..." },
      { t: 30, line: "“De aquel amor, de música ligera...”", next: "Nada nos libra, nada más queda..." },
      { t: 75, line: "“No le enviaré cenizas de rosas...”", next: "Ni pienso evitar un roce secreto..." },
    ],
  },
  {
    id: 4,
    title: "Tití Me Preguntó",
    artist: "Bad Bunny",
    duration: "04:03",
    totalSec: 243,
    lyrics: [
      { t: 0, line: "“Tití me preguntó si tengo muchas novias...”", next: "Muchas novias, hoy tengo a una, mañana otra..." },
      { t: 35, line: "“Me la' llevo a todas pa' un VIP...”", next: "Saluden a Tití..." },
    ],
  },
  {
    id: 5,
    title: "Livin' on a Prayer",
    artist: "Bon Jovi",
    duration: "04:09",
    totalSec: 249,
    lyrics: [
      { t: 0, line: "“Tommy used to work on the docks...”", next: "Union's been on strike, he's down on his luck..." },
      { t: 45, line: "“Woah, we're half way there...”", next: "Woah-oh, livin' on a prayer!" },
    ],
  },
  {
    id: 6,
    title: "Don't Start Now",
    artist: "Dua Lipa",
    duration: "03:03",
    totalSec: 183,
    lyrics: [
      { t: 0, line: "“Did a full 180, crazy...”", next: "Thinking 'bout the way I was..." },
      { t: 35, line: "“Don't show up, don't come out...”", next: "Don't start caring about me now..." },
    ],
  },
  {
    id: 7,
    title: "Antología",
    artist: "Shakira",
    duration: "04:14",
    totalSec: 254,
    lyrics: [
      { t: 0, line: "“Para amarte necesité una razón...”", next: "Y es difícil creer que no exista una más..." },
      { t: 40, line: "“Y fue por ti que escribí más de cien canciones...”", next: "Y hasta perdoné tus equivocaciones..." },
    ],
  },
  {
    id: 8,
    title: "Persiana Americana",
    artist: "Soda Stereo",
    duration: "04:53",
    totalSec: 293,
    lyrics: [
      { t: 0, line: "“Yo te prefiero fuera de foco...”", next: "Inalcanzable..." },
      { t: 40, line: "“Lo que pueda suceder no me importa...”", next: "Es una cuestión de actitud..." },
    ],
  },
  {
    id: 9,
    title: "Mr. Brightside",
    artist: "The Killers",
    duration: "03:42",
    totalSec: 222,
    lyrics: [
      { t: 0, line: "“Coming out of my cage and I've been doing just fine...”", next: "Gotta gotta be down because I want it all..." },
      { t: 45, line: "“Jealousy, turning saints into the sea...”", next: "Swimming through sick lullabies..." },
    ],
  },
  {
    id: 10,
    title: "Rosas",
    artist: "La Oreja de Van Gogh",
    duration: "03:56",
    totalSec: 236,
    lyrics: [
      { t: 0, line: "“En un día de estos en que suelo pensar...”", next: "Hoy va a ser el día menos pensado..." },
      { t: 45, line: "“Por eso esperaba con la carita empapada...”", next: "A que llegaras con rosas, con mil rosas para mí..." },
    ],
  },
];

let nextQueueId = 105;

const state = {
  roomName: "Sala Principal",
  nowPlaying: {
    songId: 1,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    singer: "Valeria M.",
    duration: "05:54",
    baseElapsedSec: 134,
    startedAt: Date.now(),
    totalSec: 354,
    paused: false,
  },
  queue: [
    { id: 101, songId: 2, title: "La Bikina", artist: "Luis Miguel", singer: "Mateo R.", table: "Mesa 03", duration: "02:58", totalSec: 178, paused: false },
    { id: 102, songId: 4, title: "Tití Me Preguntó", artist: "Bad Bunny", singer: "Sofía L.", table: "Mesa 11", duration: "04:03", totalSec: 243, paused: false },
    { id: 103, songId: 3, title: "De Música Ligera", artist: "Soda Stereo", singer: "Dani Rock", table: "Mesa 07", duration: "03:32", totalSec: 212, paused: false },
    { id: 104, songId: 5, title: "Livin' on a Prayer", artist: "Bon Jovi", singer: "Carlos V.", table: "Mesa 02", duration: "04:09", totalSec: 249, paused: false },
  ],
};

const sseClients = new Set();

function getLocalLanAddress() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
}

function getCurrentElapsed(np) {
  if (!np) return 0;
  if (np.paused) return np.baseElapsedSec;
  const delta = Math.floor((Date.now() - np.startedAt) / 1000);
  return Math.min(np.totalSec, np.baseElapsedSec + Math.max(0, delta));
}

function syncPlaybackProgress() {
  if (!state.nowPlaying || state.nowPlaying.paused) return;
  if (getCurrentElapsed(state.nowPlaying) >= state.nowPlaying.totalSec) {
    advanceToNextSong();
  }
}

function getCurrentLyrics(songId, elapsedSec) {
  const song = CATALOG.find((c) => c.id === songId);
  if (!song || !song.lyrics || song.lyrics.length === 0) {
    return { line: "♪ Disfruta el escenario ♪", next: "Sigue el ritmo..." };
  }
  let current = song.lyrics[0];
  for (const entry of song.lyrics) {
    if (elapsedSec >= entry.t) current = entry;
  }
  return { line: current.line, next: current.next };
}

function buildPublicState(req) {
  syncPlaybackProgress();
  const elapsedSec = getCurrentElapsed(state.nowPlaying);
  const nowPlaying = state.nowPlaying
    ? {
        songId: state.nowPlaying.songId,
        title: state.nowPlaying.title,
        artist: state.nowPlaying.artist,
        singer: state.nowPlaying.singer,
        duration: state.nowPlaying.duration,
        elapsedSec,
        totalSec: state.nowPlaying.totalSec,
        paused: state.nowPlaying.paused,
        lyrics: getCurrentLyrics(state.nowPlaying.songId, elapsedSec),
      }
    : null;

  const host = req && req.headers && req.headers.host;
  const clientUrl = host && !host.startsWith("localhost")
    ? `https://${host}/cliente`
    : `http://${getLocalLanAddress()}:${Number(process.env.PORT) || 3000}/cliente`;

  return {
    roomName: state.roomName,
    nowPlaying,
    queue: state.queue,
    catalog: CATALOG.map(({ lyrics, ...rest }) => rest),
    connectedClients: Math.max(1, sseClients.size),
    clientUrl,
  };
}

function broadcastState() {
  if (sseClients.size === 0) return;
  const payload = `data: ${JSON.stringify(buildPublicState())}\n\n`;
  for (const res of sseClients) {
    res.write(payload);
  }
}

function advanceToNextSong() {
  const nextIndex = state.queue.findIndex((item) => !item.paused);
  if (nextIndex === -1) {
    state.nowPlaying = null;
    return false;
  }
  const [picked] = state.queue.splice(nextIndex, 1);
  state.nowPlaying = {
    songId: picked.songId,
    title: picked.title,
    artist: picked.artist,
    singer: picked.singer,
    duration: picked.duration,
    baseElapsedSec: 0,
    startedAt: Date.now(),
    totalSec: picked.totalSec || 210,
    paused: false,
  };
  return true;
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

async function handleApi(req, res, urlObj) {
  const { pathname } = urlObj;

  if (req.method === "GET" && pathname === "/api/events") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });
    sseClients.add(res);
    res.write(`data: ${JSON.stringify(buildPublicState(req))}\n\n`);
    broadcastState();
    req.on("close", () => {
      sseClients.delete(res);
      broadcastState();
    });
    return;
  }

  if (req.method === "GET" && pathname === "/api/state") {
    return sendJson(res, 200, buildPublicState(req));
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  if (req.method === "POST" && pathname === "/api/queue") {
    const song = CATALOG.find((c) => c.id === Number(body.songId));
    if (!song) return sendJson(res, 404, { error: "Canción no encontrada" });
    const singer = String(body.singer || "").trim() || "Invitado";
    const table = String(body.table || "").trim();

    const item = {
      id: nextQueueId++,
      songId: song.id,
      title: song.title,
      artist: song.artist,
      singer,
      table,
      duration: song.duration,
      totalSec: song.totalSec,
      paused: false,
    };

    if (!state.nowPlaying) {
      state.nowPlaying = {
        songId: item.songId,
        title: item.title,
        artist: item.artist,
        singer: item.singer,
        duration: item.duration,
        baseElapsedSec: 0,
        startedAt: Date.now(),
        totalSec: item.totalSec,
        paused: false,
      };
    } else {
      state.queue.push(item);
    }
    broadcastState();
    return sendJson(res, 201, { item, state: buildPublicState(req) });
  }

  if (req.method === "POST" && pathname === "/api/queue/reorder") {
    const fromIndex = Number(body.fromIndex);
    const toIndex = Number(body.toIndex);
    if (
      Number.isInteger(fromIndex) &&
      Number.isInteger(toIndex) &&
      fromIndex >= 0 &&
      fromIndex < state.queue.length &&
      toIndex >= 0 &&
      toIndex < state.queue.length
    ) {
      const [moved] = state.queue.splice(fromIndex, 1);
      state.queue.splice(toIndex, 0, moved);
      broadcastState();
    }
    return sendJson(res, 200, buildPublicState(req));
  }

  const queueItemMatch = pathname.match(/^\/api\/queue\/(\d+)(\/play-now)?$/);
  if (queueItemMatch) {
    const id = Number(queueItemMatch[1]);
    const isPlayNow = Boolean(queueItemMatch[2]);
    const idx = state.queue.findIndex((q) => q.id === id);
    if (idx === -1) return sendJson(res, 404, { error: "Turno no encontrado" });

    if (req.method === "DELETE" && !isPlayNow) {
      state.queue.splice(idx, 1);
      broadcastState();
      return sendJson(res, 200, buildPublicState(req));
    }

    if (req.method === "PATCH" && !isPlayNow) {
      state.queue[idx].paused = typeof body.paused === "boolean" ? body.paused : !state.queue[idx].paused;
      broadcastState();
      return sendJson(res, 200, buildPublicState(req));
    }

    if (req.method === "POST" && isPlayNow) {
      const [picked] = state.queue.splice(idx, 1);
      state.nowPlaying = {
        songId: picked.songId,
        title: picked.title,
        artist: picked.artist,
        singer: picked.singer,
        duration: picked.duration,
        baseElapsedSec: 0,
        startedAt: Date.now(),
        totalSec: picked.totalSec || 210,
        paused: false,
      };
      broadcastState();
      return sendJson(res, 200, buildPublicState(req));
    }
  }

  if (req.method === "POST" && pathname === "/api/playback/toggle") {
    if (state.nowPlaying) {
      if (state.nowPlaying.paused) {
        state.nowPlaying.startedAt = Date.now();
        state.nowPlaying.paused = false;
      } else {
        state.nowPlaying.baseElapsedSec = getCurrentElapsed(state.nowPlaying);
        state.nowPlaying.paused = true;
      }
      broadcastState();
    }
    return sendJson(res, 200, buildPublicState(req));
  }

  if (req.method === "POST" && pathname === "/api/playback/skip") {
    advanceToNextSong();
    broadcastState();
    return sendJson(res, 200, buildPublicState(req));
  }

  return sendJson(res, 404, { error: "Ruta API no encontrada" });
}

module.exports = {
  handleApi,
  broadcastState,
  syncPlaybackProgress,
};
