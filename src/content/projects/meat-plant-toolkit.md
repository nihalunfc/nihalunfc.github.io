---
field: manufacturing
kind: bi
title: Meat Plant Floor Toolkit
summary: One browser page for a meat processing plant's floor data. Production yield and giveaway, waste, downtime, HACCP-style QA checks, QC measurements with control charts and Cpk, warehouse lots with FIFO and expiry, and floor calculators, with an append-ready Power BI export.
category: Business intelligence
status: Live
date: 2026-12-11
order: 2
featured: true
demo: /projects/meat-plant-toolkit/app/
repo: https://github.com/nihalunfc/nihalunfc.github.io/tree/main/public/projects/meat-plant-toolkit/app
tags: [Manufacturing, Food safety, Quality control, SPC, Power BI, Excel, JavaScript]
sectors: [Meat and food processing plants, Ready-to-eat and deli lines, Co-packers, Cold storage warehouses]
parts:
  - { name: "Production yield, giveaway and mass balance", done: true }
  - { name: "Waste and downtime logs with Pareto views", done: true }
  - { name: "QA check schedule, missed checks and corrective actions", done: true }
  - { name: "QC measurement entry, X-bar and R charts, Cpk", done: true }
  - { name: "Warehouse lots, FIFO pick list, holds and receiving temperatures", done: true }
  - { name: "Excel and CSV import, photos, backups, Power BI pack", done: true }
  - { name: "Power BI report built on the pack", done: false }
  - { name: "Reading printed paper forms from photos (OCR)", done: false }
stats:
  - { value: "9 tools", label: "in one page, from data entry to dashboard" }
  - { value: "17 sheets", label: "star-schema Power BI pack that appends without duplicates" }
  - { value: "0 uploads", label: "data and photos stay in the browser" }
limitations:
  - "Runs in one browser on one device. There's no shared login or live feed from the line; use backup files to merge devices."
  - "The checks, limits and specs in the sample are examples, not regulatory values. Set them from your plant's own HACCP plan. It is an analysis aid, not the official food safety record."
  - "Handwritten paper logs are stored as photos; the numbers are typed in."
  - "Writing straight to a file on disk works in Chrome and Edge on computers; other browsers save a backup file instead."
roadmap:
  - "Power BI report template on the pack (yield, giveaway cost, QA completion, Cpk)"
  - "Shift handover sheet that prints on one page"
  - "Optional OCR for printed check sheets"
---

## The problem

On a meat plant floor most of the numbers that decide cost and food safety are written on paper or sit in separate spreadsheets: how much meat went in and how many packs came out, how heavy the packs really ran, what was thrown away and why, how long the line stopped, whether every temperature and metal detector check was done on time, and what QC measured with a vernier or a scale. Nobody sees them together until something goes wrong.

## What I built

A single page that a lead hand, supervisor or QA technician can open on a phone or a computer, with no install and no sign-up:

- **Production.** Yield at label weight, giveaway over label in kilograms and dollars, and a mass balance that shows how much meat was lost to giveaway, waste and "not accounted for", by line and shift.
- **Waste and downtime.** Quick logs with reasons and photos, ranked so the biggest causes are fixed first, with availability by line.
- **QA checks.** A schedule of what is due each shift (temperatures, metal detector test pieces, pre-op sanitation, label and date codes, seals, swabs). The page works out the checks that were missed, flags readings out of limit and lists every failure that still has no corrective action.
- **QC measurements.** Type a sample of readings from a vernier, tape or scale and press Enter between them. The page draws X-bar and R control charts, a histogram against the spec limits, Cp and Cpk, and flags points outside the control limits or seven in a row on one side of the average.
- **Warehouse.** Finished lots with a FIFO pick list, best-before warnings, holds that QA can release, and receiving temperatures.
- **Calculators.** Giveaway cost per year, yield and mass balance, brine pump %, best-before date, pallet builder, pack weight sample check, unit converter and cooling check.
- **Data in and out.** Excel and CSV import with column matching, photos attached to entries, a backup file that also merges data from several phones, an optional file on disk kept up to date, and a **Power BI pack**: fact and dimension tables in one workbook, every fact row with a stable id, so packs saved to one folder can be appended with Power BI's Folder connector. Starter DAX measures come with it.

The page opens with three weeks of **sample data from a fictional plant**. Every number in it is made up, so the tool can be shown without using any company's data.

## How it's built

Plain HTML, CSS and JavaScript with Chart.js, SheetJS and PapaParse served from this site. Data lives in the browser's IndexedDB, photos are shrunk before they're stored, and nothing is sent to a server.
