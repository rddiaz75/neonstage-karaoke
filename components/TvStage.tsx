"use client";

import { useState } from "react";
import { LiveBadge } from "./LiveBadge";
import { formatTime, useKaraokeSync } from "@/hooks/useKaraokeSync";

const STAGE_BG_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrDJiFX1GfiFPbQRjI3308hTZbgj-pP5Fr74PD2n0v1hKLYP0QxHqj_mFVGJ44iNI3fshQThl4i6wEaD3SMFqcDk3i4bk1q-RwKB9Sqdqvi0IcwAL0MoXvSTrhMFatHlj3tGgstdXQhbFR_B7KB-rNQA0OMdWliXffXxc7OqTf6GeTfDgIVCGODqzFnNxtBb4xIdi-kluxFQrMTBwT-X6CnWl9I_1HDOdhWAkwTfIVj5-Knd2MzM_2jllg";

export function TvStage() {
  const { state } = useKaraokeSync();
  const [imgVisible, setImgVisible] = useState(true);

  const np = state.nowPlaying;
  const pct = np && np.totalSec > 0 ? Math.min(100, Math.round((np.elapsedSec / np.totalSec) * 100)) : 0;
  const upNext = state.queue.filter((item) => !item.paused).slice(0, 3);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-dark-surface-container-lowest">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(0,229,255,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(255,42,133,0.22),_transparent_55%)]"
        aria-hidden="true"
      />
      {imgVisible && (
        <img
          src={STAGE_BG_URL}
          alt="Escenario nocturno de karaoke con luces cian y magenta"
          onError={() => setImgVisible(false)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-dark-surface-container-lowest/75" aria-hidden="true" />

      {/* Banner Superior */}
      <header className="relative z-10 w-full px-gutter-md lg:px-gutter-xl pt-gutter-lg">
        <div className="w-full px-gutter-md lg:px-gutter-xl py-gutter-md rounded-xl bg-dark-surface-container/95 border border-cyan-neon flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md lg:gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-md lg:gap-gutter-lg min-w-0">
              <LiveBadge
                label={np ? (np.paused ? "EN PAUSA" : "CANTANDO AHORA") : "EN ESPERA"}
                size="lg"
              />
              <div className="flex flex-wrap items-baseline gap-gutter-md min-w-0">
                <h1 className="font-headline text-display-md-mobile lg:text-display-md text-dark-primary truncate">
                  {np ? np.singer : "Escenario Libre"}
                </h1>
                <p className="font-body text-title-lg text-dark-on-surface truncate">
                  {np ? `${np.title} — ${np.artist}` : "Pide tu canción desde el móvil"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-gutter-md shrink-0">
              <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                music_note
              </span>
              <span className="font-mono text-title-lg text-dark-on-surface tabular-nums">
                {np ? `${formatTime(np.elapsedSec)} / ${formatTime(np.totalSec)}` : "--:-- / --:--"}
              </span>
            </div>
          </div>

          <div
            className="w-full h-1.5 rounded-full bg-dark-surface-container-highest overflow-hidden"
            role="progressbar"
            aria-label="Progreso de la canción"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-dark-primary-container transition-all duration-300 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </header>

      {/* Letra Sincronizada */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-gutter-xl py-gutter-xl text-center gap-gutter-md">
        <p className="font-headline text-display-lg lg:text-[64px] lg:leading-[74px] xl:text-[72px] xl:leading-[82px] text-dark-primary text-balance max-w-5xl drop-shadow-[0_2px_16px_rgba(12,14,24,0.9)]">
          {np?.lyrics ? np.lyrics.line : "La pista está lista"}
        </p>
        <p className="font-headline text-headline-lg lg:text-display-md text-dark-on-surface-variant text-balance max-w-4xl drop-shadow-[0_2px_12px_rgba(12,14,24,0.85)]">
          {np?.lyrics ? np.lyrics.next : "Escanea el QR de tu mesa para pedir tu canción"}
        </p>
      </main>

      {/* Próximos 3 en Cola */}
      <footer className="relative z-10 w-full px-gutter-md lg:px-gutter-xl pb-gutter-lg">
        <div className="w-full p-gutter-md rounded-xl bg-dark-surface-container/95 border border-dark-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-dark-secondary text-title-lg" aria-hidden="true">
                queue_music
              </span>
              <h2 className="font-headline text-headline-md text-dark-on-surface">Próximos 3 en Cola</h2>
            </div>
            <span className="font-label text-label-lg text-dark-on-surface-variant">
              Escanea el QR de tu mesa para pedir
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {upNext.length === 0 ? (
              <div className="md:col-span-3 p-gutter-md rounded-lg bg-dark-surface-container-low border border-dark-outline-variant text-center">
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  No hay cantantes en espera. ¡Anímate a pedir la siguiente canción!
                </p>
              </div>
            ) : (
              upNext.map((item, idx) => {
                const isFirst = idx === 0;
                return (
                  <article
                    key={item.id}
                    className={`h-full p-gutter-md rounded-lg border flex items-center gap-gutter-md ${
                      isFirst
                        ? "bg-dark-surface-container-high border-magenta-neon"
                        : "bg-dark-surface-container-low border-dark-outline-variant"
                    }`}
                  >
                    <span
                      className={`px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-md tabular-nums shrink-0 ${
                        isFirst
                          ? "bg-dark-secondary-container text-dark-on-secondary-container"
                          : "bg-dark-surface-container-highest text-dark-primary border border-dark-outline-variant"
                      }`}
                    >
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <h3 className="font-headline text-headline-md text-dark-on-surface truncate">
                        {item.singer}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant truncate">
                        {item.title} · {item.artist}
                      </p>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
