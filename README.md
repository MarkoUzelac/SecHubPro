# NetSec Violations — Security & Privacy Research

Croatian-language public research portal for digital security, commercial spyware, mobile privacy and evidence literacy.

## Public scope
- Sourced research summaries and case studies.
- Pegasus, Predator, Candiru and AdFection coverage.
- Defensive mobile-security and forensics references.
- Croatian and EU primary legal sources.
- Evidence handling, metadata correlation and known limitations.
- SS Web Crawler is integrated into the separate Sentinel Shield Research portal; it is not a standalone commercial product.

## Not provided in this release
- No device scanning or malware-removal function.
- No automatic spyware detection.
- No paid forensic services, subscription plans, checkout, or newsletter registration.
- No contact form that claims to submit data.
- No claim of GDPR certification or blanket legal compliance.

## Build
Node.js 22+ recommended.

```bash
npm ci
npm run build
```

The Vite build outputs the static website to `dist/`. Cloudflare Pages project: `netsec-violations`. Production source branch is configured after preview verification. Preview candidate: `fix/netsec-violations-2026-12-01`.

## Security
- Content Security Policy and response headers are defined in `public/_headers`.
- `robots.txt` and `sitemap.xml` use the canonical host.
- The source metadata crawler uses an exact host allowlist, HTTPS-only targets, same-host redirects, robots.txt checks, a small response cap and no JavaScript execution.
- Never store or publish device identifiers, private logs, account data or credentials in the public research repository.

Cloudflare Pages build gate runs the available npm tests before the Vite production build.\n\n## Evidence standard
Every technical claim should include a primary source, publication date, evidence type and limitations. A public indicator or single metadata match is not proof of infection or attribution.
