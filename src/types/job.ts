// Tipos da resposta da API pública da Remotive.
// Documentação: https://remotive.com/api-documentation
// Endpoint: GET https://remotive.com/api/remote-jobs?category=software-dev

export interface Job {
  id: number;
  url: string;
  title: string;
  company_name: string;
  company_logo: string;
  category: string;
  tags: string[];
  job_type: string; // ex.: "full_time", "contract"
  publication_date: string; // ISO 8601
  candidate_required_location: string;
  salary: string; // pode vir vazio
  description: string; // HTML
}

export interface JobsResponse {
  'job-count': number;
  jobs: Job[];
}
