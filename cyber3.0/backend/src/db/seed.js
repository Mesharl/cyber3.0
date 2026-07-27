'use strict';
const bcrypt = require('bcryptjs');
const db = require('./index');

async function seed() {
  // Admin user
  const hash = await bcrypt.hash('Admin@Cyber2024!', 12);
  const [admin] = await db('users').insert({
    full_name: 'Platform Admin',
    email: 'admin@cybereveryware.com',
    password_hash: hash,
    role: 'admin',
    is_active: true,
    email_verified: true,
  }).returning('*').onConflict('email').ignore();

  // Course
  const [course] = await db('courses').insert({
    title: 'Cybersecurity for NGOs: Building Sustainable Cybersecurity Ecosystems',
    slug: 'cybersecurity-for-ngos',
    description: 'A comprehensive course designed for NGO managers, operations leads, IT generalists, volunteers, and board members. No prior cybersecurity background required.',
    long_description: `This course answers the foundational question: why does cybersecurity matter for NGOs? Learners explore what makes NGOs distinct as organizations, how digitalization has fundamentally changed their threat exposure, and what the real-world consequences of a breach look like. The course uses the Kenya Data Protection Act (DPA) 2019 as its regulatory anchor and the NIST CSF 2.0 as its structural backbone.\n\nOn completion, learners will be able to explain why NGOs face unique and serious cybersecurity risks, apply the NIST CSF 2.0 framework to assess and strengthen their organization's security posture, conduct or commission an internal security audit, implement Identity and Access Management using Microsoft Entra ID, and build a sustainable long-term security culture within a resource-constrained NGO.`,
    level: 'Beginner',
    duration_hours: '12-15',
    category: 'Cybersecurity',
    is_published: true,
    is_free: true,
  }).returning('*').onConflict('slug').ignore();

  if (!course) { console.log('Seed already run.'); process.exit(0); }

  // MODULE 1
  const [mod1] = await db('modules').insert({
    course_id: course.id,
    title: 'Module 1: Navigating the NGO Cyber Threat Landscape',
    description: 'Understand the environment, the risks, and the regulatory obligations facing NGOs in the digital age.',
    position: 1,
  }).returning('*');

  await db('lessons').insert([
    {
      module_id: mod1.id, position: 1, duration_minutes: 15,
      title: 'What Is an NGO and How Do They Operate?',
      content: `<h2>What Is an NGO?</h2>
<p>Non-Governmental Organizations (NGOs) are non-profit, mission-driven organizations that operate independently from government. They may also be referred to as Civil Society Organizations or, in Kenya's current legislative framework, Public Benefit Organizations (PBOs).</p>
<p>NGOs operate at community, national, or international levels, with missions centred on improving the welfare of disadvantaged persons and communities. They are essential actors in international development, humanitarian aid, and philanthropy. In Kenya alone, approximately 12,000 registered NGOs are currently transitioning to the PBO designation.</p>
<h3>Well-Known Examples</h3>
<ul>
  <li>Red Cross</li>
  <li>Salvation Army</li>
  <li>Amnesty International</li>
  <li>Plan International</li>
  <li>Save the Children</li>
</ul>
<h3>Funding Models</h3>
<p>NGOs typically rely on a mix of donor grants, government contracts, individual donations, and earned income. This diversity of funding sources creates both operational flexibility and financial unpredictability — a context directly relevant to cybersecurity investment decisions.</p>`,
    },
    {
      module_id: mod1.id, position: 2, duration_minutes: 20,
      title: 'The Digitalization Shift and Its Security Implications',
      content: `<h2>The Digitalization Shift</h2>
<p>Cybersecurity has become critical in the current age of digitalization. Approximately 90% of the world's data has been generated in just the past two years — meaning the volume, velocity, and sensitivity of digital information is growing faster than most organizations can protect it.</p>
<p>NGOs have transitioned from traditional on-site, physical document management to cloud-based digital operations. This shift brings enormous operational efficiency — but also creates new and serious attack surfaces.</p>
<h3>Key Security Implications</h3>
<ul>
  <li><strong>Personal Identifiable Information (PII)</strong> — such as names and email addresses — and Sensitive PII (SPII) — such as national ID numbers and health records — are now stored and processed digitally in environments NGOs do not fully control.</li>
  <li>Data held by NGOs regularly includes donor records, beneficiary personal files, health information, and operational financials — all highly valuable to cybercriminals.</li>
  <li>The move to cloud services means that a security failure at a third-party provider can directly affect an NGO's data availability — a risk that simply did not exist in the era of physical filing cabinets.</li>
</ul>
<h3>The Three Vs of Data Risk</h3>
<p><strong>Volume:</strong> More data is now stored than at any prior point in history. <strong>Velocity:</strong> Data is created and transferred faster than security systems can analyze it. <strong>Variety:</strong> Data exists in more formats and locations than ever before, from emails to cloud storage to mobile devices.</p>`,
    },
    {
      module_id: mod1.id, position: 3, duration_minutes: 20,
      title: 'Why NGOs Are Targeted',
      content: `<h2>Why NGOs Are Targeted</h2>
<p>Approximately 50% of organizations in the NGO and non-profit sector are targets of cyberattacks (CyberPeace, 2021). This is not accidental — NGOs present a highly attractive target profile for several compounding reasons.</p>
<h3>Primary Reasons NGOs Are Targeted</h3>
<table>
  <tr><th>Factor</th><th>Explanation</th></tr>
  <tr><td><strong>Weak defences</strong></td><td>Insufficient investment in cybersecurity infrastructure creates exploitable gaps. Attackers choose the easiest path.</td></tr>
  <tr><td><strong>Valuable data</strong></td><td>NGOs process PII and SPII while working to support community welfare. This data is highly marketable on criminal networks.</td></tr>
  <tr><td><strong>False sense of security</strong></td><td>Many NGOs incorrectly assume their humanitarian or non-profit status makes them safe from threats. It does not. Attackers do not screen for mission.</td></tr>
  <tr><td><strong>Lack of dedicated staff</strong></td><td>Most NGOs rely on general IT support or non-technical staff to manage digital infrastructure — creating intentional, exploitable gaps in their security posture.</td></tr>
</table>
<h3>Case Study: Philadelphia Food Bank Ransomware Attack (2020)</h3>
<p>A Philadelphia food bank was severely impacted by a ransomware attack that cost approximately US$1 million and disrupted operations during December 2020 — a critical period when 5.6 million Americans depended on food aid due to the COVID-19 pandemic. This illustrates the human cost when an NGO's cybersecurity fails: it is never just a technology problem.</p>`,
    },
    {
      module_id: mod1.id, position: 4, duration_minutes: 15,
      title: 'Financial and Operational Constraints',
      content: `<h2>The Resource Reality for NGOs</h2>
<p>The most significant barrier to NGO cybersecurity is financial. Most NGOs operate with restricted budgets, with expenditure prioritized toward direct social impact. Cybersecurity is frequently categorized as 'non-essential' — and donors often overlook it when allocating grants, despite it being critical to protecting the very mission the grant funds.</p>
<h3>Key Statistics Every NGO Leader Should Know</h3>
<ul>
  <li><strong>56%</strong> of NGOs have no budget allocated to cybersecurity needs.</li>
  <li><strong>70%</strong> of NGOs do not believe they have the technical expertise to respond effectively to a cyberattack.</li>
  <li>Only <strong>31%</strong> of NGOs have board-level or designated personnel responsible for overseeing organizational security.</li>
</ul>
<h3>Making the Case for Security Investment</h3>
<p>The argument for cybersecurity investment must be framed in mission terms, not technology terms. A breach does not just cost money — it erodes donor trust, jeopardizes beneficiary privacy, disrupts program delivery, and can result in regulatory penalties under the DPA 2019.</p>
<p>Consider: the average cost of a data breach globally exceeds US$4 million. For an NGO, a fraction of that sum invested in prevention would be transformative.</p>
<h3>Discussion Prompt</h3>
<blockquote>Think about your own organization: Is there a dedicated person responsible for cybersecurity? Is there a budget line for it? If not, what would it take to make the case to leadership that this must change?</blockquote>`,
    },
    {
      module_id: mod1.id, position: 5, duration_minutes: 25,
      title: 'The Kenya Data Protection Act (DPA) 2019',
      content: `<h2>Kenya Data Protection Act 2019</h2>
<p>For organizations operating in Kenya or processing data belonging to Kenyan citizens, the Data Protection Act 2019 is a binding government regulation. Non-compliance carries serious financial and legal consequences.</p>
<h3>Key Provisions Every NGO Must Understand</h3>
<table>
  <tr><th>Provision</th><th>Requirement</th></tr>
  <tr><td><strong>ODPC Registration</strong></td><td>All entities processing personal data — local and foreign — must register with the Office of the Data Protection Commissioner. Failure to register attracts severe penalties.</td></tr>
  <tr><td><strong>Lawful Processing Principles</strong></td><td>Data must be collected for specific, disclosed purposes; minimized to what is necessary; kept accurate; stored securely; and retained only for as long as stated to data subjects.</td></tr>
  <tr><td><strong>Data Subject Rights</strong></td><td>Individuals have the right to be informed about data use, access their data, request corrections or deletion, and object to processing.</td></tr>
  <tr><td><strong>Breach Notification</strong></td><td>In the event of a data breach, controllers must notify the ODPC within 72 hours and inform affected individuals promptly.</td></tr>
  <tr><td><strong>Sensitive Data</strong></td><td>Processing sensitive data — such as health records or biometric information — requires explicit consent or a documented lawful justification.</td></tr>
  <tr><td><strong>Cross-Border Transfers</strong></td><td>Data transfers outside Kenya are restricted to countries with adequate data protection, or require explicit consent and ODPC approval.</td></tr>
  <tr><td><strong>Penalties</strong></td><td>Fines for non-compliance can reach KES 5 million (approximately EUR 34,476), plus potential imprisonment of responsible officers.</td></tr>
</table>`,
    },
    {
      module_id: mod1.id, position: 6, duration_minutes: 25,
      title: 'The NIST Cybersecurity Framework 2.0 for NGOs',
      content: `<h2>What Is NIST CSF 2.0?</h2>
<p>The National Institute of Standards and Technology (NIST) Cybersecurity Framework is a voluntary framework that outlines secure standards, practices, and procedures organizations can use to manage cybersecurity risk efficiently.</p>
<h3>Why NIST CSF 2.0 Suits NGOs</h3>
<ul>
  <li><strong>It is free and publicly available</strong> — no licensing cost to access or implement.</li>
  <li><strong>It is scalable</strong> — organizations apply it at whatever level of sophistication their resources allow.</li>
  <li><strong>It provides a common language</strong> — staff without cybersecurity backgrounds can understand and contribute to its goals.</li>
  <li><strong>It is outcome-focused</strong> — it describes what good security looks like without prescribing specific technologies.</li>
</ul>
<h3>The Six Core Functions</h3>
<table>
  <tr><th>Function</th><th>What It Means in Practice</th></tr>
  <tr><td><strong>GOVERN</strong></td><td>Establish and monitor the organization's cybersecurity risk management strategy, policies, and roles. New in CSF 2.0: cybersecurity is a leadership responsibility — not just an IT department issue.</td></tr>
  <tr><td><strong>IDENTIFY</strong></td><td>Know the organization's assets and the risks and vulnerabilities affecting them. Includes creating asset inventories and risk registers.</td></tr>
  <tr><td><strong>PROTECT</strong></td><td>Implement safeguards to limit the impact of a cybersecurity event before it occurs. Includes access controls, staff training, and protective technologies.</td></tr>
  <tr><td><strong>DETECT</strong></td><td>Develop and implement activities to identify cybersecurity events as they happen. Includes system monitoring and anomaly analysis.</td></tr>
  <tr><td><strong>RESPOND</strong></td><td>Act when a cybersecurity event is detected. Includes incident response plans and containment processes.</td></tr>
  <tr><td><strong>RECOVER</strong></td><td>Restore capabilities impaired by a cybersecurity event. Includes backup strategies and recovery planning.</td></tr>
</table>
<h3>Maturity Tiers</h3>
<ul>
  <li><strong>Tier 1 — Partial:</strong> Risk management is not formalized. Reactive and ad hoc. This is where most small NGOs start.</li>
  <li><strong>Tier 2 — Informed:</strong> Risk management practices are approved by management but not yet consistently implemented.</li>
  <li><strong>Tier 3 — Repeatable:</strong> Practices are formally documented as policy and regularly updated.</li>
  <li><strong>Tier 4 — Adaptive:</strong> Cybersecurity practices are continuously refined based on lessons learned. Security is embedded in organizational culture.</li>
</ul>`,
    },
  ]);

  await db('quiz_questions').insert([
    { module_id: mod1.id, position: 1, question: 'According to the CyberPeace Institute (2021), approximately what percentage of NGOs are targets of cyberattacks?', options: JSON.stringify(['25%', '50%', '75%', '90%']), correct_index: 1, rationale: 'Approximately 50% of organizations in the NGO and non-profit sector are targets of cyberattacks. Non-profit status provides no protection — NGOs are actively targeted because of their valuable data and typically weak defences.' },
    { module_id: mod1.id, position: 2, question: 'Which of the following is a newly added function in NIST CSF 2.0 that was not present in the original CSF 1.1?', options: JSON.stringify(['Identify', 'Protect', 'Govern', 'Recover']), correct_index: 2, rationale: 'GOVERN is the new sixth function added in CSF 2.0. It reflects the recognition that cybersecurity is a leadership and governance responsibility, not merely a technical one.' },
    { module_id: mod1.id, position: 3, question: 'Under the Kenya Data Protection Act 2019, within how many hours must a data controller notify the ODPC after becoming aware of a data breach?', options: JSON.stringify(['24 hours', '48 hours', '72 hours', '7 days']), correct_index: 2, rationale: 'The DPA 2019 requires breach notification to the ODPC within 72 hours — mirroring the GDPR standard. Prompt notification enables regulatory oversight and protects affected data subjects.' },
    { module_id: mod1.id, position: 4, question: 'What is the maximum financial penalty for non-compliance under the Kenya Data Protection Act 2019?', options: JSON.stringify(['KES 1 million', 'KES 3 million', 'KES 5 million', 'KES 10 million']), correct_index: 2, rationale: 'Penalties under the DPA 2019 can reach KES 5 million, plus potential imprisonment of responsible officers.' },
    { module_id: mod1.id, position: 5, question: 'Which NIST CSF 2.0 tier describes an organization where cybersecurity improvements happen on a planned basis with formally documented policies?', options: JSON.stringify(['Tier 1 — Partial', 'Tier 2 — Informed', 'Tier 3 — Repeatable', 'Tier 4 — Adaptive']), correct_index: 2, rationale: 'Tier 3 — Repeatable: risk management practices are formally documented as policy and regularly updated. Cybersecurity improvements happen on a planned basis.' },
  ]);

  // MODULE 2
  const [mod2] = await db('modules').insert({
    course_id: course.id,
    title: 'Module 2: Assess, Protect, Repeat — Security Posture & Risk Management',
    description: 'Build security foundations and execute a full audit cycle. Includes the capstone audit project.',
    position: 2,
  }).returning('*');

  await db('lessons').insert([
    {
      module_id: mod2.id, position: 1, duration_minutes: 20,
      title: 'Understanding Security Posture',
      content: `<h2>What Is Security Posture?</h2>
<p>An organization's security posture is the overall cybersecurity strength and risk profile resulting from all its people, processes, and technology combined. It is not a single control or tool — it is the cumulative result of every security decision the organization has and has not made.</p>
<h3>The Five Pillars of a Robust Security Posture</h3>
<ol>
  <li><strong>Asset Awareness:</strong> You cannot protect what you do not know you have. A complete, current asset inventory is the foundation of all security work.</li>
  <li><strong>Risk Identification:</strong> Understanding which assets face which threats, and how likely and impactful each risk is.</li>
  <li><strong>Protective Controls:</strong> The technical, administrative, and physical safeguards that reduce risk likelihood or impact.</li>
  <li><strong>Detection Capability:</strong> The ability to identify when something has gone wrong — ideally in real time, not days or weeks later.</li>
  <li><strong>Recovery Readiness:</strong> The ability to restore operations after an incident, with minimal loss of data and downtime.</li>
</ol>
<h3>The CIA Triad</h3>
<p>Every security control exists to protect one or more of three properties:</p>
<ul>
  <li><strong>Confidentiality:</strong> Information is accessible only to those authorized to access it.</li>
  <li><strong>Integrity:</strong> Information is accurate, complete, and has not been altered without authorization.</li>
  <li><strong>Availability:</strong> Information and systems are accessible when needed by authorized users.</li>
</ul>`,
    },
    {
      module_id: mod2.id, position: 2, duration_minutes: 25,
      title: 'Security Controls: Categories and Types',
      content: `<h2>Understanding Security Controls</h2>
<p>A security control is any safeguard or countermeasure used to protect the confidentiality, integrity, or availability of information systems and the data they contain.</p>
<h3>Control Categories</h3>
<table>
  <tr><th>Category</th><th>Description</th><th>NGO Examples</th></tr>
  <tr><td><strong>Physical</strong></td><td>Controls that protect physical assets and facilities</td><td>Locked server rooms, visitor logs, secure document disposal</td></tr>
  <tr><td><strong>Administrative</strong></td><td>Policies, procedures, and processes that govern security</td><td>Acceptable use policies, staff training programmes, HR onboarding/offboarding checklists</td></tr>
  <tr><td><strong>Technical</strong></td><td>Technology-based controls implemented in hardware or software</td><td>Firewalls, antivirus software, encryption, multi-factor authentication</td></tr>
</table>
<h3>Control Types</h3>
<table>
  <tr><th>Type</th><th>Function</th><th>Example</th></tr>
  <tr><td><strong>Preventive</strong></td><td>Stops a threat from materializing</td><td>MFA prevents unauthorized login</td></tr>
  <tr><td><strong>Detective</strong></td><td>Identifies when a threat has occurred</td><td>Log monitoring detects unusual access patterns</td></tr>
  <tr><td><strong>Compensating</strong></td><td>Provides alternative protection when a primary control is not feasible</td><td>Manual review processes when automated scanning is unavailable</td></tr>
  <tr><td><strong>Corrective</strong></td><td>Restores the system after an incident</td><td>Backup restoration after ransomware attack</td></tr>
</table>
<h3>Defence-in-Depth</h3>
<p>No single control is sufficient. Defence-in-Depth is a security strategy that employs multiple layers of controls, so that if one layer fails, others remain. For a resource-constrained NGO, a five-layer model provides robust protection:</p>
<ol>
  <li><strong>Perimeter Layer:</strong> Firewall, DNS filtering, email security gateway</li>
  <li><strong>Network Layer:</strong> Network segmentation, VPN for remote access</li>
  <li><strong>Endpoint Layer:</strong> Antivirus, device encryption, patch management</li>
  <li><strong>Application Layer:</strong> MFA, access controls, secure configuration</li>
  <li><strong>Data Layer:</strong> Encryption at rest and in transit, data classification, secure backup</li>
</ol>`,
    },
    {
      module_id: mod2.id, position: 3, duration_minutes: 30,
      title: 'Conducting a Security Audit',
      content: `<h2>The Security Audit Process</h2>
<p>A security audit is a systematic, structured evaluation of an organization's security posture against a defined standard. For NGOs, the DPA 2019 and NIST CSF 2.0 provide the ideal audit framework.</p>
<h3>Phase 1: Define Scope</h3>
<p>Before beginning any audit, define precisely what is being assessed. Scope decisions include:</p>
<ul>
  <li>Which systems, devices, and locations are included?</li>
  <li>Which data types are in scope?</li>
  <li>Which regulatory requirements apply?</li>
  <li>What is the assessment period?</li>
</ul>
<h3>Phase 2: Build Your Checklist</h3>
<p>A DPA 2019-aligned audit checklist should include:</p>
<ul>
  <li>ODPC registration status confirmed</li>
  <li>Data processing register documented and current</li>
  <li>Privacy notices reviewed and up to date</li>
  <li>Data subject request process documented and tested</li>
  <li>Breach notification procedure documented and staff are aware of it</li>
  <li>Data retention and deletion policies implemented</li>
  <li>Third-party data processor agreements in place</li>
  <li>Cross-border transfer safeguards implemented where applicable</li>
</ul>
<h3>Phase 3: Asset Inventory</h3>
<p>Produce a complete asset inventory covering all hardware, software, data stores, and service accounts. For each asset, record: asset name, owner, location, data classification, and current security controls.</p>
<h3>Phase 4: Risk Register</h3>
<p>For each identified risk, document: risk description, asset affected, threat source, likelihood (1-5), impact (1-5), risk score (likelihood × impact), current controls, and remediation actions. Prioritize remediation by risk score.</p>
<h3>Phase 5: Reporting</h3>
<p>Produce a findings report that includes: executive summary, methodology, findings by category, risk register, and a prioritized remediation plan with owners and deadlines.</p>`,
    },
  ]);

  await db('quiz_questions').insert([
    { module_id: mod2.id, position: 1, question: 'Which CIA Triad property is violated when an unauthorized user modifies a beneficiary record without detection?', options: JSON.stringify(['Confidentiality', 'Integrity', 'Availability', 'Authentication']), correct_index: 1, rationale: 'Integrity refers to the accuracy and completeness of data. Unauthorized modification violates integrity — the data is no longer trustworthy.' },
    { module_id: mod2.id, position: 2, question: 'A firewall that blocks malicious traffic before it reaches the network is an example of which type of control?', options: JSON.stringify(['Detective', 'Corrective', 'Compensating', 'Preventive']), correct_index: 3, rationale: 'Preventive controls stop threats from materializing. A firewall blocks malicious traffic before it can cause harm — it prevents the incident rather than responding to it.' },
    { module_id: mod2.id, position: 3, question: 'In a risk register, if a threat has a likelihood score of 4 and an impact score of 3, what is the risk score?', options: JSON.stringify(['7', '12', '34', '43']), correct_index: 1, rationale: 'Risk score is calculated by multiplying likelihood by impact: 4 × 3 = 12. This multiplicative approach ensures that high-impact, high-likelihood risks receive the highest priority.' },
    { module_id: mod2.id, position: 4, question: 'Which security control layer in a Defence-in-Depth model includes multi-factor authentication?', options: JSON.stringify(['Perimeter Layer', 'Network Layer', 'Endpoint Layer', 'Application Layer']), correct_index: 3, rationale: 'MFA is an Application Layer control — it protects access to specific applications and services, rather than operating at the network perimeter.' },
    { module_id: mod2.id, position: 5, question: 'When conducting a DPA 2019-aligned security audit, which of the following must be confirmed as a foundational compliance step?', options: JSON.stringify(['Server room access logs', 'ODPC registration status', 'Staff satisfaction survey', 'Antivirus software version']), correct_index: 1, rationale: 'ODPC registration is a foundational legal requirement under the DPA 2019. All other compliance activities are built on top of this initial registration obligation.' },
  ]);

  // MODULE 3
  const [mod3] = await db('modules').insert({
    course_id: course.id,
    title: 'Module 3: Securing Your Team — Tools, Access and a Culture of Safety',
    description: 'IAM, cloud tools, human factors, and sustaining security long-term within your organization.',
    position: 3,
  }).returning('*');

  await db('lessons').insert([
    {
      module_id: mod3.id, position: 1, duration_minutes: 25,
      title: 'Identity and Access Management (IAM)',
      content: `<h2>Identity and Access Management</h2>
<p>Identity and Access Management (IAM) is the framework of policies, processes, and technologies that ensures the right people have access to the right resources at the right time — and that the wrong people do not.</p>
<h3>Why IAM Matters for NGOs</h3>
<p>When IAM is absent or poorly implemented, the consequences are severe: former employees retaining access to sensitive systems; volunteers with excessive permissions; no audit trail of who accessed what; inability to isolate compromised accounts. Each of these creates exploitable gaps.</p>
<h3>The AAA Framework</h3>
<ul>
  <li><strong>Authentication:</strong> Verifying that a user is who they claim to be. Passwords are the minimum — multi-factor authentication (MFA) is the standard.</li>
  <li><strong>Authorization:</strong> Determining what an authenticated user is permitted to do. Implemented through Role-Based Access Control (RBAC).</li>
  <li><strong>Accounting:</strong> Recording what authenticated, authorized users actually did. Implemented through audit logging.</li>
</ul>
<h3>Role-Based Access Control (RBAC)</h3>
<p>RBAC assigns permissions to roles rather than individuals. Users are then assigned to roles. This approach means that when a staff member changes position or leaves, their access can be modified by changing their role assignment — not by manually updating dozens of individual permissions.</p>
<h3>Principle of Least Privilege</h3>
<p>Every user, system, and process should have access only to what it needs to perform its function — nothing more. This principle limits the damage an attacker can cause if they compromise a single account.</p>`,
    },
    {
      module_id: mod3.id, position: 2, duration_minutes: 30,
      title: 'Microsoft Entra ID and Cloud Security Tools',
      content: `<h2>Microsoft Entra ID for NGOs</h2>
<p>Microsoft Entra ID (formerly Azure Active Directory) is Microsoft's cloud-based identity and access management service. For NGOs already using Microsoft 365, Entra ID is already available and provides enterprise-grade security controls at no additional cost.</p>
<h3>Key Entra ID Capabilities for NGOs</h3>
<ul>
  <li><strong>Single Sign-On (SSO):</strong> Users authenticate once and gain access to all connected applications — reducing password fatigue and the security risks it creates.</li>
  <li><strong>Multi-Factor Authentication (MFA):</strong> Entra ID supports MFA via the Microsoft Authenticator app, SMS, or hardware tokens. MFA prevents 99.9% of automated account compromise attacks.</li>
  <li><strong>Conditional Access Policies:</strong> Automatically apply access controls based on context — for example, requiring MFA when logging in from an unfamiliar device or location.</li>
  <li><strong>Privileged Identity Management (PIM):</strong> Limits the time window during which elevated privileges are active, reducing the risk of admin account compromise.</li>
</ul>
<h3>Secure Cloud Backups with OneDrive</h3>
<p>OneDrive, configured correctly through Entra ID, provides automatic backup of all user files with version history. Key configuration steps:</p>
<ol>
  <li>Enable OneDrive Known Folder Move to automatically back up Desktop, Documents, and Pictures.</li>
  <li>Configure retention policies to retain deleted files for 30-90 days.</li>
  <li>Restrict sharing to organization members by default — external sharing requires explicit approval.</li>
  <li>Enable sensitivity labels to classify and protect documents containing PII or SPII.</li>
</ol>
<h3>Using Power BI for Security KPIs</h3>
<p>Microsoft Power BI can surface security metrics for non-technical leadership, including: MFA adoption rates, failed login attempts by location, number of active guest accounts, and data loss prevention policy matches. These dashboards transform raw security data into board-level reporting.</p>`,
    },
    {
      module_id: mod3.id, position: 3, duration_minutes: 25,
      title: 'Social Engineering and Human Factors',
      content: `<h2>The Human Factor in Cybersecurity</h2>
<p>The majority of successful cyberattacks exploit human behaviour rather than technical vulnerabilities. Social engineering — the manipulation of people into performing actions or divulging information — is the primary attack vector targeting NGOs.</p>
<h3>The Five Primary Social Engineering Attack Types</h3>
<table>
  <tr><th>Attack Type</th><th>Description</th><th>NGO Example</th></tr>
  <tr><td><strong>Phishing</strong></td><td>Mass-targeted deceptive emails impersonating trusted senders to steal credentials or deliver malware</td><td>Fake donor payment notification with malicious link</td></tr>
  <tr><td><strong>Spear Phishing</strong></td><td>Targeted phishing using personal details to increase credibility</td><td>Email appearing to be from a specific program officer requesting urgent bank transfer</td></tr>
  <tr><td><strong>Vishing</strong></td><td>Voice-based social engineering via telephone</td><td>Caller impersonating IT support to obtain password</td></tr>
  <tr><td><strong>Smishing</strong></td><td>SMS-based phishing</td><td>Fake M-Pesa security alert with malicious link</td></tr>
  <tr><td><strong>Pretexting</strong></td><td>Creating a fabricated scenario to manipulate targets</td><td>Attacker posing as an auditor requesting financial records</td></tr>
</table>
<h3>Recognizing Attack Indicators</h3>
<ul>
  <li>Urgency or time pressure ("Act immediately or your account will be closed")</li>
  <li>Requests for credentials, passwords, or wire transfers via email</li>
  <li>Slight variations in sender email addresses (support@micros0ft.com)</li>
  <li>Unexpected attachments or links, even from known contacts</li>
  <li>Offers that seem too good to be true</li>
</ul>`,
    },
    {
      module_id: mod3.id, position: 4, duration_minutes: 20,
      title: 'Building a Sustainable Security Culture',
      content: `<h2>Security Culture as an Organizational Asset</h2>
<p>Technology can be configured and tools can be deployed — but if staff do not understand or follow security practices, the human layer remains exploitable. A sustainable security culture is the most cost-effective long-term investment an NGO can make.</p>
<h3>A Two-Stream Awareness Programme</h3>
<p>Effective security awareness is differentiated by audience, not delivered as a single generic training:</p>
<h4>Stream 1: Managerial Staff</h4>
<ul>
  <li>Risk governance and board-level responsibility for cybersecurity</li>
  <li>DPA 2019 compliance obligations and personal liability</li>
  <li>How to read and act on security KPI dashboards</li>
  <li>Incident response decision-making and communication</li>
  <li>Budget justification for security investments</li>
</ul>
<h4>Stream 2: General Staff and Volunteers</h4>
<ul>
  <li>Password hygiene and MFA setup</li>
  <li>Recognizing and reporting phishing and social engineering</li>
  <li>Safe use of personal devices for organizational work</li>
  <li>Data classification and handling procedures</li>
  <li>What to do — and who to contact — when something goes wrong</li>
</ul>
<h3>Three Concrete Actions for Sustainable Security Culture</h3>
<ol>
  <li><strong>Make security visible:</strong> Report security metrics to leadership monthly. Celebrate improvements. Name security champions at team level.</li>
  <li><strong>Make incidents learning events:</strong> Conduct blameless post-incident reviews. Publish anonymized lessons-learned internally.</li>
  <li><strong>Embed security in workflows:</strong> Integrate security checklists into project launch processes, procurement, and staff onboarding and offboarding.</li>
</ol>`,
    },
  ]);

  await db('quiz_questions').insert([
    { module_id: mod3.id, position: 1, question: 'Which component of the AAA Framework ensures that a record is kept of what authenticated users actually did within a system?', options: JSON.stringify(['Authentication', 'Authorization', 'Accounting', 'Administration']), correct_index: 2, rationale: 'Accounting records what authenticated, authorized users actually did — creating the audit trail necessary for incident investigation and compliance.' },
    { module_id: mod3.id, position: 2, question: 'According to Microsoft, implementing MFA blocks what percentage of automated account compromise attacks?', options: JSON.stringify(['75%', '85%', '95%', '99.9%']), correct_index: 3, rationale: 'Microsoft research consistently shows MFA blocks 99.9% of automated account compromise attacks, making it the single most impactful security control available.' },
    { module_id: mod3.id, position: 3, question: 'A staff member receives an SMS claiming their M-Pesa account has been suspended, with a link to verify their details. This is an example of which social engineering attack?', options: JSON.stringify(['Phishing', 'Vishing', 'Smishing', 'Pretexting']), correct_index: 2, rationale: 'Smishing (SMS phishing) uses text messages to deliver social engineering attacks. The M-Pesa context makes this particularly targeted at Kenyan users.' },
    { module_id: mod3.id, position: 4, question: 'The Principle of Least Privilege states that users should have access to:', options: JSON.stringify(['Everything they might ever need', 'Only what they need to perform their function', 'Resources decided by their manager', 'All systems within their department']), correct_index: 1, rationale: 'Least Privilege means every user, system, and process has access only to what it needs to perform its function — nothing more. This limits the blast radius of any single compromised account.' },
    { module_id: mod3.id, position: 5, question: 'In a two-stream cybersecurity awareness programme, which topic belongs in the managerial staff stream rather than the general staff stream?', options: JSON.stringify(['Password hygiene and MFA setup', 'Recognizing phishing emails', 'Budget justification for security investments', 'Safe use of personal devices']), correct_index: 2, rationale: 'Budget justification is a governance-level concern that requires leadership context and authority. The other options are operational skills relevant to all staff.' },
  ]);

  console.log('Seed complete. Admin: admin@cybereveryware.com / Admin@Cyber2024!');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
