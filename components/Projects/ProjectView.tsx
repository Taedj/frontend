'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaBookOpen,
  FaCheck,
  FaChevronDown,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGlobe,
  FaGooglePlay,
  FaRocket,
  FaShieldAlt,
  FaUserPlus,
  FaWhatsapp,
} from 'react-icons/fa';
import type { ProjectDetails } from '@/lib/github';
import type { ProjectPricingTier } from '@/types/ecosystem';
import { getYouTubeEmbedUrl } from '@/lib/mediaUtils';
import { LanguageSwitcher, useEcosystemLocale } from './EcosystemLocaleProvider';

const WHATSAPP_NUMBER = '213657293332';

function isVideoAsset(src: string): boolean {
  const clean = src.split('?')[0].toLowerCase();
  return (
    clean.endsWith('.mp4') ||
    clean.endsWith('.webm') ||
    clean.endsWith('.mov') ||
    clean.endsWith('.m4v')
  );
}

function MediaFrame({
  src,
  poster,
  youtubeUrl,
  alt,
  heroType = 'desktop',
  demoUrl,
}: {
  src: string;
  poster?: string;
  youtubeUrl?: string;
  alt: string;
  heroType?: 'desktop' | 'mobile' | 'web';
  demoUrl?: string;
}) {
  const embed = getYouTubeEmbedUrl(youtubeUrl);
  const [imgError, setImgError] = useState(false);
  // If youtubeUrl is actually a direct .mp4/.webm/.gif/.png link from Django Admin, render it directly
  const effectiveSrc = !embed && youtubeUrl ? youtubeUrl : src;

  const inner = embed ? (
    <iframe
      src={embed}
      title={alt}
      className="w-full h-full border-0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  ) : effectiveSrc && isVideoAsset(effectiveSrc) ? (
    <video
      src={effectiveSrc}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      controls
      className="w-full h-full object-contain bg-[#06080B]"
    />
  ) : effectiveSrc && !imgError ? (
    <img
      src={effectiveSrc}
      alt={alt}
      onError={() => setImgError(true)}
      className="w-full h-full object-contain bg-[#06080B]"
    />
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-[#0D1117] text-neutral-500 text-lg">
      {alt}
    </div>
  );

  if (heroType === 'mobile') {
    return (
      <div className="mx-auto max-w-[340px] rounded-[2.75rem] border-[6px] border-white/15 bg-[#0A0C10] p-2 shadow-[0_25px_90px_rgba(16,185,129,0.18)]">
        <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/15" />
        <div className="aspect-[9/19] w-full overflow-hidden rounded-[2.1rem] bg-black">
          {inner}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0C10] shadow-[0_25px_100px_rgba(16,185,129,0.12)]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#12161F] px-4 py-2.5" dir="ltr">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        </div>
        {demoUrl ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate max-w-[60%] rounded-full bg-black/40 px-3 py-1 text-xs text-neutral-300 hover:text-emerald-400 transition-colors"
          >
            {demoUrl.replace(/^https?:\/\//, '')}
          </a>
        ) : (
          <span className="text-xs font-medium tracking-wider text-neutral-400 uppercase">
            {alt}
          </span>
        )}
        <div className="w-10" />
      </div>
      <div className="aspect-video w-full bg-[#06080B]">{inner}</div>
    </div>
  );
}

export default function ProjectView({ data }: { data: ProjectDetails }) {
  const { lang, isRtl, t } = useEcosystemLocale();
  const manifest = data.manifest;

  const [currency, setCurrency] = useState<'DZD' | 'USD' | 'EUR'>('DZD');
  const [duration, setDuration] = useState<'monthly' | 'yearly' | 'lifetime'>('yearly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [logoError, setLogoError] = useState(false);

  const ui = {
    en: {
      back: 'Back to Projects Hub',
      manual: 'Technical Manual',
      register: 'Register / Trial',
      portal: 'Portal',
      privacy: 'Privacy Policy',
      highlights: 'Key Capabilities',
      choosePlan: 'Plans & Licensing',
      monthly: 'Monthly',
      yearly: 'Yearly',
      lifetime: 'Lifetime',
      specsTitle: 'System & Technical Specifications',
      faqTitle: 'Frequently Asked Questions',
      ecosystem: 'TAEDJ DEV ECOSYSTEM',
      rights: 'All rights reserved.',
      whatsappMsg: (planName: string, price: string) =>
        `Hello ${data.config.brand}, I would like to inquire about the "${planName}" plan (${duration}) for ${data.config.name} (${price} - ${currency}).`,
    },
    fr: {
      back: 'Retour au Hub des Projets',
      manual: 'Manuel Technique',
      register: 'Inscription / Essai',
      portal: 'Portail',
      privacy: 'Politique de Confidentialité',
      highlights: 'Capacités Clés',
      choosePlan: 'Offres & Licences',
      monthly: 'Mensuel',
      yearly: 'Annuel',
      lifetime: 'À vie',
      specsTitle: 'Spécifications Techniques',
      faqTitle: 'Questions Fréquentes',
      ecosystem: 'ÉCOSYSTÈME TAEDJ DEV',
      rights: 'Tous droits réservés.',
      whatsappMsg: (planName: string, price: string) =>
        `Bonjour ${data.config.brand}, je souhaite obtenir des informations sur le plan "${planName}" (${duration}) pour ${data.config.name} (${price} - ${currency}).`,
    },
    ar: {
      back: 'العودة إلى مركز المشاريع',
      manual: 'الدليل التقني',
      register: 'التسجيل / التجربة',
      portal: 'البوابة',
      privacy: 'سياسة الخصوصية',
      highlights: 'القدرات الأساسية',
      choosePlan: 'الخطط والتراخيص',
      monthly: 'شهري',
      yearly: 'سنوي',
      lifetime: 'مدى الحياة',
      specsTitle: 'المواصفات التقنية للنظام',
      faqTitle: 'الأسئلة الشائعة',
      ecosystem: 'منظومة تيدج ديف',
      rights: 'جميع الحقوق محفوظة.',
      whatsappMsg: (planName: string, price: string) =>
        `مرحباً ${data.config.brand}، أرغب في الاستفسار عن خطة "${planName}" (${duration}) لبرنامج ${data.config.name} (${price} - ${currency}).`,
    },
  }[lang];

  const heroTitle = manifest
    ? t(manifest.hero.title)
    : lang === 'en'
      ? data.hero.title
      : data.hero.translations?.[lang]?.title || data.hero.title;

  const heroSubtitle = manifest
    ? t(manifest.hero.subtitle)
    : lang === 'en'
      ? data.hero.subtitle
      : data.hero.translations?.[lang]?.subtitle || data.hero.subtitle;

  const primaryLabel = manifest
    ? t(manifest.hero.primaryCta.label)
    : lang === 'en'
      ? data.hero.ctaPrimaryLabel
      : data.hero.translations?.[lang]?.ctaPrimaryLabel || data.hero.ctaPrimaryLabel;

  const primaryLink = manifest ? manifest.hero.primaryCta.link : data.hero.ctaPrimaryLink;

  const secondaryLabel = manifest
    ? t(manifest.hero.secondaryCta.label)
    : lang === 'en'
      ? data.hero.ctaSecondaryLabel
      : data.hero.translations?.[lang]?.ctaSecondaryLabel || data.hero.ctaSecondaryLabel;

  const secondaryLink = manifest ? manifest.hero.secondaryCta.link : data.hero.ctaSecondaryLink;

  const tertiaryLabel = manifest?.hero.tertiaryCta
    ? t(manifest.hero.tertiaryCta.label)
    : lang === 'en'
      ? data.hero.ctaTertiaryLabel
      : data.hero.translations?.[lang]?.ctaTertiaryLabel || data.hero.ctaTertiaryLabel;

  const tertiaryLink = manifest?.hero.tertiaryCta
    ? manifest.hero.tertiaryCta.link
    : data.hero.ctaTertiaryLink;

  const visionQuote = manifest
    ? t(manifest.vision)
    : lang === 'en'
      ? data.vision
      : data.visionTranslations?.[lang] || data.vision;

  const finalTitle = manifest
    ? t(manifest.finalCta.title)
    : lang === 'en'
      ? data.finalCta.title
      : data.finalCta.translations?.[lang]?.title || data.finalCta.title;

  const finalSubtitle = manifest
    ? t(manifest.finalCta.subtitle)
    : lang === 'en'
      ? data.finalCta.subtitle
      : data.finalCta.translations?.[lang]?.subtitle || data.finalCta.subtitle;

  const finalBtnLabel = manifest
    ? t(manifest.finalCta.buttonLabel)
    : lang === 'en'
      ? data.finalCta.buttonLabel
      : data.finalCta.translations?.[lang]?.buttonLabel || data.finalCta.buttonLabel;

  const finalBtnLink = manifest ? manifest.finalCta.buttonLink : data.finalCta.buttonLink;

  const brandLogo = manifest?.card.logo || data.styles.brandLogo || data.config.brandLogo;

  const resolvePlanPrice = (plan: ProjectPricingTier) => {
    const currencyTable = plan.prices?.[currency];
    if (currencyTable) {
      const val = currencyTable[duration] || currencyTable.yearly || currencyTable.monthly;
      if (val) return val;
    }
    return t(plan.price);
  };

  const handleAction = (
    action: string,
    plan: ProjectPricingTier,
    link?: string
  ) => {
    if ((action === 'download' || action === 'web' || action === 'playstore') && link) {
      window.open(link, '_blank', 'noopener,noreferrer');
      return;
    }
    if (action === 'email') {
      if (link && link.startsWith('mailto:')) {
        window.location.href = link;
        return;
      }
      const subject = encodeURIComponent(
        lang === 'fr'
          ? `Demande d'adaptation ${data.config.name} — ${t(plan.name)}`
          : lang === 'ar'
            ? `طلب تكييف ${data.config.name} — ${t(plan.name)}`
            : `${data.config.name} Custom Adaptation Inquiry — ${t(plan.name)}`
      );
      const body = encodeURIComponent(ui.whatsappMsg(t(plan.name), resolvePlanPrice(plan)));
      window.location.href = `mailto:tidjanizitouni@gmail.com?subject=${subject}&body=${body}`;
      return;
    }
    if (action === 'register') {
      window.location.href = link || `/projects/${data.config.slug}/register`;
      return;
    }
    if (action === 'contact') {
      window.location.href = link || '/#Contact';
      return;
    }
    const price = resolvePlanPrice(plan);
    const msg = encodeURIComponent(ui.whatsappMsg(t(plan.name), price));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const handlePlanClick = (plan: ProjectPricingTier) => {
    handleAction(plan.ctaAction, plan, plan.ctaLink);
  };

  const renderCtaLink = (
    href: string,
    label: string,
    variant: 'primary' | 'secondary' | 'tertiary',
    icon: React.ReactNode
  ) => {
    const safeHref = href && href !== '#' ? href : `/projects/${data.config.slug}/features`;
    const isExternal = safeHref.startsWith('http');
    const cls =
      variant === 'primary'
        ? 'bg-emerald-500 hover:bg-emerald-400 text-[#080A0E] shadow-[0_12px_40px_rgba(16,185,129,0.28)]'
        : variant === 'tertiary'
          ? 'bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-300'
          : 'bg-white/5 border border-white/15 hover:bg-white/10 text-white';

    if (isExternal) {
      return (
        <a
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-4 text-base md:text-lg font-extrabold transition-all hover:scale-[1.02] active:scale-[0.98] ${cls}`}
        >
          {icon}
          <span>{label}</span>
          <FaExternalLinkAlt className="text-xs opacity-70" />
        </a>
      );
    }

    return (
      <Link
        href={safeHref}
        className={`inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-4 text-base md:text-lg font-extrabold transition-all hover:scale-[1.02] active:scale-[0.98] ${cls}`}
      >
        {icon}
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <div
      className={`min-h-screen bg-[#080A0E] text-white selection:bg-emerald-500/30 overflow-x-hidden ${isRtl ? 'font-arabic' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700;900&display=swap');
        .font-arabic {
          font-family: 'Noto Sans Arabic', sans-serif !important;
        }
      `}</style>

      {/* Fixed Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#080A0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs md:text-sm font-semibold text-neutral-300 hover:border-emerald-500/40 hover:text-white transition-colors"
            >
              <FaArrowLeft className={isRtl ? 'rotate-180' : ''} />
              <span className="hidden sm:inline">{ui.back}</span>
            </Link>

            <div className="flex items-center gap-3">
              {brandLogo && !logoError ? (
                <img
                  src={brandLogo}
                  alt={data.config.name}
                  onError={() => setLogoError(true)}
                  className="h-9 w-9 rounded-xl object-contain bg-white/5 p-1"
                />
              ) : null}
              <span className="text-base md:text-lg font-black tracking-tight text-white">
                {data.config.name}
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-2 text-sm font-semibold text-neutral-300">
            <Link
              href={`/projects/${data.config.slug}/features`}
              className="rounded-xl px-3.5 py-2 hover:bg-white/5 hover:text-emerald-400 transition-colors inline-flex items-center gap-2"
            >
              <FaBookOpen className="text-emerald-400" />
              {ui.manual}
            </Link>
            {manifest?.capabilities.hasRegister && (
              <Link
                href={`/projects/${data.config.slug}/register`}
                className="rounded-xl px-3.5 py-2 hover:bg-white/5 hover:text-emerald-400 transition-colors inline-flex items-center gap-2"
              >
                <FaUserPlus className="text-emerald-400" />
                {ui.register}
              </Link>
            )}
            <Link
              href={`/projects/${data.config.slug}/privacy-policy`}
              className="rounded-xl px-3.5 py-2 hover:bg-white/5 hover:text-emerald-400 transition-colors inline-flex items-center gap-2"
            >
              <FaShieldAlt className="text-emerald-400" />
              {ui.privacy}
            </Link>
          </nav>

          <LanguageSwitcher compact />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 md:px-8 pt-28 pb-20 space-y-24">
        {/* Hero Section */}
        <section className="space-y-12 pt-6">
          <div className="mx-auto max-w-4xl text-center space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                {manifest ? t(manifest.category) : data.config.category}
              </span>
              {manifest?.badge && (
                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-cyan-300">
                  {t(manifest.badge)}
                </span>
              )}
              {manifest?.platforms.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-neutral-300"
                >
                  {p}
                </span>
              ))}
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] bg-gradient-to-b from-white to-neutral-300 bg-clip-text text-transparent">
              {heroTitle}
            </h1>

            <p className="mx-auto max-w-3xl text-lg sm:text-xl md:text-2xl text-neutral-300 leading-relaxed font-normal">
              {heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              {renderCtaLink(
                primaryLink,
                primaryLabel,
                'primary',
                manifest?.capabilities.playStoreUrl === primaryLink ? (
                  <FaGooglePlay />
                ) : manifest?.capabilities.demoUrl === primaryLink ? (
                  <FaGlobe />
                ) : (
                  <FaDownload />
                )
              )}
              {tertiaryLabel && tertiaryLink
                ? renderCtaLink(tertiaryLink, tertiaryLabel, 'tertiary', <FaGlobe />)
                : null}
              {renderCtaLink(secondaryLink, secondaryLabel, 'secondary', <FaBookOpen />)}
            </div>
          </div>

          <MediaFrame
            src={manifest ? manifest.hero.media : data.hero.image}
            poster={manifest?.hero.poster}
            youtubeUrl={manifest ? manifest.hero.videoLink : data.styles.heroVideoLink}
            alt={data.config.name}
            heroType={manifest ? manifest.hero.heroType : data.styles.heroType === 'mobile' ? 'mobile' : 'desktop'}
            demoUrl={manifest?.capabilities.demoUrl}
          />

          {/* Key Metrics Strip */}
          {manifest?.metrics && manifest.metrics.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {manifest.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#0D1117] p-5 text-center"
                >
                  <div className="text-2xl md:text-3xl font-black text-emerald-400">{m.value}</div>
                  <div className="mt-1 text-xs md:text-sm text-neutral-400 font-medium">
                    {t(m.label)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Feature Chapters */}
        <section className="space-y-20">
          {(manifest ? manifest.chapters : data.chapters).map((ch, idx) => {
            const isManifestChapter = 'id' in ch;
            const title = isManifestChapter
              ? t(ch.title)
              : lang === 'en'
                ? ch.title
                : ch.translations?.[lang]?.title || ch.title;
            const description = isManifestChapter
              ? t(ch.description)
              : lang === 'en'
                ? ch.description
                : ch.translations?.[lang]?.description || ch.description;
            const highlights = isManifestChapter && ch.highlights ? ch.highlights[lang] || ch.highlights.en : [];
            const mediaSrc = isManifestChapter ? ch.media : ch.image;
            const poster = isManifestChapter ? ch.poster : undefined;
            const videoLink = ch.videoLink;
            const reverse = idx % 2 === 1;

            return (
              <div
                key={idx}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
              >
                <div className={`lg:col-span-5 space-y-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-400">
                    <span>0{idx + 1}</span>
                    <span>/</span>
                    <span>{ui.highlights}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
                    {title}
                  </h2>
                  <p className="text-base md:text-lg text-neutral-300 leading-relaxed">
                    {description}
                  </p>
                  {highlights.length > 0 && (
                    <ul className="space-y-2.5 pt-2">
                      {highlights.map((item, hi) => (
                        <li key={hi} className="flex items-start gap-3 text-sm md:text-base text-neutral-200">
                          <FaCheck className="mt-1 flex-shrink-0 text-emerald-400 text-xs" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
                  <MediaFrame
                    src={mediaSrc}
                    poster={poster}
                    youtubeUrl={videoLink}
                    alt={title}
                    heroType={manifest?.hero.heroType === 'mobile' ? 'mobile' : 'desktop'}
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* Vision Quote */}
        {visionQuote && (
          <section className="rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/10 via-[#0D1117] to-[#080A0E] p-10 md:p-16 text-center">
            <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-emerald-500" />
            <blockquote className="mx-auto max-w-4xl text-2xl md:text-4xl font-bold italic leading-snug text-white">
              &ldquo;{visionQuote}&rdquo;
            </blockquote>
          </section>
        )}

        {/* Pricing / Licensing Section */}
        {((manifest && manifest.pricing.plans.length > 0) || data.pricing.length > 0) && (
          <section id="pricing" className="space-y-10">
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight">{ui.choosePlan}</h2>

              {manifest && (manifest.pricing.showCurrencyToggle || manifest.pricing.showDurationToggle) && (
                <div className="flex flex-wrap items-center justify-center gap-4" dir="ltr">
                  {manifest.pricing.showCurrencyToggle && (
                    <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
                      {(['DZD', 'USD', 'EUR'] as const).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCurrency(c)}
                          className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                            currency === c ? 'bg-emerald-500 text-black' : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}

                  {manifest.pricing.showDurationToggle && (
                    <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
                      {(['monthly', 'yearly', ...(manifest.pricing.allowLifetime !== false ? ['lifetime'] : [])] as Array<'monthly' | 'yearly' | 'lifetime'>).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDuration(d)}
                          className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                            duration === d ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          {ui[d]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {manifest
                ? manifest.pricing.plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`flex flex-col rounded-3xl border p-8 transition-all ${
                        plan.highlighted
                          ? 'border-emerald-500/50 bg-[#0F171A] shadow-[0_0_50px_rgba(16,185,129,0.12)]'
                          : 'border-white/10 bg-[#0D1117]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-2xl font-black text-white">{t(plan.name)}</h3>
                        {plan.badge && (
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
                            {t(plan.badge)}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-emerald-400">{t(plan.subtitle)}</p>
                      <div className="my-6 text-3xl font-black text-white">{resolvePlanPrice(plan)}</div>
                      <ul className="mb-8 flex-grow space-y-3">
                        {(plan.features[lang] || plan.features.en).map((f, fi) => (
                          <li key={fi} className="flex items-start gap-2.5 text-sm text-neutral-300">
                            <FaCheck className="mt-1 flex-shrink-0 text-emerald-400 text-xs" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="space-y-2.5">
                        <button
                          type="button"
                          onClick={() => handlePlanClick(plan)}
                          className={`w-full rounded-xl py-3.5 px-5 text-sm font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                            plan.highlighted
                              ? 'bg-emerald-500 text-black hover:bg-emerald-400'
                              : 'bg-white/10 text-white hover:bg-emerald-500 hover:text-black'
                          }`}
                        >
                          {plan.ctaAction === 'whatsapp' && <FaWhatsapp />}
                          {plan.ctaAction === 'email' && <FaEnvelope />}
                          <span>{t(plan.ctaLabel)}</span>
                        </button>

                        {plan.secondaryCtaLabel && plan.secondaryCtaAction && (
                          <button
                            type="button"
                            onClick={() =>
                              handleAction(
                                plan.secondaryCtaAction!,
                                plan,
                                plan.secondaryCtaLink
                              )
                            }
                            className="w-full rounded-xl border border-white/15 bg-white/5 py-3 px-5 text-xs font-bold text-neutral-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-all cursor-pointer flex items-center justify-center gap-2"
                          >
                            {plan.secondaryCtaAction === 'email' && <FaEnvelope />}
                            {plan.secondaryCtaAction === 'whatsapp' && <FaWhatsapp />}
                            <span>{t(plan.secondaryCtaLabel)}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                : data.pricing.map((plan, pi) => {
                    const tp = lang === 'en' ? plan : plan.translations?.[lang] || plan;
                    const msg = encodeURIComponent(ui.whatsappMsg(tp.name, tp.price));
                    return (
                      <div
                        key={pi}
                        className="flex flex-col rounded-3xl border border-white/10 bg-[#0D1117] p-8"
                      >
                        <h3 className="text-2xl font-black text-white">{tp.name}</h3>
                        <p className="mt-1 text-sm text-emerald-400">{tp.subtitle}</p>
                        <div className="my-6 text-3xl font-black text-white">{tp.price}</div>
                        <ul className="mb-8 flex-grow space-y-3">
                          {tp.features.map((f, fi) => (
                            <li key={fi} className="flex items-start gap-2.5 text-sm text-neutral-300">
                              <FaCheck className="mt-1 flex-shrink-0 text-emerald-400 text-xs" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full rounded-xl bg-white/10 py-3.5 px-5 text-center text-sm font-extrabold text-white hover:bg-emerald-500 hover:text-black transition-all"
                        >
                          {primaryLabel}
                        </a>
                      </div>
                    );
                  })}
            </div>
          </section>
        )}

        {/* Specs & Tech Stack + FAQ */}
        {manifest && (manifest.specs.requirements.length > 0 || manifest.specs.faq.length > 0) && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 space-y-6">
              <h2 className="text-2xl font-black text-white">{ui.specsTitle}</h2>
              <div className="flex flex-wrap gap-2">
                {manifest.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-emerald-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <dl className="divide-y divide-white/10">
                {manifest.specs.requirements.map((req, ri) => (
                  <div key={ri} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                    <dt className="text-neutral-400 font-medium">{t(req.label)}</dt>
                    <dd className="text-white font-semibold">{req.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 space-y-4">
              <h2 className="text-2xl font-black text-white">{ui.faqTitle}</h2>
              <div className="space-y-3">
                {manifest.specs.faq.map((item, fi) => {
                  const isOpen = openFaq === fi;
                  return (
                    <div key={fi} className="rounded-2xl border border-white/10 bg-black/30">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : fi)}
                        className="flex w-full items-center justify-between gap-4 p-4 text-start text-sm md:text-base font-bold text-white cursor-pointer"
                      >
                        <span>{t(item.q)}</span>
                        <FaChevronDown
                          className={`flex-shrink-0 text-emerald-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-sm text-neutral-300 leading-relaxed">
                          {t(item.a)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/15 via-[#0D1117] to-cyan-500/15 p-10 md:p-16 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">{finalTitle}</h2>
          <p className="mx-auto max-w-2xl text-base md:text-xl text-neutral-300">{finalSubtitle}</p>
          <div className="pt-2">
            {renderCtaLink(finalBtnLink, finalBtnLabel, 'primary', <FaRocket />)}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 px-4 text-center space-y-4">
        <div className="text-sm font-black tracking-widest text-emerald-400">{ui.ecosystem}</div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-400">
          <Link href={`/projects/${data.config.slug}/features`} className="hover:text-white transition-colors">
            {ui.manual}
          </Link>
          {manifest?.capabilities.hasRegister && (
            <Link href={`/projects/${data.config.slug}/register`} className="hover:text-white transition-colors">
              {ui.register}
            </Link>
          )}
          {manifest?.capabilities.hasDashboard && (
            <Link href={`/projects/${data.config.slug}/dashboard`} className="hover:text-white transition-colors">
              {ui.portal}
            </Link>
          )}
          <Link href={`/projects/${data.config.slug}/privacy-policy`} className="hover:text-white transition-colors">
            {ui.privacy}
          </Link>
        </div>
        <p className="text-xs text-neutral-500">
          © {new Date().getFullYear()} {data.config.brand}. {ui.rights}
        </p>
      </footer>
    </div>
  );
}
