'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaBookOpen, FaExternalLinkAlt, FaSearch } from 'react-icons/fa';
import { MdArrowForward } from 'react-icons/md';
import type { EcosystemCardSummary } from '@/types/ecosystem';
import { LanguageSwitcher, useEcosystemLocale } from './EcosystemLocaleProvider';

export default function ProjectsHubClient({ projects }: { projects: EcosystemCardSummary[] }) {
  const { lang, isRtl, t } = useEcosystemLocale();
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('All');

  const ui = {
    en: {
      back: 'Back to Portfolio',
      title: 'Taedj Dev Ecosystem',
      subtitle: 'Explore every desktop, mobile, web, and engineering product with live demos, technical manuals, and licensing.',
      search: 'Search products or technologies...',
      all: 'All Platforms',
      official: 'Official Page',
      manual: 'Technical Manual',
      empty: 'No matching projects found.',
      rights: 'All rights reserved.',
    },
    fr: {
      back: 'Retour au Portfolio',
      title: 'Écosystème Taedj Dev',
      subtitle: 'Découvrez chaque solution desktop, mobile, web et scientifique avec démos, manuels techniques et licences.',
      search: 'Rechercher un produit ou une technologie...',
      all: 'Toutes les plateformes',
      official: 'Page Officielle',
      manual: 'Manuel Technique',
      empty: 'Aucun projet correspondant.',
      rights: 'Tous droits réservés.',
    },
    ar: {
      back: 'العودة إلى المعرض',
      title: 'منظومة تيدج ديف',
      subtitle: 'استكشف جميع برمجيات سطح المكتب والهاتف والويب والهندسة مع العروض الحية والأدلة التقنية.',
      search: 'ابحث عن منتج أو تقنية...',
      all: 'جميع المنصات',
      official: 'الصفحة الرسمية',
      manual: 'الدليل التقني',
      empty: 'لا توجد مشاريع مطابقة.',
      rights: 'جميع الحقوق محفوظة.',
    },
  }[lang];

  const platforms = Array.from(new Set(projects.flatMap((p) => p.platforms || [])));

  const filtered = projects.filter((p) => {
    const matchesPlatform = platform === 'All' || (p.platforms || []).includes(platform);
    const q = query.trim().toLowerCase();
    if (!q) return matchesPlatform;
    const desc = p.descriptionLocalized ? t(p.descriptionLocalized) : p.description;
    const hay = `${p.name} ${p.category} ${desc} ${(p.techStack || []).join(' ')}`.toLowerCase();
    return matchesPlatform && hay.includes(q);
  });

  return (
    <div
      className={`min-h-screen bg-[#080A0E] text-white selection:bg-emerald-500/30 flex flex-col ${isRtl ? 'font-arabic' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <header className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-[#080A0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-sm font-bold text-neutral-300 hover:text-emerald-400 transition-colors"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <FaArrowLeft className={isRtl ? 'rotate-180' : ''} />
            </span>
            <span>{ui.back}</span>
          </Link>
          <LanguageSwitcher compact />
        </div>
      </header>

      <main className="flex-grow mx-auto w-full max-w-7xl px-4 md:px-8 pt-28 pb-20 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
            {ui.title}
          </h1>
          <p className="text-base md:text-xl text-neutral-400 leading-relaxed">{ui.subtitle}</p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-grow max-w-md">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.search}
              className="w-full rounded-2xl border border-white/10 bg-[#0D1117] pl-11 pr-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', ...platforms].map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatform(plat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer border ${
                  platform === plat
                    ? 'bg-emerald-500 text-black border-emerald-500'
                    : 'bg-[#0D1117] text-neutral-300 border-white/10 hover:border-emerald-500/40'
                }`}
              >
                {plat === 'All' ? ui.all : plat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center text-neutral-500 text-lg">{ui.empty}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => {
              const categoryText = project.categoryLocalized
                ? t(project.categoryLocalized)
                : project.category;
              const descText = project.descriptionLocalized
                ? t(project.descriptionLocalized)
                : project.description;

              return (
                <div
                  key={project.slug}
                  className="flex flex-col rounded-3xl border border-white/10 bg-[#0D1117] overflow-hidden hover:border-emerald-500/40 transition-all group"
                >
                  <Link href={`/projects/${project.slug}`} className="h-52 relative bg-[#12161F] overflow-hidden block">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute top-4 right-4 rounded-full bg-black/80 border border-white/15 px-3 py-1 text-[11px] font-bold text-emerald-400 uppercase">
                      {categoryText}
                    </span>
                  </Link>

                  <div className="p-6 flex flex-col flex-grow justify-between space-y-5">
                    <div className="space-y-2.5">
                      <Link href={`/projects/${project.slug}`}>
                        <h2 className="text-2xl font-black text-white group-hover:text-emerald-400 transition-colors">
                          {project.name}
                        </h2>
                      </Link>
                      <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
                        {descText}
                      </p>
                      {project.techStack && project.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-neutral-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-black text-emerald-400 hover:text-emerald-300"
                      >
                        <span>{ui.official}</span>
                        <MdArrowForward className={isRtl ? 'rotate-180' : ''} />
                      </Link>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/projects/${project.slug}/features`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-neutral-300 hover:text-white"
                        >
                          <FaBookOpen className="text-emerald-400" />
                          <span>{ui.manual}</span>
                        </Link>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-neutral-300 hover:text-emerald-400"
                          >
                            <FaExternalLinkAlt />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Taedj Dev. {ui.rights}
      </footer>
    </div>
  );
}
