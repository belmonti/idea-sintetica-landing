import Link from 'next/link';

const CHROME_STORE_URL =
  'https://chromewebstore.google.com/detail/ghl-transfer/odhdaamckpdjbpdapmbfcfpnndlkijeg';
const PRIVACY_URL = 'https://auth.ideasintetica.pro/privacy';

const PUBLISHED_ARTICLES = [
  {
    slug: '/blog/transferir-workflows-gohighlevel',
    title: 'Cómo transferir workflows entre subcuentas y agencias GoHighLevel',
    excerpt:
      'Comparativa práctica y verificada entre Copy to Sub-Account, Snapshots y exportación JSON local con GHL-TRANSFER: permisos reales, limitaciones y cuándo conviene cada opción.',
    category: 'GoHighLevel · Workflows',
    date: '20 de diciembre de 2026',
    readTime: '6 min',
    image: '/assets/ghl-transfer/workflows-preview.png',
    imageAlt: 'Módulo de Automatizaciones de GHL-TRANSFER en Google Chrome',
    featured: true,
  },
];

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Blog y Guías Técnicas — Idea Sintética',
  url: 'https://ideasintetica.pro/blog',
  description:
    'Guías prácticas y verificadas sobre GoHighLevel, transferencia de workflows y automatizaciones.',
  inLanguage: 'es',
  publisher: {
    '@type': 'Organization',
    name: 'Idea Sintética',
    url: 'https://ideasintetica.pro',
  },
  blogPost: PUBLISHED_ARTICLES.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `https://ideasintetica.pro${post.slug}`,
    datePublished: '2026-12-20',
    description: post.excerpt,
  })),
};

export default function BlogIndexPage() {
  const featured = PUBLISHED_ARTICLES[0];

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      {/* Navegación editorial */}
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
            <span className="font-mono text-xs sm:text-sm font-bold tracking-tight text-[#00f5c4]">
              Blog
            </span>
          </div>

          <nav className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link
              href="/"
              className="hidden sm:inline text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              Inicio
            </Link>
            <Link
              href="/ghl-transfer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-[#03120e] bg-[#00f5c4] hover:bg-[#34f8d2] transition-colors"
            >
              GHL-TRANSFER
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-5 sm:px-7 py-14 sm:py-20">
        {/* Portada editorial */}
        <section className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f5c4] mb-3">
            Centro de recursos
          </p>
          <h1 className="text-[36px] sm:text-[50px] font-extrabold leading-[1.08] tracking-[-0.04em] text-white">
            Guías técnicas sobre{' '}
            <span className="text-gradient">automatización real.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Documentación práctica, comparativas honestas y procedimientos verificados sobre
            GoHighLevel, workflows y herramientas de Idea Sintética.
          </p>

          {/* Categorías activas */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#00f5c4]/12 text-[#00f5c4] border border-[#00f5c4]/30">
              Todas ({PUBLISHED_ARTICLES.length})
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              GoHighLevel
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Workflows
            </span>
          </div>
        </section>

        {/* Artículo destacado */}
        <section aria-label="Artículo destacado" className="mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-4">
            Guía destacada
          </p>
          <Link
            href={featured.slug}
            className="gt-card group grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-8 p-5 sm:p-7 items-center hover:border-[#00f5c4]/40 transition-colors"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070b14]">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                width={1280}
                height={800}
                className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[#00f5c4] mb-3.5">
                <span>{featured.category}</span>
                <span className="text-white/20">·</span>
                <span className="text-slate-400">{featured.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-extrabold leading-[1.18] tracking-[-0.03em] text-white group-hover:text-[#00f5c4] transition-colors">
                {featured.title}
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {featured.excerpt}
              </p>

              <div className="mt-6 flex items-center justify-between gap-4 pt-5 border-t border-white/[0.07]">
                <span className="text-xs text-slate-400">{featured.date}</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00f5c4]">
                  Leer guía
                  <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </span>
              </div>
            </div>
          </Link>
        </section>

        {/* Banner compacto hacia GHL-TRANSFER */}
        <section className="gt-price-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src="/assets/ghl-transfer/ghl-transfer-icon.png"
              alt="GHL-TRANSFER"
              width={44}
              height={44}
              className="w-11 h-11 rounded-xl shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                ¿Necesitas transferir workflows entre subcuentas?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Conoce GHL-TRANSFER, nuestra extensión oficial para Chrome.
              </p>
            </div>
          </div>

          <Link href="/ghl-transfer" className="gt-btn-primary shrink-0 w-full sm:w-auto">
            Ver GHL-TRANSFER
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>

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
              <strong className="text-slate-200 font-semibold">Idea Sintética</strong> · Blog
              técnico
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
