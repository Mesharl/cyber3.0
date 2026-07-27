'use strict';
// Standalone seed — adds Lesson 7 (NIST CSF 2.0 Introduction) to Module 1
// Run after seed.js and seed_module1_extra.js
const db = require('./index');

async function seedNIST() {
  const mod1 = await db('modules').where({ position: 1 }).first();
  if (!mod1) { console.error('Module 1 not found — run seed.js first.'); process.exit(1); }

  const existing = await db('lessons').where({ module_id: mod1.id }).orderBy('position', 'desc').first();
  const pos = existing ? existing.position + 1 : 15;

  await db('lessons').insert({
    module_id: mod1.id, position: pos, duration_minutes: 120,
    title: 'Introduction to Cybersecurity Frameworks: NIST CSF 2.0 in Depth',
    content: `<h2>Introduction to Cybersecurity Frameworks</h2>
<p>Without a structured approach, cybersecurity becomes reactive and inconsistent. Organizations make ad hoc decisions, focus only on the most obvious risks, and struggle to measure progress. Cybersecurity frameworks solve this problem by providing a common language, a structured set of practices, and a measurable way to assess and improve security over time.</p>

<h3>What Is a Cybersecurity Framework?</h3>
<p>A cybersecurity framework is a set of guidelines, standards, and best practices designed to help organizations manage cybersecurity risk. Frameworks are typically:</p>
<ul>
  <li><strong>Outcome-focused</strong> — they describe what good security looks like, not which specific technology to buy</li>
  <li><strong>Scalable</strong> — applicable to organizations of any size or sector</li>
  <li><strong>Voluntary</strong> — organizations choose to adopt them, though regulators and donors increasingly expect it</li>
  <li><strong>Common language</strong> — enabling staff, leadership, and external partners to discuss security meaningfully</li>
</ul>

<h3>Why NGOs Specifically Benefit from Frameworks</h3>
<p>Many NGOs lack dedicated cybersecurity staff. Frameworks provide structure that non-specialists can follow. They also satisfy donor requirements — many international donors now require grantees to demonstrate a structured approach to data protection and cybersecurity. The NIST CSF 2.0 is free, publicly available, and widely recognized.</p>

<h3>The NIST Cybersecurity Framework 2.0 — Six Core Functions</h3>
<p>NIST CSF 2.0 introduced a sixth function — <strong>GOVERN</strong> — reflecting the recognition that cybersecurity is a leadership and governance responsibility, not merely a technical one.</p>

<table>
  <tr><th>Function</th><th>Purpose</th><th>NGO Example</th></tr>
  <tr>
    <td><strong>GOVERN</strong></td>
    <td>Establish and monitor the organization's cybersecurity risk management strategy, policies, and roles. This is the overarching function — it ensures cybersecurity is treated as a leadership priority.</td>
    <td>The board approves a cybersecurity policy; the Executive Director designates a security focal point; cybersecurity is included in organizational risk registers</td>
  </tr>
  <tr>
    <td><strong>IDENTIFY</strong></td>
    <td>Understand the organization's assets, the risks affecting them, and current capabilities for managing those risks. You cannot protect what you do not know you have.</td>
    <td>Creating an inventory of all devices, cloud accounts, and data stores; documenting which systems hold PII; conducting a risk assessment</td>
  </tr>
  <tr>
    <td><strong>PROTECT</strong></td>
    <td>Implement safeguards to limit or prevent the impact of a cybersecurity event. Protective controls reduce the likelihood of a successful attack.</td>
    <td>Enabling MFA on all accounts; encrypting beneficiary databases; conducting annual phishing awareness training; implementing access controls</td>
  </tr>
  <tr>
    <td><strong>DETECT</strong></td>
    <td>Develop and implement activities to identify cybersecurity events as they occur — ideally in real time rather than days or weeks later.</td>
    <td>Enabling login alerts in Microsoft 365; reviewing access logs monthly; monitoring for unusual file downloads or sharing activity</td>
  </tr>
  <tr>
    <td><strong>RESPOND</strong></td>
    <td>Take action when a cybersecurity event is detected. Effective response limits the damage and prevents escalation.</td>
    <td>Documented incident response procedures; clear roles for who to contact when an incident occurs; process for isolating compromised accounts</td>
  </tr>
  <tr>
    <td><strong>RECOVER</strong></td>
    <td>Restore capabilities and services impaired by a cybersecurity event. Recovery planning ensures business continuity after an incident.</td>
    <td>Regular verified backups stored separately; tested restore procedures; a communication plan for notifying donors and partners during recovery</td>
  </tr>
</table>

<h3>NIST CSF 2.0 Maturity Tiers</h3>
<table>
  <tr><th>Tier</th><th>Name</th><th>Characteristics</th><th>Where Most Small NGOs Start</th></tr>
  <tr><td>1</td><td>Partial</td><td>Risk management is not formalized. Practices are ad hoc and reactive. Little awareness of cybersecurity risk at leadership level.</td><td>Yes — this is the starting point for most resource-constrained NGOs</td></tr>
  <tr><td>2</td><td>Informed</td><td>Risk management practices are approved by management but not consistently implemented across the organization.</td><td>Achievable within 6–12 months with focused effort</td></tr>
  <tr><td>3</td><td>Repeatable</td><td>Practices are formally documented as policy, regularly updated, and consistently applied. Cybersecurity improvements are planned.</td><td>Target for established NGOs with donor compliance requirements</td></tr>
  <tr><td>4</td><td>Adaptive</td><td>Cybersecurity practices are continuously refined based on lessons learned. Security is embedded in organizational culture. Real-time adaptation to threats.</td><td>Advanced — typically larger or security-mature organizations</td></tr>
</table>

<h3>Applying NIST CSF 2.0 — NGO Practical Example</h3>
<p>A community NGO with 20 staff members and 50 volunteers uses Microsoft 365, stores beneficiary records in SharePoint, and conducts online fundraising. Here is how the six functions apply:</p>
<ul>
  <li><strong>GOVERN:</strong> The Executive Director assigns one staff member as the security focal point. A simple cybersecurity policy is adopted and communicated to all staff and volunteers.</li>
  <li><strong>IDENTIFY:</strong> An asset inventory is created — all laptops, mobile devices, cloud accounts, and data stores are listed. A risk register identifies the top five threats to beneficiary data.</li>
  <li><strong>PROTECT:</strong> MFA is enabled on all Microsoft 365 accounts. SharePoint permissions are reviewed and tightened. Annual phishing awareness training is conducted for all staff and volunteers.</li>
  <li><strong>DETECT:</strong> Microsoft 365 login alerts are configured to notify the security focal point of unusual access. Audit logs are reviewed quarterly.</li>
  <li><strong>RESPOND:</strong> A one-page incident response guide is prepared — detailing who to call, how to isolate a compromised account, and when to notify the ODPC.</li>
  <li><strong>RECOVER:</strong> OneDrive backup is verified as active for all staff accounts. A monthly backup test confirms files can be restored within 24 hours.</li>
</ul>

<h3>Using CSF to Prioritize with Limited Resources</h3>
<p>For NGOs with limited budgets, the framework helps prioritize spending. Start with IDENTIFY — know your assets. Then GOVERN — get leadership commitment. Then PROTECT with the highest-impact, lowest-cost controls: MFA (free in Microsoft 365), strong password policies, and basic phishing training. Detection, response, and recovery can be built incrementally as resources allow.</p>

<h3>Other Relevant Frameworks</h3>
<ul>
  <li><strong>ISO/IEC 27001:</strong> International standard for information security management systems — more formal and certifiable, but resource-intensive</li>
  <li><strong>CIS Controls:</strong> 18 prioritized security controls from the Center for Internet Security — practical and implementation-focused</li>
  <li><strong>Kenya DPA 2019:</strong> Not a cybersecurity framework per se, but provides legal obligations that complement NIST CSF for Kenyan organizations</li>
</ul>
<p>NIST CSF 2.0 is the recommended starting framework for NGOs because it is free, flexible, outcome-focused, and widely recognized by donors and partners.</p>`,
  });

  // NIST-specific quiz questions
  const existingQ = await db('quiz_questions').where({ module_id: mod1.id }).orderBy('position', 'desc').first();
  const qpos = existingQ ? existingQ.position + 1 : 40;

  await db('quiz_questions').insert([
    { module_id: mod1.id, position: qpos, question: 'Which newly added NIST CSF 2.0 function recognizes that cybersecurity is a leadership and governance responsibility, not just a technical one?', options: JSON.stringify(['Identify', 'Protect', 'Govern', 'Respond']), correct_index: 2, rationale: 'GOVERN was added as the sixth function in NIST CSF 2.0. It requires organizations to establish and monitor their cybersecurity risk management strategy, policies, and roles — making clear that cybersecurity starts with leadership commitment, not just technical controls.' },
    { module_id: mod1.id, position: qpos + 1, question: 'An NGO conducting an asset inventory of all its devices, cloud accounts, and data stores is performing which NIST CSF 2.0 function?', options: JSON.stringify(['Protect', 'Recover', 'Identify', 'Detect']), correct_index: 2, rationale: 'The IDENTIFY function focuses on understanding the organization\'s assets, risks, and current capabilities. Creating an asset inventory is a foundational IDENTIFY activity — you cannot protect what you do not know you have.' },
    { module_id: mod1.id, position: qpos + 2, question: 'Which NIST CSF 2.0 maturity tier is described as "ad hoc and reactive, with no formalized risk management practices"?', options: JSON.stringify(['Tier 2 — Informed', 'Tier 3 — Repeatable', 'Tier 4 — Adaptive', 'Tier 1 — Partial']), correct_index: 3, rationale: 'Tier 1 — Partial describes organizations where risk management is not formalized, practices are ad hoc and reactive, and there is little awareness of cybersecurity risk at the leadership level. This is where most small NGOs begin their cybersecurity journey.' },
    { module_id: mod1.id, position: qpos + 3, question: 'A small NGO has limited resources. Using the NIST CSF 2.0 as a guide, which combination of actions represents the highest-impact, lowest-cost starting point?', options: JSON.stringify(['Purchase enterprise SIEM software and hire a dedicated CISO', 'Enable MFA on all accounts, establish a basic security policy, and conduct phishing awareness training', 'Replace all hardware with new equipment', 'Focus exclusively on physical security controls such as door locks']), correct_index: 1, rationale: 'For resource-constrained NGOs, the highest-impact, lowest-cost starting controls are: enabling MFA (free or low-cost, blocks 99.9% of automated attacks), establishing a basic security policy (GOVERN), and phishing awareness training (PROTECT). These address the most common attack vectors without significant financial investment.' },
    { module_id: mod1.id, position: qpos + 4, question: 'Which NIST CSF 2.0 function covers creating a documented incident response procedure and knowing who to contact when a security event occurs?', options: JSON.stringify(['Identify', 'Protect', 'Detect', 'Respond']), correct_index: 3, rationale: 'The RESPOND function covers taking action when a cybersecurity event is detected. This includes having documented incident response procedures, clear roles for who to contact, and processes for containing and managing incidents to limit damage.' },
  ]);

  console.log('NIST CSF lesson and 5 quiz questions added to Module 1.');
  process.exit(0);
}

seedNIST().catch(err => { console.error(err); process.exit(1); });
