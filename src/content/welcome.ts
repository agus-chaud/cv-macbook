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
      {
        project: 'ecommerce-dlt',
        problem: 'Pedidos con errores que nadie ve',
        result: 'Los erróneos se apartan para revisarlos y no ensucian las ventas.',
      },
      {
        project: 'pipeline-mercado',
        problem: 'Fuentes de datos que fallan',
        result: 'Reintentos y una fuente de respaldo: 98 de 100 ejecuciones terminaron bien.',
      },
      {
        project: 'governance-databricks',
        problem: 'Datos sensibles a la vista de todos',
        result: 'Cada equipo ve solo lo que necesita, y los datos personales quedan protegidos.',
      },
      {
        project: 'marketing-mix-modelling',
        problem: 'No saber en qué canal invertir',
        result: '227 altas más por semana con el mismo presupuesto, en un caso simulado.',
      },
      {
        project: 'ab-testing-marketing',
        problem: 'No saber si los anuncios funcionan',
        result: 'Un experimento con 588.000 usuarios: los anuncios convierten un 43 % más.',
      },
      {
        project: 'scoring-crediticio',
        problem: 'No saber cuánto riesgo tiene un préstamo',
        result: 'Un motor estima cuánto se puede perder con cada uno.',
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
      {
        project: 'ecommerce-dlt',
        problem: 'Faulty orders that nobody notices',
        result: 'They are set aside for review and never distort sales figures.',
      },
      {
        project: 'pipeline-mercado',
        problem: 'Data sources that fail',
        result: 'Retries and a backup source: 98 of 100 runs finished successfully.',
      },
      {
        project: 'governance-databricks',
        problem: 'Sensitive data that everyone can see',
        result: 'Each team sees only what it needs, and personal data stays protected.',
      },
      {
        project: 'marketing-mix-modelling',
        problem: 'Not knowing which channel to invest in',
        result: '227 more sign-ups per week on the same budget, in a simulated case.',
      },
      {
        project: 'ab-testing-marketing',
        problem: 'Not knowing whether ads work',
        result: 'An experiment with 588,000 users: ads convert 43% more.',
      },
      {
        project: 'scoring-crediticio',
        problem: 'Not knowing how risky a loan is',
        result: 'An engine estimates how much could be lost on each one.',
      },
    ],
    cv: 'View my résumé',
    contact: 'Contact me',
    note: 'Project details are in Spanish.',
  },
};
