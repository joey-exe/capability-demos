# Demo 2: Legacy Data Migration

> Capability demo. Not a production NCEM system. Not past performance.

Demonstrates an idempotent ETL and validation pipeline converting messy legacy hazard mitigation plan and project extracts into normalized records matching Demo 1's SQL Server 2022 schema (`CountyPlans` and `MitigationProjects`).

## Run Migration & Validation Report
```bash
npm run migrate
npm test
```
Outputs land in `reports/normalized-import.json` and `reports/validation-report.md`.
