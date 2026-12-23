import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const phone = '+19786502203';
const phoneTel = '+19786502203';
const today = '2026-12-08';
const businessDescription = 'I help small and medium-sized businesses get found, trusted and chosen online through local SEO, review management and social media, serving small and medium-sized businesses across Texas and the US.';

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function layout({ title, description, canonical, image, body, jsonLd = [], robots = 'index, follow' }) {
  const ld = jsonLd.map((item) => `<script type="application/ld+json">${JSON.stringify(item)}</script>`).join('\n');
  return `<!doctype html>
<html lang="en-US">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#F5F7FB">
  <script>(function(){var t='light';try{var s=localStorage.getItem('visibl-theme');if(s==='dark'||s==='light')t=s;var f=localStorage.getItem('visibl-sfx');document.documentElement.setAttribute('data-sfx',f==='off'?'off':'on')}catch(e){document.documentElement.setAttribute('data-sfx','on')}document.documentElement.setAttribute('data-theme',t);document.querySelector('meta[name="theme-color"]').setAttribute('content',t==='dark'?'#0A1128':'#F5F7FB')})()</script>
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${image}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="/styles/static.css" as="style">
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/static.css">
  <link rel="alternate" type="application/rss+xml" title="Visibl Digital Blog" href="/blog/feed.xml">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261223">
  <!-- TODO-DATA: add verified Visibl social profile URLs to the sameAs JSON-LD array. -->
  ${ld}
</head>
<body>
  <header class="nav"><div class="container nav-inner">
    <a class="brand" href="/">Visibl <span>Digital</span></a>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="/services">Services</a><a href="/industries">Industries</a><a href="/about">About</a><a href="/contact">Contact</a>
    </nav>
    <div class="nav-actions">
      <button id="themeBtn" type="button" class="icon-btn" data-sound="select" aria-pressed="false" aria-label="Turn lights off (switch to dark mode)">
        <svg class="ico-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="ico-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <button id="sfxBtn" type="button" class="icon-btn sound-toggle" data-sound="off" aria-pressed="true" aria-label="Turn click sound off">
        <svg class="ico-vol-on" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        <svg class="ico-vol-off" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
      </button>
      <a class="phone-link" href="tel:${phoneTel}" data-sound="success">${phone}</a>
    </div>
  </div></header>
  <div class="container freshness">Last updated: ${today}</div>
  ${body}
  <footer class="footer"><div class="container footer-grid">
    <div><a class="brand" href="/">Visibl <span>Digital</span></a><p>${businessDescription}</p></div>
    <div><h2>Services</h2><a href="/services/local-seo">Local SEO</a><a href="/services/review-management">Review management</a><a href="/services/social-media-management">Social media management</a></div>
    <div><h2>Pages</h2><a href="/industries">Industries</a><a href="/industries/roofing">Roofing</a><a href="/industries/clinics">Clinics</a><a href="/industries/products-services-smes">Products &amp; Services SMEs</a><a href="/about">About</a><a href="/contact">Contact</a></div>
    <div><h2>Contact</h2><a href="mailto:info@visibl.digital">info@visibl.digital</a><a href="tel:${phoneTel}">${phone}</a><a href="/audit">Free digital audit</a></div>
  </div></footer>
  <a class="sticky-call" href="tel:${phoneTel}" aria-label="Call Visibl Digital" data-sound="success">Call ${phone}</a>
  <script src="/site-interactions.js"></script>
</body>
</html>`;
}

const organization = {
  '@context':'https://schema.org','@type':'ProfessionalService','name':'Visibl Digital','url':'https://visibl.digital/',
  'email':'info@visibl.digital','telephone':phone,
  'description':businessDescription,
  'areaServed':[{'@type':'Country','name':'United States'},{'@type':'State','name':'Texas'}],
  'sameAs':['https://www.linkedin.com/in/joshua-momanyi-a5b19a261/']
};
const website = {'@context':'https://schema.org','@type':'WebSite','name':'Visibl Digital','url':'https://visibl.digital/'};

function breadcrumb(items) {
  return {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':items.map((item,index)=>({'@type':'ListItem','position':index+1,'name':item.name,'item':item.url}))};
}

function writePage(route, html) {
  const dir = path.join(publicDir, route === '/' ? '' : route.replace(/^\//, ''));
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),html);
}

function servicePage({route,title,description,h1,answer,includes,steps,forWho,notFor,faqs,related}) {
  const faqsHtml=faqs.map(f=>`<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`).join('');
  const relatedHtml=[...related,{title:'Roofing industry page',url:'/industries/roofing'}].map(r=>`<li><a href="${r.url}">${escapeHtml(r.title)}</a></li>`).join('');
  const body=`<main class="page"><div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/services">Services</a> / ${escapeHtml(h1)}</nav>
    <h1>${escapeHtml(h1)}</h1>
    <p class="answer-first">${escapeHtml(answer)}</p>
    <section><h2>What is included?</h2><p>This service includes a practical set of actions tied to your current public information, approved goals and available access.</p><ul>${includes.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul></section>
    <section><h2>How does the process work?</h2><p>The process starts with the current facts, moves through approved priorities and ends with clear reporting.</p><ol class="steps">${steps.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ol></section>
    <section><h2>Who is this for, and who is it not for?</h2><h3>Who it is for</h3><p>${escapeHtml(forWho)}</p><h3>Who it is not for</h3><p>${escapeHtml(notFor)}</p></section>
    <section>
      <h2>How do I approach implementation?</h2>
      <p>I start with accurate business information and only make changes that match real services, locations and access.</p>
      <p>Start with verified business information. A Google profile, website, service page and public directory should describe the same legal or trade name, phone number, services and operating area. Small differences can make a customer question whether the listing is current. Accuracy is more useful than adding repeated phrases to every page.</p>
      <p>Separate facts from assumptions. Publish the services actually offered, explain who is responsible for scheduling or follow-up, and avoid statements about availability or results that cannot be supported. For roofing pages, use clear explanations of inspections, estimates and service areas instead of broad claims.</p>
      <p>Build pages around customer questions. A useful service page should explain the scope of work, likely inputs from the customer, scheduling considerations and the next action. It should also make the process clear for a homeowner who is comparing several providers.</p>
      <p>Keep project information permissioned and specific. Before-and-after images, customer reviews and project descriptions should come from real work and approved use. Do not alter facts or remove necessary context to make an example appear stronger.</p>
      <p>Track the work in a simple record. Document profile edits, page updates, review requests, publishing activity and reports. This gives the business an auditable list of completed work and makes it easier to identify what needs a follow-up rather than treating every task as a ranking goal.</p>
      <p>Measure the right layer. Counting requests, completed posts, profile changes or audit findings is different from proving a ranking or revenue outcome. Reporting should label verified activity separately from anything that is only assumed or not measured.</p>
    </section>
    <section class="faq"><h2>What questions do small businesses ask?</h2><p>These answers explain the process clearly without treating rankings, calls or revenue as fixed outcomes.</p>${faqsHtml}</section>
    <section><h2>Which pages should I read next?</h2><p>Use these related pages to compare the service, the industry context and practical next steps.</p><ul>${relatedHtml}</ul></section>
    <div class="cta-band"><h2>Start with a free digital audit</h2><p>Review your Google profile, reviews, website, social presence and local visibility.</p><div class="actions"><a class="button" href="/audit">Get your free digital audit</a><a class="button secondary" href="tel:${phoneTel}">Call ${phone}</a></div></div>
  </div></main>`;
  const url=`https://visibl.digital${route}`;
  const ogFilename=route.includes('review')?'review.svg':route.includes('social')?'social-media.svg':'local-seo.svg';
  const og=`https://visibl.digital/og/${ogFilename}`;
  const service={'@context':'https://schema.org','@type':'Service','name':h1,'provider':{'@type':'ProfessionalService','name':'Visibl Digital','url':'https://visibl.digital/'},'areaServed':[{'@type':'Country','name':'United States'},{'@type':'State','name':'Texas'}],'description':description};
  const faq={'@context':'https://schema.org','@type':'FAQPage','mainEntity':faqs.map(f=>({'@type':'Question','name':f.q,'acceptedAnswer':{'@type':'Answer','text':f.a}}))};
  return layout({title,description,canonical:url,image:og,body,jsonLd:[organization,website,service,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Services',url:'https://visibl.digital/services'},{name:h1,url}]),faq]});
}

const baseRelated = {
  local:[
    {title:'Google Business Profile checklist for small businesses',url:'/blog/google-business-profile-small-business-checklist'},
    {title:'Local SEO for small businesses',url:'/blog/local-seo-small-business-what-to-do-first'},
    {title:'Online presence audit checklist',url:'/blog/online-presence-audit-12-things-check'}
  ],
  review:[
    {title:'How to get more Google reviews',url:'/blog/how-to-get-more-google-reviews-local-business'},
    {title:'How to respond to negative Google reviews',url:'/blog/respond-negative-google-reviews-with-templates'},
    {title:'Local SEO for small businesses',url:'/blog/local-seo-small-business-what-to-do-first'}
  ],
  social:[
    {title:'What social media management includes',url:'/blog/social-media-management-small-business-included-costs'},
    {title:'Online presence audit checklist',url:'/blog/online-presence-audit-12-things-check'},
    {title:'What AEO and GEO mean',url:'/blog/what-is-aeo-geo-small-business-ai-search'}
  ]
};

writePage('/services/local-seo', servicePage({
  route:'/services/local-seo',title:'Local SEO for Small Businesses | Visibl Digital',
  description:'Local SEO and Google Business Profile support for small businesses across Texas and the US.',
  h1:'Local SEO and Google Business Profile Optimization',
  answer:'Local SEO helps small and medium-sized businesses appear for relevant searches near the places they serve. I review Google Business Profile details, location relevance, service information and website foundations, then explain what to fix first.',
  includes:[
    'Google Business Profile category, contact, hours and service-area review',
    'Website service-page structure and on-page location relevance',
    'Photo and post planning tied to actual completed work',
    'Review and reputation signal review',
    'Local listing consistency review',
    'A prioritized roadmap and monthly progress report'
  ],
  steps:[
    'Start with a free audit to review your current search, profile and website signals.',
    'Confirm the exact services, service areas and pages that represent the business.',
    'Prioritize profile, website and listing corrections that match real customer searches.',
    'Publish accurate content and maintain the approved ongoing profile tasks.',
    'Review changes and report progress against agreed tracking points.'
  ],
  forWho:'Small and medium-sized businesses that serve defined Texas or US communities and need a clearer, more consistent local presence.',
  notFor:'Businesses that want a predicted ranking or lead outcome, use review manipulation, or cannot provide accurate service and location information.',
  faqs:[
    {q:'How long does local SEO take?',a:'Local SEO is an ongoing process rather than a one-time fix. Timelines depend on the starting profile, competition, website history and the consistency of updates. A baseline audit helps identify the sequence; it should not promise a fixed ranking date.'},
    {q:'Is the Google Business Profile more important than the website?',a:'Both serve different purposes. The profile can help a searcher evaluate the business in local results, while the website provides deeper service and company information. They should use consistent categories, services, names and location information.'},
    {q:'Does adding more cities improve rankings?',a:'Adding cities without real service availability can create inaccurate pages and weak experiences. Service areas should reflect where the business can reliably operate and should be supported with useful, specific page content.'},
    {q:'What is a citation?',a:'A citation is a public mention of a business name, phone number or address. Consistency matters, but new citations should be accurate and relevant rather than created in bulk without verification.'},
    {q:'Can you promise top-three rankings?',a:'No credible agency can predict a specific ranking position. Search results vary by location, query, profile status and competition. Work should focus on accurate information and measurable execution.'}
  ],
  related:baseRelated.local
}));

writePage('/services/review-management', servicePage({
  route:'/services/review-management',title:'Review Management for Small Businesses',
  description:'Ethical review request and response processes for small businesses across Texas and the US.',
  h1:'Review Request and Reputation Management',
  answer:'Review management creates a consistent, ethical process for requesting feedback after a completed job and responding to public reviews. I help small businesses build review workflows that respect customer choice and relevant platform rules.',
  includes:[
    'Review request timing and channel planning',
    'SMS and email request template setup',
    'Approved response guidance for positive and negative reviews',
    'A review monitoring routine',
    'Google profile review-link assistance',
    'Monthly review activity summary'
  ],
  steps:[
    'Confirm the job-completion point where an ethical request can be sent.',
    'Select a simple SMS or email template that does not pressure or gate feedback.',
    'Add a direct, accessible review link to the approved workflow.',
    'Assign a response owner and review timing.',
    'Monitor public responses and adjust scripts only where the process is unclear.'
  ],
  forWho:'Home-service businesses that complete verifiable work and want a repeatable way to invite honest feedback and respond professionally.',
  notFor:'Businesses that want to filter unhappy customers, offer incentives for positive feedback, or post fabricated reviews.',
  faqs:[
    {q:'Is review gating allowed?',a:'Review gating is risky because it can steer customers toward or away from public feedback based on sentiment. A lawful, transparent process should invite all customers to review honestly through the same public path.'},
    {q:'When should a customer be asked for a review?',a:'Ask after the agreed work is complete and the customer has had a clear opportunity to use or evaluate it. Avoid excessive reminders or requests before the customer has a meaningful experience.'},
    {q:'Should every review receive a response?',a:'A consistent response process helps show active management, but each reply should remain accurate and respectful. Staff should remove sensitive personal information and avoid claiming details that cannot be verified.'},
    {q:'Can a negative review be removed?',a:'Removal depends on platform policies and whether the content violates a specific rule. A business can flag a clear policy issue, but it should not threaten or attempt to trade an edit for payment.'},
    {q:'Can review responses include legal threats?',a:'Responses should first acknowledge the concern and offer a neutral, appropriate path to contact. Legal or privacy matters may require qualified legal advice rather than a public argument.'}
  ],
  related:baseRelated.review
}));

writePage('/services/social-media-management', servicePage({
  route:'/services/social-media-management',title:'Social Media for Small Businesses',
  description:'Social media planning, Canva graphics and monthly reporting for small businesses across Texas and the US.',
  h1:'Social Media Management for Small Businesses',
  answer:'Social media management creates a consistent publishing system for small businesses. I plan project posts, before-and-after updates, review spotlights, seasonal content and holiday graphics in Canva, then report what was completed.',
  includes:[
    'A documented monthly or quarterly posting calendar',
    'Before-and-after job post planning with approved photos',
    'Review spotlight and customer story templates',
    'Storm-season and seasonal content topics',
    'Holiday graphics designed in Canva',
    'A monthly report with work completed and content planned'
  ],
  steps:[
    'Confirm the business goals, current platforms and required approvals.',
    'Build a calendar around real projects, service periods and seasonal topics.',
    'Collect approved project photos and customer quotes.',
    'Draft, design, schedule and review posts before publication.',
    'Report publishing activity and carry useful ideas into the next cycle.'
  ],
  forWho:'Small and medium-sized business owners who need a repeatable content process and can provide access to real project photos and approved details.',
  notFor:'Businesses that want engagement or sales claims without a verified source, or that cannot provide accurate project and customer information.',
  faqs:[
    {q:'Which social platforms should a roofing company use?',a:'Platform choice depends on where customers and referral audiences spend time. Facebook and Instagram are common options, while a second platform should be added only when the business can maintain consistent, accurate content.'},
    {q:'How often should a roofing company post?',a:'A sustainable schedule is better than a high volume the business cannot maintain. The calendar should match available assets and approval time, and can be adjusted after reviewing the publishing process.'},
    {q:'What makes a good before-and-after post?',a:'Use clear, permissioned photos from the same angle, state only facts that can be verified, and explain the project in plain language. Avoid implying an outcome or customer experience that is not documented.'},
    {q:'Should storm-season posts create urgency?',a:'Storm-related content should identify general conditions and explain how to request an inspection. It should not frighten people or imply hidden damage, immediate danger or promised repair needs.'},
    {q:'What is in the monthly report?',a:'A monthly report documents posts completed, topics planned, assets used and agreed next steps. Reporting should distinguish actual activity from any separate audience or lead metrics the account can verify.'}
  ],
  related:baseRelated.social
}));

writePage('/', layout({
  title:'Small Business SEO & Social Media | Visibl Digital',
  description:'I help SMEs get found, trusted and chosen online with local SEO, reviews and social media across Texas and the US.',
  canonical:'https://visibl.digital/',
  image:'https://visibl.digital/og/home.svg',
  jsonLd:[organization,website],
  body:`<main>
    <section class="hero"><div class="container">
      <p class="eyebrow">FOUNDER-LED ONLINE PRESENCE AGENCY</p>
      <h1>Helping SMEs get found, trusted and chosen.</h1>
      <p class="answer-first">I help small and medium-sized businesses improve how they appear on Google, in customer reviews and across social media. I serve small and medium-sized businesses across Texas and the US. I handle practical work, explain what matters and keep the next step clear.</p>
      <aside class="key-takeaways"><strong>Key takeaways</strong><ul><li>I review the public information customers use before they contact you.</li><li>I focus on local SEO, review management and social media.</li><li>I explain work clearly and do not promise fixed rankings or revenue.</li></ul></aside>
      <p class="lead"><strong>SME</strong> means a small or medium-sized business. <!-- TODO-CONFIRM: define an exact employee-count or revenue range if one is needed. --></p>
      <div class="actions"><a class="button" href="/audit">Get Your Free Digital Audit</a><a class="button secondary" href="tel:${phoneTel}">Call ${phone}</a></div>
    </div></section>
    <section class="section"><div class="container"><p class="eyebrow">THE VISIBILITY GAP</p><h2>Why do customers check before they call?</h2><p>Customers check your public information to compare convenience, credibility and fit before they make contact.</p><div class="card-grid"><article class="card"><h3>Google search</h3><p>Customers look for clear services, active profiles and an easy way to contact you.</p></article><article class="card"><h3>Reviews</h3><p>Recent, honest feedback helps people decide whether to trust your business.</p></article><article class="card"><h3>Social presence</h3><p>Consistent posts show that the business is active, clear and responsive.</p></article></div></div></section>
    <section class="section"><div class="container"><p class="eyebrow">SERVICES</p><h2>What services can I help with?</h2><p>I focus on the three parts of a public presence that most directly affect local discovery and trust.</p><div class="card-grid"><article class="card"><h3>Local SEO and Google Business Profile</h3><p>I improve service details, profile information, location signals and the pages customers use to evaluate your business.</p><a href="/services/local-seo">Explore local SEO</a></article><article class="card"><h3>Review Management</h3><p>I create an ethical review request and response process. I do not filter unhappy customers or create fake reviews.</p><a href="/services/review-management">Explore review management</a></article><article class="card"><h3>Social Media Management</h3><p>I plan a posting calendar, project posts, before-and-after posts, review spotlights, seasonal content and Canva holiday graphics, then provide monthly reporting.</p><a href="/services/social-media-management">Explore social media management</a></article></div></div></section>
    <section class="section"><div class="container"><p class="eyebrow">INDUSTRIES I WORK WITH</p><h2>Support shaped around your business</h2><p>Start with an industry view that fits your work, or request a general audit for another business type.</p><div class="card-grid"><article class="card"><h3>Roofing</h3><p>Google, review and social support for roofing companies in Texas.</p><a href="/industries/roofing">Explore roofing services</a></article><article class="card"><h3>Clinics</h3><p>Clear clinic service information and privacy-aware review and social workflows.</p><a href="/industries/clinics">Explore clinic support</a></article><article class="card"><h3>Products &amp; Services SMEs</h3><p>Online presence support for construction, real estate, manufacturers, cleaning companies, transport and more.</p><a href="/industries/products-services-smes">Explore Products &amp; Services SMEs</a></article></div><p>Don't see your industry? <a href="/audit">Get a free audit anyway</a>.</p></div></section>
    <section class="section"><div class="container"><p class="eyebrow">HOW IT WORKS</p><h2>How does the process work?</h2><p>The process is simple: I audit, explain the gaps, complete agreed work and report what changed.</p><ol class="steps"><li><strong>Audit:</strong> I review the public online presence.</li><li><strong>Gaps:</strong> I explain what is missing or inconsistent.</li><li><strong>Fix and manage:</strong> I complete agreed work and maintain the approved plan.</li><li><strong>Report:</strong> I send a clear monthly summary.</li></ol></div></section>
    <section class="section"><div class="container"><p class="eyebrow">ILLUSTRATIVE SAMPLE AUDIT</p><h2>What does a digital presence audit check?</h2><p>A digital presence audit checks the public information customers use to find and evaluate a business. This is a sample checklist, not a real business audit or verified score.</p><div class="card-grid"><article class="card"><h3>Google profile</h3><p>Categories, services, contact details and profile completeness.</p></article><article class="card"><h3>Reviews</h3><p>Recent feedback, response activity and a request process.</p></article><article class="card"><h3>Website</h3><p>Service clarity, local relevance, speed concerns and contact paths.</p></article><article class="card"><h3>Social presence</h3><p>Profile consistency, posting activity and project content.</p></article><article class="card"><h3>Local rankings</h3><p>Illustrative search observations using a disclosed method.</p></article></div></div></section>
    <section class="section"><div class="container faq"><p class="eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>What questions do small businesses ask me?</h2><p>These are the practical questions I hear most often about audits, timing and service scope.</p><details><summary>Can you predict local rankings?</summary><p>No. Search results change by location and competition. I improve accurate public information and report the work completed.</p></details><details><summary>What is included in the free audit?</summary><p>I review the available Google profile, website, reviews, social presence and local search information.</p></details><details><summary>Do I need to hire you for everything?</summary><p>No. I can start with an audit and explain which actions are worth doing. You decide what to proceed with.</p></details><details><summary>How long does local SEO take?</summary><p>There is no fixed result date. Timing depends on the starting point, website history and competition.</p></details><details><summary>Do you work outside Texas?</summary><p>Yes. I serve small and medium-sized businesses across Texas and the US.</p></details></div></section>
    <section class="cta-band"><h2>Start with a free digital audit</h2><p>I will review the public information customers use to find and evaluate your business.</p><div class="actions"><a class="button" href="/audit">Get Your Free Digital Audit</a><a class="button secondary" href="tel:${phoneTel}">Call ${phone}</a></div></section>
  </main>`
}));

writePage('/industries/roofing', layout({
  title:'Roofing Online Presence in Texas | Visibl Digital',
  description:'Help your roofing company improve Google, reviews and social media. Request a free digital audit.',
  canonical:'https://visibl.digital/industries/roofing',
  image:'https://visibl.digital/og/roofing.svg',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Industries',url:'https://visibl.digital/industries'},{name:'Roofing',url:'https://visibl.digital/industries/roofing'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / Roofing</nav>
    <h1>Digital marketing for Texas roofing companies</h1>
    <p class="answer-first">I help roofing companies organize their Google presence, customer reviews and social media so homeowners can find and evaluate accurate service information across Texas. The work is practical: I fix public information, improve the review process and keep useful content consistent.</p>
    <aside class="key-takeaways"><strong>Key takeaways</strong><ul><li>Keep Google profile and website service details accurate.</li><li>Use an ethical, consistent review process.</li><li>Plan social content around real projects and approved information.</li><li>Do not rely on promised ranking or lead outcomes.</li></ul></aside>
    <section><h2>What problems do roofing businesses face online?</h2><p>Roofers may compete for attention during active weather periods, while off-season demand can change and customer information can become inconsistent. A practical plan should keep the Google profile, service pages, reviews and social channels clear and current rather than relying on a single tactic.</p><p>Storm-related search activity can change quickly. Posts and website information should explain general inspection and repair options, avoid fear-based claims, and use only documented project information.</p></section>
    <section><h2>What can I manage for a roofing business?</h2><p>I can manage three connected areas: local discovery, review communication and consistent social content.</p><ul>
      <li><strong>Local SEO:</strong> profile details, roofing service pages and local listing consistency.</li>
      <li><strong>Review management:</strong> ethical request templates and professional response workflows.</li>
      <li><strong>Social media:</strong> before-and-after posts, review spotlights, seasonal topics and Canva holiday graphics.</li>
    </ul></section>
    <section><h2>What does a roofing visibility review cover?</h2>
      <p>A roofing visibility review starts with the customer's next question: can this business serve me, explain its work and make contact easy?</p>
      <p>A practical review begins with the questions a homeowner might ask: what services are offered, where the company works, how to arrange an inspection and whether the public information appears current. The Google profile and website should use the same business name and service descriptions.</p>
      <p>The Google profile should describe only categories and services that the business can verify. A roofing company may offer repair, replacement or inspection work for residential or commercial property. Those service descriptions should not imply a qualification or warranty that the company has not documented.</p>
      <p>The website should give each important service a clear purpose. A repair page can explain common service steps and how the customer schedules an evaluation. A replacement page can explain the consultation process without promising one material or outcome for every roof.</p>
      <p>Review activity should be treated as a customer communication process, not a way to manipulate a score. The business should ask eligible customers consistently, allow honest feedback and respond professionally to clear concerns.</p>
      <p>Social content should document real work with approved photos and accurate project descriptions. Before-and-after posts are useful when they show the same job, but they should not hide project limits or imply a promised future result.</p>
    </section>
    <section><h2>How should storm-season content be planned?</h2>
      <p>Storm-season content should explain practical next steps without creating fear or making unsupported claims.</p>
      <p>Texas weather and storm activity can change communication needs, but a post should remain factual. A roofing company can explain that the team is accepting inspection requests, describe the normal inspection process or provide a general maintenance reminder. It should not claim that every property has hidden damage or that immediate work is necessary after a broad weather event.</p>
      <p>Seasonal planning can include maintenance reminders, holiday updates, project recaps and approved customer stories. The calendar should leave room for real project information and should be reviewed quickly if a storm or other event changes operations.</p>
      <p>Any Texas-specific schedule, hail-season pattern or storm-demand claim requires current, verified local data. Until that information is supplied, the content should stay general and avoid presenting an assumption as a fact.</p>
    </section>
    <section><h2>What is included in roofing reporting?</h2>
      <p>A useful roofing report separates work completed from external outcomes and explains what to do next.</p>
      <p>A useful monthly report separates completed work from external outcomes. It can list profile edits, profile posts, website updates, review requests, social posts and audit findings. It should identify the source and date for any search or customer-action metric.</p>
      <p>The report should not present website traffic as a booked inspection or publish a ranking as verified unless the source can support it. The next plan can then focus on missing information, approved content, review follow-up or a specific page update.</p>
    </section>
    <section><h2>How does the roofing plan work?</h2><p>The plan starts with a free audit and moves from agreed priorities to documented execution.</p><ol class="steps"><li>Run a free audit of the Google profile, reviews, website and social presence.</li><li>Prioritize inaccurate or missing information that affects a homeowner's next step.</li><li>Update approved profile and website information.</li><li>Use a scheduled social and review process without invented claims.</li><li>Document work in a monthly report.</li></ol></section>
    <section class="faq"><h2>Roofing service FAQs</h2>
      <details><summary>Do you work only with roofing companies?</summary><p>I serve roofing and home-service businesses across Texas, and I also work with other small businesses. The work is adapted to the services and service areas each business actually offers.</p></details>
      <details><summary>Can social media improve roofing lead volume?</summary><p>Social channels can support awareness and reputation, but a result should be measured rather than assumed. The process should also include accurate profile and website information.</p></details>
      <details><summary>Can you write storm-season content?</summary><p>We can plan general, timely content around storms, inspections and maintenance. Exact operational or insurance guidance should be reviewed and supplied by the business or a qualified professional.</p></details>
      <details><summary>What should I prepare for an audit?</summary><p>Bring the main website URL, Google Business Profile information, social profiles and basic details about offered services and Texas service areas.</p></details>
      <details><summary>Can you predict map rankings?</summary><p>No. Rankings vary by search, location and competition. Work focuses on accurate information and a repeatable public presence rather than a predicted position.</p></details>
    </section>
    <section><!-- TODO-DATA: add real roofing case study with source, client permission and verified outcome --></section>
    <section><h2>Which services should a roofing business consider?</h2><p>Local SEO and the Google Business Profile support discovery, review management supports trust, and social media supports a consistent public presence.</p><ul><li><a href="/services/local-seo">Local SEO and Google Business Profile</a></li><li><a href="/services/review-management">Review management</a></li><li><a href="/services/social-media-management">Social media management</a></li></ul></section>
    <div class="cta-band"><h2>Get a free digital audit</h2><p>See what is missing in your Google profile, reviews, website and social presence.</p><div class="actions"><a class="button" href="/audit">Start the audit</a><a class="button secondary" href="tel:${phoneTel}">Call ${phone}</a></div></div>
  </div></main>`
}));

writePage('/industries/clinics', layout({
  title:'Online Presence Support for Clinics | Visibl Digital',
  description:'Practical local SEO, review management and social media support for clinics, with a focus on accurate information and patient privacy.',
  canonical:'https://visibl.digital/industries/clinics',
  image:'https://visibl.digital/og/clinics.svg',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Industries',url:'https://visibl.digital/industries'},{name:'Clinics',url:'https://visibl.digital/industries/clinics'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / <a href="/industries">Industries</a> / Clinics</nav>
    <h1>Make clinic information clear, accurate and easy to find.</h1>
    <p class="answer-first">I help dental, physiotherapy, chiropractic and other clinics keep their public service information consistent across search, reviews and social media. This is marketing support, not medical or legal advice, and it does not promise patient outcomes.</p>
    <aside class="key-takeaways"><strong>A careful foundation for clinic visibility</strong><ul><li>Keep clinic identity, services and contact details accurate.</li><li>Handle review responses with privacy awareness.</li><li>Do not publish patient testimonials or outcome claims without appropriate review.</li><li>Confirm state advertising and privacy rules before publication.</li></ul></aside>
    <section><h2>What should a clinic website describe?</h2><p>Describe the services offered, practice model, location and approved contact process. Do not state that a treatment prevents, cures or produces a result unless verified information and applicable clinical rules support it.</p></section>
    <section><h2>How should clinic reviews be handled?</h2><p>Use an ethical review request process and avoid collecting or repeating protected health information in a public response. Staff should verify the patient or account relationship without repeating private details.</p><p>Review requests should follow applicable privacy, platform and state rules. Confirm the clinic's workflow with qualified administrative or legal guidance as needed.</p></section>
    <section><h2>What should social media avoid?</h2><ul><li>Patient testimonials published without permission</li><li>Before-and-after health claims</li><li>Protected health information</li>    <li>Promised recovery, pain relief or treatment outcomes</li><li>Unreviewed medical advice</li></ul></section>
    <section><h2>How should clinic Google profiles be maintained?</h2><p>Use accurate practitioner and practice information, approved categories, current services and a clear contact method. Confirm advertising, profile ownership and regulated-service rules before publishing updates.</p></section>
    <section class="faq"><h2>Clinic online presence FAQs</h2>
      <details><summary>Can this page publish patient testimonials?</summary><p>No. Patient testimonials require verified consent and careful review of privacy, advertising and platform rules.</p></details>
      <details><summary>Can staff promise a treatment outcome?</summary><p>No. Outcome claims should not be made unless they are accurate, documented and permitted by applicable rules.</p></details>
      <details><summary>How should review responders protect privacy?</summary><p>Do not repeat private health details or confirm that a person is a patient. Use an approved private contact route and keep records limited to operational information.</p></details>
      <details><summary>Does this page cover every state requirement?</summary><p>No. Clinic staff should confirm applicable local requirements before publishing regulated information.</p></details>
    </section>
    <div class="cta-band"><h2>Start with an accurate clinic profile</h2><p>Request a free review of the public information customers use to find and contact your clinic.</p><a class="button" href="/audit">Request a free audit</a></div>
  </div></main>`
}));

writePage('/industries/products-services-smes', layout({
  title:'Products & Services SMEs | Visibl Digital',
  description:'Local SEO, reviews and social media support for construction, real estate, manufacturers, cleaning companies, transportation fleets and other product and service SMEs.',
  canonical:'https://visibl.digital/industries/products-services-smes',
  image:'https://visibl.digital/og/industries.svg',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Industries',url:'https://visibl.digital/industries'},{name:'Products & Services SMEs',url:'https://visibl.digital/industries/products-services-smes'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / <a href="/industries">Industries</a> / Products &amp; Services SMEs</nav>
    <h1>Make complex products and services easier to understand.</h1>
    <p class="answer-first">Different businesses need different information online. I help product and service SMEs explain what they offer, where they work, who they serve and how a customer or buyer can take the next step.</p>
    <section><h2>Who can this support fit?</h2><div class="card-grid">
      <article class="card"><h3>Construction &amp; real estate</h3><p>Explain project types, property expertise, service areas and the next step for customers comparing contractors, agents and property businesses.</p></article>
      <article class="card"><h3>Manufacturers, factories &amp; product lines</h3><p>Organize product and capability information so buyers understand what is made, who it serves and how to ask about availability or distribution.</p></article>
      <article class="card"><h3>Residential &amp; commercial cleaning</h3><p>Present cleaning services, property types, recurring options and coverage areas accurately for homes, offices and facilities.</p></article>
      <article class="card"><h3>Transportation &amp; fleet services</h3><p>Clarify fleet, transport and delivery services, areas served and how customers or business partners can get in touch.</p></article>
    </div><p>This can also include other local manufacturers, facilities, trades and business services. Each plan is shaped around the actual products, locations and customer journey.</p></section>
    <section><h2>What does a visibility foundation include?</h2><ul><li>Local SEO and accurate Google Business Profile information.</li><li>Clear service, product and location pages.</li><li>An ethical review request and response process.</li><li>Social content based on real products, projects and approved business details.</li></ul></section>
    <section><h2>Keep business details consistent</h2><p>A construction company may need to distinguish its project types and service areas. A manufacturer may need to explain product lines and buyer inquiries. A cleaning or transportation business may need clear coverage and scheduling details. Each page should use verified information rather than generic claims or assumed results.</p></section>
    <div class="cta-band"><h2>Start with the information your customers need.</h2><p>Request a free audit to review your public business information, service or product pages, reviews and social presence.</p><a class="button" href="/audit">Request a free audit</a></div>
  </div></main>`
}));

writePage('/texas', layout({
  title:'Texas Small Business Marketing Draft | Visibl Digital',
  description:'Draft Texas small business online presence hub with no published city pages.',
  canonical:'https://visibl.digital/texas',
  image:'https://visibl.digital/og/texas.svg',
  robots:'noindex, follow',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Texas',url:'https://visibl.digital/texas'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / Texas</nav>
    <h1>Texas small business online presence draft</h1>
    <p class="answer-first">This draft will summarize online presence support for small and medium-sized businesses in Texas. It does not publish unverified city claims or thin city landing pages.</p>
    <aside class="key-takeaways"><strong>Draft key takeaways</strong><ul><li>No city pages are published yet.</li><li>Each future city page needs unique local content.</li><li>Texas-specific claims require source review.</li><li>The hub should link only to useful service and industry pages.</li></ul></aside>
    <section><h2>Which Texas markets are documented?</h2><p>Dallas-Fort Worth, Houston, San Antonio and Austin are used as general service-area references only. <!-- TODO-DATA: replace this list with verified Texas service-area details. --></p></section>
    <section><h2>How will future Texas city pages be created?</h2><p>Each city page needs a unique business context, real service coverage and source-verified local information. A template should not change only the city name.</p>
      <ol class="steps"><li>Confirm real service availability and scheduling coverage.</li><li>Document unique local customers or service contexts.</li><li>Use verified local references and public sources.</li><li>Write one direct answer and a city-specific service checklist.</li><li>Review Texas claims, links and structured data.</li><li>Publish only after a manual editorial and technical review.</li></ol>
    </section>
    <section><h2>What information belongs in a city template?</h2><table><thead><tr><th>Field</th><th>Requirement</th></tr></thead><tbody><tr><td>Service area</td><td>Verified operating coverage</td></tr><tr><td>Local service examples</td><td>Real, permissioned information</td></tr><tr><td>Local sources</td><td>Relevant and accessible authorities</td></tr><tr><td>FAQs</td><td>Specific to the city and service</td></tr><tr><td>Internal links</td><td>Service and industry pages</td></tr><tr><td>City-specific data</td><td>TODO-DATA until sourced</td></tr></tbody></table></section>
    <section class="faq"><h2>Texas hub draft FAQs</h2>
      <details><summary>Are there published Texas city pages?</summary><p>No. City pages are held as drafts until they contain unique, verified local information.</p></details>
      <details><summary>Can any Texas location be added now?</summary><p>No. A location should be added only after real service coverage and source-verified context are confirmed.</p></details>
      <details><summary>What Texas data needs review?</summary><p>Storm activity, weather patterns, service availability, regulations and local market claims all require a relevant source.</p></details>
      <details><summary>How will city pages avoid duplicate content?</summary><p>They will use unique information, local service details and city-specific sources. Keyword substitutions alone are not acceptable.</p></details>
      <details><summary>When can the Texas hub publish?</summary><p>Publish after the business confirms its Texas service scope, sources and internal linking plan.</p></details>
    </section>
  </div></main>`
}));

writePage('/about', layout({
  title:'About Visibl Digital | Founder-Led Agency',
  description:'I help small and medium-sized businesses get found, trusted and chosen online across Texas and the US.',
  canonical:'https://visibl.digital/about',
  image:'https://visibl.digital/og/about.svg',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'About',url:'https://visibl.digital/about'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / About</nav>
    <h1>About Visibl Digital</h1>
    <p class="answer-first">${businessDescription}</p>
    <section><h2>What do I do?</h2><p>I review and improve practical public information: Google Business Profile details, websites, customer review workflows and consistent social content. I plan work around real services, real service areas and accurate claims.</p></section>
    <section><h2>Who do I serve?</h2><p>I serve small and medium-sized businesses across Texas and the US, with a practical focus on Texas businesses and home-service companies. <!-- TODO-CONFIRM: define SME with a business-size range or clear operational definition. --></p></section>
    <section><h2>Who am I?</h2><p><strong>Joshua Momanyi</strong> is the founder of Visibl Digital. I work in social media strategy, content production, SEO, web editing and AI-assisted publishing. I hold a B.Sc. in Public Health from Jomo Kenyatta University of Agriculture and Technology, completed from 2017 to 2022. <!-- TODO-CONFIRM: confirm preferred short bio wording and any additional public credentials. --></p><p><a href="https://www.linkedin.com/in/joshua-momanyi-a5b19a261/">View my verified LinkedIn profile</a>.</p></section>
    <section><h2>How do I work?</h2><p>I keep the process direct: audit, explain, agree on work, execute and report.</p><ol class="steps"><li>I audit the public online presence.</li><li>I explain the gaps in plain language.</li><li>I fix the agreed items and manage the ongoing work.</li><li>I send a clear monthly report.</li></ol></section>
    <section><h2>What do I not do?</h2><p>I do not promise rankings, leads or revenue. I do not create fake reviews, fake testimonials or hidden city content. I also do not use your information in public reporting without permission.</p></section>
  </div></main>`
}));

writePage('/contact', layout({
  title:'Contact Visibl Digital',
  description:'Contact Visibl Digital about local SEO, reviews or social media for small businesses across Texas and the US.',
  canonical:'https://visibl.digital/contact',
  image:'https://visibl.digital/og/contact.svg',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Contact',url:'https://visibl.digital/contact'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / Contact</nav>
    <h1>Contact Visibl Digital</h1>
    <p class="answer-first">Ask about local SEO, review management or social media support for your small or medium-sized business. I serve businesses across Texas and the US.</p>
    <div class="card-grid"><article class="card"><h2>Email</h2><p><a href="mailto:info@visibl.digital">info@visibl.digital</a></p></article><article class="card"><h2>Phone</h2><p><a href="tel:${phoneTel}">${phone}</a></p></article><article class="card"><h2>Free audit</h2><p><a href="/audit">Request an audit</a></p></article></div>
  </div></main>`
}));

writePage('/audit', layout({
  title:'Free Digital Audit for SMEs',
  description:'Request a free audit of your Google profile, reviews, website, social presence and local search signals.',
  canonical:'https://visibl.digital/audit',
  image:'https://visibl.digital/og/audit.svg',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Free audit',url:'https://visibl.digital/audit'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / Free audit</nav>
    <h1>Free digital audit for small businesses</h1>
    <p class="answer-first">Enter your business website to request a review of the Google profile, customer reviews, website, social presence and local search signals.</p>
    <div class="content-card"><form action="https://api.web3forms.com/submit" method="POST">
      <input type="hidden" name="access_key" value="94f69937-1742-4868-b41a-27e26e639296">
      <input type="hidden" name="subject" value="Free Audit Request">
      <p><label>Business website<br><input name="scanned_url" type="url" required style="width:100%;min-height:48px;border-radius:10px;padding:12px"></label></p>
      <p><label>Name<br><input name="name" required style="width:100%;min-height:48px;border-radius:10px;padding:12px"></label></p>
      <p><label>Email<br><input name="email" type="email" required style="width:100%;min-height:48px;border-radius:10px;padding:12px"></label></p>
      <p><label>Phone<br><input name="phone" type="tel" style="width:100%;min-height:48px;border-radius:10px;padding:12px"></label></p>
      <button class="button" type="submit">Send audit request</button>
    </form></div>
  </div></main>`
}));

writePage('/blog', layout({
  title:'Roofing and Local SEO Blog | Visibl Digital',
  description:'Practical roofing, local SEO, review and social media guidance for Texas small businesses.',
  canonical:'https://visibl.digital/blog',
  image:'https://visibl.digital/og/blog.svg',
  robots:'noindex, follow',
  jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Blog',url:'https://visibl.digital/blog'}])],
  body:`<main class="page"><div class="container">
    <nav class="breadcrumb"><a href="/">Home</a> / Blog</nav>
    <h1>Small business online presence insights</h1>
    <p class="lead">Practical guides for small businesses about local SEO, Google profiles, reviews, social media and AI search.</p>
    <div class="chips"><a class="chip" href="/blog/category/local-seo">Local SEO</a><a class="chip" href="/blog/category/reviews">Reviews</a><a class="chip" href="/blog/category/social-media">Social media</a><a class="chip" href="/blog/category/ai-search">AI search</a><a class="chip" href="/blog/category/industry-guides">Industry guides</a></div>
    <article class="content-card"><p class="eyebrow">Featured draft</p><h2>Google Business Profile setup for small businesses</h2><p>One of the articles in the review queue is a practical setup and optimization checklist. Drafts are not listed as published posts until source review is complete.</p><!-- TODO-DATA: replace this placeholder featured-card description after the post is published. --></article>
    <section class="post-grid" aria-label="Draft publishing queue">
      <article class="card"><p class="eyebrow">Local SEO · Draft</p><h2>Google profiles</h2><p>Categories, services, photos and profile maintenance.</p></article>
      <article class="card"><p class="eyebrow">Reviews · Draft</p><h2>Customer feedback</h2><p>Honest request templates and response practices.</p></article>
      <article class="card"><p class="eyebrow">Social media · Draft</p><h2>Publishing calendars</h2><p>Practical formats, planning and reporting.</p></article>
      <article class="card"><p class="eyebrow">AI search · Draft</p><h2>AEO and GEO</h2><p>Clear answers and consistent entity information.</p></article>
      <article class="card"><p class="eyebrow">Industry guides · Draft</p><h2>Texas roofing</h2><p>Google presence, reviews and local service pages.</p></article>
      <article class="card"><p class="eyebrow">Local SEO · Draft</p><h2>Online presence audits</h2><p>Twelve practical checks for a small business.</p></article>
    </section>
    <div class="cta-band"><h2>Want a starting point?</h2><p>Request a free digital audit of your Google profile, reviews, website and social presence.</p><a class="button" href="/audit">Get your free audit</a></div>
  </div></main>`
}));

for(const category of ['Local SEO','Reviews','Social Media','AI Search','Industry Guides']){
  const slug=category==='AI Search'?'ai-search':category==='Industry Guides'?'industry-guides':category.toLowerCase().replaceAll(' ','-');
  writePage(`/blog/category/${slug}`,layout({
    title:`${category} Articles | Visibl Digital`,
    description:`Practical ${category.toLowerCase()} guides for roofing and home-service businesses across Texas.`,
    canonical:`https://visibl.digital/blog/category/${slug}`,
    image:`https://visibl.digital/og/blog.svg`,
    robots:'noindex, follow',
    jsonLd:[organization,website,breadcrumb([{name:'Home',url:'https://visibl.digital/'},{name:'Blog',url:'https://visibl.digital/blog'},{name:category,url:`https://visibl.digital/blog/category/${slug}`}])],
    body:`<main class="page"><div class="container"><nav class="breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / ${escapeHtml(category)}</nav><h1>${escapeHtml(category)} articles</h1><p class="lead">Published articles in this category will appear here after editorial review.</p></div></main>`
  }));
}

fs.mkdirSync(path.join(publicDir,'og'),{recursive:true});
function ogSvg(title,filename){
  fs.writeFileSync(path.join(publicDir,'og',filename),`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#060810"/><rect x="60" y="60" width="1080" height="510" rx="32" fill="#0c0f18" stroke="#38bdf8" stroke-opacity=".35"/><text x="120" y="150" fill="#38bdf8" font-family="Arial" font-size="28" font-weight="700">VISIBL DIGITAL</text><text x="120" y="300" fill="#eef0f6" font-family="Arial" font-size="58" font-weight="700">${escapeHtml(title)}</text><text x="120" y="470" fill="#6b7494" font-family="Arial" font-size="28">Serving roofing and home-service businesses across Texas</text></svg>`);
}
ogSvg('Local SEO for Texas Roofers','local-seo.svg');
ogSvg('Texas Roofing Marketing','roofing.svg');
ogSvg('Texas Digital Marketing','service-placeholder.svg');
ogSvg('About Visibl Digital','about.svg');
ogSvg('Contact Visibl Digital','contact.svg');
ogSvg('Free Digital Audit','audit.svg');
ogSvg('Visibl Digital Blog','blog.svg');
ogSvg('Texas Review Management','review.svg');
ogSvg('Texas Social Media Management','social-media.svg');
ogSvg('Online Presence Support for Clinics','clinics.svg');
ogSvg('Texas Small Business Hub Draft','texas.svg');
ogSvg('Helping Small Businesses Get Found','home.svg');
ogSvg('Industries Visibl Digital Serves','industries.svg');

fs.writeFileSync(path.join(publicDir,'robots.txt'),`User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: https://visibl.digital/sitemap.xml
`);

fs.writeFileSync(path.join(publicDir,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>https://visibl.digital/</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/services</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/services/local-seo</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/services/review-management</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/services/social-media-management</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/industries</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/industries/roofing</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/industries/clinics</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/industries/products-services-smes</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/about</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/contact</loc><lastmod>${today}</lastmod></url>
<url><loc>https://visibl.digital/audit</loc><lastmod>${today}</lastmod></url>
</urlset>
`);

fs.writeFileSync(path.join(publicDir,'llms.txt'),`# Visibl Digital

Visibl Digital is a founder-led online presence agency helping small and medium-sized businesses get found, trusted and chosen online through local SEO, review management and social media, serving businesses across Texas and the US.

Key pages:
- https://visibl.digital/
- https://visibl.digital/services/local-seo
- https://visibl.digital/services/review-management
- https://visibl.digital/services/social-media-management
- https://visibl.digital/industries
- https://visibl.digital/industries/roofing
- https://visibl.digital/industries/clinics
- https://visibl.digital/industries/products-services-smes
- https://visibl.digital/about
- https://visibl.digital/contact
- https://visibl.digital/audit

Visibl Digital does not publish street address or location claims about where its team is based.
`);

fs.writeFileSync(path.join(publicDir,'_redirects'),`/connecting-link /audit 301
/services/seo /services/local-seo 301
/services/reviews /services/review-management 301
/services/social /services/social-media-management 301
/roofing /industries/roofing 301
/roofing/ /industries/roofing 301
/audit/ /audit 301
/#about /about 301
/#services /services 301
/#blog /blog 301
`);
