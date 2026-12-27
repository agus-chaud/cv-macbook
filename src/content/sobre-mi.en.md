---
tagline: Data Engineer and Data Scientist.
hook: Applied AI lecturer and thesis advisor at ITBA. I've played basketball since I was 6.
---

## About me

I build the pipelines that get reliable data to the right place, on time, so teams can understand what happened, why, what could happen next, and what to change. I also build dashboards and ML models on top of that data.

## Experience

- **Lecturer in Applied AI for Business, ITBA** · March 2025 – present. I teach 48 students to use AI to work more efficiently: skills, context engineering, MCPs, testing, persistent memory and when automating is not worth it. I built a private tutor with the course theory so they can consult it whenever they want.
- **Final Project Advisor, ITBA** · August 2026 – present. I guide the team through their business case (Vera AI) and do the first review of its 5 deliverables.
- **Data Scientist, IQ4B** · January 2025 – May 2026. I designed dashboards and reports with clients in Power BI and Qlik Sense, with scheduled refreshes to keep the data up to date. I built a demand forecasting model for a retailer.

## Projects

- **NYC Taxi lakehouse** ([github.com/agus-chaud/student-lakehouse](https://github.com/agus-chaud/student-lakehouse)). 35.6M trips from 2024 processed month by month with Airflow: rerunning a load never duplicates data. dbt validates them with 21 tests, and one week of trips goes through Kafka and Flink SQL. I migrated the cleaning step from pandas to Polars: 25% less time and 30% less memory. Python · SQL · Airflow · dbt · Polars · PostgreSQL · DuckDB · MinIO (S3-compatible) · Kafka · Flink SQL · Docker.
- **Digital advertising on Databricks.** A daily pipeline that takes 165,000 impressions from raw data to 8 tables that answer business questions, and stops if any of its 12 quality checks fails. It showed that 92% of spend was in campaigns with no sales. Databricks · PySpark · SQL · Delta Lake · Lakeflow Jobs.
- **Bayesian Marketing Mix Model.** How many sign-ups does each marketing channel bring, and where is money best invested? A Bayesian model answers that, compared against an experiment and closed with a budget optimization. The data is prepared in SQL with DuckDB and dbt, with 31 quality tests.
- **Sales lead scoring.** A model that ranks leads by purchase probability (AUC of 0.91 on 2,722 unseen leads) and a LangGraph agent that leaves the salesperson a note with the suggested action. It passed all 56 cases of its evaluation.
- **Credit scoring engine.** Estimates the expected loss of each loan by combining a default classifier with two regressions (exposure and severity). It has a REST API, a dashboard and an online deployment.

You can find them in more detail in the [**Proyectos**](#abrir-proyectos) app on this desktop.

## Skills

- **Data engineering:** SQL, Airflow, dbt, PySpark, Databricks (Delta Lake, Medallion, Lakeflow Jobs), Kafka, Flink SQL, Polars, idempotent and incremental loads.
- **Databases and storage:** PostgreSQL, DuckDB, Delta Lake, lakehouse architecture.
- **Machine learning and statistics:** classification, regression, scoring, calibration, inference, A/B testing, Bayesian modeling (PyMC).
- **Python:** pandas, Polars, NumPy, scikit-learn, pytest.
- **Production and cloud:** Docker, FastAPI, AWS.
- **BI:** Power BI, Qlik Sense.
- **Applied AI:** LLMs, MCP and agents.

## Education

- **Bachelor's in Analytics (Data Science)**, ITBA · 2021 – 2026.
- **Data Engineering with Databricks**, UTN.BA · December 2026.
- **AWS AI Practitioner**, AWS Academy · September 2026.
- **Public speaking and communication**, Franco Pisso · June 2026.

## References

- «He is very up to date with technology, and connects it to business impact.» Max Davidson, Lead Data Scientist at Chevron.

## Details

- Native Spanish speaker. English: Cambridge First Certificate (2021).
- Email: [aguschaud@gmail.com](mailto:aguschaud@gmail.com)
- You can also reach me on [LinkedIn](https://www.linkedin.com/in/agus-chaud-8394521b5/).
