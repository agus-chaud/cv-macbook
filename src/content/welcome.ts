/**
 * La tarjeta de bienvenida (S-14): quién eres, qué sabes hacer y dónde se ve. En español para los navegadores en
 * español y en inglés para el resto. Los títulos usan los términos de los avisos de
 * trabajo. Cada punto abre un proyecto de src/content/projects, y los dos idiomas llevan los mismos.
 */
import type { CvLang } from '../lib/cv';

export interface WelcomeText {
  greeting: string;
  pitch: string;
  /** Título de la lista. */
  heading: string;
  items: { project: string; title: string }[];
  cv: string;
  contact: string;
  /** Aviso bajo los botones; null si no hace falta. */
  note: string | null;
}

export const WELCOME: Record<CvLang, WelcomeText> = {
  es: {
    greeting: 'Hola, soy Agus, Data Engineer & Data\u00a0Scientist',
    pitch: 'Construyo pipelines que llevan datos confiables a tiempo, y modelos que ayudan a decidir con ellos.',
    heading: 'Qué puedo hacer por tu empresa',
    items: [
      {
        project: 'student-lakehouse',
        title: 'Pipelines de datos con Airflow y dbt',
      },
      {
        project: 'medallion-publicidad-databricks',
        title: 'Calidad de datos en Databricks',
      },
      {
        project: 'lead-scoring',
        title: 'Lead scoring con machine learning',
      },
      {
        project: 'ecommerce-dlt',
        title: 'ETL incremental con PySpark y Delta Lake',
      },
      {
        project: 'pipeline-mercado',
        title: 'Integración de datos desde APIs',
      },
      {
        project: 'people-analytics',
        title: 'People analytics',
      },
      {
        project: 'ab-testing-marketing',
        title: 'A/B testing',
      },
      {
        project: 'scoring-crediticio',
        title: 'Modelos de riesgo crediticio',
      },
      {
        project: 'marketing-mix-modelling',
        title: 'Optimización del presupuesto de marketing',
      },
    ],
    cv: 'Ver mi CV',
    contact: 'Contactarme',
    note: null,
  },
  en: {
    greeting: "Hi, I'm Agus, a Data Engineer & Data\u00a0Scientist",
    pitch: 'I build pipelines that deliver reliable data on time, and models that help people decide with it.',
    heading: 'What I can do for your company',
    items: [
      {
        project: 'student-lakehouse',
        title: 'Data pipelines with Airflow and dbt',
      },
      {
        project: 'medallion-publicidad-databricks',
        title: 'Data quality on Databricks',
      },
      {
        project: 'lead-scoring',
        title: 'Lead scoring with machine learning',
      },
      {
        project: 'ecommerce-dlt',
        title: 'Incremental ETL with PySpark and Delta Lake',
      },
      {
        project: 'pipeline-mercado',
        title: 'Data integration from APIs',
      },
      {
        project: 'people-analytics',
        title: 'People analytics',
      },
      {
        project: 'ab-testing-marketing',
        title: 'A/B testing',
      },
      {
        project: 'scoring-crediticio',
        title: 'Credit risk models',
      },
      {
        project: 'marketing-mix-modelling',
        title: 'Marketing budget optimization',
      },
    ],
    cv: 'View my résumé',
    contact: 'Contact me',
    note: 'Project details are in Spanish.',
  },
};
