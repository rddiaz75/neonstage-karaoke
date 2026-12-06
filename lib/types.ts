export interface LyricCue {
  t: number;
  line: string;
  next: string;
}

export interface CatalogSong {
  id: number;
  title: string;
  artist: string;
  duration: string;
  totalSec: number;
}

export interface QueueItem {
  id: number;
  songId: number;
  title: string;
  artist: string;
  singer: string;
  table: string;
  duration: string;
  totalSec: number;
  paused: boolean;
}

export interface NowPlaying {
  songId: number;
  title: string;
  artist: string;
  singer: string;
  duration: string;
  elapsedSec: number;
  totalSec: number;
  paused: boolean;
  lyrics: {
    line: string;
    next: string;
  };
}

export interface KaraokeState {
  roomName: string;
  nowPlaying: NowPlaying | null;
  queue: QueueItem[];
  catalog: CatalogSong[];
  connectedClients: number;
  clientUrl: string;
}
