# Gap analysis — 75 agents

Each role was checked against SFIA 9 and the deliverables a practitioner is normally accountable for.

## What changed

- **SFIA 9 skills corrected for all 75 agents.** They had been assigned per role family (22 shared sets). Each agent now has 3–6 role-specific skills checked against the official SFIA 9 skills list: 121 distinct skills across 74 distinct sets. Invalid codes removed: AVSY (AV roles), SORT (product and service ownership), BUAN (now BUSA).
- **80 core (Must) deliverables added** with full sample content; they appear on the site, in the deck and in the workbook.
- **77 Should deliverables recommended** below, not yet added.

## Must deliverables added

| Agent | Deliverable | Type | System | SFIA | Why |
|---|---|---|---|---|---|
| accessibility | Manual assistive-technology test report | Test | Playwright | USEV | Automated scans catch roughly a third of WCAG failures; screen-reader and keyboard testing is core to the role. |
| agile-change-agents | Agile maturity assessment and coaching plan | Doc | Confluence | METL | Agile coaches are expected to baseline team/organisation agile maturity and plan coaching interventions. |
| agile-product-management | Product vision and roadmap | Doc | Jira + Confluence | PROD | Hiring managers expect the PM to own a product vision and Now/Next/Later roadmap that sprint goals ladder up to. |
| application-development | Unit and integration test suite | Test | GitHub | TEST | Developers are expected to ship automated unit/integration tests with features, not only browser E2E tests. |
| application-platform-management | Problem records and known error log | Record | ServiceNow | PBMG | Recurring application incidents need root-cause analysis and known-error tracking, central to application support. |
| application-support | Application support runbook | Doc | Jira + Confluence | ASUP | Operational runbooks for routine tasks and recovery are a standard support deliverable. |
| application-support | Problem record and root-cause analysis | Record | ServiceNow | PBMG | Recurring incidents must be traced to root cause and tracked as problems. |
| architecture-practice-management | Architecture decision and dispensation register | Record | Confluence | GOVN | An ARB practice is accountable for recording decisions, waivers and conditions against standards. |
| av-installation-engineer | As-built documentation and handover pack | Doc | Microsoft 365 | HSIN | Installation is not complete until as-built drawings, settings and handover sign-off are given to support. |
| av-support-engineer | AV asset and room inventory register | Record | ServiceNow | ASMG | AV support engineers maintain the equipment/room register (serials, firmware, warranty) used for support and lifecycle planning. |
| av-support-engineer | Preventive maintenance and room check log | Record | ServiceNow | HSIN | Routine meeting-room/AV checks and firmware updates are a core advertised duty that prevents incidents. |
| av-systems-designer | AV signal flow and cable schedule | Diagram | AutoCAD / Visio | HWDE | Signal flow schematics and cable schedules are core AV design deliverables expected by installers. |
| bid-management | Bid plan and compliance matrix | Doc | Microsoft 365 | BIDM | Tracks every tender requirement to a response owner, schedule and evidence. |
| bid-management | Bid/no-bid qualification assessment | Doc | Salesforce | BIDM | Formal go/no-go decision is the first gated deliverable of any bid. |
| business-analysis | Business case / options analysis | Doc | Confluence | FEAS | BAs routinely produce problem statements, options and cost-benefit analysis before requirements. |
| change-management | Change management strategy and plan | Doc | Microsoft 365 | CIPM | The overarching change approach, roadmap and activities is the first deliverable any change manager is accountable for. |
| change-management | Stakeholder analysis and engagement map | Diagram | Miro | RLMT | Stakeholder/impacted-group mapping underpins the comms and training plans and is expected in every engagement. |
| chief-data-officer | Data governance policy and standards framework | Doc | Confluence | DATM | CDOs own the enterprise data policy, ownership/stewardship model and standards. |
| chief-information-officer | IT budget and investment plan | Dataset | Microsoft 365 | FMIT | CIOs own the annual IT opex/capex budget and investment cases beyond cloud spend. |
| chief-information-security-officer | Enterprise cyber risk register and risk appetite statement | Record | Vanta | BURM | CISOs own top cyber risks, treatment and appetite reporting to the board/risk committee. |
| chief-information-security-officer | Information security strategy and roadmap | Doc | Microsoft 365 | ITSP | A CISO is accountable for the multi-year security strategy and investment roadmap. |
| chief-technology-officer | Technology roadmap | Doc | Jira + Confluence | STPL | A CTO is expected to translate strategy into a multi-year sequenced roadmap of platform and architecture change. |
| computational-science | Model verification and validation report | Doc | Jupyter | SCMO | Scientific models must be verified against analytical cases and validated against observed data, including uncertainty/sensitivity analysis. |
| data-architecture | Target-state data architecture and roadmap | Diagram | Lucid | STPL | Data architects are hired to define the enterprise/domain target data landscape and transition. |
| data-engineering | Data quality tests | Test | dbt | DENG | Automated freshness, uniqueness and validity tests are a standard expectation for every production pipeline. |
| data-governance | Data classification and sensitivity register | Record | Atlan | PEDP | Classifying data (PII, sensitive, security classification) is a core governance accountability tied to privacy and records obligations. |
| data-operations | Data quality rules and test suite | Test | dbt / Great Expectations | DATM | Automated validation beyond freshness is a core data operations control. |
| data-science | Model evaluation and experiment report | Test | Jupyter | MLNG | Validation metrics, baselines and A/B results justify model release. |
| delivery-management | Risks, issues and dependencies log | Record | Jira | BURM | Delivery managers are expected to actively manage cross-team risks and dependencies. |
| devops-automation-engineer | Deployment runbook and rollback procedure | Doc | GitHub | RELM | Hiring managers expect documented release, rollback and recovery steps alongside automated pipelines. |
| devops-practice-management | DevOps maturity assessment and practice roadmap | Doc | Jira + Confluence | OCDV | Practice leads are expected to baseline capability across teams and set a roadmap for improving it. |
| digital-marketing | SEO and paid search plan | Doc | Google Ads / Google Search Console | DIGM | Search and paid channel management is a core expectation in digital marketing roles. |
| enterprise-architecture | Architecture principles and decision register | Record | Jira + Confluence | GOVN | EA runs architecture review boards and records decisions against agreed principles. |
| graphic-design-and-visual-communication | Brand and visual style guidelines | Doc | Figma | BRMG | Graphic designers are expected to create and maintain brand/visual identity guidelines. |
| incident-management | Problem record and known error | Record | ServiceNow | PBMG | Post-incident root causes must be tracked as problems/known errors to drive permanent fixes. |
| infrastructure-engineers | Infrastructure design document | Doc | Jira + Confluence | IFDN | Engineers are expected to document network, compute, security and resilience design before building. |
| infrastructure-engineers | Operational runbooks | Doc | Jira + Confluence | ITOP | Runbooks for patching, backup/restore, scaling and failover are standard handover deliverables to operations. |
| infrastructure-operations | Patch and maintenance schedule | Record | ServiceNow | SYSP | Routine patching and maintenance windows are a core infrastructure operations accountability. |
| infrastructure-platform-management | Disaster recovery and continuity plan | Doc | Jira + Confluence | COPL | Platform managers are accountable for tested recovery plans and RTO/RPO. |
| interaction-design | Interaction specification and developer handoff | Doc | Figma | HCEV | Interaction designers document states, behaviours and edge cases for engineers. |
| it-service-designer | Service level targets and SLA/OLA draft | Doc | ServiceNow | SLMO | Defining service levels and supporting OLAs is a core part of designing a service. |
| learning-development-l-d | Learning evaluation report (Kirkpatrick) | Dashboard | LMS | ETMG | L&D is expected to measure reaction, learning, behaviour and results to prove programme effectiveness. |
| machine-learning-engineering | Model evaluation report | Doc | MLflow / Jupyter | MLNG | Offline evaluation against metrics and baselines is required before promotion. |
| network-architecture | Network security and segmentation design | Design | Lucid | SCTY | Firewall zones, segmentation and access policies are a core network architecture output. |
| organisation-design | Target operating model | Doc | Microsoft 365 | ORDI | Org designers define how capabilities, processes and governance fit together, not just the structure chart. |
| organisation-design | Transition and implementation plan (people impact / role mapping) | Doc | Microsoft 365 | CIPM | Implementation planning, role mapping and consultation are expected deliverables of ORDI. |
| penetration-testing | Rules of engagement and testing authorisation | Doc | Microsoft 365 | PENT | Signed scope and authorisation is legally required before any testing begins. |
| performance-analysis | Performance measurement framework and baseline | Doc | Jira + Confluence | MEAS | Analysts are expected to define the logic model, targets and baseline before reporting against KPIs. |
| platform-engineer | CI/CD pipeline templates | Code | GitHub Actions | DEPL | Platform engineers own the paved-road build and deployment pipelines used by product teams. |
| product-management | Prioritised product backlog | Backlog | Jira + Confluence | REQM | Ordered, refined backlog is the day-to-day product management artefact. |
| product-management | Product vision and strategy | Doc | Jira + Confluence | PROD | Product managers own the vision, target customers and outcome goals behind the roadmap. |
| project-delivery | Budget and cost tracker | Dataset | Microsoft 365 | PRMG | Financial tracking against baseline is a standard PM accountability. |
| project-delivery | Project initiation document / charter | Doc | Confluence | PRMG | Every PM is expected to produce scope, objectives, governance and success criteria up front. |
| project-delivery-practice-management | Project assurance health check | Record | Jira + Confluence | QUAS | PMO/practice leads run stage-gate and health-check reviews to assure delivery against the method. |
| resource-management | Demand and capacity forecast | Dataset | Microsoft 365 | WFPL | Resource managers forecast pipeline demand against supply to flag shortfalls and drive recruitment/contractor decisions. |
| resource-management | Utilisation and bench report | Dashboard | Workday | RESC | Utilisation, bench and roll-off reporting is a standard KPI resource managers are measured on. |
| sales-and-sales-support | Sales forecast | Dashboard | Salesforce | SALE | Forecasting committed and pipeline revenue is a standard sales accountability. |
| security-architecture | Security controls mapping and patterns | Doc | Jira + Confluence | INAS | Mapping designs to control frameworks (ISM/ISO 27001/NIST) is expected of security architects. |
| security-leadership-strategy-and-management | Cyber risk register and treatment plan | Record | Vanta | BURM | Security leaders own cyber risk identification, treatment and reporting. |
| security-operations | Detection rules and use cases | Code | Splunk | SCAD | SOC analysts are expected to build and tune detections, not just triage alerts. |
| security-risk-management-audit-and-compliance | Internal audit plan and audit report | Doc | Microsoft 365 | AUDT | Audit roles plan the audit programme and issue formal audit reports with opinions, not only findings tickets. |
| security-risk-management-audit-and-compliance | Statement of Applicability / controls register | Record | Vanta | INAS | ISO 27001 compliance requires an SoA mapping controls to applicability, implementation status and owners. |
| service-experience-design | User research plan and synthesis | Doc | Miro | URCH | Service design is grounded in research; personas and insights are standard outputs. |
| service-introduction | Draft SLA / service level targets | Doc | ServiceNow | SLMO | New services must enter operations with agreed service levels. |
| service-management-architecture | CMDB and service data model | Diagram | ServiceNow | CFMG | An ITSM architect is expected to define the CMDB class model and service mapping that underpin processes. |
| service-operations | Problem record and post-incident review | Record | ServiceNow | PBMG | Root-cause analysis and known-error records after major incidents are a core service operations duty. |
| service-operations | Service level performance report | Dashboard | ServiceNow | SLMO | Operations teams report SLA/SLO attainment and availability to service owners each period. |
| service-ownership | Service level agreement and catalogue entry | Doc | ServiceNow | SLMO | Service owners define and agree the service levels and catalogue description. |
| site-reliability-engineer-sre | Runbooks and automated remediation | Doc | GitHub | ITOP | Alerts must link to actionable runbooks; reducing toil is core SRE work. |
| solution-architecture | Integration and interface specification | Design | Jira + Confluence | DESN | Solution architects define system interfaces, data flows and integration patterns for delivery teams. |
| teaching | Assessment tasks and marking rubrics | Doc | LMS (Canvas / Moodle) | LEDA | Designing and marking assessment is a core teaching accountability. |
| technical-architecture | Architecture decision records | Record | GitHub | ARCH | Recording technology decisions and trade-offs is a baseline expectation. |
| technical-writing | Procedures and runbooks / knowledge base articles | Doc | Confluence | KNOW | Admin/operational procedures and KB articles are a standard technical writing deliverable. |
| technology-procurement | Evaluation and recommendation report | Doc | Microsoft 365 | SORC | A formal value-for-money recommendation to the delegate is required to award a contract. |
| technology-procurement | RFx / approach-to-market documents | Doc | Microsoft 365 | SORC | Procurement roles draft the RFQ/RFT including requirements, evaluation criteria and conditions of contract. |
| testing-practice-management | Quality metrics dashboard | Dashboard | Jira + Confluence | QUAS | Practice leads report defect leakage, automation rate and escape trends. |
| testing-practice-management | Test strategy | Doc | Jira + Confluence | QUMG | Organisation-level test strategy defines levels, risk approach and entry/exit criteria. |
| user-experience | User research synthesis and personas | Doc | Miro | UNAN | UX designers are expected to turn research into personas/needs that drive design. |
| user-research | Usability test report | Doc | Jira + Confluence | USEV | Evaluative usability testing with task success findings is a core researcher deliverable distinct from discovery insights. |
| vulnerability-analysis | Vulnerability management metrics and SLA report | Dashboard | GitHub | VUAS | Analysts report open vulnerabilities by severity, age and remediation SLA compliance to management. |

## Should deliverables (recommended, not yet added)

| Agent | Deliverable | Type | System | SFIA | Why |
|---|---|---|---|---|---|
| accessibility | Accessibility Conformance Report (VPAT/EN 301 549) | Doc | Jira + Confluence | ACIN | Buyers and government procurement routinely require a VPAT-based conformance report. |
| agile-change-agents | Ways-of-working improvement backlog | Backlog | Jira | OCEN | Tracks adoption impediments and practice changes beyond single-team retro actions. |
| agile-product-management | Release plan | Backlog | Jira + Confluence | DEMG | Agile PMs plan and communicate releases across sprints, which the sprint-goal output does not cover. |
| application-development | Release notes | Doc | Jira + Confluence | SINT | Each build/release normally carries notes describing changes, fixes and known issues for testers and support. |
| application-platform-management | Application support runbook | Doc | Confluence | ASUP | Support procedures and operational documentation are a standard accountability of the application support role. |
| architecture-practice-management | Architecture practice roadmap and capability plan | Doc | Confluence | OCDV | Practice leads own the architecture operating model, maturity uplift and skills plan. |
| av-installation-engineer | AV asset and configuration records | Record | ServiceNow | CFMG | Installed devices, firmware and IP settings must be recorded in the CMDB for support and lifecycle. |
| av-support-engineer | Event / VC support run sheet | Doc | Microsoft 365 | CSMG | Advertised roles commonly include set-up and live support for executive meetings and events, driven by a run sheet. |
| av-systems-designer | Commissioning and test plan | Test | Excel | SINT | AV designers define system verification and commissioning criteria for handover. |
| bid-management | Pricing and commercial model | Dataset | Microsoft 365 | SALE | Bids need an approved commercial model with risk and margin assumptions. |
| business-analysis | Current-state situation analysis (problem statement, root cause, gap analysis) | Doc | Confluence | BUSA | Situation analysis is the defining BUSA deliverable and precedes the BRD. |
| business-analysis-practice-management | BA deliverable quality review records | Record | Jira + Confluence | QUAS | Practice leads run peer/quality reviews of BA artefacts to enforce the standards they set. |
| business-analysis-practice-management | BA professional development plans | Doc | Microsoft 365 | PDSV | A practice lead is accountable for individual BA growth and career pathways, not just aggregate capability. |
| change-management | Adoption and benefits tracking report | Dashboard | Microsoft 365 | BENM | Post-go-live adoption measures and reinforcement show the change landed and benefits are being realised. |
| chief-data-officer | Data privacy and AI ethics risk register | Record | Excel / GRC tool | AIDE | Accountability for data compliance and responsible AI is a defining CDO responsibility. |
| chief-information-officer | Strategic supplier and sourcing review | Doc | Microsoft 365 | SUPP | Managing key vendor contracts and sourcing strategy is a core CIO accountability. |
| chief-information-security-officer | Information security policy framework | Doc | Microsoft 365 | SCTY | Approval and ownership of the ISMS policy set sits with the CISO. |
| chief-technology-officer | Emerging technology radar | Doc | Jira + Confluence | EMRG | Assessing and adopting/holding emerging technologies (e.g. AI) is a defining CTO responsibility. |
| chief-technology-officer | Technology investment budget | Dataset | Microsoft 365 | BUDF | CTOs own the engineering/technology budget and its allocation to the roadmap. |
| computational-science | Dataset and provenance record | Dataset | GitHub | RSCH | Reproducibility requires documented input data, versions, parameters and environment for each run. |
| content-design | Content audit and inventory | Dataset | Excel / Airtable | INCA | Content designers routinely audit existing content to identify gaps, duplication and quality issues. |
| content-design | Content model and information architecture | Diagram | Figma | HCEV | Structuring content types and navigation is a standard content design deliverable. |
| data-analytics | Metric definitions and data dictionary | Doc | Jira + Confluence | DATM | Agreed KPI definitions prevent conflicting numbers across dashboards. |
| data-architecture | Data modelling and integration standards | Doc | Confluence | DATM | Naming, modelling and integration standards are a core governance output of the role. |
| data-engineering | Data model and lineage documentation | Diagram | dbt | DTAN | Engineers are expected to publish models and lineage (dbt docs/catalogue) so consumers can trust and find data. |
| data-governance | Data governance council pack and decision log | Doc | Jira + Confluence | GOVN | Governance roles run the data council/forum and record decisions, issues and policy exceptions. |
| data-governance | Data lineage map | Diagram | Atlan | DATM | Lineage from source to report is expected to support impact analysis, quality issue tracing and compliance. |
| data-science | Bias and ethics impact assessment | Doc | GitHub | AIDE | Responsible-AI review of fairness and data use is increasingly mandatory. |
| delivery-management | Team health and improvement actions | Doc | Confluence | DEMG | Removing impediments and improving team practices is a core DM accountability (GDDaT/APSC). |
| devops-automation-engineer | Monitoring and alerting configuration | Code | Datadog | ITOP | DevOps engineers typically codify dashboards and alerts for what they deploy. |
| devops-practice-management | Reference CI/CD pipeline templates | Code | GitHub | METL | Practice management typically owns reusable golden-path pipeline templates that operationalise the standards. |
| digital-marketing | Audience personas and segmentation | Doc | HubSpot | MRCH | Campaigns depend on defined target segments from market research. |
| enterprise-architecture | Current-state (baseline) architecture | Diagram | Lucid | STPL | Gap analysis needs a baseline view to compare with the target state. |
| graphic-design-and-visual-communication | Iconography and illustration set | Design | Figma | GRDN | Icon and illustration systems are a standard graphic design deliverable distinct from UI screens. |
| incident-management | Incident response runbook | Doc | Jira + Confluence | USUP | Major incident managers maintain playbooks for triage, roles and escalation. |
| infrastructure-engineers | Monitoring and alerting configuration | Code | Datadog | ITOP | New infrastructure is expected to ship with monitors, dashboards and alerts defined as code. |
| infrastructure-operations | Backup and recovery test report | Test | Veeam / Excel | COPL | Evidence of tested restores is expected of infrastructure operations teams. |
| infrastructure-platform-management | Configuration (CMDB) baseline | Record | ServiceNow | CFMG | An accurate configuration inventory underpins change, incident and audit. |
| interaction-design | Design system interaction patterns | Design | Figma | HCEV | Defining reusable interaction patterns/components is core to the role. |
| it-service-designer | Service acceptance criteria | Record | ServiceNow | SEAC | Designers set the operational readiness criteria the service must meet to go live. |
| learning-development-l-d | Assessment instruments and competency checks | Test | LMS | LEDA | Quizzes, practical assessments and SFIA-aligned competency checks verify learning outcomes. |
| learning-development-l-d | Facilitator guide | Doc | Microsoft 365 | ETDL | Instructor-led programmes require a facilitator guide so delivery is consistent across trainers. |
| machine-learning-engineering | Model card | Doc | Confluence | AIDE | Documenting intended use, limitations and bias is expected for responsible AI release. |
| network-architecture | Network capacity and resilience plan | Doc | Jira + Confluence | CPMG | Bandwidth, redundancy and growth sizing is expected in network architecture. |
| performance-analysis | Insight and recommendations report | Doc | Microsoft 365 | DAAN | Performance analysts are hired to turn data into analysed findings and recommended actions, not just dashboards. |
| project-delivery | Stakeholder engagement and communications plan | Doc | Confluence | RLMT | Hiring managers expect PMs to plan stakeholder management. |
| project-delivery-practice-management | PM capability and development framework | Doc | Microsoft 365 | PDSV | Practice leads are accountable for building PM capability, career paths and training. |
| sales-and-sales-support | Account plan | Doc | Salesforce | RLMT | Key account plans structure stakeholder engagement and growth targets. |
| security-architecture | Identity and access architecture | Design | Lucid | IAMT | Authentication, authorisation and privileged access design is a core security architecture area. |
| security-leadership-strategy-and-management | Security improvement programme roadmap (e.g. Essential Eight / ISO 27001 uplift) | Backlog | Jira | ITSP | Turning strategy into a tracked uplift programme is a core management deliverable. |
| security-operations | Incident response playbooks | Doc | Jira + Confluence | USUP | Standard playbooks (phishing, malware, account compromise) are core SOC artefacts. |
| security-risk-management-audit-and-compliance | Third-party security risk assessment | Doc | Vanta | BURM | Supplier/vendor security assessments are a routine accountability in GRC roles. |
| service-desk | Service desk SLA performance report | Dashboard | ServiceNow / Jira Service Management | CSMG | First-contact resolution and SLA attainment reporting is expected of service desk teams. |
| service-experience-design | Service prototype and test findings | Design | Figma | USEV | Concepts are validated with users through prototyping before handover. |
| service-introduction | Early life support plan and exit report | Doc | Confluence | SEAC | ELS is the standard ITIL transition step before formal acceptance. |
| service-management-architecture | ITSM roadmap | Doc | Jira + Confluence | ITMG | Architects sequence process and tooling maturity improvements into a roadmap. |
| service-operations | Standard operating procedures / runbooks | Doc | Jira + Confluence | ITOP | Documented operational procedures enable consistent handling of routine events and on-call response. |
| service-ownership | Service cost and budget report | Record | Excel | BUDF | Service owners are accountable for service cost management. |
| site-reliability-engineer-sre | Capacity plan and load test results | Test | Grafana | CPMG | SREs forecast demand and validate headroom against SLOs. |
| software-engineering-practice-management | Architecture decision records guidance | Doc | GitHub | SWDN | Practices typically standardise ADRs and design review so design quality is governed consistently. |
| software-engineering-practice-management | Engineering career and competency framework | Doc | Jira + Confluence | PDSV | Practice leads own engineer levelling, growth paths and capability development. |
| solution-architecture | Architecture risks, assumptions and dependencies register | Record | Jira + Confluence | ARCH | Architects maintain RAID items that feed design governance/architecture review boards. |
| teaching | Learner progress and results record | Record | LMS (Canvas / Moodle) | TEAC | Teachers record and report learner attainment. |
| technical-architecture | Non-functional requirements and sizing | Doc | Jira + Confluence | IFDN | Performance, availability and scalability targets drive infrastructure design. |
| technical-writing | Documentation plan and information architecture | Doc | Confluence | INCA | Technical writers plan audiences, doc set and structure before authoring. |
| technology-finance | Capex/opex and depreciation schedule | Dataset | Xero | FMIT | Technology finance partners are expected to classify spend and track capitalisation. |
| technology-finance | Cost allocation and chargeback model | Dataset | Microsoft 365 | COMG | Allocating IT and cloud costs to business units is a standard tech finance deliverable. |
| technology-procurement | Supplier performance review | Record | ServiceNow | SUPP | Ongoing supplier/KPI reviews and vendor risk tracking follow award and are standard accountabilities. |
| testing | Performance and load test results | Test | k6 / JMeter | NFTS | Non-functional (performance) testing is commonly expected of test practitioners. |
| testing | Requirements traceability matrix | Record | Jira / Xray | TEST | Traceability from requirements to tests evidences coverage for sign-off. |
| testing-practice-management | Non-functional testing approach | Doc | Jira + Confluence | NFTS | Performance, security and accessibility testing standards sit with the test practice. |
| user-experience | Accessibility review (WCAG 2.2 AA) | Doc | Figma | ACIN | Accessibility is a standard UX acceptance gate in AU government and enterprise roles. |
| user-research | Current-state journey map | Diagram | Miro | UNAN | Researchers commonly produce as-is journey maps to communicate pain points to teams. |
| vulnerability-analysis | Infrastructure and cloud scan report | Doc | CVE/NVD | VUAS | Vulnerability analysis normally covers hosts, containers and cloud config, not just code and dependencies. |
| vulnerability-analysis | Risk acceptance / exception register | Record | GitHub | SCTY | Unremediated vulnerabilities need documented risk acceptances with owners and expiry dates. |
| workforce-planning | Capability gap action plan | Doc | Confluence | OCDV | Plans translate supply-demand gaps into build/buy/borrow actions. |
| workforce-planning | Workforce scenario model | Dataset | Excel | WFPL | Modelling demand scenarios (growth, automation, budget) is central to strategic workforce planning. |

## SFIA 9 skills by agent

| Agent | Skills |
|---|---|
| accessibility | ACIN Accessibility and inclusion; USEV User experience evaluation; HCEV User experience design; TEST Functional testing; INCA Content design and authoring |
| agile-change-agents | OCEN Organisational change enablement; METL Methods and tools; OFCL Organisational facilitation; DEMG Delivery management; CIPM Organisational change management |
| agile-product-management | PROD Product management; DEMG Delivery management; REQM Requirements definition and management; BENM Benefits management; URCH User research |
| application-development | PROG Programming/software development; SWDN Software design; TEST Functional testing; SINT Systems integration and build; ASUP Application support |
| application-platform-management | ASUP Application support; RELM Release management; CHMG Change control; PBMG Problem management; CFMG Configuration management |
| application-support | ASUP Application support; USUP Incident management; PBMG Problem management; CHMG Change control; KNOW Knowledge management |
| architecture-practice-management | STPL Enterprise and business architecture; ARCH Solution architecture; GOVN Governance; METL Methods and tools; OCDV Organisational capability development |
| av-installation-engineer | HSIN Systems installation and removal; NTAS Network support; CFMG Configuration management; USUP Incident management |
| av-support-engineer | USUP Incident management; HSIN Systems installation and removal; CSMG Customer service support; ASMG Asset management; NTAS Network support |
| av-systems-designer | DESN Systems design; HWDE Hardware design; SINT Systems integration and build; HSIN Systems installation and removal; TECH Specialist advice |
| bid-management | BIDM Bid/proposal management; SALE Selling; SSUP Sales support; INCA Content design and authoring; BURM Risk management |
| business-analysis | BUSA Business situation analysis; REQM Requirements definition and management; BPRE Business process improvement; BSMO Business modelling; RLMT Stakeholder relationship management; FEAS Feasibility assessment |
| business-analysis-practice-management | OCDV Organisational capability development; METL Methods and tools; PDSV Professional development; QUAS Quality assurance; REQM Requirements definition and management |
| change-management | CIPM Organisational change management; OCEN Organisational change enablement; RLMT Stakeholder relationship management; BENM Benefits management |
| chief-data-officer | ITSP Strategic planning; GOVN Governance; DATM Data management; IRMG Information management; PEDP Information and data compliance; AIDE Artificial intelligence (AI) and data ethics |
| chief-information-officer | ITSP Strategic planning; GOVN Governance; POMG Portfolio management; FMIT Financial management; BURM Risk management; SUPP Supplier management |
| chief-information-security-officer | ITSP Strategic planning; SCTY Information security; GOVN Governance; BURM Risk management; INAS Information assurance |
| chief-technology-officer | ITSP Strategic planning; STPL Enterprise and business architecture; EMRG Emerging technology monitoring; GOVN Governance; INOV Innovation management; BUDF Budgeting and forecasting |
| computational-science | SCMO Scientific modelling; NUAN Numerical analysis; HPCC High-performance computing; DATS Data science; RSCH Formal research |
| content-design | INCA Content design and authoring; ICPM Content publishing; UNAN User experience analysis; HCEV User experience design; ACIN Accessibility and inclusion |
| data-analytics | DAAN Data analytics; VISL Data visualisation; BINT Business intelligence; DATM Data management; DTAN Data modelling and design |
| data-architecture | DTAN Data modelling and design; STPL Enterprise and business architecture; DATM Data management; DBDS Database design; ARCH Solution architecture |
| data-engineering | DENG Data engineering; DTAN Data modelling and design; DBDS Database design; DATM Data management; PROG Programming/software development |
| data-governance | DATM Data management; PEDP Information and data compliance; IRMG Information management; GOVN Governance; QUMG Quality management |
| data-operations | DENG Data engineering; ITOP Infrastructure operations; USUP Incident management; DATM Data management; PBMG Problem management |
| data-science | DATS Data science; MLNG Machine learning; DAAN Data analytics; AIDE Artificial intelligence (AI) and data ethics; DENG Data engineering |
| delivery-management | DEMG Delivery management; PRMG Project management; RLMT Stakeholder relationship management; METL Methods and tools; BURM Risk management |
| devops-automation-engineer | DEPL Deployment; RELM Release management; SINT Systems integration and build; ITOP Infrastructure operations; SCAD Security operations |
| devops-practice-management | METL Methods and tools; SLEN Systems and software lifecycle engineering; DEPL Deployment; MEAS Measurement; OCDV Organisational capability development |
| digital-marketing | DIGM Digital marketing; MKCM Marketing campaign management; MRCH Market research; BRMG Brand management |
| enterprise-architecture | STPL Enterprise and business architecture; ARCH Solution architecture; ITSP Strategic planning; GOVN Governance; EMRG Emerging technology monitoring; DTAN Data modelling and design |
| graphic-design-and-visual-communication | GRDN Graphic design; BRMG Brand management; INCA Content design and authoring; ACIN Accessibility and inclusion |
| incident-management | USUP Incident management; PBMG Problem management; AVMT Availability management; RLMT Stakeholder relationship management; ITMG Technology service management |
| infrastructure-engineers | ITOP Infrastructure operations; IFDN Infrastructure design; CFMG Configuration management; SYSP System software administration; NTDS Network design |
| infrastructure-operations | ITOP Infrastructure operations; SYSP System software administration; USUP Incident management; CPMG Capacity management; AVMT Availability management; CFMG Configuration management |
| infrastructure-platform-management | ITMG Technology service management; ITOP Infrastructure operations; CPMG Capacity management; AVMT Availability management; CFMG Configuration management; COPL Continuity management |
| interaction-design | HCEV User experience design; UNAN User experience analysis; USEV User experience evaluation; ACIN Accessibility and inclusion |
| it-service-designer | DESN Systems design; SLMO Service level management; SCMG Service catalogue management; SEAC Service acceptance; CEXP Customer experience |
| learning-development-l-d | TMCR Learning design and development; ETMG Learning and development management; ETDL Learning delivery; LEDA Competency assessment |
| machine-learning-engineering | MLNG Machine learning; PROG Programming/software development; DENG Data engineering; DEPL Deployment; AIDE Artificial intelligence (AI) and data ethics |
| network-architecture | NTDS Network design; IFDN Infrastructure design; ARCH Solution architecture; SCTY Information security; CPMG Capacity management |
| organisation-design | ORDI Organisation design and implementation; JADN Job analysis and design; WFPL Workforce planning; CIPM Organisational change management; OCDV Organisational capability development |
| penetration-testing | PENT Penetration testing; VUAS Vulnerability assessment; SCTY Information security; THIN Threat intelligence |
| performance-analysis | PEMT Performance management; MEAS Measurement; BINT Business intelligence; VISL Data visualisation; DAAN Data analytics |
| platform-engineer | IFDN Infrastructure design; SYSP System software administration; DEPL Deployment; SINT Systems integration and build; AVMT Availability management |
| product-management | PROD Product management; BENM Benefits management; REQM Requirements definition and management; MRCH Market research; RLMT Stakeholder relationship management |
| project-delivery | PRMG Project management; BURM Risk management; RLMT Stakeholder relationship management; BENM Benefits management; PROF Portfolio, programme and project support |
| project-delivery-practice-management | METL Methods and tools; POMG Portfolio management; QUAS Quality assurance; PDSV Professional development; PRMG Project management |
| resource-management | RESC Resourcing; WFPL Workforce planning; CPMG Capacity management |
| sales-and-sales-support | SALE Selling; SSUP Sales support; BIDM Bid/proposal management; RLMT Stakeholder relationship management |
| security-architecture | SCTY Information security; ARCH Solution architecture; THIN Threat intelligence; IAMT Identity and access management; INAS Information assurance; VUAS Vulnerability assessment |
| security-leadership-strategy-and-management | SCTY Information security; ITSP Strategic planning; GOVN Governance; BURM Risk management; INAS Information assurance |
| security-operations | SCAD Security operations; USUP Incident management; THIN Threat intelligence; DGFS Digital forensics; VUAS Vulnerability assessment |
| security-risk-management-audit-and-compliance | BURM Risk management; AUDT Audit; INAS Information assurance; SCTY Information security; GOVN Governance |
| service-desk | CSMG Customer service support; USUP Incident management; KNOW Knowledge management; ITMG Technology service management |
| service-experience-design | HCEV User experience design; URCH User research; UNAN User experience analysis; CEXP Customer experience; BPRE Business process improvement; USEV User experience evaluation |
| service-introduction | SEAC Service acceptance; RELM Release management; CHMG Change control; SLMO Service level management; DEPL Deployment |
| service-management-architecture | ITMG Technology service management; ARCH Solution architecture; METL Methods and tools; SLMO Service level management; CFMG Configuration management |
| service-operations | ITOP Infrastructure operations; USUP Incident management; PBMG Problem management; CHMG Change control; SLMO Service level management; AVMT Availability management |
| service-ownership | ITMG Technology service management; SLMO Service level management; SCMG Service catalogue management; RLMT Stakeholder relationship management; BUDF Budgeting and forecasting |
| site-reliability-engineer-sre | AVMT Availability management; CPMG Capacity management; USUP Incident management; PBMG Problem management; ITOP Infrastructure operations; DEPL Deployment |
| software-engineering | PROG Programming/software development; SWDN Software design; SINT Systems integration and build; TEST Functional testing; DESN Systems design |
| software-engineering-practice-management | METL Methods and tools; QUAS Quality assurance; PDSV Professional development; SWDN Software design; PROG Programming/software development |
| solution-architecture | ARCH Solution architecture; DESN Systems design; NFTS Non-functional testing; FEAS Feasibility assessment; REQM Requirements definition and management |
| teaching | TEAC Teaching; TMCR Learning design and development; ETDL Learning delivery; LEDA Competency assessment |
| technical-architecture | ARCH Solution architecture; IFDN Infrastructure design; DESN Systems design; EMRG Emerging technology monitoring; SINT Systems integration and build |
| technical-writing | INCA Content design and authoring; ICPM Content publishing; KNOW Knowledge management; ACIN Accessibility and inclusion |
| technology-finance | FMIT Financial management; BUDF Budgeting and forecasting; COMG Cost management; INVA Investment appraisal; FIAN Financial analysis |
| technology-procurement | SORC Sourcing; SUPP Supplier management; ITCM Contract management; FMIT Financial management |
| testing | TEST Functional testing; NFTS Non-functional testing; BPTS User acceptance testing; QUAS Quality assurance; PRTS Process testing |
| testing-practice-management | QUMG Quality management; QUAS Quality assurance; TEST Functional testing; NFTS Non-functional testing; METL Methods and tools |
| user-experience | HCEV User experience design; UNAN User experience analysis; URCH User research; USEV User experience evaluation; ACIN Accessibility and inclusion |
| user-research | URCH User research; UNAN User experience analysis; USEV User experience evaluation; ACIN Accessibility and inclusion |
| vulnerability-analysis | VUAS Vulnerability assessment; SCTY Information security; THIN Threat intelligence; SCAD Security operations |
| workforce-planning | WFPL Workforce planning; RESC Resourcing; JADN Job analysis and design; OCDV Organisational capability development; MEAS Measurement |

Per-agent detail (coverage note, sources, proposals): `docs/gaps/<agent>.json`.

## Update (12 Dec 2026)
- All 77 Should deliverables added; duplicate architecture review board removed.
- Ownership clean-up: user-research owns the research report, personas and usability testing; UX owns low-fidelity wireframes; interaction design owns the clickable prototype; data architecture owns lineage; data governance owns the governance policy (CDO keeps the data standards framework).
- Round 2 review of 160 new/renamed deliverables: docs/reviews/round2/. Total: 500 deliverables.
