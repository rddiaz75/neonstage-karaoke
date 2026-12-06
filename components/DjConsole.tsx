"use client";

import { useState } from "react";
import Link from "next/link";
import { LiveBadge } from "./LiveBadge";
import { QrModal } from "./QrModal";
import { formatTime, useKaraokeSync } from "@/hooks/useKaraokeSync";

export function DjConsole() {
  const { state, mutate } = useKaraokeSync();
  const [manualSinger, setManualSinger] = useState("Mesa 12 · Andrea");
  const [search, setSearch] = useState("");
  const [qrOpen, setQrOpen] = useState(false);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [dragOverId, setDragOverId] = useState<number | null>(null);

  const np = state.nowPlaying;
  const pct = np && np.totalSec > 0 ? Math.min(100, Math.round((np.elapsedSec / np.totalSec) * 100)) : 0;

  const query = search.trim().toLowerCase();
  const filteredCatalog = state.catalog.filter(
    (c) => c.title.toLowerCase().includes(query) || c.artist.toLowerCase().includes(query)
  );

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Top Bar */}
      <header className="w-full border-b border-dark-outline-variant bg-dark-surface-container-low px-gutter-md lg:px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md min-w-0">
          <div className="w-10 h-10 rounded-md bg-dark-surface-container-high border border-cyan-neon flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
              equalizer
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h1 className="font-headline text-headline-md text-dark-on-surface">NeonStage · Cabina DJ</h1>
              <LiveBadge />
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {state.roomName} · {state.connectedClients} pantallas conectadas
            </p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href="/tv"
            target="_blank"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-11 rounded-md bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant font-label text-label-md hover:border-cyan-neon hover:text-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              tv
            </span>
            <span>Abrir TV</span>
          </Link>
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded-md bg-dark-primary-container text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              qr_code_2
            </span>
            <span>Generar QR del Local</span>
          </button>
        </div>
      </header>

      {/* Vista Dividida */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Columna Izquierda: Lista de Reproducción */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <article className="w-full p-gutter-lg rounded-lg bg-dark-surface-container border border-magenta-neon flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-dark-secondary text-headline-md" aria-hidden="true">
                  graphic_eq
                </span>
                <span className="font-label text-label-md text-dark-secondary uppercase tracking-wider">
                  Sonando en Escenario
                </span>
              </div>
              <span className="font-mono text-mono-md text-dark-primary tabular-nums">
                {np
                  ? `${formatTime(np.elapsedSec)} / ${formatTime(np.totalSec)}${np.paused ? " (PAUSA)" : ""}`
                  : "--:-- / --:--"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-headline text-headline-lg text-dark-on-surface">
                  {np ? np.title : "Escenario en espera"}
                </h2>
                <p className="font-body text-body-lg text-dark-on-surface-variant">
                  {np ? (
                    <>
                      {np.artist} · Cantante: <strong className="text-dark-on-surface">{np.singer}</strong>
                    </>
                  ) : (
                    "Agrega o salta una canción para comenzar"
                  )}
                </p>
              </div>

              <div className="flex items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  disabled={!np}
                  onClick={() => mutate("/api/playback/toggle")}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-11 rounded-md bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-lg transition-colors duration-state-change hover:opacity-90 disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {np?.paused ? "play_arrow" : "pause"}
                  </span>
                  <span>{np?.paused ? "Reanudar" : "Pausar"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => mutate("/api/playback/skip")}
                  aria-label="Saltar turno actual"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-11 rounded-md bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:border-cyan-neon hover:text-dark-primary"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    skip_next
                  </span>
                  <span>Saltar Turno</span>
                </button>
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-dark-surface-container-highest overflow-hidden">
              <div
                className="h-full rounded-full bg-dark-primary-container transition-all duration-300 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
          </article>

          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-dark-on-surface">Lista de Reproducción</h2>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-highest text-dark-primary font-mono text-label-md tabular-nums">
                {state.queue.length} en cola
              </span>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Arrastra o usa las flechas para reordenar
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {state.queue.length === 0 ? (
              <div className="p-gutter-lg rounded-lg bg-dark-surface-container-low border border-dark-outline-variant text-center">
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  La cola está vacía. Agrega un pedido manual desde el buscador.
                </p>
              </div>
            ) : (
              state.queue.map((item, idx) => {
                const isDragging = draggedId === item.id;
                const isDragTarget = dragOverId === item.id && draggedId !== item.id;
                const borderClass = isDragTarget
                  ? "border-cyan-neon"
                  : item.paused
                  ? "border-dark-tertiary"
                  : "border-dark-outline-variant";

                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => setDraggedId(item.id)}
                    onDragEnd={() => {
                      setDraggedId(null);
                      setDragOverId(null);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverId(item.id);
                    }}
                    onDrop={async (e) => {
                      e.preventDefault();
                      if (draggedId === null || draggedId === item.id) return;
                      const fromIndex = state.queue.findIndex((q) => q.id === draggedId);
                      const toIndex = state.queue.findIndex((q) => q.id === item.id);
                      setDraggedId(null);
                      setDragOverId(null);
                      if (fromIndex !== -1 && toIndex !== -1) {
                        await mutate("/api/queue/reorder", "POST", { fromIndex, toIndex });
                      }
                    }}
                    className={`p-gutter-md rounded-lg bg-dark-surface-container-low border ${borderClass} flex items-center justify-between gap-gutter-md cursor-grab active:cursor-grabbing transition-colors duration-state-change ${
                      isDragging ? "opacity-50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-gutter-md min-w-0">
                      <span className="material-symbols-outlined text-dark-on-surface-variant text-title-lg shrink-0" aria-hidden="true">
                        drag_indicator
                      </span>
                      <span className="font-mono text-mono-md text-dark-primary tabular-nums shrink-0">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <div className="flex items-center gap-gutter-sm">
                          <h3 className="font-title text-title-md text-dark-on-surface truncate">{item.title}</h3>
                          {item.paused && (
                            <span className="px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-highest text-dark-tertiary font-label text-label-md">
                              En Pausa
                            </span>
                          )}
                        </div>
                        <p className="font-body text-body-md text-dark-on-surface-variant truncate">
                          {item.artist} · <span className="text-dark-on-surface">{item.singer}</span> ·{" "}
                          <span className="font-mono tabular-nums">{item.duration}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-gutter-xs shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => mutate("/api/queue/reorder", "POST", { fromIndex: idx, toIndex: idx - 1 })}
                        aria-label={`Subir turno de ${item.singer}`}
                        title="Subir en la cola"
                        className="w-9 h-9 rounded-md bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant flex items-center justify-center hover:border-cyan-neon disabled:opacity-35 disabled:pointer-events-none"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_upward
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={idx === state.queue.length - 1}
                        onClick={() => mutate("/api/queue/reorder", "POST", { fromIndex: idx, toIndex: idx + 1 })}
                        aria-label={`Bajar turno de ${item.singer}`}
                        title="Bajar en la cola"
                        className="w-9 h-9 rounded-md bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant flex items-center justify-center hover:border-cyan-neon disabled:opacity-35 disabled:pointer-events-none"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_downward
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => mutate(`/api/queue/${item.id}/play-now`, "POST")}
                        aria-label={`Saltar turno a ${item.singer}`}
                        title="Pasar al escenario ahora"
                        className="w-9 h-9 rounded-md bg-dark-surface-container-high text-dark-primary border border-dark-outline-variant flex items-center justify-center hover:border-cyan-neon"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          skip_next
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => mutate(`/api/queue/${item.id}`, "PATCH", {})}
                        aria-label={`${item.paused ? "Reactivar" : "Pausar"} turno de ${item.singer}`}
                        title="Pausar / Reactivar turno"
                        className="w-9 h-9 rounded-md bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant flex items-center justify-center hover:border-magenta-neon"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {item.paused ? "play_arrow" : "pause"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => mutate(`/api/queue/${item.id}`, "DELETE")}
                        aria-label={`Eliminar turno de ${item.singer}`}
                        title="Eliminar de la cola"
                        className="w-9 h-9 rounded-md bg-dark-surface-container-high text-dark-error border border-dark-outline-variant flex items-center justify-center hover:bg-dark-error-container hover:text-dark-on-error-container"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Columna Derecha: Buscador Manual */}
        <aside className="lg:col-span-5 p-gutter-lg rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface">Agregar Pedido Manual</h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Añade canciones solicitadas directamente en barra o cabina.
            </p>
          </div>

          <label className="w-full flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-on-surface">Nombre del cantante o mesa</span>
            <input
              type="text"
              value={manualSinger}
              onChange={(e) => setManualSinger(e.target.value)}
              placeholder="Ej. Mesa 04 · Lucas"
              className="w-full px-gutter-md py-gutter-sm min-h-11 rounded-md bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-on-surface-variant border border-dark-outline-variant font-body text-body-md focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none"
            />
          </label>

          <label className="w-full flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-on-surface">Buscar canción por título o artista</span>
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
                placeholder="Ej. Shakira, Queen, Bad Bunny..."
                className="w-full pl-11 pr-gutter-md py-gutter-sm min-h-11 rounded-md bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-on-surface-variant border border-dark-outline-variant font-body text-body-md focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none"
              />
            </div>
          </label>

          <div className="flex flex-col gap-gutter-sm max-h-[420px] overflow-y-auto pr-1">
            {filteredCatalog.length === 0 ? (
              <div className="p-gutter-md rounded-md bg-dark-surface-container border border-dark-outline-variant text-center">
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  No se encontraron canciones para &ldquo;{search.trim()}&rdquo;.
                </p>
              </div>
            ) : (
              filteredCatalog.map((song) => (
                <article
                  key={song.id}
                  className="p-gutter-md rounded-md bg-dark-surface-container border border-dark-outline-variant flex items-center justify-between gap-gutter-sm"
                >
                  <div className="flex flex-col min-w-0">
                    <h3 className="font-title text-title-md text-dark-on-surface truncate">{song.title}</h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant truncate">
                      {song.artist} · {song.duration}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      mutate("/api/queue", "POST", {
                        songId: song.id,
                        singer: manualSinger.trim() || "Pedido en Cabina",
                        table: "Cabina",
                      })
                    }
                    className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-9 rounded-md bg-dark-surface-container-high text-dark-primary border border-cyan-neon font-label text-label-md hover:bg-dark-primary-container hover:text-dark-on-primary"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add
                    </span>
                    <span>Agregar</span>
                  </button>
                </article>
              ))
            )}
          </div>
        </aside>
      </main>

      <QrModal open={qrOpen} clientUrl={state.clientUrl} onClose={() => setQrOpen(false)} />
    </div>
  );
}
