interface WhatsAppFloatProps {
  phone?: string;
  message?: string;
  label?: string;
}

const DEFAULT_PHONE = '56956610325';
const DEFAULT_MESSAGE =
  'Hola, estoy viendo GHL-TRANSFER y me gustaría resolver algunas dudas antes de comprar';
const DEFAULT_LABEL = '¿Necesitas ayuda? Escríbenos';

export default function WhatsAppFloat({
  phone = DEFAULT_PHONE,
  message = DEFAULT_MESSAGE,
  label = DEFAULT_LABEL,
}: WhatsAppFloatProps) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="group fixed bottom-6 right-6 z-50 inline-flex flex-row-reverse items-center gap-3 focus:outline-none"
    >
      <span className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white inline-flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.32)] transition-all duration-200 group-hover:scale-105 group-hover:-translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-[#25D366] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#05070c]">
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.07 0-12.804 5.733-12.804 12.8 0 2.256.59 4.458 1.71 6.398L3.2 28.8l6.588-1.727a12.74 12.74 0 0 0 6.216 1.607h.005c7.068 0 12.803-5.734 12.803-12.801 0-3.42-1.332-6.635-3.75-9.054A12.72 12.72 0 0 0 16.004 3.2Zm0 23.318h-.004a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-3.91 1.025 1.044-3.812-.253-.403a10.578 10.578 0 0 1-1.622-5.618c0-5.847 4.758-10.604 10.609-10.604 2.833 0 5.495 1.104 7.498 3.108a10.543 10.543 0 0 1 3.103 7.5c0 5.848-4.758 10.605-10.605 10.605Zm5.818-7.94c-.319-.16-1.886-.93-2.178-1.037-.293-.107-.505-.16-.718.16-.212.32-.824 1.037-1.01 1.25-.186.213-.372.24-.691.08-.319-.16-1.347-.497-2.566-1.584-.949-.846-1.59-1.891-1.776-2.21-.186-.32-.02-.493.14-.652.144-.143.319-.372.479-.558.16-.186.212-.32.319-.532.106-.213.053-.4-.027-.559-.08-.16-.718-1.729-.984-2.368-.259-.622-.522-.538-.718-.548-.186-.009-.399-.011-.612-.011-.213 0-.558.08-.85.4-.293.319-1.117 1.09-1.117 2.66 0 1.569 1.143 3.085 1.303 3.298.16.213 2.25 3.435 5.45 4.817.761.329 1.355.525 1.819.672.764.243 1.46.209 2.01.127.613-.092 1.886-.771 2.152-1.516.266-.745.266-1.383.186-1.516-.08-.133-.292-.213-.611-.372Z" />
        </svg>
      </span>
      <span
        className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl bg-[#090e1a]/95 border border-white/[0.12] text-xs font-medium text-slate-100 whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.45)] opacity-0 translate-x-1 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
      >
        {label}
      </span>
    </a>
  );
}
