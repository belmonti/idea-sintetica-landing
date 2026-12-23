import Link from 'next/link';
import DemoVideoCard from './DemoVideoCard';
import WhatsAppFloat from './WhatsAppFloat';

// Configuración manual de etapa vigente (preparado para conectar fuente real en el futuro)
const PRICING_CONFIG = {
  activeStageIndex: 0, // 0 = US$17 (Vitalicia) | 1 = US$27 (Anual) | 2 = US$37 (Anual)
  stages: [
    {
      label: 'Primeros 10 usuarios',
      shortLabel: 'Etapa 1 · Lanzamiento',
      price: 'US$17',
      licenseType: 'VITALICIO' as const,
      subtitle: 'Licencia vitalicia · solo para los primeros 10 usuarios',
    },
    {
      label: 'Siguientes 40 usuarios',
      shortLabel: 'Etapa 2',
      price: 'US$27',
      licenseType: 'ANUAL' as const,
      subtitle: 'Licencia anual · para los siguientes 40 usuarios',
    },
    {
      label: 'Precio oficial',
      shortLabel: 'Etapa 3 · Oficial',
      price: 'US$37',
      licenseType: 'ANUAL' as const,
      subtitle: 'Licencia anual · precio oficial',
    },
  ],
};

const CHROME_STORE_URL =
  'https://chromewebstore.google.com/detail/ghl-transfer/odhdaamckpdjbpdapmbfcfpnndlkijeg';

const PRIVACY_URL = 'https://auth.ideasintetica.pro/privacy';

const CHECKOUT_URL = 'https://whop.com/checkout/plan_1edoWj64el4MX';
const SUPPORT_EMAIL = 'soporte.ideasintetica@gmail.com';

const PRIMARY_CTA_URL = CHECKOUT_URL;
const PRIMARY_CTA_LABEL = 'Comprar ahora';

const BEFORE_ITEMS = [
  'Horas de trabajo manual',
  'Reconstrucción nodo por nodo',
  'Más revisión manual',
  'Más margen de error',
  'Proceso repetitivo',
];

const AFTER_ITEMS = [
  'Exportas e importas directo',
  'Menos fricción operativa',
  'Flujo más limpio y ordenado',
  'Importación segura en borrador',
  'Listo para ajustar y reutilizar',
];

const STEPS = [
  {
    number: '01',
    title: 'Exporta',
    description:
      'Abre el workflow en origen y descarga su estructura en un JSON local.',
  },
  {
    number: '02',
    title: 'Elige destino',
    description:
      'Abre un workflow vacío en la subcuenta destino, aunque sea de otra agencia.',
  },
  {
    number: '03',
    title: 'Transfiere',
    description:
      'Revisa dependencias e importa en borrador, listo para validar y activar.',
  },
];

const TRUST_ITEMS = [
  {
    title: 'Construido por Idea Sintética',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Probado con beta testers en negocios reales',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
  },
  {
    title: 'Actualizaciones continuas según cambios de la API de GoHighLevel',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
      </svg>
    ),
  },
  {
    title: 'Mejora continua y soporte directo',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: 'Extensión nativa para Google Chrome',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="21.17" y1="8" x2="12" y2="8" />
        <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
        <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
      </svg>
    ),
  },
];

const FAQS = [
  {
    q: '¿Puedo transferir workflows entre agencias diferentes?',
    a: (
      <>
        Sí. Solo necesitas acceso autorizado en la subcuenta de origen y en la de destino, sin
        requerir permisos de administrador de agencia.
        <br />
        <br />
        De hecho, el video demostrativo que puedes ver en esta misma página muestra una
        transferencia real de workflows entre subcuentas pertenecientes a agencias diferentes de
        GoHighLevel.
      </>
    ),
  },
  {
    q: '¿Necesito instalar algo?',
    a: 'Sí, la extensión oficial GHL-TRANSFER para Google Chrome disponible en Chrome Web Store. Funciona directamente en tu navegador.',
  },
  {
    q: '¿Qué necesito para utilizar GHL-TRANSFER?',
    a: 'Una licencia activa autorizada por Idea Sintética y una sesión iniciada en las subcuentas de GoHighLevel donde quieras transferir workflows.',
  },
  {
    q: '¿Cómo compro y recibo mi acceso?',
    a: (
      <>
        Haz clic en «Comprar ahora» y completa tu pago de forma segura a través de Whop.
        <br />
        <br />
        Una vez confirmado tu pago, nuestro equipo gestionará tu acceso y{' '}
        <strong>
          te enviaremos directamente a tu correo electrónico las credenciales para ingresar a
          GHL-TRANSFER
        </strong>
        .
        <br />
        <br />
        ¿Tienes alguna duda o inconveniente?{' '}
        <strong>Siempre podrás contactarnos por WhatsApp.</strong> Estamos aquí para ayudarte.
      </>
    ),
  },
  {
    q: '¿Ofrecen garantía de devolución?',
    a: (
      <>
        Sí. Tienes 14 días desde tu compra para solicitar el reembolso completo. Solo escríbenos a{' '}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="text-[#00f5c4] hover:underline underline-offset-4"
        >
          {SUPPORT_EMAIL}
        </a>{' '}
        y te devolveremos tu dinero, sin preguntas.
      </>
    ),
  },
];

export default function GhlTransferPage() {
  const currentStage = PRICING_CONFIG.stages[PRICING_CONFIG.activeStageIndex];

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'GHL-TRANSFER',
    alternateName: 'GHL-TRANSFER BY Idea Sintética',
    applicationCategory: 'BrowserApplication',
    applicationSubCategory: 'Automation & CRM Workflow Transfer Utility',
    operatingSystem: 'Google Chrome',
    softwareVersion: '1.8.1',
    url: 'https://ideasintetica.pro/ghl-transfer',
    installUrl: CHROME_STORE_URL,
    downloadUrl: CHROME_STORE_URL,
    image: 'https://ideasintetica.pro/assets/ghl-transfer/workflows-preview.png',
    description:
      'Extensión de Google Chrome desarrollada por Idea Sintética para exportar e importar automatizaciones (workflows) entre subcuentas de GoHighLevel, incluso de agencias diferentes, mediante archivos JSON locales y siempre en estado borrador.',
    inLanguage: 'es',
    author: {
      '@type': 'Organization',
      name: 'Idea Sintética',
      url: 'https://ideasintetica.pro',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Idea Sintética',
      url: 'https://ideasintetica.pro',
    },
    featureList: [
      'Exportación local de workflows de GoHighLevel en formato JSON',
      'Importación en estado borrador sobre un workflow vacío en destino',
      'Transferencia entre subcuentas de agencias diferentes con acceso autorizado',
      'Remapeo de identificadores y revisión de dependencias antes de importar',
      'Sin enviar tokens ni credenciales de GoHighLevel a servidores de terceros',
    ],
    offers: [
      {
        '@type': 'Offer',
        name: 'Instalación de la extensión en Chrome Web Store',
        price: '0',
        priceCurrency: 'USD',
        url: CHROME_STORE_URL,
        description: 'La descarga e instalación en Chrome es gratuita; el uso requiere licencia activa.',
      },
      {
        '@type': 'Offer',
        name: 'Licencia vitalicia de lanzamiento (primeros 10 usuarios)',
        price: '17',
        priceCurrency: 'USD',
        url: CHECKOUT_URL,
        description: 'Licencia vitalicia para los primeros 10 usuarios. Siguientes etapas: US$27 anual (40 usuarios) y US$37 anual (precio oficial).',
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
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
              href={PRIMARY_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-[#03120e] bg-[#00f5c4] hover:bg-[#34f8d2] transition-colors"
            >
              {PRIMARY_CTA_LABEL}
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ============================================================
            SECCIÓN 1 — HERO
           ============================================================ */}
        <section className="max-w-[1160px] mx-auto px-5 sm:px-7 pt-14 sm:pt-20 pb-14 sm:pb-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.09] mb-7">
              <img
                src="/assets/ghl-transfer/ghl-transfer-icon.png"
                alt="Logo de GHL-TRANSFER"
                width={24}
                height={24}
                className="w-6 h-6 rounded-md"
              />
              <span className="font-mono text-xs font-bold tracking-wide text-white">
                GHL-TRANSFER
              </span>
              <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
              <span className="text-[11px] font-semibold text-[#00f5c4]">
                Desde {currentStage.price} · {currentStage.licenseType === 'VITALICIO' ? 'Vitalicio' : 'Anual'}
              </span>
            </div>

            <h1 className="text-[36px] sm:text-[54px] lg:text-[62px] font-extrabold leading-[1.06] tracking-[-0.04em] text-white">
              De una subcuenta a otra.{' '}
              <span className="text-gradient">Sin empezar de cero.</span>
            </h1>

            <p className="mt-5 text-base sm:text-xl text-slate-300/90 max-w-2xl mx-auto leading-relaxed">
              Transfiere tus automatizaciones entre cuentas de GoHighLevel, incluso de
              distintas agencias.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={PRIMARY_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gt-btn-primary w-full sm:w-auto"
              >
                {PRIMARY_CTA_LABEL}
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

          {/* Diagrama animado protagonista */}
          <div className="mt-12 sm:mt-16 gt-card p-5 sm:p-8 lg:p-9 relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00f5c4]/45 to-transparent"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-8">
              <div className="rounded-2xl bg-[#070b14] border border-white/[0.08] p-5">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Subcuenta origen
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

              <div className="rounded-2xl bg-[#070b14] border border-[#00f5c4]/25 p-5">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#00f5c4]">
                    Subcuenta destino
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
            SECCIÓN 2 — COMPARATIVA: ANTES VS DESPUÉS
           ============================================================ */}
        <section className="max-w-[1160px] mx-auto px-5 sm:px-7 py-16 sm:py-24 border-t border-white/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
              Antes vs después
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.03em] text-white">
              La misma automatización, dos formas de hacerlo
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-stretch">
            {/* Card izquierda: Sin GHL-TRANSFER */}
            <div className="gt-vs-before p-7 sm:p-9 flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-rose-300/90">
                  Sin GHL-TRANSFER
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-rose-500/10 text-rose-300 border border-rose-400/25">
                  Manual
                </span>
              </div>

              <div className="mb-7">
                <span className="block text-[2rem] sm:text-[2.35rem] lg:text-[2.5rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-white/90">
                  1 a más de 5 horas
                </span>
                <p className="mt-2 text-xs font-mono text-slate-400">
                  por cada automatización reconstruida
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Estimación ilustrativa según la complejidad del workflow.
                </p>
              </div>

              <ul className="space-y-3.5 mt-auto">
                {BEFORE_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                    <span
                      className="w-5 h-5 rounded-full bg-rose-500/12 border border-rose-400/25 text-rose-300 inline-flex items-center justify-center shrink-0 text-xs font-bold"
                      aria-hidden="true"
                    >
                      ×
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Badge central VS */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="gt-vs-badge">VS</div>
            </div>
            <div className="flex md:hidden justify-center -my-3 z-20">
              <div className="gt-vs-badge">VS</div>
            </div>

            {/* Card derecha: Con GHL-TRANSFER */}
            <div className="gt-vs-after p-7 sm:p-9 flex flex-col relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00f5c4]/70 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#00f5c4]">
                  Con GHL-TRANSFER
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-[#00f5c4]/12 text-[#00f5c4] border border-[#00f5c4]/30">
                  Directo
                </span>
              </div>

              <div className="mb-7">
                <span className="text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-gradient">
                  &lt; 10 min
                </span>
                <p className="mt-1.5 text-xs font-mono text-slate-300/80">
                  de origen a borrador en destino
                </p>
              </div>

              <ul className="space-y-3.5 mt-auto">
                {AFTER_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white">
                    <span
                      className="w-5 h-5 rounded-full bg-[#00f5c4]/15 border border-[#00f5c4]/35 text-[#00f5c4] inline-flex items-center justify-center shrink-0 text-[11px] font-bold"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECCIÓN 3 — DEMOSTRACIÓN + 3 PASOS
           ============================================================ */}
        <section
          id="demostracion"
          className="scroll-mt-24 max-w-[1160px] mx-auto px-5 sm:px-7 py-16 sm:py-24 border-t border-white/[0.06]"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
              Cómo funciona
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              Así de simple funciona.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400">
              Origen{' '}
              <span className="text-[#00f5c4] mx-1" aria-hidden="true">→</span>{' '}
              <span className="text-white font-semibold">GHL-TRANSFER</span>{' '}
              <span className="text-[#00f5c4] mx-1" aria-hidden="true">→</span>{' '}
              Destino
            </p>
          </div>

          {/* Tres pasos compactos */}
          <div className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-[#090e1a] border border-white/[0.07] p-6 hover:border-[#00f5c4]/30 transition-colors"
              >
                <span className="font-mono text-3xl font-bold text-[#00f5c4] tracking-tight block mb-3.5">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold text-white tracking-tight mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Video demostrativo compacto */}
          <DemoVideoCard />

          <div className="gt-card p-3 sm:p-5 mt-10">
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
        </section>

        {/* ============================================================
            SECCIÓN 4 — CONFIANZA / CREDIBILIDAD
           ============================================================ */}
        <section className="max-w-[1160px] mx-auto px-5 sm:px-7 py-16 sm:py-24 border-t border-white/[0.06]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
                Respaldo técnico
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white mb-9">
                Hecho para operar en serio.
              </h2>

              <ul className="space-y-4">
                {TRUST_ITEMS.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#00f5c4]/25 transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#00f5c4]/10 border border-[#00f5c4]/25 text-[#00f5c4] inline-flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-slate-100 leading-snug">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lado derecho decorativo: grid + glow + identidad */}
            <div className="gt-tech-panel min-h-[300px] sm:min-h-[360px] p-8 flex flex-col items-center justify-center text-center">
              <div className="gt-tech-grid" aria-hidden="true" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#0a1220] border border-white/10 flex items-center justify-center shadow-lg">
                    <img
                      src="/assets/logo.svg"
                      alt="Idea Sintética"
                      width={34}
                      height={34}
                      className="w-[34px] h-[34px]"
                    />
                  </div>
                  <span className="font-mono text-xs text-[#00f5c4]/70">×</span>
                  <div className="w-14 h-14 rounded-2xl bg-[#0a1220] border border-[#00f5c4]/30 flex items-center justify-center gt-center-orb">
                    <img
                      src="/assets/ghl-transfer/ghl-transfer-icon.png"
                      alt="GHL-TRANSFER"
                      width={34}
                      height={34}
                      className="w-[34px] h-[34px] rounded-lg"
                    />
                  </div>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00f5c4]">
                  Idea Sintética Ecosystem
                </p>
                <p className="mt-2.5 text-lg font-bold text-white tracking-tight max-w-[260px]">
                  Transferencia local, limpia y lista para GoHighLevel.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f5c4]" />
                  Chrome Web Store oficial
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECCIÓN 5 — PRECIO (VITALICIO VS ANUAL)
           ============================================================ */}
        <section
          id="precio"
          className="scroll-mt-24 max-w-[1160px] mx-auto px-5 sm:px-7 py-16 sm:py-24 border-t border-white/[0.06]"
        >
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
              Precio por etapas
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              Un solo producto. Tres etapas.
            </h2>
          </div>

          <div className="max-w-xl mx-auto gt-price-card p-7 sm:p-9 text-center">
            <div className="flex items-center justify-center gap-2.5 mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                {currentStage.shortLabel}
              </span>
              <span
                className={
                  currentStage.licenseType === 'VITALICIO'
                    ? 'gt-badge-lifetime'
                    : 'gt-badge-annual'
                }
              >
                {currentStage.licenseType}
              </span>
            </div>

            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-white">
                {currentStage.price}
              </span>
              <span className="text-sm font-medium text-slate-400">USD</span>
            </div>

            <p className="mt-2.5 text-sm font-medium text-[#b4ff39]">
              {currentStage.subtitle}
            </p>

            {/* Escalera de 3 etapas con etiquetas explícitas VITALICIO / ANUAL */}
            <div className="mt-7 pt-6 border-t border-white/[0.08] space-y-2.5 text-left">
              {PRICING_CONFIG.stages.map((stage, idx) => {
                const isActive = idx === PRICING_CONFIG.activeStageIndex;
                const isLifetime = stage.licenseType === 'VITALICIO';
                return (
                  <div
                    key={stage.price}
                    className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm ${
                      isActive
                        ? 'bg-[#00f5c4]/10 border border-[#00f5c4]/35 text-white font-semibold'
                        : 'bg-white/[0.015] border border-white/[0.05] text-slate-400'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isActive ? 'bg-[#00f5c4]' : 'bg-white/25'
                        }`}
                      />
                      <span className={isActive ? 'text-white' : 'text-slate-300'}>
                        {stage.label}
                      </span>
                      <span className={isLifetime ? 'gt-badge-lifetime' : 'gt-badge-annual'}>
                        {stage.licenseType}
                      </span>
                    </div>
                    <span
                      className={`font-mono font-bold whitespace-nowrap text-sm sm:text-base ${
                        isActive ? 'text-white' : 'text-slate-300'
                      }`}
                    >
                      {stage.price}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-[11.5px] text-slate-400">
              Solo la etapa de <strong className="text-slate-200">US$17</strong> es{' '}
              <strong className="text-[#b4ff39]">vitalicia</strong>. Las etapas de{' '}
              <strong className="text-slate-200">US$27</strong> y{' '}
              <strong className="text-slate-200">US$37</strong> son licencias{' '}
              <strong className="text-[#67e8f9]">anuales</strong>.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={PRIMARY_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gt-btn-primary w-full"
              >
                {PRIMARY_CTA_LABEL}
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
          </div>

          {/* Garantía de devolución de 14 días */}
          <div className="max-w-xl mx-auto mt-6 rounded-2xl bg-[#090f1d] border border-[#00f5c4]/20 px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <span className="w-10 h-10 rounded-xl bg-[#00f5c4]/10 border border-[#00f5c4]/30 text-[#00f5c4] inline-flex items-center justify-center shrink-0 mt-0.5">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight">
                14 días de garantía. Sin preguntas.
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] text-slate-300/90 leading-relaxed">
                Si GHL-TRANSFER no cumple tus expectativas, simplemente escríbenos a{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-[#00f5c4] hover:underline underline-offset-4 font-medium"
                >
                  {SUPPORT_EMAIL}
                </a>{' '}
                dentro de los primeros 14 días desde tu compra y te reembolsaremos tu dinero. Sin
                preguntas.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECCIÓN 6 — FAQ MÍNIMA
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
              href="https://blog.ideasintetica.pro/post/transferir-workflows-gohighlevel"
              className="hover:text-[#00f5c4] transition-colors"
            >
              Guía de workflows
            </a>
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

      <WhatsAppFloat />
    </div>
  );
}
