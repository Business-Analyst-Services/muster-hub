# Penetration testing — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Penetration test plan | 4 | Target hostnames used example.com while the rest of Project Atlas uses example.co | Corrected UAT hostnames to atlas-uat.example.co | 5 |
| Web application test results | 4 | Same hostname mismatch; findings count did not show the 5 informational items listed in the final report | Hostnames corrected; Findings KPI now "14 (+5 info)" to reconcile with report (1/3/6/4 + 5 info) | 5 |
| Vulnerability findings with CVE references | 3 | Recommendations section was a single generic bullet; no owners or dates for the two open High CVEs | Expanded recommendations with owners, dates tied to E8 ML2 patch window, CI KEV gate and nginx upgrade | 5 |
| Penetration test report | 5 | None; severity counts, fixes and go-live gate consistent with test results | None | 5 |
| Remediation issues | 3 | Fixes for ATL-PT-02 and ATL-PT-04 assigned to the testers (L. Brown, D. Ortiz), breaking tester independence needed for retest | Reassigned #512 to @m-chen and #514 to @j-patel; testers remain retest authority | 5 |

## Cross-deliverable consistency

All five outputs reference engagement PT-2026-07 and the same finding IDs (ATL-PT-01..06), severities and CVSS scores. The timeline runs in order: CVE triage (11 Dec 2026), test window (19–30 Jan 2027), report (4 Feb), remediation (5 Feb), retest gate (6 Mar) and go-live (23 Mar). Hostnames now match the Project Atlas example.co domain used by the other agents, and the people who fix findings are now separate from the people who test them.

Verdict: Approved with notes — the go-live gate depends on #511–#514 being retested by D. Ortiz by 6 Mar 2027.
