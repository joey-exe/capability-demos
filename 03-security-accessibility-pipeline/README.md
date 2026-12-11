# Demo 3: Security & Accessibility Pipeline

> Capability demo. Not a production NCEM system. Not past performance.

Automated security scanning, OWASP ZAP baseline configuration, Acunetix zero Critical/High readiness controls, and Section 508 / NC Digital Accessibility and Usability Standard / WCAG 2.1 AA checks for Demo 1.

## Run Locally
```bash
npm run audit:static
npm test
```
To run the OWASP ZAP container baseline scan against running local Demo 1 servers:
```powershell
.\zap\run-zap.ps1
```
