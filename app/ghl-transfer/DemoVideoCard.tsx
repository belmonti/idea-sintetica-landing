'use client';

import { useRef, useState } from 'react';

const DEMO_VIDEO_URL =
  'https://files.leadconnectorhq.com/file/6b2be3782af8f74da2c47628/2026-12-23-12-02-54.mp4';
const DEMO_POSTER_URL = '/assets/ghl-transfer/demo-video-poster.jpg';

export default function DemoVideoCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlay = () => {
    setStarted(true);
    const el = videoRef.current;
    if (el) {
      el.play().catch(() => {
        // Native controls remain visible if browser blocks programmatic play.
      });
    }
  };

  return (
    <div className="mt-10 rounded-2xl bg-[#090e1a] border border-white/[0.08] p-5 sm:p-6 flex flex-col md:flex-row items-center gap-6 md:gap-8">
      {/* Copy acompañante */}
      <div className="flex-1 min-w-0 text-center md:text-left">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#00f5c4] bg-[#00f5c4]/10 border border-[#00f5c4]/25 rounded-full px-3 py-1 mb-3.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f5c4]" aria-hidden="true" />
          Video demostrativo · 1:11 min
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-[-0.02em] mb-2">
          Mira GHL-TRANSFER en acción
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto md:mx-0">
          Una transferencia real entre subcuentas de GoHighLevel. Mira cómo funciona en poco más de
          un minuto.
        </p>
        <p className="mt-3.5">
          <a
            href={DEMO_VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-500 hover:text-[#00f5c4] transition-colors underline underline-offset-4"
          >
            Abrir video directo ↗
          </a>
        </p>
      </div>

      {/* Reproductor compacto 16:9 */}
      <div className="w-full md:w-[420px] shrink-0">
        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/[0.1] bg-[#070b14]">
          {hasError ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
              <p className="text-sm text-slate-300 mb-3">
                No se pudo reproducir el video en este navegador.
              </p>
              <a
                href={DEMO_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#041114] bg-[#00f5c4] rounded-lg px-3.5 py-2 hover:bg-[#33f7d0] transition-colors"
              >
                Abrir video en nueva pestaña ↗
              </a>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                controls={started}
                playsInline
                preload="none"
                poster={DEMO_POSTER_URL}
                width={1920}
                height={1080}
                aria-label="Video demostrativo de GHL-TRANSFER transfiriendo un workflow real entre subcuentas de GoHighLevel"
                onPlay={() => setStarted(true)}
                onError={() => setHasError(true)}
                className="w-full h-full object-contain block bg-[#070b14]"
              >
                <source src={DEMO_VIDEO_URL} type="video/mp4" />
                Tu navegador no soporta la reproducción de video HTML5.{' '}
                <a href={DEMO_VIDEO_URL} target="_blank" rel="noopener noreferrer">
                  Abrir video directo
                </a>
                .
              </video>

              {!started && (
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label="Reproducir video demostrativo de GHL-TRANSFER (1 minuto y 11 segundos)"
                  className="group absolute inset-0 flex items-center justify-center bg-[#05070c]/35 hover:bg-[#05070c]/20 transition-colors cursor-pointer"
                >
                  <span className="w-14 h-14 rounded-full bg-[#090e1a]/90 border border-[#00f5c4]/70 flex items-center justify-center text-[#00f5c4] group-hover:scale-105 group-hover:bg-[#00f5c4] group-hover:text-[#041114] transition-all">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-0.5"
                      aria-hidden="true"
                    >
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                    </svg>
                  </span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
