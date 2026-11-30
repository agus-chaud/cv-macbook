---
tagline: Data Engineer y Data Scientist.
hook: Docente de IA aplicada y tutor de tesis en ITBA. Juego al básquet desde los 6 años.
---

## Sobre mí

Construyo los pipelines que llevan datos confiables al lugar correcto y a tiempo, para que los equipos puedan entender qué pasó, por qué, qué podría pasar y qué cambiar. Sobre esos datos también armo dashboards y modelos de Machine Learning.

## Experiencia

- **Docente en IA Aplicada a Negocios, ITBA** · marzo 2025 – actualidad. Les enseño a 48 alumnos a usar IA para ser más eficientes: skills, context engineering, MCPs, testing, memoria persistente y cuándo no conviene automatizar. Armé un profesor particular con el contenido teórico para que lo consulten cuando quieran.
- **Tutor en Proyecto Final, ITBA** · agosto 2026 – actualidad. Guío al grupo en su caso de negocio (Vera AI) y hago la primera corrección de los 5 entregables.
- **Data Scientist, IQ4B** · enero 2025 – mayo 2026. Diseñé con clientes dashboards y reportes en Power BI y Qlik Sense, con recargas periódicas para mantener los datos al día. Hice un modelo de predicción de demanda para un retailer.

## Proyectos

- **Motor de scoring crediticio.** Estima la pérdida esperada de cada préstamo combinando un clasificador de default con dos regresiones (exposición y severidad). Tiene API REST, dashboard y deploy online, y usa un LLM para explicar cada predicción con guardrails que bloquean métricas inventadas.
- **Marketing Mix Model bayesiano.** ¿Cuántas altas trae cada canal de marketing y dónde conviene invertir plata? Eso responde un Marketing Mix Modelling bayesiano, contrastado con un lift test y cerrado con una optimización de presupuesto. Los datos se preparan en SQL con DuckDB y dbt, con tests de calidad.
- **Student Lakehouse** ([github.com/agus-chaud/student-lakehouse](https://github.com/agus-chaud/student-lakehouse)). Un lakehouse orquestado con Airflow que procesa todo 2024 de taxis de Nueva York (~35,6 M de viajes) mes a mes, con cargas idempotentes. Lo migré de pandas a Polars y medí el resultado: 25 % más rápido y 30 % menos memoria. Python · SQL · Airflow · Polars · PostgreSQL · Docker · Machine Learning.
- **Medallion architecture en Databricks, con datos de publicidad digital.** Pipeline Bronze → Silver → Gold sobre ~160.000 impresiones sintéticas de AdTech: ingesta incremental con COPY INTO, limpieza idempotente con MERGE y 8 tablas Gold que responden preguntas de negocio (ROAS, CPA, embudo). El 95% de las campañas no tiene conversiones y concentra el 92,5% del gasto.
- **Scoring de leads comerciales.** Modelo de regresión logística para que marketing y ventas prioricen presupuesto y tiempo, expuesto por MCP y con un agente LangGraph que contacta a los leads. Tiene guardrails, evals y 79 tests.

Los tenés con más detalle en la app [**Proyectos**](#abrir-proyectos) de este escritorio.

## Habilidades

- **Data Engineering:** SQL, Airflow, dbt, PySpark, Databricks (Delta Lake, Medallion, COPY INTO, MERGE), Polars, cargas idempotentes e incrementales.
- **Bases de datos y almacenamiento:** PostgreSQL, DuckDB, Delta Lake, arquitectura lakehouse.
- **Machine Learning y estadística:** clasificación, regresión, scoring, calibración, inferencia, A/B testing, modelado bayesiano (PyMC).
- **Python:** pandas, Polars, NumPy, scikit-learn, pytest.
- **Producción y cloud:** Docker, FastAPI, AWS.
- **BI:** Power BI, Qlik Sense.
- **IA aplicada:** LLMs, MCP y agentes.

## Formación

- **Licenciatura en Analítica (Data Science)**, ITBA · 2021 – 2026.
- **Data Engineering con Databricks**, UTN.BA · en curso.
- **AWS AI Practitioner**, AWS Academy · septiembre 2026.
- **Oratoria y comunicación**, Franco Pisso · junio 2026.

## Referencias

- «Está muy actualizado tecnológicamente, y conecta con el impacto en el negocio.» Max Davidson, Lead Data Scientist en Chevron.
- «Destaco su autonomía: descubrió una ineficiencia, planteó y ejecutó la solución.» Carlos Calabrese, Gerente de Operaciones en IQ4B.

## Datos

- Español nativo. Inglés: Cambridge First Certificate (2021).
- Mail: [aguschaud@gmail.com](mailto:aguschaud@gmail.com)
- También podés escribirme por [LinkedIn](https://www.linkedin.com/in/agus-chaud-8394521b5/).
