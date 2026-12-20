const WHATSAPP_NUMBER = '56956610325';
const WHATSAPP_MESSAGE =
  '¡Hola, Fabián! 👋 Acabo de comprar GHL-TRANSFER y quiero recibir mis credenciales de acceso.\n\nMi correo de compra es:';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export default function GhlTransferGraciasPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col justify-between px-5 py-6 sm:py-10">
      {/* Spacer superior sutil para centrar ópticamente */}
      <div className="h-2 sm:h-4" aria-hidden="true" />

      <main className="w-full flex items-center justify-center my-auto">
        <section className="gt-thanks-card px-6 py-8 sm:px-10 sm:py-11 text-center overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00f5c4]/60 to-transparent"
            aria-hidden="true"
          />

          {/* Identidad de marca: Idea Sintética + GHL-TRANSFER */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <img
              src="/assets/logo.svg"
              alt="Idea Sintética"
              width={28}
              height={28}
              className="w-7 h-7"
            />
            <span className="h-4 w-px bg-white/15" aria-hidden="true" />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1]">
              <img
                src="/assets/ghl-transfer/ghl-transfer-icon.png"
                alt="GHL-TRANSFER"
                width={20}
                height={20}
                className="w-5 h-5 rounded"
              />
              <span className="font-mono text-[11px] font-bold tracking-wider text-white">
                GHL-TRANSFER
              </span>
            </div>
          </div>

          {/* Check animado en turquesa con glow sutil */}
          <div className="mb-6 flex justify-center">
            <div className="gt-check-wrap" aria-hidden="true">
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
              >
                <path
                  className="gt-check-path"
                  d="M9 18.5L15 24.5L27 12"
                  stroke="#00f5c4"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Contenido exacto */}
          <h1 className="text-[30px] sm:text-[36px] font-extrabold leading-[1.1] tracking-[-0.035em] text-white">
            ¡Gracias por tu <span className="text-[#00f5c4]">compra</span>!
          </h1>

          <p className="mt-3.5 text-base sm:text-[17px] font-medium text-slate-200 leading-snug">
            Ya estás a un paso de comenzar a utilizar GHL-TRANSFER.
          </p>

          <p className="mt-3 text-sm sm:text-[15px] text-slate-400 leading-relaxed max-w-[40ch] mx-auto">
            Escríbeme directamente por WhatsApp para que pueda verificar tu compra y
            entregarte tus credenciales de acceso.
          </p>

          {/* CTA único: WhatsApp */}
          <div className="mt-7">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="gt-wa-btn"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.92 11.92 0 0 0 5.86 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43ZM12.07 21.85h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.89 9.89 0 0 1-1.52-5.3c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c-.01 5.45-4.45 9.89-9.93 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              <span>Recibir mis accesos por WhatsApp</span>
            </a>

            <p className="mt-4 text-xs text-slate-400">
              Ten a mano el correo electrónico que utilizaste durante la compra.
            </p>
          </div>
        </section>
      </main>

      <footer className="pt-6 text-center text-xs text-slate-500">
        © Idea Sintética
      </footer>
    </div>
  );
}
