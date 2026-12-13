import type { Job, JobsResponse } from '../types/job';

const API_URL = 'https://remotive.com/api/remote-jobs';

/**
 * Busca vagas remotas de desenvolvimento na API da Remotive.
 *
 * TODO (tarefa 1): implemente usando fetch + async/await.
 * - Monte a URL com URLSearchParams: category=software-dev e,
 *   se `search` vier preenchido, search=<termo>.
 * - Se a resposta não for ok (response.ok === false), lance um Error.
 * - Retorne apenas o array `jobs` da resposta tipada como JobsResponse.
 */
export async function fetchJobs(search?: string): Promise<Job[]> {
  void API_URL;
  void search;
  throw new Error('TODO: implementar fetchJobs (tarefa 1 do TASKS.md)');
}
