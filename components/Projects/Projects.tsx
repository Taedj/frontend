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
      viewHub: 'View Hub',
      viewSolution: 'View Solution',
      manual: 'Manual',
    },
    fr: {
      discovering: "Chargement de l'écosystème...",
      subtitle:
        'Logiciels desktop, mobiles, web et scientifiques développés sous Taedj Dev.',
      viewHub: 'Voir le Hub',
      viewSolution: 'Voir la Solution',
      manual: 'Manuel',
    },
    ar: {
      discovering: 'جاري تحميل المنظومة...',
      subtitle:
        'برمجيات سطح مكتب وهاتف وويب وهندسة علمية مطورة ضمن منظومة تيدج ديف.',
      viewHub: 'عرض المركز',
      viewSolution: 'عرض الحل',
      manual: 'الدليل',
    },
  }[lang];

  if (loading) {
    return (
      <section
        id="Taedj-Dev-Projects"
        className="py-24 px-6 md:px-12 bg-[#0B0D11] overflow-hidden min-h-[400px] flex items-center justify-center"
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

  // Duplicate list for seamless infinite right-to-left scroll
  const displayData = [...projectsData, ...projectsData, ...projectsData, ...projectsData];

  return (
    <section
      id="Taedj-Dev-Projects"
      className="py-24 px-6 md:px-12 bg-[#0B0D11] overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-[1224px] mx-auto">
        <div className="mb-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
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
              className="group animate-attention flex items-center gap-4 px-8 py-4 rounded-full bg-[#161B22] border border-emerald-500/20 hover:border-emerald-500 shadow-xl transition-all duration-500"
            >
              <span className="font-bold text-white">{ui.viewHub}</span>
              <div className="w-10 h-10 rounded-full bg-emerald-400/10 flex items-center justify-center group-hover:translate-x-2 transition-transform">
                <MdArrowForward
                  className={`text-emerald-500 ${isRtl ? 'rotate-180' : ''}`}
                  size={24}
                />
              </div>
            </Link>
          </div>
        </div>

        {/* Continuous Right-to-Left Marquee */}
        <div className="relative w-screen left-1/2 -ml-[50vw]" dir="ltr">
          <div className="flex animate-scroll hover:pause gap-12 px-12">
            {displayData.map((project, index) => {
              const slugKey = project.slug.toLowerCase().replace(/[^a-z0-9_]/g, '');
              const localFallback = `/assets/projects/${slugKey}/card.png`;
              const imgPath = project.image || project.thumbnail || project.imageUrl || localFallback;
              const categoryText = project.categoryLocalized
                ? t(project.categoryLocalized)
                : project.category;
              const descText = project.descriptionLocalized
                ? t(project.descriptionLocalized)
                : project.description;
              const cardKey = `${project.slug}-${index}`;
              const isHovered = hoveredSlug === cardKey;

              return (
                <div
                  key={cardKey}
                  dir={isRtl ? 'rtl' : 'ltr'}
                  onMouseEnter={() => setHoveredSlug(cardKey)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className="flex-shrink-0 w-[350px] bg-[#161B22] rounded-3xl border border-white/5 overflow-hidden hover:border-emerald-500/40 transition-all duration-500 group shadow-2xl flex flex-col justify-between"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="h-48 bg-[#1a1f26] relative overflow-hidden border-b border-white/5 block"
                  >
                    {(() => {
                      const activeMedia = isHovered && project.videoPreview ? project.videoPreview : imgPath;
                      const isVid = /\.(mp4|webm|mov|m4v)(\?|$)/i.test(activeMedia);
                      return isVid ? (
                        <video
                          src={activeMedia}
                          poster={/\.(mp4|webm|mov|m4v)(\?|$)/i.test(imgPath) ? undefined : imgPath}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={activeMedia}
                          alt={project.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.opacity = '0.3';
                            (e.target as HTMLImageElement).style.filter = 'grayscale(1)';
                          }}
                        />
                      );
                    })()}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none z-20" />
                    <div className="absolute top-5 right-5 z-30">
                      <span className="text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded bg-black/80 border border-white/10 text-emerald-400">
                        {categoryText}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 bg-[#161B22] relative z-20 border-t border-white/5 flex flex-col flex-grow justify-between">
                    <div>
                      <Link href={`/projects/${project.slug}`}>
                        <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                          {project.name}
                        </h3>
                      </Link>
                      <p className="text-gray-400 text-lg leading-relaxed mb-6 line-clamp-3 h-[5.4rem]">
                        {descText}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="flex items-center text-sm font-black text-emerald-500 uppercase tracking-[0.15em] group-hover:pl-1 transition-all"
                      >
                        <span>{ui.viewSolution}</span>
                        <MdArrowForward className={`ml-2 text-xl ${isRtl ? 'rotate-180' : ''}`} />
                      </Link>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/projects/${project.slug}/features`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-neutral-300 hover:text-white"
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
        </div>
      </div>
    </section>
  );
};

export default Projects;
