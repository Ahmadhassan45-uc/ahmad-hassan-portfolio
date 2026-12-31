{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const logo = n => `assets/logos/${n}`;
const tile = n => `<img class="tile" src="${logo(n)}" alt="" loading="lazy">`;

/* ---------- links and video ---------- */
const link = (sel, url) => $$(sel).forEach(a => { a.href = url; if (url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; } });
link('[data-book]', CONFIG.booking);
link('[data-linkedin]', CONFIG.linkedin);
link('[data-email]', 'mailto:' + CONFIG.email);
$('#mail').textContent = CONFIG.email;
$('#copy').onclick = async e => {
  try { await navigator.clipboard.writeText(CONFIG.email); e.target.textContent = 'Copied'; }
  catch { e.target.textContent = 'Select the address to copy it'; }
  setTimeout(() => e.target.textContent = 'Copy email', 2000);
};
const video = CONFIG.introVideo || CONFIG.clayVideo;
if (video) $('#player').src = video.replace('/share/', '/embed/').split('?')[0] + '?hideEmbedTopBar=true&hide_share=true';
if (video) link('#video-link', video);
else $$('#video, nav a[href="#video"]').forEach(e => e.remove());
if (!CONFIG.clayVideo) $$('[data-loom]').forEach(e => e.remove());
if (CONFIG.introVideo) {
  $('.player').classList.add('wide');
  $('#video-title').textContent = 'Meet me in 90 seconds';
  $('#video-text').textContent = 'Who I am, what I build, and how one lead moves from a list to a booked call.';
  $('#video-points').remove();
  if (CONFIG.clayVideo) link('[data-loom]', CONFIG.clayVideo);
}

/* ---------- menu ---------- */
const nav = $('#nav'), menu = $('.menu');
const setMenu = open => { nav.classList.toggle('show', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.onclick = () => setMenu(!nav.classList.contains('show'));
nav.onclick = e => e.target.closest('a') && setMenu(false);
addEventListener('keydown', e => e.key == 'Escape' && setMenu(false));
const spy = new IntersectionObserver(es => es.forEach(e => {
  const a = nav.querySelector(`a[href="#${e.target.id}"]`);
  if (a) a.classList.toggle('on', e.isIntersecting);
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* ---------- hero picture ---------- */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const nodes = [['clay.png', 60, 60], ['linkedin.svg', 160, 135], ['n8n.svg', 40, 190], ['claude.svg', 150, 265], ['heyreach.png', 45, 335], ['smartlead.png', 155, 400], ['hubspot.svg', 50, 475], ['zapier.svg', 165, 535]];
$('#flow').innerHTML = nodes.map(([n, x, y], i) => {
  const d = `M${x} ${y} C${x + 130} ${y} 190 290 285 290`;
  return `<path d="${d}" fill="none" stroke="#6FA38C" stroke-width="2" opacity=".6"/>` +
    (still ? '' : `<circle r="5" fill="#F6CF57"><animateMotion dur="${3 + i % 3 * .7}s" begin="-${i * .8}s" repeatCount="indefinite" path="${d}"/></circle>`);
}).join('') + nodes.map(([n, x, y]) => `<rect x="${x - 31}" y="${y - 31}" width="62" height="62" rx="16" fill="#fff"/><image href="${logo(n)}" x="${x - 20}" y="${y - 20}" width="40" height="40"/>`).join('');

/* ---------- results ---------- */
const rows = [['connection requests', 'accepted', 2054, 586], ['messages', 'replies', 704, 278], ['InMails', 'replies', 1094, 103]];
$('#bars').innerHTML = rows.map(([a, b, n, k]) => {
  const p = (k / n * 100).toFixed(1);
  return `<div class="row"><p><b>${k.toLocaleString('en-US')} ${b}</b> from ${n.toLocaleString('en-US')} ${a}</p><div class="track"><div class="fill" style="width:${p}%"></div></div><strong>${p}%</strong></div>`;
}).join('');

if (CONFIG.emailsSent) $('#n1').innerHTML = `<b>${CONFIG.emailsSent}</b><span>cold emails sent</span>`;
if (CONFIG.emailPositive) $('#n2').innerHTML = `<b>${CONFIG.emailPositive}</b><span>positive replies on email</span>`;

/* ---------- sequences ---------- */
$('#seqs').innerHTML = [
  ['Hiring', 'Two new sales reps in Berlin.', 'Who builds their lead list?', 'I can send 20 names they could call on day one.'],
  ['Funding', 'You raised in May. Now comes the pipeline target.', 'Is outbound part of the plan?', 'I mapped three markets you could open first.'],
  ['New leader', 'First 90 days as VP Sales.', 'Keeping the old outbound, or starting fresh?', 'Want the five checks I would run first?'],
  ['New tool', 'You just moved to HubSpot.', 'Are replies landing in it on their own?', 'I can show you the setup in five minutes.'],
  ['LinkedIn post', 'You wrote that cold email is dead.', 'What was the last one you answered?', 'Here is the two-line version I would send you.']
].map(([k, a, b, f]) => `<article><h3>${k}</h3><div class="mailbox"><p>${a}</p><p>${b}</p></div><p class="fu"><b>Follow-up</b>${f}</p></article>`).join('');

/* ---------- system demo ---------- */
const S = [
  { n: 'Signal', l: 'clay.png', t: 'Find a reason to reach out', p: 'Clay and Sales Navigator show companies that match the ideal customer and have just changed something.', a: 'Clay checks each account for new roles, funding and team changes.', m: 'I choose which signals matter for the offer.', f: 'Signal', v: 'Hiring two sales reps in Berlin' },
  { n: 'Email', l: 'gmail.png', t: 'Get an address that works', p: 'If one provider has no result, the next one is asked. Every address is verified before it is used.', a: 'A waterfall tries each provider in turn, then checks the result.', m: 'I leave out anything risky, to protect the sending domain.', f: 'Work email', v: 'Found and verified' },
  { n: 'Research', l: 'claude.svg', t: 'Read before writing', p: 'Claude reads the website, the job ads and recent posts, then gives me a short brief with its sources.', a: 'Claude scores the fit and says why.', m: 'I check the brief. A fact with no source stays out.', f: 'Fit score', v: '8 of 10, new team needs a list' },
  { n: 'Message', l: 'openai.svg', t: 'Say one relevant thing', p: 'One fact, one problem, one question. Short enough to read on a phone.', a: 'AI drafts from the brief and the client’s tone of voice.', m: 'I review and approve the copy before a campaign goes out.', f: 'Opening line', v: '“Saw you’re hiring two reps in Berlin.”' },
  { n: 'Outreach', l: 'heyreach.png', t: 'Email and LinkedIn together', p: 'Instantly or Smartlead sends the emails. HeyReach runs LinkedIn. A reply on either one stops both.', a: 'The tools handle timing, limits and follow-ups.', m: 'I test one change at a time and keep what gets replies.', f: 'Sequence', v: 'Day 3, LinkedIn accepted' },
  { n: 'Reply', l: 'slack.png', t: 'Answer while they care', p: 'Each reply is sorted and sent to Slack with the company facts beside it.', a: 'The reply is labelled: interested, later, wrong person or no.', m: 'I answer interested people myself and offer a time.', f: 'Reply', v: '“Sure, can we talk Thursday?”' },
  { n: 'Booked', l: 'calendar.png', t: 'The call is on the calendar', p: 'The meeting, notes and next step go into HubSpot, so the salesperson starts prepared.', a: 'Zapier, Make or n8n updates the CRM.', m: 'I check the handover and feed the result back into the list.', f: 'Meeting', v: 'Thursday, 3:00 PM' }
];
let cur = 0;
$('#steps').innerHTML = S.map((s, i) => `<button role="tab" id="tab${i}" aria-controls="stage" data-i="${i}">${tile(s.l)}${s.n}</button>`).join('');
const show = (i, focus) => {
  cur = i; const s = S[i], last = i == S.length - 1;
  $$('#steps button').forEach((b, j) => { b.setAttribute('aria-selected', j == i); b.tabIndex = j == i ? 0 : -1; });
  const tab = $('#tab' + i), box = $('#steps');
  if (focus) tab.focus({ preventScroll: true });
  if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: tab.offsetLeft - box.offsetLeft - 60, behavior: still ? 'auto' : 'smooth' });
  $('#stage').setAttribute('aria-labelledby', 'tab' + i);
  $('#stage').innerHTML = `<h3>${s.t}</h3><p>${s.p}</p><div class="who"><div><b>Tools</b><span>${s.a}</span></div><div><b>Me</b><span>${s.m}</span></div></div><button class="btn" type="button">${last ? 'Start again' : 'Next: ' + S[i + 1].n.toLowerCase()}</button>`;
  $('#stage .btn').onclick = () => show(last ? 0 : i + 1);
  $('#card').innerHTML = `<h3>Dana Reyes</h3><p>VP Sales, Fernhill (example)</p><dl>${S.map((x, j) => `<div class="${j == i ? 'new' : j > i ? 'empty' : ''}"><dt>${x.f}</dt><dd>${j > i ? 'Waiting' : x.v}</dd></div>`).join('')}</dl>`;
};
$('#steps').onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); };
$('#steps').onkeydown = e => {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (d) { e.preventDefault(); show((cur + d + S.length) % S.length, true); }
};
show(0);

/* ---------- work ---------- */
$('#chain').innerHTML = [['Find', 'UK banking and investment banking companies, by size and followers'], ['Enrich', 'Names, domains, LinkedIn profiles and recent posting activity'], ['Understand', 'AI works out each company’s niche and its top creators'], ['Write', 'Two messages per lead, matched to their niche and audience'], ['Verify', 'An email waterfall finds and checks each address'], ['Send', 'Only complete leads go into Smartlead']].map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
$('#funnel').innerHTML = [['15,000+', 'companies matched the search', 100], ['200', 'got the cheap checks', 90], ['50', 'got the full AI research', 80], ['12', 'qualified leads with contact details', 70]].map(([a, b, w]) => `<li style="width:${w}%"><b>${a}</b>${b}</li>`).join('');
$('#clips').innerHTML = ['How Claude connects to your tools', 'An enrichment waterfall, step by step', 'One lead, from signal to booked call', 'One sales call, five uses'].map((t, i) => `<figure><video controls muted playsinline preload="none" poster="assets/clip-${i + 1}.jpg" src="assets/clip-${i + 1}.mp4" aria-label="${t}"></video><figcaption>${t}</figcaption></figure>`).join('');
$$('#clips video').forEach(v => v.onplay = () => $$('#clips video').forEach(o => o != v && o.pause()));

/* ---------- experience ---------- */
$('#jobs').innerHTML = [
  ['GTM Engineer, Chrysales', 'June 2026 to now, remote for Berlin', ['Run the company’s own outbound and client campaigns, from onboarding to booked calls', 'Build Clay and Sales Navigator workflows for research, enrichment and personalisation', 'Connect outreach and CRM tools with Claude, MCP and APIs']],
  ['Management Trainee Officer, TMC (TallyMarks Consulting)', 'January to June 2026, Islamabad', ['Gathered requirements, checked data and supported users in a university SAP rollout']],
  ['Business Development Executive, AH Group of Companies', 'September to December 2025, Mardan', ['Closed 2 real estate deals worth PKR 3M+ in the first month']],
  ['Branch Manager, Part-Ex Technologies', 'June to December 2024, Mardan', ['Won 15+ new accounts and looked after 100+ existing clients', 'Made 120+ client visits', 'Built Google Sheets trackers for leads, sales and stock']],
  ['Training: GTM internship, Kinetyca', '2026, one month online', ['Practised email and LinkedIn outreach, and email deliverability']],
  ['BBA (Hons), Institute of Management Sciences', '2021 to 2025, Peshawar', ['Finished 6th in the batch, with a partial scholarship']]
].map(([t, w, l]) => `<li><h3>${t}</h3><p class="when">${w}</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></li>`).join('');

/* ---------- tools ---------- */
$('#toolgrid').innerHTML = [
  ['Find and enrich', [['Clay', 'clay.png'], ['Sales Navigator', 'linkedin.svg'], ['Apollo'], ['Hunter'], ['Lusha'], ['ZoomInfo']]],
  ['Reach out', [['Instantly'], ['HeyReach', 'heyreach.png'], ['Smartlead', 'smartlead.png'], ['Lemlist'], ['Reply.io'], ['Outreach.io']]],
  ['Think and write', [['Claude', 'claude.svg'], ['MCP and APIs'], ['PowerShell']]],
  ['Automate', [['Zapier', 'zapier.svg'], ['Make', 'make.svg'], ['n8n', 'n8n.svg']]],
  ['Protect sending', [['NeverBounce'], ['ZeroBounce'], ['Google Postmaster']]],
  ['Track and report', [['HubSpot', 'hubspot.svg'], ['Salesforce', 'salesforce.svg'], ['Google Sheets', 'googlesheets.svg'], ['Excel'], ['Power BI']]]
].map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map(([n, f]) => `<li>${f ? tile(f) : ''}${n}</li>`).join('')}</ul></div>`).join('');
}
