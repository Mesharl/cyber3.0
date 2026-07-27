'use strict';
// Run AFTER seed.js — adds 6 new lessons + 30 quiz questions to Module 1
const db = require('./index');

async function seedExtra() {
  // Get existing module 1
  const mod1 = await db('modules').where({ position: 1 }).first();
  if (!mod1) { console.error('Module 1 not found — run seed.js first.'); process.exit(1); }

  // Current max position in mod1 lessons
  const existing = await db('lessons').where({ module_id: mod1.id }).orderBy('position', 'desc').first();
  let pos = existing ? existing.position + 1 : 7;

  await db('lessons').insert([
    {
      module_id: mod1.id, position: pos++, duration_minutes: 90,
      title: 'What is Cybersecurity? Foundations and the CIA Triad',
      content: `<h2>What is Cybersecurity?</h2>
<p>Cybersecurity is the discipline of protecting digital systems, networks, applications, devices, and information from unauthorized access, damage, theft, disruption, or destruction. It combines people, processes, and technology to reduce cyber risk and maintain trust in digital operations.</p>
<p>The primary goal of cybersecurity is not merely to stop hackers. It is to ensure that information remains <strong>Confidential</strong>, <strong>Accurate</strong>, and <strong>Available when required</strong>. These three principles form the foundation of almost every cybersecurity standard and are commonly referred to as the CIA Triad.</p>

<h3>Why Cybersecurity Exists</h3>
<p>Every organization depends on information. Schools store student records and examination results. Hospitals maintain medical histories and prescription information. Businesses hold customer databases and financial statements. NGOs handle donor information, beneficiary records, and PII. Governments protect national identity systems and citizen services.</p>
<p>If these assets are compromised, organizations can suffer financial loss, legal penalties, operational disruption, reputational damage, and loss of public trust.</p>

<h3>The Three Pillars of Cybersecurity</h3>
<table>
  <tr><th>Pillar</th><th>Description</th><th>Examples</th></tr>
  <tr><td><strong>People</strong></td><td>Human awareness is often the first line of defense</td><td>Choosing strong passwords; reporting suspicious emails; following security policies</td></tr>
  <tr><td><strong>Processes</strong></td><td>Documented procedures that guide security implementation</td><td>Password management policies; incident response procedures; backup schedules</td></tr>
  <tr><td><strong>Technology</strong></td><td>Technical controls that prevent, detect, and respond to threats</td><td>Firewalls; MFA; encryption; Intrusion Detection Systems; SIEM platforms</td></tr>
</table>

<h3>Why Every Organization Needs Cybersecurity</h3>
<p>Many people assume cybercriminals only target large corporations. In reality, attackers often seek the easiest opportunity rather than the most famous victim. A school may be targeted to steal student records or disrupt examinations. An NGO may hold sensitive beneficiary information. A small business may be attacked with ransomware because it lacks dedicated security staff.</p>

<h3>Key Terms</h3>
<ul>
  <li><strong>Asset:</strong> Anything of value that requires protection — information, systems, or equipment.</li>
  <li><strong>Threat:</strong> A potential cause of harm to an asset.</li>
  <li><strong>Vulnerability:</strong> A weakness that can be exploited by a threat.</li>
  <li><strong>Risk:</strong> The likelihood that a threat will exploit a vulnerability and cause harm.</li>
  <li><strong>Control:</strong> A safeguard implemented to reduce risk.</li>
</ul>`,
    },
    {
      module_id: mod1.id, position: pos++, duration_minutes: 60,
      title: 'The Evolution of Cybersecurity: From Mainframes to AI',
      content: `<h2>The Evolution of Cybersecurity</h2>
<p>Cybersecurity did not emerge overnight. It developed alongside computers, the internet, mobile devices, cloud computing, and now artificial intelligence. Every technological advancement has created new opportunities — but also new risks.</p>

<h3>The Early Days (1940s–1960s)</h3>
<p>The earliest computers were isolated systems — ENIAC, UNIVAC, IBM Mainframes. They were not connected to the Internet, had few users, and stored limited digital information. Security during this era focused primarily on <strong>physical protection</strong>: locking rooms, restricting physical access, and controlling documentation.</p>

<h3>The Networking Revolution (1970s)</h3>
<p>As computers became connected through networks, new challenges emerged. ARPANET, early email, file sharing, and remote terminals appeared. For the first time, attackers no longer needed to enter a building to affect computer systems.</p>
<p>In 1971, <strong>Creeper</strong> became one of the earliest self-replicating programs to move between networked computers — demonstrating that software could spread automatically.</p>

<h3>The 1980s — The Birth of Cybercrime</h3>
<p>Personal computers entered homes, schools, and businesses. Computer viruses became common, hackers experimented with unauthorized access, and password protection became important. The <strong>Morris Worm (1988)</strong> infected thousands of computers, affected major universities and government systems, and cost millions to clean up — teaching the world that even experimental software can have severe consequences.</p>

<h3>The Internet Boom (1990s) and E-Commerce Era (2000–2010)</h3>
<p>The World Wide Web transformed society. Cybercriminals adapted quickly — website defacement, email viruses, password theft, and online fraud emerged. The growth of online shopping and banking created new targets: customer information, payment card data, financial records, and personal identities. Identity theft, Banking Trojans, and phishing campaigns became major threats.</p>

<h3>Cloud Computing and Mobile Devices</h3>
<p>Cloud services (Microsoft 365, Google Workspace, AWS) transformed operations — but introduced shared responsibility for security, data sovereignty concerns, and misconfiguration risks. Smartphones created new concerns: lost devices, public Wi-Fi risks, mobile malware, and device theft. Organizations responded with Mobile Device Management (MDM), device encryption, and remote wipe capabilities.</p>

<h3>The Age of Ransomware and AI</h3>
<p>Ransomware has become one of the defining threats of the last decade. Attackers encrypt an organization's data and demand payment. Hospitals, schools, universities, NGOs, and local governments have all been victims.</p>
<p>Artificial intelligence is now reshaping cybersecurity in two directions. <strong>Defensively:</strong> detecting unusual network activity, prioritizing alerts, analyzing malware, automating routine tasks. <strong>Offensively:</strong> generating convincing phishing emails, creating deepfake audio/video, automating reconnaissance, developing adaptive malware. The same technologies that strengthen defenses can also increase the sophistication of attacks.</p>`,
    },
    {
      module_id: mod1.id, position: pos++, duration_minutes: 90,
      title: 'Cyber Threats and Threat Actors',
      content: `<h2>Understanding Cyber Threats and Threat Actors</h2>
<p>Every cyberattack begins with a motivation. Attackers do not target organizations randomly — they seek financial gain, sensitive information, political influence, disruption, espionage, or the challenge of bypassing security controls.</p>

<h3>The Risk Equation</h3>
<p>A cyber incident usually results from the interaction of four elements: <strong>Asset → Vulnerability → Threat → Impact</strong>.</p>
<table>
  <tr><th>Term</th><th>Definition</th><th>Example</th></tr>
  <tr><td><strong>Threat</strong></td><td>A potential cause of harm</td><td>A ransomware group</td></tr>
  <tr><td><strong>Vulnerability</strong></td><td>A weakness that could be exploited</td><td>Outdated operating system</td></tr>
  <tr><td><strong>Exploit</strong></td><td>The method used to take advantage of a vulnerability</td><td>Malware targeting an unpatched system</td></tr>
  <tr><td><strong>Risk</strong></td><td>The likelihood and potential impact of a threat exploiting a vulnerability</td><td>Loss of organizational data due to ransomware</td></tr>
</table>

<h3>Categories of Threat Actors</h3>
<table>
  <tr><th>Actor Type</th><th>Motivation</th><th>Typical Targets</th></tr>
  <tr><td><strong>Cybercriminals</strong></td><td>Financial gain — stealing money, selling data, ransomware, fraud</td><td>Businesses, banks, NGOs, schools, individuals</td></tr>
  <tr><td><strong>Nation-State Actors</strong></td><td>Espionage, intelligence gathering, political influence, military advantage</td><td>Government agencies, defense organizations, critical infrastructure</td></tr>
  <tr><td><strong>Hacktivists</strong></td><td>Political, environmental, or ideological causes</td><td>Organizations opposing their beliefs</td></tr>
  <tr><td><strong>Insider Threats</strong></td><td>Malicious (intentional theft/sabotage), negligent (accidents), or compromised (account takeover)</td><td>The organization they work within</td></tr>
  <tr><td><strong>Script Kiddies</strong></td><td>Curiosity, recognition — use tools without understanding them</td><td>Vulnerable systems of any type</td></tr>
  <tr><td><strong>Organized Cybercrime</strong></td><td>Profit — operate like businesses with malware developers, access brokers, negotiators</td><td>Any profitable target</td></tr>
</table>

<h3>The Cyber Kill Chain (High-Level)</h3>
<ol>
  <li><strong>Reconnaissance</strong> — Gathering information about the target</li>
  <li><strong>Initial Access</strong> — Gaining entry through phishing or exploiting vulnerabilities</li>
  <li><strong>Execution</strong> — Running malicious code or commands</li>
  <li><strong>Persistence</strong> — Maintaining access over time</li>
  <li><strong>Privilege Escalation</strong> — Obtaining higher levels of access</li>
  <li><strong>Lateral Movement</strong> — Moving within the network</li>
  <li><strong>Data Exfiltration or Disruption</strong> — Stealing information or disrupting services</li>
  <li><strong>Covering Tracks</strong> — Attempting to hide evidence of the attack</li>
</ol>
<p>Understanding this lifecycle helps defenders detect and interrupt attacks before they achieve their objectives.</p>

<h3>Threat Intelligence</h3>
<p>Threat intelligence is the collection and analysis of information about current and emerging cyber threats. Organizations use it to identify relevant threats, understand attacker techniques, improve defenses, prioritize security investments, and support incident response. Threat intelligence should be timely, relevant, and actionable.</p>`,
    },
    {
      module_id: mod1.id, position: pos++, duration_minutes: 75,
      title: 'Digital Transformation and the Modern Attack Surface',
      content: `<h2>Digital Transformation and the Modern Attack Surface</h2>
<p>Organizations today operate in a vastly different environment than two decades ago. Schools use online learning platforms, NGOs collaborate through cloud-based systems, hospitals maintain electronic records, and businesses depend on remote work technologies. These innovations improve efficiency — but they also expand the number of ways an attacker can compromise an organization.</p>

<h3>What Is Digital Transformation?</h3>
<p>Digital transformation is the integration of digital technologies into every aspect of an organization's operations. It is not simply replacing paper with computers — it involves redesigning processes, adopting new technologies, and changing organizational culture.</p>
<p>Examples: online banking; schools using LMS platforms; NGOs managing donor information in cloud databases; hospitals using electronic health records; businesses conducting virtual meetings.</p>

<h3>Understanding the Attack Surface</h3>
<p>The <strong>attack surface</strong> refers to all the points where an attacker could attempt to gain unauthorized access to systems, networks, devices, or data. As organizations adopt more digital technologies, the attack surface grows.</p>
<p>Components include: employee laptops, mobile phones, cloud applications, web applications, wireless networks, internet-facing servers, email accounts, third-party integrations, and IoT devices.</p>

<h3>Cloud Computing: Opportunities and Risks</h3>
<table>
  <tr><th>Type</th><th>Description</th><th>Examples</th></tr>
  <tr><td>SaaS</td><td>Applications delivered over the internet</td><td>Microsoft 365, Google Workspace, Salesforce</td></tr>
  <tr><td>PaaS</td><td>Development platforms for building applications</td><td>Azure App Service, Google App Engine</td></tr>
  <tr><td>IaaS</td><td>Virtualized computing resources</td><td>Amazon EC2, Azure Virtual Machines</td></tr>
</table>
<p>Security challenges in cloud: misconfigured storage, weak authentication, excessive permissions, insecure APIs, data loss, third-party vendor risk. Cloud providers secure the underlying infrastructure — customers remain responsible for their data, identities, and configurations.</p>

<h3>Remote Work, BYOD, and IoT</h3>
<p><strong>Remote work risks:</strong> unsecured home Wi-Fi, shared family devices, public Wi-Fi, lost laptops, shoulder surfing. Controls: MFA, VPNs, device encryption, endpoint protection, security awareness training.</p>
<p><strong>BYOD risks:</strong> personal devices may lack updates; family members may use the same device; organizational data mixes with personal data. Controls: MDM, device encryption, strong authentication, remote wipe, acceptable use policies.</p>
<p><strong>IoT:</strong> smart cameras, printers, security sensors, smart TVs — many are deployed with weak default passwords or outdated firmware, making them attractive targets.</p>

<h3>Third-Party Services</h3>
<p>Organizations often rely on vendors for payroll, cloud storage, payment processing, email, and learning platforms. A security incident affecting a vendor can affect the organization. Before engaging third parties, evaluate their security practices, compliance certifications, data handling procedures, incident response capabilities, and contractual security requirements.</p>`,
    },
    {
      module_id: mod1.id, position: pos++, duration_minutes: 90,
      title: 'Understanding Organizations and Why They Are Targeted',
      content: `<h2>Understanding Organizations and Why They Are Targeted</h2>
<p>Every organization relies on information. Attackers understand this — they know that organizations cannot function without access to their information systems. Organizations of all sizes have become attractive targets not because they are famous, but because they possess data, services, or resources that can be exploited.</p>

<h3>Why Organizations Become Targets</h3>
<p>Common motivations include: financial theft, ransom payments, identity theft, espionage, political influence, service disruption, competitive advantage, extortion, publicity, and intellectual property theft. The motivation determines both the target and the attack methods.</p>

<h3>Types of Organizational Assets</h3>
<table>
  <tr><th>Category</th><th>Examples</th></tr>
  <tr><td><strong>Information Assets</strong></td><td>Student records, medical records, donor databases, financial statements, payroll, research data, customer information</td></tr>
  <tr><td><strong>Physical Assets</strong></td><td>Computers, servers, mobile devices, network equipment, printers, backup drives</td></tr>
  <tr><td><strong>Software Assets</strong></td><td>Operating systems, LMS, accounting software, CRM systems, email platforms, cloud applications</td></tr>
  <tr><td><strong>Human Assets</strong></td><td>Employees, volunteers, teachers, students, administrators, contractors, vendors</td></tr>
</table>

<h3>Organizations by Sector — Priorities and Threats</h3>
<table>
  <tr><th>Organization</th><th>Primary Assets</th><th>Common Threats</th><th>Primary Security Goal</th></tr>
  <tr><td><strong>School</strong></td><td>Student records, exam results</td><td>Phishing, ransomware, unauthorized access</td><td>Protect learners and educational services</td></tr>
  <tr><td><strong>University</strong></td><td>Research data, student data, intellectual property</td><td>Data theft, espionage, credential compromise</td><td>Protect research and academic operations</td></tr>
  <tr><td><strong>NGO</strong></td><td>Beneficiary info, donor databases, financial reports</td><td>Credential theft, ransomware, BEC, cloud compromise</td><td>Protect vulnerable populations and maintain trust</td></tr>
  <tr><td><strong>Healthcare</strong></td><td>Patient records, medical imaging, prescription data</td><td>Ransomware, data breaches, credential theft</td><td>Ensure patient safety and service availability</td></tr>
  <tr><td><strong>Business</strong></td><td>Customer data, payment info, trade secrets</td><td>Financial fraud, ransomware, insider threats</td><td>Protect revenue and customer confidence</td></tr>
  <tr><td><strong>Government</strong></td><td>Citizen information, national security</td><td>Espionage, disruption, data theft</td><td>Maintain public services and national security</td></tr>
  <tr><td><strong>Critical Infrastructure</strong></td><td>Electricity, water, telecommunications, banking</td><td>Sabotage, malware, nation-state attacks</td><td>Ensure continuity of essential services</td></tr>
</table>

<h3>NGO-Specific Context</h3>
<p>NGOs typically manage sensitive beneficiary information, donor records, project documentation, financial information, and personally identifiable information (PII). At the same time, many NGOs operate with limited cybersecurity budgets and rely heavily on cloud services and volunteers. This combination makes security awareness and risk management especially important.</p>
<p>Security priorities for NGOs: protecting sensitive personal information, meeting donor compliance requirements, maintaining public trust, ensuring service continuity, and training staff and volunteers.</p>

<h3>Why Healthcare Is Particularly Targeted</h3>
<p>Medical records have high black-market value. Healthcare organizations cannot tolerate long service interruptions — patient safety depends on system availability. Hospitals may be more likely to pay ransomware demands to restore critical services quickly.</p>`,
    },
    {
      module_id: mod1.id, position: pos++, duration_minutes: 90,
      title: 'Attacker Motivations: Why Organizations Are Attacked',
      content: `<h2>Why Organizations Are Attacked: Understanding Attacker Motivations</h2>
<p>One of the biggest misconceptions in cybersecurity is that attacks happen randomly. They do not. Cyberattacks are planned. Attackers invest time, resources, and expertise because they expect to gain something valuable in return. Understanding <strong>why attackers attack</strong> is just as important as understanding <strong>how they attack</strong>.</p>

<h3>The Eight Primary Attack Motivations</h3>
<table>
  <tr><th>Motivation</th><th>Description</th><th>Examples</th></tr>
  <tr><td><strong>Financial Gain</strong></td><td>The majority of attacks — highest return on investment with least effort</td><td>Ransomware, credit card theft, online banking fraud, cryptocurrency theft, BEC, payroll fraud</td></tr>
  <tr><td><strong>Data Theft</strong></td><td>Information can be sold, used for identity theft, fraud, blackmail, or future attacks</td><td>Stealing customer records, medical records, donor information, student data</td></tr>
  <tr><td><strong>Ransom and Extortion</strong></td><td>Preventing access rather than stealing — encrypt files and demand payment</td><td>Ransomware attacks on schools, hospitals, NGOs, governments</td></tr>
  <tr><td><strong>Espionage</strong></td><td>Secretly collecting sensitive information — often long-term access, not immediate profit</td><td>Targeting government, universities, defense organizations, research institutions</td></tr>
  <tr><td><strong>Ideology and Activism</strong></td><td>Promoting political, environmental, or social causes rather than financial gain</td><td>Website defacement, information leaks, denial-of-service attacks</td></tr>
  <tr><td><strong>Competitive Advantage</strong></td><td>Stealing confidential business information to gain market advantage</td><td>Product designs, marketing strategies, customer lists, manufacturing processes</td></tr>
  <tr><td><strong>Revenge</strong></td><td>Former employees or partners abusing access out of anger or dissatisfaction</td><td>Deleting files, stealing data, damaging systems, leaking internal communications</td></tr>
  <tr><td><strong>Curiosity and Challenge</strong></td><td>Recognition, prestige, or the intellectual challenge of overcoming security — not profit-driven</td><td>Unauthorized access to systems without financial gain</td></tr>
</table>

<h3>Why Some Organizations Are More Attractive Than Others</h3>
<ul>
  <li><strong>Value of Information:</strong> Banks, hospitals, universities, NGOs, and government agencies store high-value data.</li>
  <li><strong>Ability to Pay:</strong> Large corporations, healthcare providers, and financial institutions may be perceived as more likely to pay ransom demands.</li>
  <li><strong>Weak Security:</strong> Organizations with weak passwords, outdated software, limited security awareness, or poor patch management are preferred targets — attackers choose the path of least resistance.</li>
  <li><strong>Public Visibility:</strong> Well-known organizations attract attacks because breaches generate publicity.</li>
  <li><strong>Supply Chain Access:</strong> Compromising one vendor can provide access to multiple customer organizations. This is a <strong>supply chain attack</strong>.</li>
</ul>

<h3>Why PII Is Particularly Valuable</h3>
<p>Personally Identifiable Information (PII) — full names, national ID numbers, passport numbers, email addresses, phone numbers, home addresses, dates of birth — cannot easily be changed. Unlike passwords, stolen identity information remains useful to criminals for years, making it highly marketable.</p>

<h3>Risk-Based Thinking</h3>
<p>Organizations cannot eliminate every risk. Instead, cybersecurity professionals prioritize risks based on likelihood, impact, business objectives, available resources, and legal requirements. This <strong>risk-based approach</strong> ensures organizations focus first on the threats that could cause the greatest harm.</p>`,
    },
    {
      module_id: mod1.id, position: pos++, duration_minutes: 120,
      title: 'Data Protection, Privacy, and Legal Responsibilities',
      content: `<h2>Data Protection, Privacy, and Legal Responsibilities</h2>
<p>Every day, organizations collect, store, process, and share information about people. People trust organizations with their personal information because they expect it to be handled responsibly, securely, and lawfully. When organizations fail to protect personal information, the consequences include identity theft, financial fraud, reputational damage, legal penalties, and harm to individuals.</p>

<h3>What Is Data Protection?</h3>
<p>Data protection refers to the policies, technologies, and practices used to safeguard personal information from unauthorized access, disclosure, alteration, destruction, or misuse. It includes: collecting only necessary information; using information fairly; limiting access; retaining information only as long as necessary; disposing of it securely; and respecting individuals' rights.</p>

<h3>Personal Data vs Sensitive Personal Data</h3>
<table>
  <tr><th>Category</th><th>Examples</th><th>Protection Level</th></tr>
  <tr><td><strong>Personal Data</strong></td><td>Full name, national ID number, email address, phone number, physical address, date of birth, photographs, IP address, online account identifiers</td><td>Standard protection required</td></tr>
  <tr><td><strong>Sensitive Personal Data</strong></td><td>Medical information, biometric data, genetic information, religious beliefs, ethnic origin, financial account information, disability information</td><td>Enhanced protection required — unauthorized disclosure could cause significant harm</td></tr>
</table>

<h3>The Data Lifecycle</h3>
<table>
  <tr><th>Stage</th><th>Description</th><th>Security Requirement</th></tr>
  <tr><td><strong>Collection</strong></td><td>Information obtained from individuals</td><td>Collect only what is genuinely needed</td></tr>
  <tr><td><strong>Storage</strong></td><td>Information stored in databases, cloud services, paper files</td><td>Encryption, access controls, regular backups</td></tr>
  <tr><td><strong>Use</strong></td><td>Information used for the purpose it was collected</td><td>Do not use for other purposes without a lawful basis</td></tr>
  <tr><td><strong>Sharing</strong></td><td>Information shared with authorized individuals or organizations</td><td>Verify recipient authorization; minimize what is shared</td></tr>
  <tr><td><strong>Retention</strong></td><td>Information kept for the required period</td><td>Based on legal obligations, operational needs, and organizational policy</td></tr>
  <tr><td><strong>Disposal</strong></td><td>Secure destruction when no longer required</td><td>Secure deletion, physical destruction of media, shredding paper documents</td></tr>
</table>

<h3>Data Protection Principles</h3>
<ul>
  <li>Process personal information lawfully and fairly</li>
  <li>Be transparent about how information is used</li>
  <li>Collect only information that is necessary (data minimization)</li>
  <li>Keep information accurate and up to date</li>
  <li>Limit storage to what is necessary</li>
  <li>Protect information using appropriate technical and organizational measures</li>
  <li>Be accountable for data protection practices</li>
</ul>

<h3>Rights of Individuals (Including Under Kenya DPA 2019)</h3>
<ul>
  <li>Right to be informed about data collection and use</li>
  <li>Right to request access to personal information</li>
  <li>Right to request correction of inaccurate information</li>
  <li>Right to request deletion in appropriate circumstances</li>
  <li>Right to object to certain types of processing</li>
  <li>Right to lodge complaints with the supervisory authority (ODPC in Kenya)</li>
</ul>

<h3>Organizational Responsibilities</h3>
<ul>
  <li><strong>Develop Policies:</strong> Written policies explaining how information is collected, used, stored, shared, retained, and disposed of</li>
  <li><strong>Train Employees:</strong> Privacy obligations, password security, phishing awareness, secure handling of documents, incident reporting</li>
  <li><strong>Restrict Access:</strong> Apply the principle of least privilege — give users only the access necessary for their job</li>
  <li><strong>Secure Information:</strong> Encryption, strong authentication, secure backups, network security, endpoint protection</li>
  <li><strong>Prepare for Incidents:</strong> Documented breach response procedures covering identification, containment, investigation, recovery, communication, and lessons learned</li>
</ul>

<h3>Key Terms</h3>
<ul>
  <li><strong>Data Controller:</strong> An organization or person that determines why and how personal information is processed.</li>
  <li><strong>Data Processor:</strong> A person or organization that processes personal information on behalf of a data controller.</li>
  <li><strong>Data Subject:</strong> The individual to whom personal information relates.</li>
  <li><strong>Least Privilege:</strong> Granting users only the minimum access necessary to perform their duties.</li>
  <li><strong>Retention:</strong> The period during which information is kept before secure disposal.</li>
</ul>`,
    },
    {
      module_id: mod1.id, position: pos++, duration_minutes: 120,
      title: 'Cybersecurity Case Studies and Lessons Learned',
      content: `<h2>Cybersecurity Case Studies and Lessons Learned</h2>
<p>One of the best ways to understand cybersecurity is by studying real incidents. Every major cyberattack teaches valuable lessons. The goal is not simply to understand what happened, but to answer three important questions: <em>Why did it happen? How could it have been prevented? What can organizations learn from it?</em></p>

<h3>Case Study 1: WannaCry Ransomware (2017)</h3>
<p>In May 2017, WannaCry spread rapidly across more than 150 countries within days, infecting hundreds of thousands of computers. Victims included hospitals, universities, businesses, government agencies, and telecommunications companies. Attackers exploited unpatched Windows systems — once inside a network, the ransomware encrypted files and demanded payment.</p>
<p><strong>Security failures:</strong> Delayed software updates; poor patch management; weak asset inventory; limited network segmentation; inadequate backups.</p>
<table>
  <tr><th>NIST CSF Function</th><th>Lesson Learned</th></tr>
  <tr><td>Govern</td><td>Establish patch management policies</td></tr>
  <tr><td>Identify</td><td>Know which systems require updates</td></tr>
  <tr><td>Protect</td><td>Apply security patches promptly</td></tr>
  <tr><td>Detect</td><td>Monitor unusual network activity</td></tr>
  <tr><td>Respond</td><td>Isolate infected systems quickly</td></tr>
  <tr><td>Recover</td><td>Restore from secure backups</td></tr>
</table>

<h3>Case Study 2: Business Email Compromise (BEC)</h3>
<p>A medium-sized NGO received an email appearing to come from its Executive Director, instructing the finance department to urgently transfer funds to a "new project partner." The email looked legitimate and the transfer was completed. Hours later, staff discovered the Executive Director never sent the email — attackers had spoofed the email address and used urgency and authority to bypass normal approval procedures.</p>
<p><strong>Prevention:</strong> Verify payment requests through a second communication channel; implement MFA; configure email authentication (SPF, DKIM, DMARC); train employees to recognize social engineering; require multiple approvals for high-value transactions.</p>

<h3>Case Study 3: University Research Data Breach</h3>
<p>A university stored years of scientific research in a cloud platform. One research account used a weak password and had MFA disabled. Attackers obtained the credentials through phishing. Years of research data were stolen, grant funding was affected, and intellectual property was compromised.</p>
<p><strong>Lessons:</strong> MFA should be mandatory. Research data should be classified. Access should follow least privilege. Suspicious logins should be monitored.</p>

<h3>Case Study 4: School Ransomware Incident</h3>
<p>A teacher received an email claiming to contain updated examination materials. The attachment was opened. Within minutes, student records became inaccessible, attendance systems stopped functioning, shared drives were encrypted, and teachers lost lesson plans.</p>
<p><strong>Key analysis:</strong> Initial attack vector was phishing email; assets affected were all shared organizational data; immediate response should include isolating affected systems and notifying IT; recovery requires verified backups.</p>

<h3>Case Study 5: NGO Cloud Storage Misconfiguration</h3>
<p>An NGO stored beneficiary records in cloud storage. A folder containing thousands of records was accidentally configured for public access. Several weeks later, sensitive information was discovered by an external researcher.</p>
<p><strong>What went wrong:</strong> Incorrect permissions; lack of configuration review; no periodic audits; poor governance.</p>
<p><strong>Recommended controls:</strong> Least privilege; regular cloud security assessments; data classification; encryption; access reviews; configuration monitoring.</p>

<h3>Case Study 6: Insider Threat — Delayed Offboarding</h3>
<p>An employee resigned after several years. Their accounts remained active for three weeks. Before access was removed, they downloaded confidential customer information.</p>
<p><strong>Lessons:</strong> Disable accounts immediately after employment ends; review privileged accounts regularly; monitor unusual downloads; maintain formal offboarding checklists.</p>

<h3>Case Study 7: Vishing (Voice Social Engineering)</h3>
<p>A caller claimed to be from the IT department and told an employee that suspicious activity had been detected. The employee was asked to verify their password and provided it. Minutes later, attackers logged in successfully.</p>
<p><strong>Key lesson:</strong> Legitimate IT staff should never request passwords. Employees should verify caller identity, report suspicious calls, and follow organizational verification procedures.</p>

<h3>Incident Comparison</h3>
<table>
  <tr><th>Incident</th><th>Primary Cause</th><th>Main Impact</th><th>Preventive Control</th></tr>
  <tr><td>WannaCry</td><td>Unpatched systems</td><td>Ransomware</td><td>Patch management</td></tr>
  <tr><td>BEC</td><td>Social engineering</td><td>Financial fraud</td><td>Verification procedures</td></tr>
  <tr><td>University breach</td><td>Weak authentication</td><td>Data theft</td><td>MFA</td></tr>
  <tr><td>School ransomware</td><td>Phishing</td><td>Service disruption</td><td>Awareness training</td></tr>
  <tr><td>NGO cloud exposure</td><td>Misconfiguration</td><td>Data exposure</td><td>Access reviews</td></tr>
  <tr><td>Insider threat</td><td>Poor offboarding</td><td>Data theft</td><td>Account deactivation</td></tr>
  <tr><td>Vishing</td><td>Human manipulation</td><td>Credential theft</td><td>Employee awareness</td></tr>
</table>`,
    },
  ]);

  // Get current quiz question max position for mod1
  const existingQ = await db('quiz_questions').where({ module_id: mod1.id }).orderBy('position', 'desc').first();
  let qpos = existingQ ? existingQ.position + 1 : 6;

  await db('quiz_questions').insert([
    // What is Cybersecurity
    { module_id: mod1.id, position: qpos++, question: 'Which of the following best defines cybersecurity?', options: JSON.stringify(['The process of building websites and applications', 'The discipline of protecting digital systems, networks, and information from unauthorized access and harm', 'The maintenance and repair of computer hardware', 'A process used only by large corporations and government agencies']), correct_index: 1, rationale: 'Cybersecurity is the discipline of protecting digital systems, networks, applications, devices, and information from unauthorized access, damage, theft, disruption, or destruction — combining people, processes, and technology.' },
    { module_id: mod1.id, position: qpos++, question: 'What does the "I" in the CIA Triad stand for?', options: JSON.stringify(['Isolation', 'Integration', 'Integrity', 'Interoperability']), correct_index: 2, rationale: 'The CIA Triad stands for Confidentiality, Integrity, and Availability. Integrity ensures that information is accurate and has not been altered without authorization.' },
    { module_id: mod1.id, position: qpos++, question: 'Which of the three pillars of cybersecurity provides technical controls such as firewalls and encryption?', options: JSON.stringify(['People', 'Processes', 'Technology', 'Policy']), correct_index: 2, rationale: 'Technology provides the technical controls — firewalls, antivirus, MFA, encryption, IDS, SIEM — that help prevent, detect, and respond to cyber threats. It is most effective when supported by trained people and strong processes.' },
    { module_id: mod1.id, position: qpos++, question: 'Why are small organizations and NGOs also attractive targets for cyberattacks?', options: JSON.stringify(['They are specifically targeted by nation-state actors', 'They often hold valuable data while having limited cybersecurity resources, making them easier to compromise', 'They have more money than large corporations', 'Small organizations are never targeted — only large corporations face cyber threats']), correct_index: 1, rationale: 'Attackers often seek the easiest opportunity rather than the most famous victim. NGOs and small organizations frequently hold valuable PII, donor data, or beneficiary records while lacking dedicated security staff — making them attractive targets.' },
    { module_id: mod1.id, position: qpos++, question: 'Which term describes a weakness in a system that could be exploited by a threat?', options: JSON.stringify(['Asset', 'Control', 'Vulnerability', 'Risk']), correct_index: 2, rationale: 'A vulnerability is a weakness that can be exploited by a threat. A threat is the potential cause of harm; a risk is the likelihood and impact of that threat exploiting the vulnerability; a control is a safeguard that reduces risk.' },
    // Evolution
    { module_id: mod1.id, position: qpos++, question: 'In the early days of computing (1940s–1960s), what was the primary form of security?', options: JSON.stringify(['Antivirus software', 'Network firewalls', 'Physical protection — locking rooms and restricting physical access', 'Encryption and passwords']), correct_index: 2, rationale: 'Early computers were isolated systems not connected to the internet. Security focused on physical protection: locking rooms, restricting access, and controlling documentation. There was little need for cybersecurity because computers rarely communicated with one another.' },
    { module_id: mod1.id, position: qpos++, question: 'What significant cybersecurity lesson did the Morris Worm of 1988 teach the world?', options: JSON.stringify(['That antivirus software is unnecessary', 'That even experimental software can have severe unintended consequences, and network monitoring is essential', 'That physical security is the only concern for computer systems', 'That ransomware was already a major threat in the 1980s']), correct_index: 1, rationale: 'The Morris Worm demonstrated that even software not designed to cause damage can replicate uncontrollably and cause massive disruption. It taught that secure software development matters, and that monitoring network traffic is essential.' },
    { module_id: mod1.id, position: qpos++, question: 'How is Artificial Intelligence currently being used as a threat by cybercriminals?', options: JSON.stringify(['AI is only used for defense — it cannot be weaponized by attackers', 'AI is used to generate convincing phishing emails, create deepfakes, automate reconnaissance, and develop adaptive malware', 'AI is only used to repair damaged computer systems', 'AI allows criminals to physically steal hardware more efficiently']), correct_index: 1, rationale: 'AI is being used offensively to generate convincing phishing messages, create deepfake audio and video, automate reconnaissance, personalize social engineering attacks, and improve malware adaptability — the same technologies that strengthen defenses can also increase attack sophistication.' },
    // Threat Actors
    { module_id: mod1.id, position: qpos++, question: 'A government-sponsored group conducting cyber operations to gather national security intelligence is best described as a:', options: JSON.stringify(['Cybercriminal', 'Script kiddie', 'Nation-state actor', 'Hacktivist']), correct_index: 2, rationale: 'Nation-state actors are government-sponsored groups conducting cyber operations on behalf of a country. Their objectives include espionage, intelligence gathering, political influence, critical infrastructure disruption, and military advantage.' },
    { module_id: mod1.id, position: qpos++, question: 'Which type of insider threat involves an employee accidentally sending sensitive information to the wrong recipient?', options: JSON.stringify(['Malicious insider', 'Negligent insider', 'Compromised insider', 'External threat actor']), correct_index: 1, rationale: 'A negligent insider makes accidental mistakes — such as emailing sensitive information to the wrong recipient. Malicious insiders act intentionally; compromised insiders have had their accounts taken over by external attackers.' },
    { module_id: mod1.id, position: qpos++, question: 'What is the purpose of the Reconnaissance stage in the cyber kill chain?', options: JSON.stringify(['To encrypt the target organization\'s files', 'To gather information about the target before launching an attack', 'To remove evidence of an attack after it is complete', 'To demand ransom from the victim']), correct_index: 1, rationale: 'Reconnaissance is the first stage of the cyber kill chain — attackers gather information about the target before launching an attack. This may include researching the organization online, identifying technical vulnerabilities, and mapping the network.' },
    { module_id: mod1.id, position: qpos++, question: 'Threat intelligence is most valuable when it is:', options: JSON.stringify(['Historical, comprehensive, and freely available to the public', 'Timely, relevant to the organization, and actionable', 'Collected only after an incident has occurred', 'Limited to information about nation-state actors']), correct_index: 1, rationale: 'Threat intelligence should be timely (current), relevant (applicable to the organization\'s sector and assets), and actionable (providing enough detail to improve specific defenses or respond to specific threats).' },
    // Digital Transformation
    { module_id: mod1.id, position: qpos++, question: 'What does the "attack surface" of an organization refer to?', options: JSON.stringify(['The total financial value of an organization\'s digital assets', 'All the points where an attacker could attempt to gain unauthorized access to systems, networks, devices, or data', 'The number of employees with administrator access', 'The physical area of the organization\'s office building']), correct_index: 1, rationale: 'The attack surface is the sum of all points where an attacker could attempt to gain unauthorized access. As organizations adopt more digital technologies — cloud services, mobile devices, IoT, remote work — the attack surface grows, creating more potential entry points.' },
    { module_id: mod1.id, position: qpos++, question: 'In cloud computing, under the Shared Responsibility Model, who is responsible for securing the customer\'s data and user identities?', options: JSON.stringify(['Exclusively the cloud provider', 'Exclusively the government regulator', 'The customer organization', 'Hardware manufacturers']), correct_index: 2, rationale: 'Under the Shared Responsibility Model, cloud providers secure the underlying infrastructure. Customers remain responsible for securing their own data, user identities, applications, and configurations deployed in the cloud environment.' },
    { module_id: mod1.id, position: qpos++, question: 'Which of the following is a recommended security control for organizations implementing BYOD policies?', options: JSON.stringify(['Allow unlimited personal device access without restrictions', 'Implement Mobile Device Management (MDM) with encryption and remote wipe capabilities', 'Prohibit all use of technology in the organization', 'Only allow devices purchased in the last 6 months']), correct_index: 1, rationale: 'MDM allows organizations to manage and secure personal devices used for work. Combined with encryption and remote wipe capabilities, it ensures that organizational data can be protected even on personal devices, and erased if a device is lost or stolen.' },
    // Organizations and Targeting
    { module_id: mod1.id, position: qpos++, question: 'Why are healthcare organizations particularly attractive targets for ransomware attackers?', options: JSON.stringify(['Because hospitals store the most publicly available data', 'Because patient safety depends on system availability, creating pressure to restore services quickly — potentially by paying ransom', 'Because healthcare organizations have the weakest IT teams', 'Because medical records contain less valuable information than business records']), correct_index: 1, rationale: 'Healthcare organizations cannot tolerate long service interruptions because patient safety depends on system availability. This creates significant pressure to restore access quickly — even by paying ransom — making them particularly attractive targets.' },
    { module_id: mod1.id, position: qpos++, question: 'Which category of organizational asset includes the people who interact with systems daily?', options: JSON.stringify(['Physical assets', 'Software assets', 'Human assets', 'Information assets']), correct_index: 2, rationale: 'Human assets include employees, volunteers, teachers, students, administrators, executives, contractors, and vendors. Because people interact with systems every day, they can either strengthen or weaken an organization\'s security posture — making them both a critical asset and a potential vulnerability.' },
    { module_id: mod1.id, position: qpos++, question: 'What makes NGOs particularly vulnerable to cyberattacks compared to similarly sized businesses?', options: JSON.stringify(['NGOs have more funding for cybersecurity than businesses', 'NGOs often manage sensitive beneficiary and donor information while operating with limited cybersecurity budgets and high volunteer turnover', 'NGOs are protected from attacks by international law', 'NGOs exclusively use paper-based systems and are therefore less exposed']), correct_index: 1, rationale: 'NGOs combine valuable sensitive data (beneficiary PII, donor records) with significant resource constraints — limited budgets, reliance on volunteers, and often no dedicated security staff. This combination makes them attractive targets with exploitable weaknesses.' },
    // Motivations
    { module_id: mod1.id, position: qpos++, question: 'A criminal group encrypts an organization\'s files and demands cryptocurrency in exchange for the decryption key. What is the primary motivation?', options: JSON.stringify(['Espionage', 'Hacktivism', 'Ransom and extortion', 'Competitive advantage']), correct_index: 2, rationale: 'Ransomware is a form of ransom and extortion — attackers encrypt data and demand payment rather than stealing or destroying it. Unlike espionage or hacktivism, the primary motivation is financial: receiving payment in exchange for restoring access.' },
    { module_id: mod1.id, position: qpos++, question: 'How does a supply chain attack differ from a direct attack on an organization?', options: JSON.stringify(['Supply chain attacks only target financial systems', 'Supply chain attacks compromise a trusted vendor or supplier to gain indirect access to multiple customer organizations', 'Supply chain attacks are always conducted by nation-state actors', 'Supply chain attacks only affect physical goods, not digital systems']), correct_index: 1, rationale: 'A supply chain attack compromises a trusted third party — such as a software vendor or IT service provider — to gain indirect access to that vendor\'s customers. Because the compromised update or service appears legitimate, these attacks can be difficult to detect.' },
    { module_id: mod1.id, position: qpos++, question: 'Why is personally identifiable information (PII) particularly valuable to cybercriminals compared to other stolen data?', options: JSON.stringify(['PII is always encrypted and cannot be misused', 'PII can be changed by the victim immediately after a breach', 'Unlike passwords, PII — such as national ID numbers and dates of birth — cannot easily be changed, making it valuable for long-term criminal use', 'PII is only valuable for espionage purposes']), correct_index: 2, rationale: 'Identity information such as national ID numbers, passport numbers, and dates of birth cannot be changed after a breach — unlike passwords. This makes stolen PII persistently valuable for identity theft, fraud, and blackmail for years after the initial theft.' },
    { module_id: mod1.id, position: qpos++, question: 'An attacker chooses to target a small NGO over a large corporation. Which factor most likely influenced this decision?', options: JSON.stringify(['The NGO has more employees', 'The NGO stores more financial assets', 'The NGO likely has weaker security controls — making it an easier target — despite holding valuable data', 'The NGO operates in multiple countries']), correct_index: 2, rationale: 'Attackers often prefer the path of least resistance. A small NGO may hold valuable personal and donor data while having significantly weaker defenses than a large corporation — making it an attractive target precisely because it is easier to compromise.' },
    // Data Protection
    { module_id: mod1.id, position: qpos++, question: 'What is the key difference between data protection and privacy?', options: JSON.stringify(['They are the same concept with different names', 'Data protection focuses on technical security controls; privacy concerns an individual\'s right to control how their information is collected, used, shared, and retained', 'Privacy only applies to government organizations', 'Data protection only applies to financial information']), correct_index: 1, rationale: 'Data protection refers to the policies, technologies, and practices used to safeguard personal information. Privacy is an individual\'s right to control how information about them is collected, used, shared, and retained. They are closely related but distinct concepts.' },
    { module_id: mod1.id, position: qpos++, question: 'Which of the following is an example of sensitive personal data requiring enhanced protection?', options: JSON.stringify(['An employee\'s job title', 'An email address', 'Biometric information such as fingerprints or facial recognition data', 'A company name']), correct_index: 2, rationale: 'Biometric information is a category of sensitive personal data because unauthorized disclosure could cause significant harm to the individual. Job titles, company names, and professional email addresses are generally not classified as sensitive personal data.' },
    { module_id: mod1.id, position: qpos++, question: 'An NGO stores beneficiary records in a shared cloud folder accessible to every volunteer. Which data protection principle has been violated?', options: JSON.stringify(['Data minimization', 'Least privilege — access should be restricted to those who need it to perform their specific duties', 'Data retention', 'Data encryption']), correct_index: 1, rationale: 'The principle of least privilege requires that users have access only to what they need to perform their specific functions. Granting all volunteers access to all beneficiary records violates this principle and creates unnecessary risk of unauthorized disclosure or misuse.' },
    { module_id: mod1.id, position: qpos++, question: 'Under data protection best practices, what should an organization do with personal information after the required retention period expires?', options: JSON.stringify(['Archive it permanently in a secure system', 'Continue using it for new purposes', 'Securely destroy it — through deletion of electronic files, physical destruction of media, or shredding paper documents', 'Transfer it automatically to a partner organization']), correct_index: 2, rationale: 'After the retention period expires, personal information should be securely destroyed. This may involve secure electronic deletion, physical destruction of storage media, or shredding paper documents — ensuring the information cannot be reconstructed or recovered.' },
    // Case Studies
    { module_id: mod1.id, position: qpos++, question: 'The WannaCry ransomware attack spread rapidly because many organizations had not applied a critical security update. This represents a failure in which NIST CSF function?', options: JSON.stringify(['Respond', 'Recover', 'Protect — specifically the failure to apply patches and maintain up-to-date systems', 'Detect']), correct_index: 2, rationale: 'The NIST CSF Protect function includes implementing safeguards to limit the impact of cybersecurity events. Patch management — applying security updates promptly — is a core Protect activity. WannaCry exploited a known vulnerability for which a patch was already available.' },
    { module_id: mod1.id, position: qpos++, question: 'In the Business Email Compromise case study, why was the attack successful despite appearing suspicious in retrospect?', options: JSON.stringify(['The attacker gained physical access to the building', 'The attack used technical malware to bypass the email system', 'Attackers used urgency and authority — impersonating a senior executive to pressure employees into bypassing normal approval procedures', 'The organization had no email system']), correct_index: 2, rationale: 'BEC attacks succeed through social engineering — using urgency ("act immediately") and authority ("from the Executive Director") to pressure employees into bypassing established procedures. The psychological manipulation is more powerful than technical controls when employees are not trained to recognize it.' },
    { module_id: mod1.id, position: qpos++, question: 'An employee resigns and their system access is not removed for three weeks. This represents a failure in which security control?', options: JSON.stringify(['Patch management', 'Offboarding procedures — access should be disabled immediately when employment ends', 'Encryption', 'Network monitoring']), correct_index: 1, rationale: 'Offboarding procedures should include immediate deactivation of all accounts when employment ends. Delayed account deactivation creates a window during which a former employee — or an attacker who has compromised their credentials — can access organizational systems.' },
    { module_id: mod1.id, position: qpos++, question: 'Which security control would have most directly prevented the vishing (phone-based social engineering) attack described in the case studies?', options: JSON.stringify(['Installing updated antivirus software', 'Implementing firewalls', 'Security awareness training — teaching employees that legitimate IT staff never request passwords, and how to verify caller identity', 'Encrypting the organization\'s hard drives']), correct_index: 2, rationale: 'Vishing is a social engineering attack that exploits human behavior rather than technical vulnerabilities. Security awareness training — teaching employees that legitimate IT staff never ask for passwords, and providing clear procedures for verifying caller identity — is the most direct preventive control.' },
  ]);

  console.log('Module 1 expanded: 8 new lessons and 30 new quiz questions added.');
  process.exit(0);
}

seedExtra().catch(err => { console.error(err); process.exit(1); });
