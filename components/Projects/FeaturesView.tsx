'use client';

import React from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaBookOpen, FaChevronRight, FaExternalLinkAlt, FaShieldAlt } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import type { ProjectDetails } from '@/lib/github';
import { LanguageSwitcher, useEcosystemLocale } from './EcosystemLocaleProvider';

export default function FeaturesView({ data }: { data: ProjectDetails }) {
  const { lang, isRtl, t } = useEcosystemLocale();
  const { config, report, chapters, manifest } = data;

  const ui = {
    en: {
      backToProject: `Back to ${config.name}`,
      manualTitle: 'Technical & User Manual',
      reportTitle: `${config.name} — Deep-Dive Guide`,
      intro: manifest
        ? t(manifest.hero.subtitle)
        : `Explore the full architecture, workflows, and technical capabilities of ${config.name}.`,
      techStack: 'Technology Stack',
      specsTitle: 'Platform & System Requirements',
      getStarted: manifest ? t(manifest.hero.primaryCta.label) : 'Open Official Page',
      privacy: 'Privacy Policy',
      footer: 'Building reliable software ecosystems.',
    },
    fr: {
      backToProject: `Retour à ${config.name}`,
      manualTitle: 'Manuel Technique & Utilisateur',
      reportTitle: `${config.name} — Guide Complet`,
      intro: manifest
        ? t(manifest.hero.subtitle)
        : `Découvrez l'architecture complète, les flux et les capacités techniques de ${config.name}.`,
      techStack: 'Stack Technologique',
      specsTitle: 'Plateformes & Prérequis',
      getStarted: manifest ? t(manifest.hero.primaryCta.label) : 'Page Officielle',
      privacy: 'Politique de Confidentialité',
      footer: 'Construire des écosystèmes logiciels fiables.',
    },
    ar: {
      backToProject: `العودة إلى ${config.name}`,
      manualTitle: 'الدليل التقني ودليل المستخدم',
      reportTitle: `${config.name} — الدليل الشامل`,
      intro: manifest
        ? t(manifest.hero.subtitle)
        : `اكتشف البنية التقنية الكاملة وتدفقات العمل والإمكانيات المتقدمة لـ ${config.name}.`,
      techStack: 'التقنيات المستخدمة',
      specsTitle: 'المنصات ومتطلبات النظام',
      getStarted: manifest ? t(manifest.hero.primaryCta.label) : 'الصفحة الرسمية',
      privacy: 'سياسة الخصوصية',
      footer: 'بناء منظومات برمجية موثوقة.',
    },
  }[lang];

  const hasReport = Boolean(report && (report.en || report.fr || report.ar));
  const rawContent = hasReport ? report?.[lang] || report?.en || '' : '';
  const sections = rawContent
    .split(/(?=\n# )|(?=^# )/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const primaryHref = manifest?.hero.primaryCta.link || `/projects/${config.slug}`;
  const isExternalPrimary = primaryHref.startsWith('http');

  return (
    <div
      className={`min-h-screen bg-[#080A0E] text-white selection:bg-emerald-500/30 overflow-x-hidden flex flex-col ${isRtl ? 'font-arabic' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700;900&display=swap');
        .font-arabic {
          font-family: 'Noto Sans Arabic', sans-serif !important;
        }
      `}</style>

      <header className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-[#080A0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-8">
          <Link
            href={`/projects/${config.slug}`}
            className="inline-flex items-center gap-3 text-sm md:text-base font-bold text-neutral-300 hover:text-emerald-400 transition-colors"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <FaArrowLeft className={isRtl ? 'rotate-180' : ''} />
            </span>
            <span>{ui.backToProject}</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href={`/projects/${config.slug}/privacy-policy`}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-neutral-300 hover:text-white"
            >
              <FaShieldAlt className="text-emerald-400" />
              {ui.privacy}
            </Link>
            <LanguageSwitcher compact />
          </div>
        </div>
      </header>

      <main className="flex-grow mx-auto w-full max-w-7xl px-4 md:px-8 pt-28 pb-20 space-y-12">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0D1117] to-[#080A0E] p-8 md:p-14">
          <FaBookOpen className="pointer-events-none absolute -bottom-6 -right-6 text-[10rem] text-emerald-500/5" />
          <div className="relative z-10 max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{ui.manualTitle}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              {ui.reportTitle}
            </h1>
            <p className="text-base md:text-xl text-neutral-300 leading-relaxed">{ui.intro}</p>

            {manifest?.techStack && manifest.techStack.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-2">
                {manifest.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-emerald-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {sections.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((section, idx) => (
              <article
                key={idx}
                className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 hover:border-emerald-500/30 transition-colors"
              >
                <div className="prose prose-invert max-w-none prose-h1:text-2xl prose-h1:font-black prose-h1:text-emerald-400 prose-h1:mb-4 prose-h2:text-lg prose-h2:text-white prose-h2:font-bold prose-p:text-neutral-300 prose-p:leading-relaxed prose-li:text-neutral-300 prose-strong:text-white">
                  <ReactMarkdown>{section}</ReactMarkdown>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {chapters.map((chapter, i) => {
              const title =
                lang === 'en' ? chapter.title : chapter.translations?.[lang]?.title || chapter.title;
              const desc =
                lang === 'en'
                  ? chapter.description
                  : chapter.translations?.[lang]?.description || chapter.description;
              return (
                <article
                  key={i}
                  className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 space-y-4"
                >
                  <div className="text-3xl font-black text-emerald-500/40">0{i + 1}</div>
                  <h2 className="text-2xl font-bold text-white">{title}</h2>
                  <p className="text-neutral-300 leading-relaxed">{desc}</p>
                </article>
              );
            })}
          </div>
        )}

        {manifest?.specs.requirements && manifest.specs.requirements.length > 0 && (
          <section className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 space-y-4">
            <h2 className="text-2xl font-black text-white">{ui.specsTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {manifest.specs.requirements.map((req, ri) => (
                <div key={ri} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="text-xs text-neutral-400 font-medium">{t(req.label)}</div>
                  <div className="mt-1 text-sm font-bold text-white">{req.value}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-white/10 py-10 px-4">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-start">
            <div className="text-xs font-black tracking-widest text-emerald-400 uppercase">
              {config.brand}
            </div>
            <p className="text-sm text-neutral-500 mt-1">
              © {new Date().getFullYear()} {ui.footer}
            </p>
          </div>
          {isExternalPrimary ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-emerald-500 px-8 py-4 text-sm font-black text-black hover:bg-emerald-400 transition-colors"
            >
              <span>{ui.getStarted}</span>
              <FaExternalLinkAlt />
            </a>
          ) : (
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-3 rounded-full bg-emerald-500 px-8 py-4 text-sm font-black text-black hover:bg-emerald-400 transition-colors"
            >
              <span>{ui.getStarted}</span>
              <FaChevronRight className={isRtl ? 'rotate-180' : ''} />
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}
