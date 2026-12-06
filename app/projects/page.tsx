import React from 'react';
import { getProjects } from '@/lib/github';
import ProjectsHubClient from '@/components/Projects/ProjectsHubClient';
import type { EcosystemCardSummary } from '@/types/ecosystem';

export const metadata = {
  title: 'Taedj Dev - Projects Hub',
  description: 'Explore the ecosystem of projects by Taedj Dev.',
};

export const dynamic = 'force-dynamic';

export default async function ProjectsHub() {
  const projectsData = (await getProjects()) as EcosystemCardSummary[];
  return <ProjectsHubClient projects={projectsData} />;
}
