'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import BackgroundText from '../BackgroundText/BackgroundText';
import { MdArrowForward } from 'react-icons/md';
import { FaBookOpen, FaExternalLinkAlt } from 'react-icons/fa';
import type { EcosystemCardSummary } from '@/types/ecosystem';
import { LanguageSwitcher, useEcosystemLocale } from './EcosystemLocaleProvider';
import './Projects.css';

const Projects = () => {
  const [projectsData, setProjectsData] = useState<EcosystemCardSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [platformFilter, setPlatformFilter] = useState<string>('All');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const { lang, isRtl, t } = useEcosystemLocale();

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjectsData(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch projects:', err);
        setLoading(false);
      });
  }, []);

  const ui = {
    en: {
      discovering: 'Discovering Ecosystem...',
      subtitle:
        'Production desktop, mobile, web, and engineering software built under Taedj Dev.',
      viewHub: 'View Full Hub',
      all: 'All',
      viewSolution: 'Official Page',
      manual: 'Manual',
    },
    fr: {
      discovering: "Chargement de l'écosystème...",
      subtitle:
        'Logiciels desktop, mobiles, web et scientifiques développés sous Taedj Dev.',
      viewHub: 'Voir le Hub Complet',
      all: 'Tous',
      viewSolution: 'Page Officielle',
      manual: 'Manuel',
    },
    ar: {
      discovering: 'جاري تحميل المنظومة...',
      subtitle:
        'برمجيات سطح مكتب وهاتف وويب وهندسة علمية مطورة ضمن منظومة تيدج ديف.',
      viewHub: 'عرض المركز الكامل',
      all: 'الكل',
      viewSolution: 'الصفحة الرسمية',
      manual: 'الدليل',
    },
  }[lang];

  if (loading) {
    return (
      <section
        id="Taedj-Dev-Projects"
        className="py-24 px-6 md:px-12 bg-[#0B0D11] min-h-[320px] flex items-center justify-center"
      >
        <div className="animate-pulse text-emerald-500 font-bold text-lg">
          {ui.discovering}
        </div>
      </section>
    );
  }

  if (!projectsData || projectsData.length === 0) {
    return null;
  }

  const allPlatforms = Array.from(
    new Set(projectsData.flatMap((p) => p.platforms || []))
  );

  const filteredProjects =
    platformFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => (p.platforms || []).includes(platformFilter));

  return (
    <section
      id="Taedj-Dev-Projects"
      className="py-24 px-6 md:px-12 bg-[#0B0D11] overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-[1224px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-3">
            <BackgroundText backgroundText="ECOSYSTEM" innerText="Taedj Dev Projects" />
            <p className="text-gray-400 max-w-2xl text-xl leading-relaxed relative z-10">
              {ui.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 relative z-10">
            <LanguageSwitcher compact />
            <Link
              href="/projects"
              className="group flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#161B22] border border-emerald-500/25 hover:border-emerald-500 shadow-xl transition-all"
            >
              <span className="font-bold text-white text-sm md:text-base">{ui.viewHub}</span>
              <div className="w-8 h-8 rounded-full bg-emerald-400/10 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <MdArrowForward
                  className={`text-emerald-500 ${isRtl ? 'rotate-180' : ''}`}
                  size={20}
                />
              </div>
            </Link>
          </div>
        </div>

        {/* Platform Filter Pills */}
        {allPlatforms.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {['All', ...allPlatforms].map((plat) => {
              const active = platformFilter === plat;
              return (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setPlatformFilter(plat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-emerald-500 text-black border-emerald-500'
                      : 'bg-[#161B22] text-neutral-300 border-white/10 hover:border-emerald-500/40'
                  }`}
                >
                  {plat === 'All' ? ui.all : plat}
                </button>
              );
            })}
          </div>
        )}

        {/* Responsive Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const slugKey = project.slug.toLowerCase().replace(/[^a-z0-9_]/g, '');
            const localFallback = `/assets/projects/${slugKey}/card.png`;
            const imgPath = project.image || project.thumbnail || project.imageUrl || localFallback;
            const categoryText = project.categoryLocalized
              ? t(project.categoryLocalized)
              : project.category;
            const descText = project.descriptionLocalized
              ? t(project.descriptionLocalized)
              : project.description;
            const isHovered = hoveredSlug === project.slug;

            return (
              <div
                key={project.slug}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className="flex flex-col bg-[#161B22] rounded-3xl border border-white/10 overflow-hidden hover:border-emerald-500/50 transition-all duration-300 group shadow-2xl"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="h-52 bg-[#0D1117] relative overflow-hidden border-b border-white/10 block"
                >
                  {isHovered && project.videoPreview ? (
                    <video
                      src={project.videoPreview}
                      poster={imgPath}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={imgPath}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.opacity = '0.25';
                      }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full bg-black/80 border border-white/15 text-emerald-400">
                      {categoryText}
                    </span>
                  </div>

                  {project.platforms && project.platforms.length > 0 && (
                    <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-1.5">
                      {project.platforms.slice(0, 3).map((plat) => (
                        <span
                          key={plat}
                          className="rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-neutral-200 border border-white/10"
                        >
                          {plat}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>

                <div className="p-6 flex flex-col flex-grow justify-between space-y-5">
                  <div className="space-y-2.5">
                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="text-2xl font-extrabold text-white group-hover:text-emerald-400 transition-colors">
                        {project.name}
                      </h3>
                    </Link>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed line-clamp-3">
                      {descText}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-black text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span>{ui.viewSolution}</span>
                      <MdArrowForward className={isRtl ? 'rotate-180' : ''} />
                    </Link>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/projects/${project.slug}/features`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-neutral-300 hover:text-white hover:border-white/25 transition-colors"
                      >
                        <FaBookOpen className="text-emerald-400" />
                        <span>{ui.manual}</span>
                      </Link>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} live`}
                          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-xs text-neutral-300 hover:text-emerald-400 transition-colors"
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
      </div>
    </section>
  );
};

export default Projects;
