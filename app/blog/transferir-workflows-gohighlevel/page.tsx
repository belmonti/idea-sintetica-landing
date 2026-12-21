import Link from 'next/link';

const CHROME_STORE_URL =
  'https://chromewebstore.google.com/detail/ghl-transfer/odhdaamckpdjbpdapmbfcfpnndlkijeg';
const CHECKOUT_URL = 'https://whop.com/checkout/plan_1edoWj64el4MX';
const PRIVACY_URL = 'https://auth.ideasintetica.pro/privacy';
const CANONICAL_URL = 'https://ideasintetica.pro/blog/transferir-workflows-gohighlevel';

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cómo transferir workflows entre subcuentas y agencias GoHighLevel',
  description:
    'Guía práctica y verificada sobre los tres métodos disponibles para mover automatizaciones en GoHighLevel: copia nativa, snapshots y exportación JSON local mediante GHL-TRANSFER.',
  author: {
    '@type': 'Organization',
    name: 'Idea Sintética',
    url: 'https://ideasintetica.pro',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Idea Sintética',
    url: 'https://ideasintetica.pro',
    logo: {
      '@type': 'ImageObject',
      url: 'https://ideasintetica.pro/assets/logo.svg',
    },
  },
  datePublished: '2026-12-20',
  dateModified: '2026-12-20',
  mainEntityOfPage: CANONICAL_URL,
  image: 'https://ideasintetica.pro/assets/ghl-transfer/workflows-preview.png',
  inLanguage: 'es',
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Se puede copiar un workflow de GoHighLevel sin usar un snapshot completo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Si tienes permisos de Agency Admin y acceso directo a ambas subcuentas, GoHighLevel incluye la opción nativa "Copy to Sub-Account". Si no eres administrador de agencia o las cuentas pertenecen a agencias distintas, puedes usar un snapshot compartido o una extensión como GHL-TRANSFER.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Los snapshots de GoHighLevel transfieren contactos o conversaciones?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Según la documentación oficial de HighLevel, los snapshots copian configuración (workflows, funnels, pipelines, campos personalizados, formularios, etc.), nunca contactos, historial de conversaciones, integraciones de pago como Stripe ni registros A2P 10DLC.',
      },
    },
    {
      '@type': 'Question',
      name: '¿GHL-TRANSFER transfiere subcuentas completas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. GHL-TRANSFER está enfocada en transferir automatizaciones (workflows) individuales entre subcuentas autorizadas mediante un archivo JSON local, siempre en estado borrador. Para migrar una subcuenta completa con múltiples activos, el snapshot nativo de GoHighLevel sigue siendo la herramienta adecuada.',
      },
    },
  ],
};

export default function TransferirWorkflowsGuidePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Navegación */}
      <header className="gt-nav">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-7 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity"
              aria-label="Volver a Idea Sintética"
            >
              <img
                src="/assets/logo.svg"
                alt="Idea Sintética"
                width={28}
                height={28}
                className="w-7 h-7"
              />
              <span className="hidden sm:inline text-sm font-semibold tracking-tight text-slate-300">
                Idea Sintética
              </span>
            </Link>
            <span className="hidden sm:inline text-white/20">/</span>
            <Link
              href="/blog"
              className="font-mono text-xs sm:text-sm font-semibold text-slate-300 hover:text-[#00f5c4] transition-colors"
            >
              Blog
            </Link>
            <span className="hidden sm:inline text-white/20">/</span>
            <Link
              href="/ghl-transfer"
              className="font-mono text-xs sm:text-sm font-bold text-white hover:text-[#00f5c4] transition-colors truncate"
            >
              GHL-TRANSFER
            </Link>
          </div>

          <Link
            href="/ghl-transfer"
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold text-[#03120e] bg-[#00f5c4] hover:bg-[#34f8d2] transition-colors shrink-0"
          >
            Ver herramienta
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-[820px] w-full mx-auto px-5 sm:px-7 py-12 sm:py-16">
        {/* Encabezado del artículo */}
        <article>
          <div className="mb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#00f5c4] mb-4">
              <span>Guía técnica</span>
              <span className="text-white/20">·</span>
              <span className="text-slate-400">Actualizado: diciembre 2026</span>
            </div>

            <h1 className="text-3xl sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.035em] text-white">
              Cómo transferir workflows entre subcuentas y agencias GoHighLevel
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Existen tres formas reales de mover una automatización en GoHighLevel: la copia nativa{' '}
              <strong className="text-white">Copy to Sub-Account</strong>, los{' '}
              <strong className="text-white">Snapshots</strong> y la transferencia local mediante
              una extensión de Chrome como{' '}
              <Link href="/ghl-transfer" className="text-[#00f5c4] hover:underline underline-offset-4">
                GHL-TRANSFER
              </Link>
              . Esta guía explica cómo funciona cada opción, sus límites documentados y cuál conviene
              según tu caso.
            </p>
          </div>

          {/* Tabla comparativa rápida */}
          <section className="gt-card p-5 sm:p-6 mb-12 overflow-x-auto">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[#00f5c4] mb-4">
              Comparativa rápida
            </h2>
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono text-[11px] uppercase">
                  <th className="py-2.5 pr-4 font-semibold">Método</th>
                  <th className="py-2.5 pr-4 font-semibold">Permiso requerido</th>
                  <th className="py-2.5 pr-4 font-semibold">Entre agencias distintas</th>
                  <th className="py-2.5 font-semibold">Ideal para</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-slate-200">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Copy to Sub-Account (nativo)</td>
                  <td className="py-3 pr-4">Agency Admin</td>
                  <td className="py-3 pr-4 text-slate-400">No (misma cuenta/acceso)</td>
                  <td className="py-3">Copiar 1 workflow dentro de tu propia agencia</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Snapshots (nativo)</td>
                  <td className="py-3 pr-4">Agency Admin</td>
                  <td className="py-3 pr-4 text-[#00f5c4]">Sí (vía enlace compartido)</td>
                  <td className="py-3">Migrar o replicar una subcuenta completa</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">GHL-TRANSFER (Chrome)</td>
                  <td className="py-3 pr-4">Usuario autorizado en ambas subcuentas</td>
                  <td className="py-3 pr-4 text-[#00f5c4]">Sí (JSON local)</td>
                  <td className="py-3">Mover workflows puntuales sin snapshot ni admin de agencia</td>
                </tr>
              </tbody>
            </table>
          </section>

          {/* 1. Copia nativa */}
          <section className="mb-12 space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              1. Cómo copiar workflows de forma nativa en GoHighLevel
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Según la documentación oficial de HighLevel, la plataforma ofrece la función{' '}
              <strong className="text-white">Copy to Sub-Account</strong> para duplicar un workflow
              individual sin armar un snapshot completo.
            </p>
            <ul className="space-y-2.5 text-slate-300 text-sm sm:text-[15px] leading-relaxed list-disc pl-5">
              <li>
                <strong className="text-white">Permisos:</strong> disponible únicamente para usuarios
                con rol de <strong className="text-white">Agency Admin</strong> y acceso directo a la
                subcuenta de destino.
              </li>
              <li>
                <strong className="text-white">Qué incluye:</strong> etiquetas de contacto, campos
                personalizados de contacto (si coinciden los tipos), custom values, campos
                personalizados de oportunidad, pipelines y etapas, y plantillas de texto (SMS/email).
              </li>
              <li>
                <strong className="text-white">Estado inicial:</strong> el workflow copiado llega
                en estado <strong className="text-white">Draft (borrador)</strong>.
              </li>
              <li>
                <strong className="text-white">Limitación principal:</strong> las referencias o
                activos que no mapean automáticamente se limpian al transferir y deben reconfigurarse
                a mano en destino.
              </li>
            </ul>
          </section>

          {/* 2. Snapshots */}
          <section className="mb-12 space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              2. Cuándo conviene utilizar Snapshots (y sus limitaciones)
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Los <strong className="text-white">Snapshots</strong> son la mejor solución cuando
              necesitas replicar una <strong className="text-white">subcuenta completa</strong>:
              workflows, embudos, sitios web, formularios, encuestas, calendarios, pipelines, campos
              personalizados y plantillas.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Puntos clave documentados por HighLevel que conviene revisar antes de cargar un snapshot:
            </p>
            <ul className="space-y-2.5 text-slate-300 text-sm sm:text-[15px] leading-relaxed list-disc pl-5">
              <li>
                <strong className="text-white">No migra datos en vivo:</strong> contactos, historial
                de conversaciones, llamadas, integraciones de pago (como Stripe), píxeles de
                seguimiento, números telefónicos, registros A2P 10DLC ni dominios personalizados.
              </li>
              <li>
                <strong className="text-white">Pushes solo internos:</strong> si actualizas un
                snapshot maestro, el envío automático de cambios (<em>push</em>) solo aplica a
                subcuentas dentro de tu propia agencia. Otras agencias deben reimportar el enlace.
              </li>
              <li>
                <strong className="text-white">Protección de activos (IP Protection):</strong> las
                agencias creadoras pueden bloquear la redistribución externa de sus diseños o
                workflows fuera de la agencia receptora.
              </li>
              <li>
                <strong className="text-white">Conflictos al importar:</strong> cargar un snapshot
                sobre una subcuenta existente requiere revisar cuidadosamente las opciones de
                sobreescritura para no alterar recursos ya operativos.
              </li>
            </ul>
          </section>

          {/* 3. Diferencia conceptual */}
          <section className="mb-12 space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              3. Migrar una subcuenta completa vs. transferir una automatización
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Conviene no mezclar ambos objetivos:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#090e1a] border border-white/[0.08] p-5">
                <h3 className="text-base font-bold text-white mb-2">Subcuenta completa</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Requiere duplicar CRM, páginas, calendarios, plantillas y automatizaciones como un
                  paquete integral. Aquí el <strong className="text-slate-200">Snapshot nativo</strong>{' '}
                  sigue siendo la opción indicada.
                </p>
              </div>
              <div className="rounded-2xl bg-[#090e1a] border border-[#00f5c4]/25 p-5">
                <h3 className="text-base font-bold text-white mb-2">Automatización puntual</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Solo necesitas mover uno o varios workflows específicos de una subcuenta a otra —a
                  veces sin acceso de agencia— sin generar ni cargar un snapshot entero.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Cuándo usar GHL-TRANSFER */}
          <section className="mb-12 space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              4. Cuándo resulta útil GHL-TRANSFER (y cómo funciona)
            </h2>
            <p className="text-slate-300 leading-relaxed">
              <Link href="/ghl-transfer" className="text-[#00f5c4] hover:underline underline-offset-4">
                GHL-TRANSFER
              </Link>{' '}
              es una extensión de Google Chrome desarrollada por{' '}
              <strong className="text-white">Idea Sintética</strong> para exportar e importar
              automatizaciones (workflows) entre subcuentas autorizadas de GoHighLevel, incluso si
              pertenecen a agencias diferentes.
            </p>
            <ul className="space-y-2.5 text-slate-300 text-sm sm:text-[15px] leading-relaxed list-disc pl-5">
              <li>
                <strong className="text-white">No exige permisos de Agency Admin</strong> en la
                subcuenta destino si tu usuario ya tiene acceso autorizado en ambas cuentas.
              </li>
              <li>
                <strong className="text-white">Exportación JSON local:</strong> los tokens de sesión
                de GoHighLevel y la estructura del workflow no se envían a servidores de Idea Sintética.
              </li>
              <li>
                <strong className="text-white">Importación en modo borrador:</strong> el workflow se
                importa sobre un workflow vacío en destino, generando nuevos identificadores y
                mostrando dependencias para que las valides antes de publicar.
              </li>
              <li>
                <strong className="text-white">Alcance honesto:</strong> no migra subcuentas
                completas ni datos de clientes; para eso debes usar las herramientas nativas de
                GoHighLevel.
              </li>
            </ul>

            <div className="gt-card p-3 sm:p-4 mt-6">
              <img
                src="/assets/ghl-transfer/workflows-preview.png"
                alt="Vista real del módulo de Automatizaciones de la extensión GHL-TRANSFER en Chrome"
                width={1280}
                height={800}
                className="w-full h-auto rounded-xl border border-white/[0.07]"
              />
            </div>
          </section>

          {/* 5. Cómo instalar y obtener acceso */}
          <section className="gt-price-card p-6 sm:p-8 mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Dónde instalar GHL-TRANSFER y cómo obtener una licencia
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              La instalación de la extensión en Chrome Web Store es <strong className="text-white">gratuita</strong>.
              Para utilizarla se requiere una licencia activa gestionada por Idea Sintética (etapa de
              lanzamiento: <strong className="text-[#b4ff39]">US$17 licencia vitalicia</strong> para
              los primeros 10 usuarios; luego US$27 y US$37 anuales).
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gt-btn-primary"
              >
                Comprar ahora →
              </a>
              <a
                href={CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gt-btn-secondary"
              >
                Instalar en Chrome Web Store ↗
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Más detalles en la página oficial de{' '}
              <Link href="/ghl-transfer" className="text-[#00f5c4] hover:underline underline-offset-4">
                GHL-TRANSFER
              </Link>
              .
            </p>
          </section>

          {/* Fuentes oficiales */}
          <section className="pt-8 border-t border-white/[0.08] text-xs text-slate-400 space-y-2">
            <h3 className="font-mono uppercase tracking-wider text-slate-300">
              Fuentes de referencia
            </h3>
            <ul className="space-y-1 list-disc pl-5">
              <li>
                Documentación oficial de HighLevel sobre{' '}
                <em>Copy to Sub-Account</em> (workflows) y <em>Account Snapshots</em> en{' '}
                <a
                  href="https://help.gohighlevel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-[#00f5c4] underline underline-offset-2"
                >
                  help.gohighlevel.com
                </a>
                .
              </li>
              <li>
                Ficha pública verificada de GHL-TRANSFER v1.8.1 en{' '}
                <a
                  href={CHROME_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-[#00f5c4] underline underline-offset-2"
                >
                  Chrome Web Store
                </a>
                .
              </li>
            </ul>
          </section>
        </article>
      </main>

      <footer className="border-t border-white/[0.07] py-10">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/logo.svg"
              alt="Idea Sintética"
              width={22}
              height={22}
              className="w-[22px] h-[22px]"
            />
            <span>
              <strong className="text-slate-200 font-semibold">Idea Sintética</strong> · Guías
              técnicas
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/" className="hover:text-white transition-colors">
              ideasintetica.pro
            </Link>
            <Link href="/ghl-transfer" className="hover:text-[#00f5c4] transition-colors">
              GHL-TRANSFER
            </Link>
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
