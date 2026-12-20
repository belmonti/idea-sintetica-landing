import Link from 'next/link';
import { CONFIG } from '../config';

// Configuración manual de etapa vigente (preparado para conectar fuente real en el futuro)
const PRICING_CONFIG = {
  activeStageIndex: 0, // 0 = US$17 | 1 = US$27 | 2 = US$37
  stages: [
    {
      label: 'Primeros 10 compradores',
      shortLabel: 'Etapa 1 · Lanzamiento',
      price: 'US$17',
    },
    {
      label: 'Siguientes 40 compradores',
      shortLabel: 'Etapa 2',
      price: 'US$27',
    },
    {
      label: 'Desde el comprador #51',
      shortLabel: 'Etapa 3 · Precio oficial',
      price: 'US$37',
    },
  ],
};

const CHROME_STORE_URL =
  'https://chromewebstore.google.com/detail/ghl-transfer/odhdaamckpdjbpdapmbfcfpnndlkijeg';

const PRIVACY_URL = 'https://auth.ideasintetica.pro/privacy';

const ACCESS_CTA_URL = `https://wa.me/${CONFIG.whatsapp.phoneNumber}?text=${encodeURIComponent(
  'Hola, quiero obtener acceso a GHL-TRANSFER (etapa de lanzamiento US$17).'
)}`;

const STEPS = [
  {
    number: '01',
    title: 'Exporta la automatización',
    description:
      'Abre el workflow en tu subcuenta de origen y descárgalo en un archivo JSON local con un clic.',
  },
  {
    number: '02',
    title: 'Elige la subcuenta destino',
    description:
      'Ingresa a la subcuenta receptora en GoHighLevel —incluso de otra agencia— y abre un workflow vacío.',
  },
  {
    number: '03',
    title: 'Transfiere en borrador',
    description:
      'Revisa las dependencias detectadas e importa la automatización en modo borrador, lista para validar.',
  },
];

const FAQS = [
  {
    q: '¿Puedo transferir workflows entre agencias diferentes?',
    a: 'Sí. Solo necesitas acceso autorizado a la subcuenta de origen y a la de destino en GoHighLevel. No exige permisos globales de administrador de agencia en el destino.',
  },
  {
    q: '¿Necesito instalar algo?',
    a: 'Sí, la extensión oficial GHL-TRANSFER para Google Chrome, disponible directamente en Chrome Web Store. Todo se ejecuta de forma local en tu navegador.',
  },
  {
    q: '¿Qué necesito para utilizar GHL-TRANSFER?',
    a: 'Una cuenta activa autorizada por Idea Sintética y una sesión iniciada en las subcuentas de GoHighLevel donde quieras exportar o importar automatizaciones.',
  },
  {
    q: '¿Cómo obtengo mi acceso?',
    a: 'Pulsa «Obtener acceso» para solicitar tu licencia por WhatsApp con el equipo de Idea Sintética. Una vez activada, ingresas con tu correo y contraseña dentro de la extensión.',
  },
];

export default function GhlTransferPage() {
  const currentStage = PRICING_CONFIG.stages[PRICING_CONFIG.activeStageIndex];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navegación minimalista */}
      <header className="gt-nav">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity"
              aria-label="Volver a Idea Sintética"
            >
              <img
                src="/assets/logo.svg"
                alt="Idea Sintética"
                width={30}
                height={30}
                className="w-[30px] h-[30px]"
              />
              <span className="hidden sm:inline text-sm font-semibold tracking-tight text-slate-300">
                Idea Sintética
              </span>
            </Link>
            <span className="hidden sm:inline text-white/20">/</span>
            <span className="font-mono text-xs sm:text-sm font-bold tracking-tight text-white truncate">
              GHL-TRANSFER
            </span>
          </div>

          <nav className="flex items-center gap-3 sm:gap-5 shrink-0">
            <a
              href={CHROME_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-[#00f5c4] transition-colors"
            >
              Instalar extensión
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={ACCESS_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-[#03120e] bg-[#00f5c4] hover:bg-[#34f8d2] transition-colors"
            >
              Obtener acceso
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ============================================================
            SECCIÓN 1 — HERO
           ============================================================ */}
        <section className="max-w-[1160px] mx-auto px-5 sm:px-7 pt-14 sm:pt-20 pb-16 sm:pb-24">
          <div className="max-w-3xl mx-auto text-center">
            {/* Identidad del producto */}
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.09] mb-7">
              <img
                src="/assets/ghl-transfer/ghl-transfer-icon.png"
                alt="Logo de GHL-TRANSFER"
                width={26}
                height={26}
                className="w-[26px] h-[26px] rounded-md"
              />
              <span className="font-mono text-xs font-bold tracking-wide text-white">
                GHL-TRANSFER
              </span>
              <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
              <span className="text-[11px] font-medium text-[#00f5c4]">
                Desde {currentStage.price} · Lanzamiento
              </span>
            </div>

            <h1 className="text-[36px] sm:text-[54px] lg:text-[62px] font-extrabold leading-[1.06] tracking-[-0.04em] text-white">
              De una subcuenta a otra.{' '}
              <span className="text-gradient">Sin empezar de cero.</span>
            </h1>

            <p className="mt-6 text-base sm:text-xl text-slate-300/90 max-w-2xl mx-auto leading-relaxed font-normal">
              Transfiere tus automatizaciones entre cuentas de GoHighLevel, incluso de
              distintas agencias.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={ACCESS_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gt-btn-primary w-full sm:w-auto"
              >
                Obtener acceso
                <span aria-hidden="true">→</span>
              </a>
              <a href="#demostracion" className="gt-btn-secondary w-full sm:w-auto">
                Ver cómo funciona
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span>Extensión oficial para Chrome</span>
              <span className="hidden sm:inline text-white/20">·</span>
              <a
                href={CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#00f5c4] underline underline-offset-4 decoration-white/20 hover:decoration-[#00f5c4] transition-colors"
              >
                Instalar extensión ↗
              </a>
            </div>
          </div>

          {/* Composición visual protagonista: Subcuenta A → GHL-TRANSFER → Subcuenta B */}
          <div className="mt-12 sm:mt-16 gt-card p-5 sm:p-8 lg:p-10 relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00f5c4]/45 to-transparent"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-8">
              {/* Panel Origen */}
              <div className="rounded-2xl bg-[#070b14] border border-white/[0.08] p-5">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Subcuenta de origen
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.06] text-slate-300">
                    Agencia A
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#06b6d4]" />
                    <span className="text-xs sm:text-sm font-medium text-white">
                      Trigger · Nuevo lead
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
                    <span className="text-xs sm:text-sm font-medium text-white">
                      Secuencia de seguimiento
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#00f5c4]" />
                    <span className="text-xs sm:text-sm font-medium text-slate-200">
                      Exportación JSON local
                    </span>
                  </div>
                </div>
              </div>

              {/* Núcleo animado GHL-TRANSFER */}
              <div className="flex flex-row lg:flex-col items-center justify-center gap-3 min-w-[140px]">
                <div className="gt-beam-track w-16 lg:w-28" aria-hidden="true">
                  <span className="gt-beam-pulse" />
                </div>
                <div className="gt-center-orb w-14 h-14 rounded-2xl bg-[#09111f] flex items-center justify-center shrink-0">
                  <img
                    src="/assets/ghl-transfer/ghl-transfer-icon.png"
                    alt=""
                    width={34}
                    height={34}
                    className="w-[34px] h-[34px] rounded-lg"
                  />
                </div>
                <div className="gt-beam-track w-16 lg:w-28" aria-hidden="true">
                  <span className="gt-beam-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>

              {/* Panel Destino */}
              <div className="rounded-2xl bg-[#070b14] border border-[#00f5c4]/25 p-5">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#00f5c4]">
                    Subcuenta de destino
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#00f5c4]/12 text-[#00f5c4]">
                    Agencia B
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5">
                    <span className="text-xs sm:text-sm font-medium text-white">
                      IDs remapeados
                    </span>
                    <span className="font-mono text-[10px] text-[#00f5c4]">listo</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5">
                    <span className="text-xs sm:text-sm font-medium text-white">
                      Dependencias revisadas
                    </span>
                    <span className="font-mono text-[10px] text-[#00f5c4]">ok</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[#00f5c4]/[0.06] border border-[#00f5c4]/25 px-3.5 py-2.5">
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      Workflow importado
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#b4ff39]/15 text-[#b4ff39]">
                      BORRADOR
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECCIÓN 2 — DEMOSTRACIÓN
           ============================================================ */}
        <section
          id="demostracion"
          className="scroll-mt-24 max-w-[1160px] mx-auto px-5 sm:px-7 py-16 sm:py-24"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
              Demostración
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              Así de simple funciona.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-400">
              Subcuenta de origen{' '}
              <span className="text-[#00f5c4] mx-1.5" aria-hidden="true">
                →
              </span>{' '}
              <span className="text-white font-semibold">GHL-TRANSFER</span>{' '}
              <span className="text-[#00f5c4] mx-1.5" aria-hidden="true">
                →
              </span>{' '}
              Subcuenta de destino
            </p>
          </div>

          <div className="gt-card p-3 sm:p-5">
            <div className="flex items-center gap-2 px-2 pb-3 border-b border-white/[0.06]">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="ml-2 font-mono text-[11px] text-slate-400 truncate">
                GHL-TRANSFER · Módulo de Automatizaciones (Workflows)
              </span>
            </div>
            <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.07] bg-[#070b14]">
              <img
                src="/assets/ghl-transfer/workflows-preview.png"
                alt="Interfaz real de GHL-TRANSFER para exportar e importar automatizaciones de GoHighLevel"
                width={1280}
                height={800}
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="rounded-xl bg-white/[0.025] border border-white/[0.06] px-4 py-3.5">
              <p className="text-xs sm:text-sm font-semibold text-white">
                Siempre en borrador
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Nunca publica ni activa sin tu revisión.
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.025] border border-white/[0.06] px-4 py-3.5">
              <p className="text-xs sm:text-sm font-semibold text-white">
                Transferencia local
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tus tokens de GHL no salen de tu navegador.
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.025] border border-white/[0.06] px-4 py-3.5">
              <p className="text-xs sm:text-sm font-semibold text-white">
                Remapeo de dependencias
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Nuevos identificadores para evitar conflictos.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECCIÓN 3 — TRES PASOS
           ============================================================ */}
        <section className="max-w-[1160px] mx-auto px-5 sm:px-7 py-16 sm:py-24 border-t border-white/[0.06]">
          <div className="max-w-xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
              Proceso real
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              Tres pasos. Sin rehacer flujos.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-[#090e1a] border border-white/[0.07] p-7 hover:border-[#00f5c4]/30 transition-colors"
              >
                <span className="font-mono text-4xl font-bold text-[#00f5c4]/90 tracking-tight block mb-5">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            SECCIÓN 4 — PRECIO (UN SOLO PRODUCTO, TRES ETAPAS)
           ============================================================ */}
        <section
          id="precio"
          className="scroll-mt-24 max-w-[1160px] mx-auto px-5 sm:px-7 py-16 sm:py-24 border-t border-white/[0.06]"
        >
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
              Precio escalonado
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              Un solo producto. Tres etapas.
            </h2>
          </div>

          <div className="max-w-lg mx-auto gt-price-card p-7 sm:p-9 text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-[#00f5c4]">
              {currentStage.shortLabel}
            </p>

            <div className="mt-4 flex items-baseline justify-center gap-2">
              <span className="text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-white">
                {currentStage.price}
              </span>
              <span className="text-sm font-medium text-slate-400">USD</span>
            </div>

            <p className="mt-2 text-sm text-slate-300">{currentStage.label}</p>

            {/* Etapas discretas */}
            <div className="mt-7 pt-6 border-t border-white/[0.08] space-y-2.5 text-left">
              {PRICING_CONFIG.stages.map((stage, idx) => {
                const isActive = idx === PRICING_CONFIG.activeStageIndex;
                return (
                  <div
                    key={stage.price}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm ${
                      isActive
                        ? 'bg-[#00f5c4]/10 border border-[#00f5c4]/30 text-white font-semibold'
                        : 'text-slate-400 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? 'bg-[#00f5c4]' : 'bg-white/25'
                        }`}
                      />
                      {stage.label}
                    </span>
                    <span className="font-mono font-bold whitespace-nowrap">
                      {stage.price}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={ACCESS_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gt-btn-primary w-full"
              >
                Obtener acceso
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-slate-400 hover:text-[#00f5c4] transition-colors py-1"
              >
                Instalar extensión en Chrome Web Store ↗
              </a>
            </div>

            <p className="mt-5 text-[11px] text-slate-500">
              Acceso gestionado por Idea Sintética. Solicita tu licencia y recibe
              instrucciones de activación.
            </p>
          </div>
        </section>

        {/* ============================================================
            SECCIÓN 5 — FAQ MÍNIMA
           ============================================================ */}
        <section className="max-w-[780px] mx-auto px-5 sm:px-7 py-16 sm:py-24 border-t border-white/[0.06]">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-white">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="border-t border-white/[0.08]">
            {FAQS.map((item) => (
              <details key={item.q} className="gt-faq-item">
                <summary>
                  <span>{item.q}</span>
                  <span className="gt-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="gt-faq-answer">{item.a}</div>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* Footer minimalista */}
      <footer className="border-t border-white/[0.07] py-10">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/logo.svg"
              alt="Idea Sintética"
              width={22}
              height={22}
              className="w-[22px] h-[22px]"
            />
            <span>
              <strong className="text-slate-200 font-semibold">GHL-TRANSFER</strong> ·
              Idea Sintética
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/" className="hover:text-white transition-colors">
              ideasintetica.pro
            </Link>
            <a
              href={CHROME_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00f5c4] transition-colors"
            >
              Chrome Web Store
            </a>
            <a
              href={PRIVACY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Privacidad
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
