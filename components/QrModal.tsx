"use client";

import { useEffect } from "react";

interface QrModalProps {
  open: boolean;
  clientUrl: string;
  onClose: () => void;
}

export function QrModal({ open, clientUrl, onClose }: QrModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-surface-container-lowest/90 flex items-center justify-center p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md p-gutter-xl rounded-xl bg-dark-surface-container border border-cyan-neon flex flex-col items-center gap-gutter-lg text-center">
        <div className="w-full flex items-center justify-between gap-gutter-sm">
          <h2 id="qr-modal-title" className="font-headline text-headline-md text-dark-on-surface">
            Código QR del Local
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal QR"
            className="w-9 h-9 rounded-md bg-dark-surface-container-high text-dark-on-surface flex items-center justify-center hover:text-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-dark-outline-variant">
          <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Código QR de NeonStage Bar">
            <rect width="180" height="180" fill="#FFFFFF" />
            <rect x="12" y="12" width="48" height="48" stroke="#11131D" strokeWidth="8" />
            <rect x="26" y="26" width="20" height="20" fill="#11131D" />
            <rect x="120" y="12" width="48" height="48" stroke="#11131D" strokeWidth="8" />
            <rect x="134" y="26" width="20" height="20" fill="#11131D" />
            <rect x="12" y="120" width="48" height="48" stroke="#11131D" strokeWidth="8" />
            <rect x="26" y="134" width="20" height="20" fill="#11131D" />
            <rect x="74" y="16" width="12" height="12" fill="#11131D" />
            <rect x="94" y="28" width="12" height="24" fill="#11131D" />
            <rect x="74" y="48" width="12" height="12" fill="#006875" />
            <rect x="16" y="76" width="24" height="12" fill="#11131D" />
            <rect x="52" y="76" width="24" height="24" fill="#B60059" />
            <rect x="88" y="76" width="24" height="12" fill="#11131D" />
            <rect x="124" y="76" width="16" height="24" fill="#11131D" />
            <rect x="152" y="76" width="16" height="12" fill="#11131D" />
            <rect x="76" y="112" width="24" height="16" fill="#11131D" />
            <rect x="112" y="112" width="16" height="16" fill="#006875" />
            <rect x="140" y="112" width="28" height="16" fill="#11131D" />
            <rect x="76" y="140" width="16" height="28" fill="#11131D" />
            <rect x="104" y="148" width="28" height="20" fill="#11131D" />
            <rect x="144" y="140" width="24" height="28" fill="#B60059" />
          </svg>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <a href={clientUrl} target="_blank" rel="noreferrer" className="font-mono text-mono-md text-dark-primary hover:underline break-all">
            {clientUrl}
          </a>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Los clientes escanean o abren este enlace para ingresar su apodo y pedir canciones.
          </p>
        </div>
      </div>
    </div>
  );
}
