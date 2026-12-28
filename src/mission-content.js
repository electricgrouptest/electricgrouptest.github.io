// Electric Group's mission and approach: original copy based on the company's
// existing mission material. Illustrations are conceptual, not claims or metrics.
const diagram=(name,body)=>`<svg viewBox="0 0 340 112" role="img" aria-label="${name}" class="eg-cap-diagram"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const label=(x,y,copy)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="middle" font-size="11" font-weight="500">${copy}</text>`;
export const missionContent=[
 {
  title:'Safety comes first',
  copy:'Every successful project starts with people being able to work safely. We take site conditions, safe access, equipment isolation and the operation of the facility seriously, coordinating with the people responsible for the workplace before work begins and as conditions change.',
  details:['Respect for site-specific safety requirements','Clear communication of hazards and responsibilities','Consideration for the people working in and around the facility'],
  graphic:diagram('Safety: people, preparedness and protected work',`
    <path class="eg-cap-line" d="M72 48H134M206 48H268" stroke-opacity=".65"/>
    <path d="M170 8l31 12v20c0 19-13 32-31 42-18-10-31-23-31-42V20z" fill="#fff" fill-opacity=".08"/>
    <path d="m154 46 11 11 22-25" stroke-width="2.5"/>
    <circle cx="48" cy="34" r="9"/><path d="M28 66v-7c0-15 40-15 40 0v7z"/>
    <rect x="273" y="22" width="38" height="48" rx="6"/><path d="m281 36 4 4 6-7m-10 17 4 4 6-7m5-11h7m-7 14h7"/>
    ${label(48,103,'People')}${label(170,103,'Safe work')}${label(292,103,'Preparation')}`)
 },
 {
  title:'Quality in every detail',
  copy:'We want the work we leave behind to be something we can stand behind. Good workmanship means more than a clean appearance: it means suitable equipment, organized installations, accessible systems and attention to the agreed requirements of the project.',
  details:['Workmanship that considers future servicing','Clear identification and organized installations','Verification against the agreed project scope'],
  graphic:diagram('Quality inspection concept: detail, workmanship and verification',`
    <rect x="112" y="8" width="116" height="75" rx="9" fill="#fff" fill-opacity=".06"/>
    <path d="M125 24h57m-57 14h42m-42 14h46m-46 14h58"/>
    <circle cx="210" cy="49" r="27" fill="#15222d"/><path d="m198 49 8 8 16-19" stroke-width="2"/>
    <path class="eg-cap-line" d="M65 47H112M235 47H283" stroke-opacity=".65"/>
    <path d="M44 28h30v30H44zM38 34h42M50 22v42" stroke-opacity=".8"/>
    <circle cx="288" cy="47" r="13"/><path d="m282 47 4 4 8-9"/>
    ${label(58,104,'Detail')}${label(170,104,'Workmanship')}${label(288,104,'Verify')}`)
 },
 {
  title:'Exceptional customer service',
  copy:'Our customers know their businesses best. We listen to what matters to them, whether it is keeping a production line available, planning a building improvement or resolving an ongoing service issue. Clear expectations and honest communication are the foundation of a lasting working relationship.',
  details:['Understand the customer’s priorities before defining scope','Keep the customer informed about changes and timing','Work towards practical outcomes for the facility'],
  graphic:diagram('Customer relationship: listen, understand and respond',`
    <path class="eg-cap-line" d="M72 45H138M202 45H268" stroke-opacity=".7"/>
    <path d="M23 20h58v36H54l-12 12V56H23z" fill="#fff" fill-opacity=".07"/><path d="M33 32h37M33 43h25"/>
    <circle cx="170" cy="43" r="32" fill="#fff" fill-opacity=".08"/><path d="M158 45l9 9 16-22" stroke-width="2.4"/>
    <path d="M259 22h58v35h-16v12l-12-12h-30z" fill="#fff" fill-opacity=".07"/><path d="M269 34h38M269 45h26"/>
    ${label(52,104,'Listen')}${label(170,104,'Understand')}${label(288,104,'Respond')}`)
 },
 {
  title:'Work together, succeed together',
  copy:'An electrical contractor is part of a much larger project team. We value the knowledge and experience of owners, consultants, general contractors, suppliers and fellow trades. Discussing responsibilities and constraints early helps everyone work towards a common goal.',
  details:['Collaborative planning with project partners','Respect for the responsibilities of other trades','Open communication throughout the work'],
  graphic:diagram('Partnerships: owners, contractors, consultants and trades',`
    <path class="eg-cap-line" d="M105 27 148 45M235 27 192 45M105 70 148 53M235 70 192 53"/>
    <rect x="140" y="29" width="60" height="44" rx="10" fill="#fff" fill-opacity=".08"/>
    <path d="m151 53 12-12 7 7 7-7 12 12-9 9-10-8-10 8z"/>
    ${[[85,23],[255,23],[85,73],[255,73]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13"/><circle cx="${x}" cy="${y-3}" r="3"/><path d="M${x-6} ${y+6}q6-10 12 0"/>`).join('')}
    ${label(85,9,'Owners')}${label(255,9,'Consultants')}${label(85,104,'Contractors')}${label(255,104,'Trades')}`)
 },
 {
  title:'Built with tomorrow in mind',
  copy:'A building or industrial facility continues to change long after an installation is complete. Our mission is to support the customer beyond the immediate job, taking a practical view of long-term reliability, maintenance access and the information needed by the people who operate their systems.',
  details:['Consider the life of the installation, not just the construction phase','Support maintainability and future changes','Value continuing relationships over isolated transactions'],
  graphic:diagram('Long-term perspective: continuity and future opportunities',`
    <path class="eg-cap-line" d="M77 48C120 4 220 4 263 48M263 48C220 92 120 92 77 48" stroke-width="1.8"/>
    <path d="m250 35 13 13-17 2m-156 11-13-13 17-2" stroke-width="2"/>
    <rect x="43" y="31" width="34" height="34" rx="7" fill="#fff" fill-opacity=".08"/>
    <path d="M51 49h18m-9-9v18"/>
    <circle cx="170" cy="48" r="21" fill="#fff" fill-opacity=".08"/><path d="M170 36v13l9 5"/>
    <rect x="263" y="31" width="34" height="34" rx="7" fill="#fff" fill-opacity=".08"/><path d="m271 48 6 6 12-16"/>
    ${label(60,102,'Today')}${label(170,102,'Long term')}${label(282,102,'Tomorrow')}`)
 },
 {
  title:'Accountability in Ontario',
  copy:'Led by President Kevin Bermingham, Electric Group has served Ontario businesses since 2004. We respect the standards and responsibilities that guide electrical contracting, including the applicable electrical safety and building requirements. Project-specific obligations should be confirmed with the appropriate authorities and design professionals.',
  details:['<a href="https://esasafe.com/role/oesc/" target="_blank" rel="noopener noreferrer">Ontario Electrical Safety Code ↗</a>','<a href="https://www.ontario.ca/laws/regulation/240163" target="_blank" rel="noopener noreferrer">Ontario Building Code ↗</a>','<a href="https://www.ontario.ca/laws/regulation/990164" target="_blank" rel="noopener noreferrer">Electrical safety administration ↗</a>'],
  graphic:diagram('Accountability: documentation, agreed requirements and responsibility',`
    <rect x="111" y="8" width="118" height="75" rx="8" fill="#fff" fill-opacity=".05"/>
    <path d="M125 23h66M125 36h47M125 50h52M125 64h44"/>
    <path class="eg-cap-line" d="M50 49h61M229 49h59" stroke-opacity=".65"/>
    <circle cx="50" cy="49" r="18"/><path d="M43 49l5 5 10-13"/>
    <path d="M281 30h14v14h-14zM274 44h28v23h-28z"/>
    ${label(50,103,'Commitment')}${label(170,103,'Standards')}${label(288,103,'Responsibility')}`)
 }
];
