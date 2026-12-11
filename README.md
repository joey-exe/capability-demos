# Capability Demos: NCEM Risk Management Tool Rewrite

> **Capability demo. Not a production NCEM system. Not past performance.**

Mycelium Research Lab built these working demonstrations to support Regency Consulting Group's response to North Carolina Emergency Management's Risk Management Tool Rewrite (RFI 19-RFI-2477608782-RMT). Each one shows a core capability the rewrite calls for, built on the same technology stack and with public data only.

- **[Hazard Risk Explorer](01-hazard-mitigation-plan-tool/README.md):** A modern version of the risk tool's core workflow. It maps North Carolina county hazard risk using FEMA National Risk Index scores and OpenFEMA disaster history, with a .NET 10 API, a React 18 front end, SQL Server 2022, and Entra ID sign-in.
- **[Legacy Data Migration](02-legacy-data-migration/README.md):** Moves risk and project records from a legacy structure into SQL Server 2022 and produces a validation report proving every record arrived intact, so no mitigation history is lost during the rewrite.
- **[Security and Accessibility Pipeline](03-security-accessibility-pipeline/README.md):** Runs OWASP ZAP security scans and axe WCAG accessibility checks automatically on every build, giving NCEM ongoing proof the application meets state security and accessibility standards.
- **[Offline Mitigation Assistant](04-offline-plan-assistant/README.md):** A local AI assistant that reads county hazard mitigation plans and answers questions with no internet connection. Sensitive planning documents never leave state infrastructure, and it runs on energy efficient hardware.

These are independent capability demonstrations. They are not affiliated with or endorsed by NCEM, and they don't use NCEM systems or data.

Mycelium Research Lab, Hampton, GA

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

These are independent capability demonstrations. They are not affiliated with or endorsed by NCEM, and they don't use NCEM systems or data.

*Capability demo. Not a production NCEM system. Not past performance.*
