import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';

const categoryIconMap: Record<string, string> = {
  mobility: '🚗',
  home: '🏡',
  services: '🛠️',
  tech: '💡',
};

const featuredAccentMap: Record<string, string> = {
  loft: 'from-sky-400/10 to-sky-400/0',
  cargoBike: 'from-amber-400/10 to-amber-400/0',
  designKit: 'from-violet-400/10 to-violet-400/0',
};

type IIndexProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IIndexProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'Index',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function Index(props: IIndexProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({
    locale,
    namespace: 'Index',
  });

  const statsKeys = ['listings', 'response', 'verified'] as const;
  const categoryKeys = ['mobility', 'home', 'services', 'tech'] as const;
  const featuredKeys = ['loft', 'cargoBike', 'designKit'] as const;
  const howItWorksKeys = ['create', 'connect', 'close'] as const;
  const testimonialKeys = ['camila', 'mason'] as const;
  const safetyKeys = ['verified', 'payments', 'meetups'] as const;
  const trendingKeys = ['electricBikes', 'studioRentals', 'homeCleaners'] as const;

  const stats = statsKeys.map(key => ({
    key,
    value: t(`stats.${key}.value`),
    label: t(`stats.${key}.label`),
  }));

  const categories = categoryKeys.map(key => ({
    key,
    icon: categoryIconMap[key],
    title: t(`categories.items.${key}.title`),
    description: t(`categories.items.${key}.description`),
  }));

  const featuredListings = featuredKeys.map(key => ({
    key,
    accent: featuredAccentMap[key],
    title: t(`featured.items.${key}.title`),
    price: t(`featured.items.${key}.price`),
    location: t(`featured.items.${key}.location`),
    tag: t(`featured.items.${key}.tag`),
    badge: t(`featured.items.${key}.badge`),
  }));

  const howItWorksSteps = howItWorksKeys.map(key => ({
    key,
    title: t(`how_it_works.steps.${key}.title`),
    description: t(`how_it_works.steps.${key}.description`),
  }));

  const testimonials = testimonialKeys.map(key => ({
    key,
    quote: t(`testimonials.items.${key}.quote`),
    name: t(`testimonials.items.${key}.name`),
    role: t(`testimonials.items.${key}.role`),
  }));

  const safetyTips = safetyKeys.map(key => ({
    key,
    text: t(`safety.tips.${key}`),
  }));

  const trendingSearches = trendingKeys.map(key =>
    t(`hero.trending.${key}`),
  );

  return (
    <div className="space-y-20 pb-24">
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-16 text-white shadow-xl sm:px-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_55%)]"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-6">
            <span className="text-sm font-semibold tracking-[0.2em] text-sky-300 uppercase">
              {t('hero.eyebrow')}
            </span>
            <h1 className="text-4xl leading-tight font-semibold sm:text-5xl">
              {t('hero.title')}
            </h1>
            <p className="text-lg text-slate-200 sm:text-xl">{t('hero.subtitle')}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                {t('hero.primary_cta')}
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-slate-900"
              >
                {t('hero.secondary_cta')}
              </Link>
            </div>
            <form className="mt-6 max-w-xl">
              <label className="sr-only" htmlFor="marketplace-search">
                {t('hero.search_placeholder')}
              </label>
              <div className="flex gap-2 rounded-full border border-slate-800 bg-slate-900/60 p-2 backdrop-blur">
                <input
                  id="marketplace-search"
                  name="q"
                  type="search"
                  placeholder={t('hero.search_placeholder')}
                  className="w-full rounded-full bg-transparent px-4 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center rounded-full bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                >
                  {t('hero.search_button')}
                </button>
              </div>
            </form>
            <div>
              <p className="text-xs font-medium tracking-[0.3em] text-sky-200 uppercase">
                {t('hero.trending_label')}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {trendingSearches.map(item => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-200 ring-1 ring-slate-800 ring-inset"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex-1">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map(stat => (
                <div
                  key={stat.key}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 text-center backdrop-blur"
                >
                  <dt className="text-sm tracking-wide text-slate-400 uppercase">{stat.label}</dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-12 px-6 sm:px-10">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-semibold sm:text-4xl">{t('categories.title')}</h2>
          <p className="text-base text-slate-600 sm:text-lg">{t('categories.subtitle')}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map(category => (
            <div
              key={category.key}
              className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <span aria-hidden="true" className="text-3xl">
                  {category.icon}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-slate-900">{category.title}</h3>
                  <p className="text-sm text-slate-600">{category.description}</p>
                </div>
              </div>
              <Link
                href={`/explore?category=${category.key}`}
                className="mt-6 inline-flex items-center text-sm font-semibold text-sky-600 hover:text-sky-500"
              >
                {t('categories.cta')}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-10 px-6 sm:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">{t('featured.title')}</h2>
            <p className="text-base text-slate-600 sm:text-lg">{t('featured.subtitle')}</p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center text-sm font-semibold text-sky-600 hover:text-sky-500"
          >
            {t('featured.view_all')}
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {featuredListings.map(listing => (
            <article
              key={listing.key}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-transparent ${listing.accent}`}
              />
              <div className="relative space-y-4 p-6">
                <span className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                  {listing.badge}
                </span>
                <h3 className="text-xl font-semibold text-slate-900">{listing.title}</h3>
                <p className="text-sm text-slate-600">{listing.location}</p>
                <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                  <span>{listing.price}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {listing.tag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl rounded-3xl bg-slate-900 px-6 py-16 text-white sm:px-10">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-semibold sm:text-4xl">{t('how_it_works.title')}</h2>
          <p className="text-base text-slate-300 sm:text-lg">{t('how_it_works.subtitle')}</p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {howItWorksSteps.map((step, index) => (
            <div key={step.key} className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky-400/20 text-lg font-semibold text-sky-300">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-sm text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-10 px-6 sm:px-10">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-semibold sm:text-4xl">{t('testimonials.title')}</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {testimonials.map(testimonial => (
            <figure
              key={testimonial.key}
              className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <blockquote className="text-base text-slate-700">
                &ldquo;
                {testimonial.quote}
                &rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-slate-900">
                {testimonial.name}
                <span className="mt-1 block text-xs font-normal text-slate-500">{testimonial.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-14 shadow-sm sm:px-10">
        <div className="grid gap-10 sm:grid-cols-[1.2fr_0.8fr] sm:items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">{t('safety.title')}</h2>
            <ul className="space-y-4 text-sm text-slate-700">
              {safetyTips.map(tip => (
                <li key={tip.key} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/10 text-xs font-semibold text-sky-600"
                  >
                    ✓
                  </span>
                  <span>{tip.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow">
            <h3 className="text-lg font-semibold text-slate-900">{t('cta.title')}</h3>
            <p className="mt-3 text-sm text-slate-600">{t('cta.subtitle')}</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {t('cta.primary')}
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
              >
                {t('cta.secondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
