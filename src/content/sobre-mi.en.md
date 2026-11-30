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

- **Credit scoring engine.** Estimates the expected loss of each loan by combining a default classifier with two regressions (exposure and severity). It has a REST API, a dashboard and an online deployment, and uses an LLM to explain each prediction, with guardrails that block made-up metrics.
- **Bayesian Marketing Mix Model.** How many sign-ups does each marketing channel bring, and where is money best invested? A Bayesian Marketing Mix Model answers that, validated with a lift test and closed with a budget optimization. The data is prepared in SQL with DuckDB and dbt, with quality tests.
- **Student Lakehouse** ([github.com/agus-chaud/student-lakehouse](https://github.com/agus-chaud/student-lakehouse)). A lakehouse orchestrated with Airflow that processes all of 2024 New York taxi data (~35.6M trips) month by month, with idempotent loads. I migrated it from pandas to Polars and measured the result: 25% faster and 30% less memory. Python · SQL · Airflow · Polars · PostgreSQL · Docker · Machine Learning.
- **Medallion architecture on Databricks, with digital advertising data.** A Bronze → Silver → Gold pipeline over ~160,000 synthetic AdTech impressions: incremental ingestion with COPY INTO, idempotent cleaning with MERGE and 8 Gold tables that answer business questions (ROAS, CPA, funnel). 95% of campaigns have no conversions and account for 92.5% of spend.
- **Sales lead scoring.** A logistic regression model that helps marketing and sales prioritize budget and time, exposed through MCP, with a LangGraph agent that contacts the leads. It has guardrails, evals and 79 tests.

You can find them in more detail in the [**Proyectos**](#abrir-proyectos) app on this desktop.

## Skills

- **Data engineering:** SQL, Airflow, dbt, PySpark, Databricks (Delta Lake, Medallion, COPY INTO, MERGE), Polars, idempotent and incremental loads.
- **Databases and storage:** PostgreSQL, DuckDB, Delta Lake, lakehouse architecture.
- **Machine learning and statistics:** classification, regression, scoring, calibration, inference, A/B testing, Bayesian modeling (PyMC).
- **Python:** pandas, Polars, NumPy, scikit-learn, pytest.
- **Production and cloud:** Docker, FastAPI, AWS.
- **BI:** Power BI, Qlik Sense.
- **Applied AI:** LLMs, MCP and agents.

## Education

- **Bachelor's in Analytics (Data Science)**, ITBA · 2021 – 2026.
- **Data Engineering with Databricks**, UTN.BA · in progress.
- **AWS AI Practitioner**, AWS Academy · September 2026.
- **Public speaking and communication**, Franco Pisso · June 2026.

## References

- «He is very up to date with technology, and connects it to business impact.» Max Davidson, Lead Data Scientist at Chevron.
- «I highlight his autonomy: he found an inefficiency, proposed a solution and carried it out.» Carlos Calabrese, Operations Manager at IQ4B.

## Details

- Native Spanish speaker. English: Cambridge First Certificate (2021).
- Email: [aguschaud@gmail.com](mailto:aguschaud@gmail.com)
- You can also reach me on [LinkedIn](https://www.linkedin.com/in/agus-chaud-8394521b5/).
