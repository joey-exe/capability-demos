# North Carolina Emergency Management Capability Demos

> **Capability demo. Not a production NCEM system. Not past performance.**

A four-part engineering capability suite demonstrating end-to-end readiness to rebuild and modernize the North Carolina Emergency Management (NCEM) Hazard Mitigation Plan Tool on **.NET 10**, **EF Core 10**, **React 18**, **Bootstrap 5.3.x**, **SQL Server 2022**, and **Microsoft Entra ID**.

## Repository Structure

| Demo / Folder | Focus | Key Capabilities |
|---|---|---|
| [01-hazard-mitigation-plan-tool/](01-hazard-mitigation-plan-tool/README.md) | **Flagship Application** | 100-county NC FEMA NRI map & accessible table, County Hazard Mitigation Plans (`Draft` / `Under Review` / `Approved`, adoption & expiration dates, Word `.docx` export), disaster history (986 OpenFEMA rows), mitigation project tracker, append-only audit log, CSV/PDF/Word exports, Entra ID RBAC (`Viewer` / `Analyst` / `Admin`), Windows Server 2022 + IIS & SQL Server 2022 support |
| [02-legacy-data-migration/](02-legacy-data-migration/README.md) | **Legacy Data Migration** | Idempotent ETL pipeline transforming messy legacy county plan and mitigation action extracts into normalized `HazardMitigationPlanTool` records with quarantine & validation reports |
| [03-security-accessibility-pipeline/](03-security-accessibility-pipeline/README.md) | **Security & Accessibility CI** | OWASP ZAP config, automated `axe-core` WCAG 2.1 AA / Section 508 checks, dependency scanning, and Acunetix zero Critical/High readiness documentation |
| [04-offline-plan-assistant/](04-offline-plan-assistant/README.md) | **Offline Plan Assistant** | Air-gapped, deterministic local plan-section drafting and FEMA DMA 2000 gap-analysis helper grounded in sample NC county plans with zero outbound network calls |
| [docs/](docs/DEMO-PLAN.md) | **Architecture & RFI Mapping** | Master demo spec, RFI requirements map, Monday 3-minute walkthrough script, and draft Section 508 / NC Digital Accessibility VPAT |

## Quick Start

- **Run Flagship Demo 1 Locally:** See [01-hazard-mitigation-plan-tool/README.md](01-hazard-mitigation-plan-tool/README.md).
- **Run Demo 1 Full Container Stack (SQL Server 2022 + .NET 10 + React 18):**
  ```bash
  cp .env.example .env
  docker compose up --build
  ```
- **Run Legacy Migration (Demo 2), Security/A11y Checks (Demo 3), or Offline Assistant (Demo 4):** See each demo's `README.md` or run the CI workflows in `.github/workflows/`.

---

*Capability demo. Not a production NCEM system. Not past performance.*
