// Electric Group's own service groups and documented project experience.
// These are schematic illustrations, not measured performance or wiring diagrams.
const diagram=(label,body)=>`<svg viewBox="0 0 340 112" role="img" aria-label="${label}" class="eg-cap-diagram"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const label=(x,y,copy)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="middle" font-size="11" font-weight="500">${copy}</text>`;
export const capabilityContent=[
 {
  title:'Electrical power & distribution',
  copy:'We support commercial and industrial facilities with electrical construction, upgrades and medium- and low-voltage distribution. From the installation of distribution equipment to the connection of major machinery, our work is planned around the facility, its electrical infrastructure and the demands of day-to-day operation.',
  details:['Medium- and low-voltage distribution equipment','15 kV terminations and electrical construction','Equipment connections, retrofits and maintenance'],
  graphic:diagram('Conceptual power distribution: incoming supply, switchgear and facility equipment',`
  <path class="eg-cap-line" d="M40 43H300M110 43V71M230 43V71"/>
  <rect x="23" y="25" width="34" height="36" rx="6" fill="#fff" fill-opacity=".08"/>
  <path d="m43 28-12 17h10l-3 14 12-18H40z"/>
  <rect x="143" y="17" width="54" height="52" rx="7" fill="#fff" fill-opacity=".08"/>
  <path d="M152 29h36M152 40h36M152 51h36"/><circle cx="181" cy="29" r="2" fill="currentColor"/>
  <rect x="280" y="24" width="40" height="38" rx="6" fill="#fff" fill-opacity=".08"/>
  <path d="M287 53V35l10 6V35l10 6v12z"/>
  <circle cx="110" cy="71" r="4" fill="currentColor"/><circle cx="230" cy="71" r="4" fill="currentColor"/>
  ${label(40,98,'Incoming supply')}${label(170,98,'Switchgear')}${label(300,98,'Facility loads')}`)
 },
 {
  title:'Communications infrastructure',
  copy:'Reliable connectivity starts with the physical network. Electric Group provides voice and data cabling for commercial and industrial environments, coordinating communications pathways, equipment locations and connections with the building’s other services so the installation is practical to operate and maintain.',
  details:['Voice and data cabling','Structured pathways and rack coordination','Identification, testing and project documentation'],
  graphic:diagram('Communications topology connecting the communications rack to work areas and equipment',`
  <rect x="133" y="10" width="74" height="36" rx="7" fill="#fff" fill-opacity=".08"/>
  <path d="M143 22h54M143 34h54"/><circle cx="151" cy="22" r="2" fill="currentColor"/><circle cx="151" cy="34" r="2" fill="currentColor"/>
  <path class="eg-cap-line" d="M170 46V59H51V75M170 59V75M170 59H289V75"/>
  ${[51,170,289].map(x=>`<rect x="${x-19}" y="75" width="38" height="22" rx="4"/><path d="M${x-10} 86h20"/>`).join('')}
  ${label(51,108,'Work areas')}${label(170,108,'Devices')}${label(289,108,'Equipment')}`)
 },
 {
  title:'Controls & automation',
  copy:'The right controls make equipment work together. We design and fabricate control panels, program and integrate PLCs and variable frequency drives, and support building automation controls. Our approach considers how equipment communicates, how operators use it and how the control system fits into the larger facility.',
  details:['Control panel design and fabrication','PLC programming and VFD integration','Building automation and equipment interfaces'],
  graphic:diagram('Conceptual controls flow: inputs, programmable logic, drives and equipment, with feedback',`
  <path class="eg-cap-line" d="M38 42H304M304 65V83H38V66" stroke-dasharray="5 4"/>
  <path d="M165 83l7-4v8z" fill="currentColor"/>
  ${[38,126,214,302].map(x=>`<rect x="${x-24}" y="21" width="48" height="42" rx="6" fill="#fff" fill-opacity=".08"/>`).join('')}
  <path d="M24 42h9l4-11 8 22 4-11h4M113 33h26v18h-26zM119 29v-4M132 29v-4M119 55v4M132 55v4M200 48q7-19 14 0t14 0"/>
  <circle cx="302" cy="42" r="11"/><path d="M302 31v22M291 42h22"/>
  ${label(38,105,'Inputs')}${label(126,105,'PLC')}${label(214,105,'VFD')}${label(302,105,'Equipment')}`)
 },
 {
  title:'Maintenance & technical service',
  copy:'Existing installations need attention long after construction is finished. Our maintenance and service work addresses electrical faults, equipment problems and lighting requirements. We also provide thermography, helping facility teams investigate abnormal temperature patterns and plan appropriate follow-up work.',
  details:['On-demand fault finding and troubleshooting','Lighting maintenance and sales','Thermographic inspections and service planning'],
  graphic:diagram('Maintenance concept: inspect, diagnose and service',`
  <path class="eg-cap-line" d="M82 61C112 61 112 32 142 32H198C228 32 228 61 258 61"/>
  <circle cx="53" cy="57" r="26" fill="#fff" fill-opacity=".05"/><circle cx="53" cy="57" r="15"/><path d="M53 42v8M53 64v8M38 57h8M60 57h8"/>
  <rect x="139" y="10" width="62" height="53" rx="7" fill="#fff" fill-opacity=".05"/><path d="M148 39h9l7-14 8 27 8-13h12"/>
  <circle cx="287" cy="57" r="26" fill="#fff" fill-opacity=".05"/><path d="m277 56 8 8 14-18"/>
  ${label(53,104,'Inspect')}${label(170,104,'Diagnose')}${label(287,104,'Service')}`)
 },
 {
  title:'From planning to handover',
  copy:'A successful installation depends on more than the equipment itself. We coordinate electrical, communications and controls work with the owner, consultants, contractors and equipment suppliers, taking account of access, sequencing, operating requirements and the information needed at handover.',
  details:['Scope, equipment and access coordination','Work sequencing in active facilities','Functional checks and agreed handover records'],
  graphic:diagram('Project delivery sequence: understand scope, coordinate, install, hand over',`
  <path class="eg-cap-line" d="M31 46H309" stroke-opacity=".65"/>
  ${[31,124,216,309].map((x,i)=>`<circle cx="${x}" cy="46" r="17" fill="#fff" fill-opacity=".10"/><circle cx="${x}" cy="46" r="${i===0?5:3}" fill="currentColor"/>`).join('')}
  <path d="M31 29V15H124V29M124 63V77H216V63M216 29V15H309V29" stroke-opacity=".65"/>
  ${label(31,105,'Scope')}${label(124,105,'Coordinate')}${label(216,105,'Install')}${label(309,105,'Handover')}`)
 },
 {
  title:'Experience across industries',
  copy:'Electric Group serves businesses across the GTA and beyond. Our experience spans production facilities, transportation-related equipment, commercial buildings and specialised customer installations. We understand that each facility has its own operating priorities and technical requirements.',
  details:['Food production and manufacturing','Healthcare and commercial property','Construction, OEMs and industrial equipment'],
  graphic:'<div class="eg-cap-experience" aria-label="Electric Group established in 2004"><strong>2004</strong><div><span>Established in Ontario</span><small>Commercial &amp; industrial electrical contracting</small></div></div>'
 }
];
