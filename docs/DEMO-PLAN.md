# Master Demo Specification (DEMO-PLAN.md)

> Capability demo. Not a production NCEM system. Not past performance.

## Purpose
This workspace demonstrates technical depth, security rigor, accessibility compliance, and domain understanding for the North Carolina Emergency Management (NCEM) Hazard Mitigation Plan Tool RFI.

## Core Principles
1. **Exact Target Stack:** `.NET 10` (`net10.0`), `EF Core 10`, `React 18`, `Bootstrap 5.3.x`, `SQL Server 2022`, `Microsoft Entra ID`, and `Windows Server 2022 + IIS` deployment support.
2. **Real Public Data & County Coverage:** All 100 North Carolina counties (`FIPS 37001-37199`), FEMA NRI-aligned hazard profiles, and 986 real OpenFEMA disaster declarations.
3. **Verifiable Quality:** Every demo includes automated tests (`xUnit`, `Vitest`, `node --test`), reproducible benchmark metrics (`01-hazard-mitigation-plan-tool/BENCHMARK-FINDINGS.md`), and zero unpinned high/critical package advisories.
4. **Standards Alignment:** Built for **Section 508**, the **North Carolina Digital Accessibility and Usability Standard**, **WCAG 2.1 AA**, and **Acunetix / OWASP ZAP** zero Critical/High findings readiness.
5. **Mandatory Disclaimer:** Every UI view, README, and exported Word plan carries `Capability demo. Not a production NCEM system. Not past performance.`
