---
time: 2026-12-21T04:30:00-05:00
title: "Northvale Foods nightly ETL: pipeline, warehouse and tests"
project: Northvale Foods ETL
status: started
ref: projects/northvale-foods-etl
link: /projects/northvale-foods-etl/
tags: [Retail, ETL, SQL Server, Azure SQL, Data quality]
---
A nightly ETL pipeline for a fictional 12-store supermarket chain: CSV files from the tills, stock system and back door are fingerprinted, staged in SQL Server, checked by 14 data quality rules, loaded into a star schema by T-SQL stored procedures and reconciled to the cent. Scored against the generator's hidden answer key, it caught every planted problem. Next: load it into Azure SQL Database and build the Power BI report.
