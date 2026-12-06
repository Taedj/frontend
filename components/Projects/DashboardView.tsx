'use client';

import React from 'react';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaBookOpen,
  FaExternalLinkAlt,
  FaRocket,
  FaShieldAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { ProjectDetails } from '@/lib/github';
import { LanguageSwitcher, useEcosystemLocale } from './EcosystemLocaleProvider';

export default function DashboardView({ data }: { data: ProjectDetails }) {
  const { config, hero, manifest } = data;
  const { lang, isRtl, t } = useEcosystemLocale();

  const ui = {
    en: {
      back: `Back to ${config.name}`,
      title: `${config.name} Portal`,
      subtitle: 'Quick launch, documentation, system requirements, and direct support.',
      launchTitle: 'Launch / Download',
      launchDesc: 'Open the latest production build or live web application.',
      launchBtn: manifest ? t(manifest.hero.primaryCta.label) : hero.ctaPrimaryLabel,
      manualTitle: 'Technical Manual',
      manualDesc: 'Read architecture notes, workflows, and user guides.',
      manualBtn: 'Open Manual',
      supportTitle: 'Direct Support',
      supportDesc: 'Need activation help, enterprise licensing, or onboarding?',
      supportBtn: 'Contact via WhatsApp',
      privacy: 'Privacy Policy',
    },
    fr: {
      back: `Retour à ${config.name}`,
      title: `Portail ${config.name}`,
      subtitle: 'Lancement rapide, documentation, prérequis système et support direct.',
      launchTitle: 'Lancer / Télécharger',
      launchDesc: 'Accédez à la dernière version ou à l’application web en ligne.',
      launchBtn: manifest ? t(manifest.hero.primaryCta.label) : hero.ctaPrimaryLabel,
      manualTitle: 'Manuel Technique',
      manualDesc: 'Consultez l’architecture, les flux de travail et le guide utilisateur.',
      manualBtn: 'Ouvrir le Manuel',
      supportTitle: 'Support Direct',
      supportDesc: 'Besoin d’une activation, d’une licence ou d’assistance ?',
      supportBtn: 'Contacter sur WhatsApp',
      privacy: 'Politique de Confidentialité',
    },
    ar: {
      back: `العودة إلى ${config.name}`,
      title: `بوابة ${config.name}`,
      subtitle: 'تشغيل سريع، الدليل التقني، متطلبات النظام، والدعم المباشر.',
      launchTitle: 'تشغيل / تحميل',
      launchDesc: 'افتح أحدث إصدار أو نسخة الويب المباشرة.',
      launchBtn: manifest ? t(manifest.hero.primaryCta.label) : hero.ctaPrimaryLabel,
      manualTitle: 'الدليل التقني',
      manualDesc: 'تصفح البنية التقنية وتدفقات العمل ودليل الاستخدام.',
      manualBtn: 'فتح الدليل',
      supportTitle: 'الدعم المباشر',
      supportDesc: 'هل تحتاج إلى تفعيل أو ترخيص أو مساعدة تقنية؟',
      supportBtn: 'تواصل عبر واتساب',
      privacy: 'سياسة الخصوصية',
    },
  }[lang];

  const primaryHref = manifest?.hero.primaryCta.link || hero.ctaPrimaryLink || `/projects/${config.slug}`;
  const isExternal = primaryHref.startsWith('http');
  const waMsg = encodeURIComponent(`Hello ${config.brand}, I need support for ${config.name}.`);

  return (
    <div
      className={`min-h-screen bg-[#080A0E] text-white selection:bg-emerald-500/30 flex flex-col ${isRtl ? 'font-arabic' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <header className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-[#080A0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 md:px-8">
          <Link
            href={`/projects/${config.slug}`}
            className="inline-flex items-center gap-3 text-sm md:text-base font-bold text-neutral-300 hover:text-emerald-400 transition-colors"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <FaArrowLeft className={isRtl ? 'rotate-180' : ''} />
            </span>
            <span>{ui.back}</span>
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

      <main className="flex-grow mx-auto w-full max-w-6xl px-4 md:px-8 pt-28 pb-20 space-y-10">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">{ui.title}</h1>
          <p className="text-neutral-400 text-base md:text-lg">{ui.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <FaRocket size={22} />
              </div>
              <h2 className="text-2xl font-bold">{ui.launchTitle}</h2>
              <p className="text-sm text-neutral-400 leading-relaxed">{ui.launchDesc}</p>
            </div>
            {isExternal ? (
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-black text-black hover:bg-emerald-400 transition-colors"
              >
                <span>{ui.launchBtn}</span>
                <FaExternalLinkAlt className="text-xs" />
              </a>
            ) : (
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-black text-black hover:bg-emerald-400 transition-colors"
              >
                <span>{ui.launchBtn}</span>
              </Link>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
                <FaBookOpen size={22} />
              </div>
              <h2 className="text-2xl font-bold">{ui.manualTitle}</h2>
              <p className="text-sm text-neutral-400 leading-relaxed">{ui.manualDesc}</p>
            </div>
            <Link
              href={`/projects/${config.slug}/features`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
            >
              <span>{ui.manualBtn}</span>
            </Link>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <FaWhatsapp size={22} />
              </div>
              <h2 className="text-2xl font-bold">{ui.supportTitle}</h2>
              <p className="text-sm text-neutral-400 leading-relaxed">{ui.supportDesc}</p>
            </div>
            <a
              href={`https://wa.me/213657293332?text=${waMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 text-sm font-bold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
            >
              <FaWhatsapp />
              <span>{ui.supportBtn}</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
