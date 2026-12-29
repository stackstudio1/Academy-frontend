import {
  initialProgrammes,
  initialWorkshops,
  initialLearningPaths,
  initialSampleProjects,
  initialResourceArticles,
} from '../data/seedData';
import type {
  Programme,
  WorkshopFormat,
  LearningPath,
  SampleProject,
  ResourceArticle,
} from '../types';

async function tryFetchApi<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const json = await res.json();
    if (json && 'data' in json) return json.data as T;
    return null;
  } catch {
    return null;
  }
}

export async function fetchProgrammes(): Promise<Programme[]> {
  return (await tryFetchApi<Programme[]>('/api/programmes')) ?? initialProgrammes.filter((p) => p.published);
}

export async function fetchProgrammeBySlug(slug: string): Promise<Programme | null> {
  const api = await tryFetchApi<Programme>(`/api/programmes/${slug}`);
  if (api) return api;
  return initialProgrammes.find((p) => p.slug === slug && p.published) ?? null;
}

export async function fetchWorkshops(): Promise<WorkshopFormat[]> {
  return (await tryFetchApi<WorkshopFormat[]>('/api/workshops')) ?? initialWorkshops.filter((w) => w.published);
}

export async function fetchWorkshopBySlug(slug: string): Promise<WorkshopFormat | null> {
  const api = await tryFetchApi<WorkshopFormat>(`/api/workshops/${slug}`);
  if (api) return api;
  return initialWorkshops.find((w) => w.slug === slug && w.published) ?? null;
}

export async function fetchResources(): Promise<ResourceArticle[]> {
  return (await tryFetchApi<ResourceArticle[]>('/api/resources')) ?? initialResourceArticles.filter((r) => r.published);
}

export async function fetchResourceBySlug(slug: string): Promise<ResourceArticle | null> {
  const api = await tryFetchApi<ResourceArticle>(`/api/resources/${slug}`);
  if (api) return api;
  return initialResourceArticles.find((r) => r.slug === slug && r.published) ?? null;
}

export async function fetchProjects(): Promise<SampleProject[]> {
  return (await tryFetchApi<SampleProject[]>('/api/projects')) ?? initialSampleProjects;
}

export async function fetchLearningPaths(): Promise<LearningPath[]> {
  return (await tryFetchApi<LearningPath[]>('/api/learning-paths')) ?? initialLearningPaths;
}
