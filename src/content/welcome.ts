/**
 * La tarjeta de bienvenida (S-14): quién eres, qué problemas resuelves y dónde se ve. En español para los navegadores en
 * español y en inglés para el resto. Cada problema abre un proyecto de src/content/projects, y los dos idiomas llevan los mismos.
 */
import type { CvLang } from '../lib/cv';

export interface WelcomeText {
  greeting: string;
  pitch: string;
  /** Título de la lista de problemas. */
  question: string;
  problems: { project: string; problem: string; result: string }[];
  cv: string;
  contact: string;
  /** Aviso bajo los botones; null si no hace falta. */
  note: string | null;
}

export const WELCOME: Record<CvLang, WelcomeText> = {
  es: {
    greeting: 'Hola, soy Agus, Data Engineer',
    pitch: 'Construyo pipelines que llevan datos confiables a tiempo, y modelos que ayudan a decidir con ellos.',
    question: 'Problemas que puedo resolver en tu empresa',
    problems: [
      {
        project: 'student-lakehouse',
        problem: 'Datos dispersos que hay que ordenar',
        result: '35,6 M de viajes listos para consultar, sin duplicados.',
      },
      {
        project: 'medallion-publicidad-databricks',
        problem: 'Reportes con números que fallan',
        result: '12 controles frenan el proceso antes de que el error llegue al reporte.',
      },
      {
        project: 'lead-scoring',
        problem: 'No saber a qué cliente llamar primero',
        result: 'Un modelo los ordena por probabilidad de compra y explica por qué.',
      },
    ],
    cv: 'Ver mi CV',
    contact: 'Contactarme',
    note: null,
  },
  en: {
    greeting: "Hi, I'm Agus, a Data Engineer",
    pitch: 'I build pipelines that deliver reliable data on time, and models that help people decide with it.',
    question: 'Problems I can solve in your company',
    problems: [
      {
        project: 'student-lakehouse',
        problem: 'Scattered data that needs order',
        result: '35.6M trips ready to query, with no duplicates.',
      },
      {
        project: 'medallion-publicidad-databricks',
        problem: 'Reports with numbers that are wrong',
        result: '12 checks stop the process before an error reaches the report.',
      },
      {
        project: 'lead-scoring',
        problem: 'Not knowing which customer to call first',
        result: 'A model ranks them by purchase probability and explains why.',
      },
    ],
    cv: 'View my résumé',
    contact: 'Contact me',
    note: 'Project details are in Spanish.',
  },
};
