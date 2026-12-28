/**
 * La tarjeta de bienvenida (S-14): quién eres, qué sabes hacer y dónde se ve. En español para los navegadores en
 * español y en inglés para el resto. Los títulos usan los términos de los avisos de
 * trabajo y la frase de abajo da la prueba. Cada punto abre un proyecto de src/content/projects, y los dos idiomas llevan los mismos.
 */
import type { CvLang } from '../lib/cv';

export interface WelcomeText {
  greeting: string;
  pitch: string;
  /** Título de la lista. */
  heading: string;
  items: { project: string; title: string; result: string }[];
  cv: string;
  contact: string;
  /** Aviso bajo los botones; null si no hace falta. */
  note: string | null;
}

export const WELCOME: Record<CvLang, WelcomeText> = {
  es: {
    greeting: 'Hola, soy Agus, Data Engineer',
    pitch: 'Construyo pipelines que llevan datos confiables a tiempo, y modelos que ayudan a decidir con ellos.',
    heading: 'Qué puedo hacer por tu empresa',
    items: [
      {
        project: 'student-lakehouse',
        title: 'Pipelines de datos con Airflow y dbt',
        result: '35,6 M de viajes procesados sin duplicados.',
      },
      {
        project: 'medallion-publicidad-databricks',
        title: 'Calidad de datos en Databricks',
        result: '12 controles frenan el proceso antes de que un error llegue al reporte.',
      },
      {
        project: 'lead-scoring',
        title: 'Lead scoring con machine learning',
        result: 'Un modelo dice a quién contactar primero y explica por qué.',
      },
      {
        project: 'ecommerce-dlt',
        title: 'ETL incremental con PySpark y Delta Lake',
        result: 'Procesa solo lo nuevo y aparta los registros con errores.',
      },
      {
        project: 'pipeline-mercado',
        title: 'Integración de datos desde APIs',
        result: 'Con reintentos y una fuente de respaldo: 98 de 100 ejecuciones terminaron bien.',
      },
      {
        project: 'people-analytics',
        title: 'People analytics',
        result: 'En 694 empleados, el mayor problema era la rotación y no las jubilaciones.',
      },
      {
        project: 'ab-testing-marketing',
        title: 'A/B testing',
        result: 'Un experimento con 588.000 usuarios: los anuncios convierten un 43 % más.',
      },
      {
        project: 'scoring-crediticio',
        title: 'Modelos de riesgo crediticio',
        result: 'Estiman cuánto se puede perder con cada préstamo.',
      },
      {
        project: 'marketing-mix-modelling',
        title: 'Optimización del presupuesto de marketing',
        result: '227 altas más por semana con el mismo presupuesto, en un caso simulado.',
      },
    ],
    cv: 'Ver mi CV',
    contact: 'Contactarme',
    note: null,
  },
  en: {
    greeting: "Hi, I'm Agus, a Data Engineer",
    pitch: 'I build pipelines that deliver reliable data on time, and models that help people decide with it.',
    heading: 'What I can do for your company',
    items: [
      {
        project: 'student-lakehouse',
        title: 'Data pipelines with Airflow and dbt',
        result: '35.6M trips processed with no duplicates.',
      },
      {
        project: 'medallion-publicidad-databricks',
        title: 'Data quality on Databricks',
        result: '12 checks stop the process before an error reaches the report.',
      },
      {
        project: 'lead-scoring',
        title: 'Lead scoring with machine learning',
        result: 'A model says who to contact first and explains why.',
      },
      {
        project: 'ecommerce-dlt',
        title: 'Incremental ETL with PySpark and Delta Lake',
        result: 'Processes only new data and sets faulty records aside.',
      },
      {
        project: 'pipeline-mercado',
        title: 'Data integration from APIs',
        result: 'With retries and a backup source: 98 of 100 runs finished successfully.',
      },
      {
        project: 'people-analytics',
        title: 'People analytics',
        result: 'Across 694 employees, the biggest problem was turnover, not retirements.',
      },
      {
        project: 'ab-testing-marketing',
        title: 'A/B testing',
        result: 'An experiment with 588,000 users: ads convert 43% more.',
      },
      {
        project: 'scoring-crediticio',
        title: 'Credit risk models',
        result: 'They estimate how much could be lost on each loan.',
      },
      {
        project: 'marketing-mix-modelling',
        title: 'Marketing budget optimization',
        result: '227 more sign-ups per week on the same budget, in a simulated case.',
      },
    ],
    cv: 'View my résumé',
    contact: 'Contact me',
    note: 'Project details are in Spanish.',
  },
};
