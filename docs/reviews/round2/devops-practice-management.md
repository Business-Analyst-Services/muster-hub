# Review: devops-practice-management

## DevOps maturity assessment and practice roadmap

- Before score: 4/5
- Issues: No headings; DORA band labels inconsistent; measurement window not stated.
- Changes: Added DORA baseline (with window), capability maturity and roadmap headings; clarified CFR band.
- After score: 5/5

## Reference CI/CD pipeline templates

- Before score: 3/5
- Issues: CodeQL analyze without init would fail and is not a dependency or secret scan; nyc coverage check did not match Jest coverage output; owner differed from practice lead; no concurrency control or security-events permission.
- Changes: Split into gitleaks secret scan, npm audit, CodeQL init+analyze; Jest coverageThreshold gate; added concurrency and security-events permission; aligned owner to M. Chen.
- After score: 5/5

Verdict: Approved
