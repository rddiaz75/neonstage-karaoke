import os from "os";
import type { CatalogSong, KaraokeState, LyricCue, QueueItem } from "./types";

interface CatalogEntry extends CatalogSong {
  lyrics: LyricCue[];
}

interface InternalNowPlaying {
  songId: number;
  title: string;
  artist: string;
  singer: string;
  duration: string;
  baseElapsedSec: number;
  startedAt: number;
  totalSec: number;
  paused: boolean;
}

interface InternalStore {
  nextQueueId: number;
  roomName: string;
  nowPlaying: InternalNowPlaying | null;
  queue: QueueItem[];
  subscribers: Set<(state: KaraokeState) => void>;
}

const CATALOG: CatalogEntry[] = [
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
      { t: 0, line: "“Ella durmió al calor de las masas...”", next: "Y yo desperté quendo soñarla..." },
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

const globalForStore = globalThis as unknown as { __neonStageStore?: InternalStore };

const store: InternalStore =
  globalForStore.__neonStageStore ??
  (globalForStore.__neonStageStore = {
    nextQueueId: 105,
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
    subscribers: new Set(),
  });

function getLocalLanAddress(): string {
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

function getCurrentElapsed(np: InternalNowPlaying | null): number {
  if (!np) return 0;
  if (np.paused) return np.baseElapsedSec;
  const delta = Math.floor((Date.now() - np.startedAt) / 1000);
  return Math.min(np.totalSec, np.baseElapsedSec + Math.max(0, delta));
}

function getCurrentLyrics(songId: number, elapsedSec: number): { line: string; next: string } {
  const song = CATALOG.find((c) => c.id === songId);
  if (!song || song.lyrics.length === 0) {
    return { line: "♪ Disfruta el escenario ♪", next: "Sigue el ritmo..." };
  }
  let current = song.lyrics[0];
  for (const entry of song.lyrics) {
    if (elapsedSec >= entry.t) current = entry;
  }
  return { line: current.line, next: current.next };
}

export function advanceToNextSong(): boolean {
  const nextIndex = store.queue.findIndex((item) => !item.paused);
  if (nextIndex === -1) {
    store.nowPlaying = null;
    return false;
  }
  const [picked] = store.queue.splice(nextIndex, 1);
  store.nowPlaying = {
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

export function buildPublicState(host?: string | null): KaraokeState {
  if (store.nowPlaying && !store.nowPlaying.paused) {
    if (getCurrentElapsed(store.nowPlaying) >= store.nowPlaying.totalSec) {
      advanceToNextSong();
    }
  }

  const elapsedSec = getCurrentElapsed(store.nowPlaying);
  const nowPlaying = store.nowPlaying
    ? {
        songId: store.nowPlaying.songId,
        title: store.nowPlaying.title,
        artist: store.nowPlaying.artist,
        singer: store.nowPlaying.singer,
        duration: store.nowPlaying.duration,
        elapsedSec,
        totalSec: store.nowPlaying.totalSec,
        paused: store.nowPlaying.paused,
        lyrics: getCurrentLyrics(store.nowPlaying.songId, elapsedSec),
      }
    : null;

  const clientUrl =
    host && !host.startsWith("localhost") && !host.startsWith("127.0.0.1")
      ? `https://${host}/cliente`
      : `http://${getLocalLanAddress()}:3000/cliente`;

  return {
    roomName: store.roomName,
    nowPlaying,
    queue: [...store.queue],
    catalog: CATALOG.map(({ lyrics: _lyrics, ...rest }) => rest),
    connectedClients: Math.max(1, store.subscribers.size),
    clientUrl,
  };
}

function notifySubscribers(host?: string | null) {
  if (store.subscribers.size === 0) return;
  const snapshot = buildPublicState(host);
  for (const listener of store.subscribers) {
    listener(snapshot);
  }
}

export function subscribeStore(listener: (state: KaraokeState) => void): () => void {
  store.subscribers.add(listener);
  return () => {
    store.subscribers.delete(listener);
  };
}

export function addQueueItem(songId: number, singer: string, table: string, host?: string | null) {
  const song = CATALOG.find((c) => c.id === songId);
  if (!song) return null;

  const item: QueueItem = {
    id: store.nextQueueId++,
    songId: song.id,
    title: song.title,
    artist: song.artist,
    singer: singer.trim() || "Invitado",
    table: table.trim(),
    duration: song.duration,
    totalSec: song.totalSec,
    paused: false,
  };

  if (!store.nowPlaying) {
    store.nowPlaying = {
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
    store.queue.push(item);
  }
  notifySubscribers(host);
  return { item, state: buildPublicState(host) };
}

export function reorderQueue(fromIndex: number, toIndex: number, host?: string | null) {
  if (
    Number.isInteger(fromIndex) &&
    Number.isInteger(toIndex) &&
    fromIndex >= 0 &&
    fromIndex < store.queue.length &&
    toIndex >= 0 &&
    toIndex < store.queue.length
  ) {
    const [moved] = store.queue.splice(fromIndex, 1);
    store.queue.splice(toIndex, 0, moved);
    notifySubscribers(host);
  }
  return buildPublicState(host);
}

export function removeQueueItem(id: number, host?: string | null) {
  const idx = store.queue.findIndex((q) => q.id === id);
  if (idx === -1) return null;
  store.queue.splice(idx, 1);
  notifySubscribers(host);
  return buildPublicState(host);
}

export function toggleQueueItemPause(id: number, paused?: boolean, host?: string | null) {
  const idx = store.queue.findIndex((q) => q.id === id);
  if (idx === -1) return null;
  store.queue[idx].paused = typeof paused === "boolean" ? paused : !store.queue[idx].paused;
  notifySubscribers(host);
  return buildPublicState(host);
}

export function playQueueItemNow(id: number, host?: string | null) {
  const idx = store.queue.findIndex((q) => q.id === id);
  if (idx === -1) return null;
  const [picked] = store.queue.splice(idx, 1);
  store.nowPlaying = {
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
  notifySubscribers(host);
  return buildPublicState(host);
}

export function togglePlayback(host?: string | null) {
  if (store.nowPlaying) {
    if (store.nowPlaying.paused) {
      store.nowPlaying.startedAt = Date.now();
      store.nowPlaying.paused = false;
    } else {
      store.nowPlaying.baseElapsedSec = getCurrentElapsed(store.nowPlaying);
      store.nowPlaying.paused = true;
    }
    notifySubscribers(host);
  }
  return buildPublicState(host);
}

export function skipPlayback(host?: string | null) {
  advanceToNextSong();
  notifySubscribers(host);
  return buildPublicState(host);
}
