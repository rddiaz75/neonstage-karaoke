"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LiveBadge } from "./LiveBadge";
import { useKaraokeSync } from "@/hooks/useKaraokeSync";

export function ClientView() {
  const searchParams = useSearchParams();
  const tableLabel = `Mesa ${searchParams.get("mesa") || "07"}`;
  const { state, mutate } = useKaraokeSync();

  const [nickname, setNickname] = useState("Dani Rock");
  const [nicknameInput, setNicknameInput] = useState("Dani Rock");
  const [isEditingNickname, setIsEditingNickname] = useState(true);
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("neonstage_nickname");
    if (saved) {
      setNickname(saved);
      setNicknameInput(saved);
      setIsEditingNickname(false);
    }
  }, []);

  const handleNicknameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = nicknameInput.trim();
    if (trimmed) {
      setNickname(trimmed);
      localStorage.setItem("neonstage_nickname", trimmed);
    }
    setIsEditingNickname(false);
  };

  const myMatches = state.queue
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.singer.toLowerCase() === nickname.toLowerCase());

  let turnBadgeText = "Sin turno";
  let turnSongText = "Pide una canción del catálogo para entrar a la lista.";

  if (myMatches.length > 0) {
    const nextMine = myMatches[0];
    let waitSec = state.nowPlaying
      ? Math.max(0, state.nowPlaying.totalSec - state.nowPlaying.elapsedSec)
      : 0;
    for (let i = 0; i < nextMine.idx; i++) {
      if (!state.queue[i].paused) {
        waitSec += state.queue[i].totalSec || 210;
      }
    }
    const waitMin = Math.max(1, Math.round(waitSec / 60));
    turnBadgeText = `#${String(nextMine.idx + 1).padStart(2, "0")} · ~${waitMin} min`;
    turnSongText =
      myMatches.length === 1
        ? `Tu canción: ${nextMine.item.title} · ${nickname}`
        : `Próxima (${myMatches.length} en cola): ${nextMine.item.title} · ${nickname}`;
  }

  const query = search.trim().toLowerCase();
  const filteredSongs = state.catalog.filter(
    (s) => s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query)
  );

  const handleRequest = async (songId: number) => {
    setBusyId(songId);
    try {
      await mutate("/api/queue", "POST", { songId, singer: nickname, table: tableLabel });
    } finally {
      setBusyId(null);
    }
  };

  const handleCancel = async (queueId: number) => {
    setBusyId(queueId);
    try {
      await mutate(`/api/queue/${queueId}`, "DELETE");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto flex flex-col gap-gutter-md px-gutter-md py-gutter-lg">
      {/* Header */}
      <header className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-9 h-9 rounded-md bg-dark-surface-container-high border border-cyan-neon flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-dark-primary text-title-lg" aria-hidden="true">
              mic_external_on
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-dark-on-surface">NeonStage</span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              {tableLabel} · {state.roomName}
            </span>
          </div>
        </div>
        <LiveBadge />
      </header>

      {/* Tarjeta superior: Tu turno estimado */}
      <article className="w-full p-gutter-md rounded-lg bg-dark-surface-container border border-cyan-neon flex flex-col gap-gutter-sm">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-xs min-w-0">
            <span className="material-symbols-outlined text-dark-primary text-title-lg shrink-0" aria-hidden="true">
              schedule
            </span>
            <h2 className="font-title text-title-md text-dark-primary">Tu turno estimado</h2>
          </div>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-highest border border-dark-outline-variant shrink-0">
            {turnBadgeText}
          </span>
        </header>
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <p className="font-body text-body-md text-dark-on-surface">
            {state.nowPlaying
              ? `Cantando ahora: ${state.nowPlaying.singer} (${state.nowPlaying.title})`
              : "Escenario libre ahora mismo"}
          </p>
          <p className="font-body text-label-md text-dark-on-surface-variant">{turnSongText}</p>
        </div>
      </article>

      {/* Bienvenida QR / Apodo */}
      {isEditingNickname ? (
        <section className="w-full p-gutter-md rounded-lg bg-dark-surface-container-low border border-magenta-neon flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-md-mobile text-dark-on-surface text-balance">
              ¡Bienvenido al escenario!
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Escaneaste el QR del local. Ingresa tu nombre o apodo para pedir canciones.
            </p>
          </div>

          <form onSubmit={handleNicknameSubmit} className="flex flex-col gap-gutter-sm">
            <label className="w-full flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">Tu nombre o apodo</span>
              <input
                type="text"
                value={nicknameInput}
                onChange={(e) => setNicknameInput(e.target.value)}
                placeholder="Ej. Dani Rock, Sofía M."
                className="w-full px-gutter-md py-gutter-sm min-h-11 rounded-md bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-on-surface-variant border border-dark-outline-variant font-body text-body-lg focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded-md bg-dark-primary-container text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-dark-primary active:scale-95"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                check_circle
              </span>
              <span>Confirmar Apodo</span>
            </button>
          </form>
        </section>
      ) : (
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-dark-secondary text-title-lg" aria-hidden="true">
              person
            </span>
            <span className="font-label text-label-lg text-dark-on-surface truncate">
              Cantando como: {nickname}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsEditingNickname(true)}
            className="font-label text-label-md text-dark-primary hover:underline shrink-0"
          >
            Cambiar
          </button>
        </div>
      )}

      {/* Buscador y Catálogo */}
      <main className="flex flex-col gap-gutter-md flex-1">
        <label className="w-full flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-dark-on-surface">Buscador rápido de canciones</span>
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined absolute left-gutter-md text-dark-on-surface-variant text-title-lg pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por título o artista..."
              className="w-full pl-11 pr-gutter-md py-gutter-sm min-h-11 rounded-md bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-on-surface-variant border border-dark-outline-variant font-body text-body-lg focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none"
            />
          </div>
        </label>

        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface">Catálogo de Pistas</h2>
          <span className="font-mono text-label-md text-dark-on-surface-variant tabular-nums">
            {filteredSongs.length} {filteredSongs.length === 1 ? "canción" : "canciones"}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {filteredSongs.length === 0 ? (
            <div className="p-gutter-lg rounded-lg bg-dark-surface-container-low border border-dark-outline-variant text-center">
              <p className="font-body text-body-md text-dark-on-surface-variant">
                No encontramos pistas con ese nombre. Prueba otro título o artista.
              </p>
            </div>
          ) : (
            filteredSongs.map((song) => {
              const queuedMine = state.queue.find(
                (q) => q.songId === song.id && q.singer.toLowerCase() === nickname.toLowerCase()
              );
              return (
                <article
                  key={song.id}
                  className="w-full p-gutter-md rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <h3 className="font-title text-title-md text-dark-on-surface truncate">{song.title}</h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant truncate">
                      {song.artist} · <span className="font-mono tabular-nums">{song.duration}</span>
                    </p>
                  </div>
                  <footer className="shrink-0">
                    {queuedMine ? (
                      <button
                        type="button"
                        disabled={busyId === queuedMine.id}
                        onClick={() => handleCancel(queuedMine.id)}
                        title="Toca para cancelar pedido"
                        aria-label={`Cancelar pedido de ${song.title}`}
                        className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-10 rounded-md bg-dark-surface-container-high text-dark-primary border border-cyan-neon font-label text-label-md transition-colors duration-state-change hover:border-magenta-neon hover:text-dark-secondary active:scale-95"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          check
                        </span>
                        <span>En Cola</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === song.id}
                        onClick={() => handleRequest(song.id)}
                        className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-10 rounded-md bg-dark-primary-container text-dark-on-primary font-label text-label-md transition-colors duration-state-change hover:bg-dark-primary active:scale-95"
                      >
                        <span>Pedir Canción</span>
                      </button>
                    )}
                  </footer>
                </article>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
