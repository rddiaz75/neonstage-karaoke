"use client";

import Link from "next/link";
import { LiveBadge } from "./LiveBadge";
import { useKaraokeSync } from "@/hooks/useKaraokeSync";

const VIEWS = [
  {
    href: "/dj",
    icon: "equalizer",
    title: "Panel Administrador / DJ",
    description: "Controla reproducción, reordena la cola, agrega pedidos manuales y muestra el QR del local.",
    cta: "Abrir cabina",
    accentBorder: "border-magenta-neon",
    accentText: "text-dark-secondary",
  },
  {
    href: "/tv",
    icon: "tv",
    title: "Pantalla Escenario (TV)",
    description: "Vista 16:9 en vivo con cantante actual, letra sincronizada, progreso y próximos 3 en cola.",
    cta: "Abrir escenario",
    accentBorder: "border-cyan-neon",
    accentText: "text-dark-primary",
  },
  {
    href: "/cliente?mesa=07",
    icon: "smartphone",
    title: "Vista Cliente (Móvil)",
    description: "Ingresa tu apodo, busca canciones y pide o cancela tu turno en tiempo real.",
    cta: "Abrir vista cliente",
    accentBorder: "border-dark-outline-variant hover:border-cyan-neon",
    accentText: "text-dark-primary",
  },
];

export function HubView() {
  const { state } = useKaraokeSync();
  const current = state.nowPlaying
    ? `Sonando: ${state.nowPlaying.title} (${state.nowPlaying.singer})`
    : "Escenario en espera";

  return (
    <div className="min-h-screen flex flex-col justify-center">
      <main className="w-full max-w-5xl mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 rounded-md bg-dark-surface-container-high border border-cyan-neon flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-dark-primary text-headline-lg" aria-hidden="true">
                mic_external_on
              </span>
            </div>
            <div>
              <h1 className="font-headline text-display-md text-dark-on-surface">NeonStage Karaoke</h1>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {state.roomName} · {current} · {state.queue.length} en cola
              </p>
            </div>
          </div>
          <LiveBadge />
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {VIEWS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group p-gutter-lg rounded-xl bg-dark-surface-container border ${card.accentBorder} flex flex-col gap-gutter-md transition-transform duration-state-change hover:-translate-y-0.5`}
            >
              <div className={`w-11 h-11 rounded-md bg-dark-surface-container-high border ${card.accentBorder} flex items-center justify-center`}>
                <span className={`material-symbols-outlined ${card.accentText} text-headline-md`} aria-hidden="true">
                  {card.icon}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-dark-on-surface">{card.title}</h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">{card.description}</p>
              </div>
              <span className={`mt-auto font-label text-label-lg ${card.accentText} inline-flex items-center gap-gutter-xs`}>
                {card.cta} <span className="material-symbols-outlined text-title-md">arrow_forward</span>
              </span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
