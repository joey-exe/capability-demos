# Demo 4: Offline Plan Assistant

> Capability demo. Not a production NCEM system. Not past performance.

Air-gapped, deterministic local plan-section drafting and FEMA DMA 2000 gap-check helper grounded in local NC county mitigation plan excerpts (`corpus/`) and Demo 1 county risk metrics (`data/seed/nc_seed_data.json`), with zero outbound network calls.

## Usage & Tests
```bash
npm run draft -- --fips 37183 --hazard "Riverine Flooding"
npm test
```
