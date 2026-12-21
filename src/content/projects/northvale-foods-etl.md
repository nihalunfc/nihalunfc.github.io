---
field: retail
kind: pipelines
title: Northvale Foods nightly ETL
summary: A tested nightly ETL pipeline for a fictional 12-store Ontario supermarket chain. Store files land as CSVs; Python and T-SQL stage them, check data quality, load a star schema in SQL Server or Azure SQL Database, and reconcile every day back to the files, ready for a Power BI report on sales, shrink and price accuracy.
category: Business intelligence
status: Ongoing
date: 2026-12-21
updated: 2026-12-21
order: 1
featured: true
repo: /projects/northvale-foods-etl/northvale-etl.zip
tags: [Retail, ETL, SQL Server, Azure SQL, T-SQL, Python, Star schema, Data quality, Power BI]
sectors: [Supermarkets and grocery chains, Pharmacies and convenience chains, Any multi-store retailer]
parts:
  - { name: "Sample data generator with planted problems and answer key", done: true }
  - { name: "Staging, data quality rules and run log", done: true }
  - { name: "Star schema in T-SQL (SCD2 items, columnstore facts)", done: true }
  - { name: "Daily reconciliation and end-to-end tests", done: true }
  - { name: "Two-year load on SQL Server 2022", done: true }
  - { name: "Load into Azure SQL Database (free offer)", done: false }
  - { name: "Nightly schedule", done: false }
  - { name: "Power BI report", done: false }
  - { name: "Smart-cart and self-checkout event logs (phase 2)", done: false }
stats:
  - { value: "9.9 million", label: "rows loaded for two years of 12 stores" }
  - { value: "100%", label: "of planted data problems caught, no false alarms" }
  - { value: "0", label: "failed reconciliation checks across 730 nightly runs" }
links:
  - { label: "Download the code (zip)", href: "/projects/northvale-foods-etl/northvale-etl.zip" }
limitations:
  - "Northvale Foods is fictional and every number comes from a generator. That is deliberate: the data can be public and every planted problem is known, so the data quality checks can be scored."
  - "The pipeline runs as a scheduled Python job on one computer. Moving it to Azure Data Factory or Dagster is a wrapper around the same steps, not done yet."
  - "Self-checkout and smart-cart event logs land and are fingerprinted every night but are not modelled yet."
  - "The Power BI report is the next part; the warehouse and its reporting views are ready for it."
roadmap:
  - "Load the two years into Azure SQL Database on the free offer and schedule the nightly run"
  - "Power BI report: sales vs last year, shrink, price integrity, smart-cart pilot, data quality and pipeline health"
  - "Phase 2: model self-checkout and smart-cart logs for transaction-level shrink signals (never scores on people)"
  - "dbt models and tests on the same warehouse"
---

## The problem

Grocery margins are thin, so two things quietly eat profit: **shrink** (stock that is thrown away, stolen or never delivered) and **pricing errors** (the till charging something other than the shelf tag, which in Canada also triggers refunds under the Scanning Code of Practice). The numbers that show both are spread across nightly files from different systems: the tills, the stock system, the back door, the service desk and the pricing team. Each of those files has its own problems.

## What the pipeline does

Every night the stores' systems drop CSV files into a landing folder. One command, `python -m northvale_etl run`, loads every day that has not been loaded yet:

1. **Fingerprint** each file (SHA-256, size, rows) so a re-run of unchanged files is skipped.
2. **Check the columns** against what is expected. A renamed or extra column stops that day before anything loads.
3. **Stage** the files in SQL Server as raw text, so a bad value can never crash the load.
4. **Check data quality** with 14 rules: barcodes that fail the GS1 check digit, duplicate item set-ups, two prices for one item and date, flyer deals that reached the tills late, missing store snapshots, files sent twice, timestamps in the wrong format, short deliveries.
5. **Load the star schema** with T-SQL stored procedures, one transaction per day: delete the date, insert it again. Re-running any day is always safe.
6. **Reconcile** the warehouse with the files: rows, sales to the cent, receipt totals against their lines. A failed check fails the run.

The warehouse has five dimensions (the item dimension keeps history, SCD type 2) and seven facts: receipt lines, receipts, stock on hand, cycle counts, write-offs, deliveries and price-code refunds. Each sale line carries the price the shelf showed that day, so every over- and undercharge is measured. A reporting layer of views defines shrink, price errors and like-for-like last year once, for Power BI.

## Results from the full two-year load

Two years of nightly files (2024-11-01 to 2026-10-31) loaded one day at a time into SQL Server 2022:

- **730 of 730 nights loaded**, about 9.9 million rows, 6 seconds a night on average.
- **0 failed reconciliation checks** out of 6,570: warehouse sales equal the till files to the cent.
- **1.2% of sales lines** would have landed on "Unknown item" without the barcode repair.
- **Price errors measured**: customers overcharged about $48,200 over two years (a third of it from flyer deals that reached the tills late) and undercharged about $8,100.
- **Shrink at cost**: $600k written off, $397k missing at stock counts, $148k short-delivered, about 2.4% of sales.

The first full run also stopped, correctly, on Christmas Day: the stores were closed and sent no sales files. The date table now marks the days the chain is closed, and a test covers both cases.

All amounts come from the fictional chain's generated data.

## How I know the checks work

The sample data comes from a generator that plants known problems and writes a hidden answer key. A `score` command compares what the pipeline found with that key, rule by rule. On the full two years it catches all 280 planted problems of nine kinds with no false alarms. It also found problems the key does not list: one store's tills write dates as day/month/year, and one duplicate item set-up copied a blank category from its original.

## Built with

Python (pandas, SQLAlchemy, pyodbc), T-SQL on SQL Server 2022 and Azure SQL Database, pytest with a SQL Server container in GitHub Actions, and Power BI Desktop for the report.
