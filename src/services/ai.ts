import type { Job } from '../types/job';

/**
 * Integração com IA (tarefas 9–11 do TASKS.md).
 *
 * Use a API do Gemini (tem camada gratuita) ou outra de LLM à sua escolha.
 * Documentação: https://ai.google.dev/gemini-api/docs
 *
 * REGRA DE OURO: a chave de API NUNCA vai no código nem no GitHub.
 * - Local: crie um arquivo `.env.local` (já está no .gitignore) com
 *   VITE_GEMINI_API_KEY=sua_chave
 * - Produção: chave em front-end fica visível para qualquer visitante.
 *   O jeito certo é uma função serverless (ex.: pasta `api/` na Vercel)
 *   que guarda a chave no servidor e o front chama essa função.
 *   Faça primeiro do jeito simples para aprender, depois migre — e
 *   conte essa evolução no README, recrutador adora.
 */

export interface JobMatch {
  score: number; // 0 a 100
  strengths: string[];
  gaps: string[];
}

/**
 * TODO (tarefa 9): resumir a descrição de uma vaga em até 5 tópicos curtos,
 * em português: o que a pessoa vai fazer, stack principal e requisitos.
 * Dica de prompt: peça a resposta em tópicos, sem inventar informação que
 * não esteja na descrição.
 */
export async function summarizeJob(job: Job): Promise<string> {
  void job;
  throw new Error('TODO: implementar summarizeJob (tarefa 9 do TASKS.md)');
}

/**
 * TODO (tarefa 10): comparar a vaga com o perfil de skills do usuário e
 * retornar nota de compatibilidade, pontos fortes e lacunas.
 * Dica: peça a resposta em JSON puro (sem markdown) e faça o parse com
 * try/catch — modelo de linguagem às vezes foge do formato, trate isso.
 */
export async function matchJob(job: Job, mySkills: string[]): Promise<JobMatch> {
  void job;
  void mySkills;
  throw new Error('TODO: implementar matchJob (tarefa 10 do TASKS.md)');
}
