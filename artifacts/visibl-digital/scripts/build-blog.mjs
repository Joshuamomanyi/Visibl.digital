import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root,'public');
const postsDir = path.join(root,'blog','posts');
const draftsDir = path.join(publicDir,'blog');
const today = '2026-12-08';
const phone = '+19786502203';

function parseFrontmatter(text) {
  text=text.replace(/\r\n/g,'\n');
  const match=text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if(!match) throw new Error('Missing frontmatter');
  const data={};
  for(const line of match[1].split('\n')){
    const sep=line.indexOf(':');
    if(sep<0) continue;
    const key=line.slice(0,sep).trim();
    let value=line.slice(sep+1).trim();
    if(/^".*"$/s.test(value)) value=value.slice(1,-1);
    if(value==='true') value=true;
    if(value==='false') value=false;
    if(value==='[]') value=[];
    data[key]=value;
  }
  return {data,body:match[2]};
}

function inline(value){
  return value
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>');
}

function markdown(text){
  const lines=text.split('\n');
  let html='';
  let list=null;
  let table=null;
  for(let i=0;i<lines.length;i++){
    const line=lines[i].trim();
    if(!line){
      if(list){html+=`</${list}>`;list=null;}
      if(table){html+=table.close;table=null;}
      continue;
    }
    if(line.startsWith('|')){
      const cells=line.split('|').slice(1,-1).map(c=>c.trim());
      if(cells.every(c=>/^:?[-]+:?$/.test(c))) continue;
      if(!table){
        table={rows:[],close:'</tbody></table>',header:cells};
        html+=`<table><thead><tr>${cells.map(c=>`<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>`;
      }else{
        html+=`<tr>${cells.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`;
      }
      continue;
    }
    if(table){html+=table.close;table=null;}
    if(line.startsWith('## ')){
      if(list){html+=`</${list}>`;list=null;}
      const id=line.slice(3).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      html+=`<h2 id="${id}">${inline(line.slice(3))}</h2>`;
    }else if(line.startsWith('### ')){
      html+=`<h3>${inline(line.slice(4))}</h3>`;
    }else if(line.startsWith('- ')){
      if(list!=='ul'){if(list)html+=`</${list}>`;html+='<ul>';list='ul';}
      html+=`<li>${inline(line.slice(2))}</li>`;
    }else if(/^\d+\.\s/.test(line)){
      if(list!=='ol'){if(list)html+=`</${list}>`;html+='<ol>';list='ol';}
      html+=`<li>${inline(line.replace(/^\d+\.\s/,''))}</li>`;
    }else if(/^> Tip:/.test(line)){
      html+=`<aside class="callout-tip"><strong>Tip</strong><br>${inline(line.replace(/^> Tip:\s*/,''))}</aside>`;
    }else if(/^> Warning:/.test(line)){
      html+=`<aside class="callout-warning"><strong>Warning</strong><br>${inline(line.replace(/^> Warning:\s*/,''))}</aside>`;
    }else if(/^> Example:/.test(line)){
      html+=`<aside class="callout-example"><strong>Example</strong><br>${inline(line.replace(/^> Example:\s*/,''))}</aside>`;
    }else{
      if(list){html+=`</${list}>`;list=null;}
      html+=`<p>${inline(line)}</p>`;
    }
  }
  if(list)html+=`</${list}>`;
  if(table)html+=table.close;
  return html;
}

function pageShell(data,body,toc,related=[]){
  const title=data.title;
  const description=data.description;
  const metaTitle=title.length<=60 ? title : title.slice(0,57).replace(/\s+\S*$/, '').replace(/[.:-]+$/, '')+'...';
  const url=`https://visibl.digital/blog/${data.slug}`;
  const image=`https://visibl.digital/og/${data.slug}.svg`;
  const breadcrumb={'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Home','item':'https://visibl.digital/'},{'@type':'ListItem','position':2,'name':'Blog','item':'https://visibl.digital/blog'},{'@type':'ListItem','position':3,'name':title,'item':url}]};
  const article={'@context':'https://schema.org','@type':'Article','headline':title,'description':description,'author':{'@type':'Person','name':'Joshua Momanyi','sameAs':'https://www.linkedin.com/in/joshua-momanyi-a5b19a261/'},'publisher':{'@type':'Organization','name':'Visibl Digital','url':'https://visibl.digital/'},'datePublished':data.datePublished,'dateModified':data.dateModified,'mainEntityOfPage':{'@type':'WebPage','@id':url},'image':image};
  let faqJson='';
  if(data.faqs){
    faqJson=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage','mainEntity':data.faqs.map(f=>({'@type':'Question','name':f.q,'acceptedAnswer':{'@type':'Answer','text':f.a}}))})}</script>`;
  }
  const withKeyTakeaways=body.replace(/(<\/p>)/,'$1<aside class="key-takeaways"><strong>Key takeaways</strong><ul><li>Use the first direct answer before background detail.</li><li>Keep the process accurate, transparent and tied to real evidence.</li><li>Use the internal links and sources below for the next step.</li></ul></aside>');
  const withMidCTA=withKeyTakeaways.replace(/(<\/h2>\s*<p>[\s\S]*?<\/p>\s*<p>[\s\S]*?<\/p>)/,'$1<div class="cta-band"><p>Start with a free review of your Google profile, reviews, website and social presence.</p><a class="button" href="/audit">Get a free digital audit</a></div>');
  const words=body.replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
  const readingTime=Math.max(1,Math.ceil(words/220));
  let relatedLinks='';
  if(data.category==='Local SEO'){
    relatedLinks='<li><a href="/services/local-seo">Local SEO services</a></li><li><a href="/blog/google-business-profile-small-business-checklist">Google profile checklist</a></li><li><a href="/blog/online-presence-audit-12-things-check">Online presence audit checklist</a></li>';
  }else if(data.category==='Reviews'){
    relatedLinks='<li><a href="/services/review-management">Review management services</a></li><li><a href="/blog/how-to-get-more-google-reviews-local-business">Get more Google reviews</a></li><li><a href="/blog/respond-negative-google-reviews-with-templates">Respond to negative reviews</a></li>';
  }else if(data.category==='Social Media'){
    relatedLinks='<li><a href="/services/social-media-management">Social media services</a></li><li><a href="/blog/social-media-management-small-business-included-costs">What social media management includes</a></li><li><a href="/blog/online-presence-audit-12-things-check">Online presence audit</a></li>';
  }else if(data.category==='AI Search (AEO/GEO)' || data.category==='AI Search'){
    relatedLinks='<li><a href="/services/local-seo">Local SEO services</a></li><li><a href="/blog/what-is-aeo-geo-small-business-ai-search">AEO and GEO guide</a></li><li><a href="/blog/local-seo-small-business-what-to-do-first">Local SEO first steps</a></li>';
  }else{
    relatedLinks='<li><a href="/industries/roofing">Roofing industry page</a></li><li><a href="/blog/roofing-seo-practical-guide-texas-roofers">Roofing SEO guide</a></li><li><a href="/blog/sme-online-presence-benchmark">SME benchmark</a></li>';
  }
  return `<!doctype html>
<html lang="en-US"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light dark"><meta name="theme-color" content="#F5F7FB">
<script>(function(){var t='light';try{var s=localStorage.getItem('visibl-theme');if(s==='dark'||s==='light')t=s;var f=localStorage.getItem('visibl-sfx');document.documentElement.setAttribute('data-sfx',f==='off'?'off':'on')}catch(e){document.documentElement.setAttribute('data-sfx','on')}document.documentElement.setAttribute('data-theme',t);document.querySelector('meta[name="theme-color"]').setAttribute('content',t==='dark'?'#0A1128':'#F5F7FB')})()</script>
<title>${metaTitle}</title><meta name="description" content="${description}"><meta name="robots" content="noindex"><link rel="canonical" href="${url}">
<meta property="og:title" content="${metaTitle}"><meta property="og:description" content="${description}"><meta property="og:image" content="${image}"><meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${metaTitle}"><meta name="twitter:description" content="${description}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles/static.css">
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261223">
<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>
<script type="application/ld+json">${JSON.stringify(article)}</script>${faqJson}
</head><body>
<header class="nav"><div class="container nav-inner"><a class="brand" href="/">Visibl <span>Digital</span></a><nav class="nav-links" aria-label="Main navigation"><a href="/services">Services</a><a href="/industries">Industries</a><a href="/about">About</a><a href="/contact">Contact</a></nav><div class="nav-actions"><button id="themeBtn" type="button" class="icon-btn" data-sound="select" aria-pressed="false" aria-label="Turn lights off (switch to dark mode)"><svg class="ico-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="ico-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><button id="sfxBtn" type="button" class="icon-btn sound-toggle" data-sound="off" aria-pressed="true" aria-label="Turn click sound off"><svg class="ico-vol-on" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg><svg class="ico-vol-off" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg></button><a class="phone-link" href="tel:${phone}" data-sound="success">${phone}</a></div></div></header>
<main class="page"><div class="article-layout"><article class="article">
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / ${title}</nav>
<p class="eyebrow">${data.category}</p><h1>${title}</h1>
<p class="byline">By Joshua Momanyi · Published ${data.datePublished} · Last updated ${data.dateModified} · ${readingTime} min read</p>
<div class="actions"><button type="button" class="button secondary" onclick="window.print()">Print</button><button type="button" class="button secondary" onclick="navigator.share ? navigator.share({title:document.title,url:location.href}) : navigator.clipboard.writeText(location.href)">Share</button></div>
${withMidCTA}
<section><h2>Sources</h2><ul><li><!-- TODO-SOURCE: add verified Google or FTC source URL and title. --></li><li><!-- TODO-SOURCE: add a second reputable primary source URL and title. --></li><li><!-- TODO-SOURCE: add a third relevant primary source URL and title. --></li></ul></section>
<section><h2>About the author</h2><p>Joshua Momanyi is the founder of Visibl Digital. His CV lists work in social media strategy, content production, SEO, web editing and AI-assisted publishing. He earned a B.Sc. in Public Health from Jomo Kenyatta University of Agriculture and Technology from 2017 to 2022. <!-- TODO-CONFIRM: confirm preferred short bio wording. --></p><p><a href="https://www.linkedin.com/in/joshua-momanyi-a5b19a261/">LinkedIn profile</a></p></section>
<section><h2>Related posts</h2><ul>${relatedLinks}</ul></section>
<div class="cta-band"><h2>Get a free digital audit</h2><p>Review your Google profile, reviews, website, social presence and local search signals.</p><a class="button" href="/audit">Start the audit</a></div>
</article><details class="toc" open><summary>Table of contents</summary>${toc}</details></div></main>
<footer class="footer"><div class="container footer-grid"><div><a class="brand" href="/">Visibl <span>Digital</span></a><p>I help small and medium-sized businesses get found, trusted and chosen online through local SEO, review management and social media, serving small and medium-sized businesses across Texas and the US.</p></div><div><h2>Services</h2><a href="/services/local-seo">Local SEO</a><a href="/services/review-management">Review management</a><a href="/services/social-media-management">Social media management</a></div><div><h2>Pages</h2><a href="/industries">Industries</a><a href="/industries/roofing">Roofing</a><a href="/industries/clinics">Clinics</a><a href="/industries/products-services-smes">Products &amp; Services SMEs</a><a href="/about">About</a><a href="/contact">Contact</a></div><div><h2>Contact</h2><a href="mailto:info@visibl.digital">info@visibl.digital</a><a href="tel:${phone}">${phone}</a></div></div></footer>
<a class="sticky-call" href="tel:${phone}" aria-label="Call Visibl Digital" data-sound="success">Call ${phone}</a>
<script src="/site-interactions.js"></script>
</body></html>`;
}

fs.mkdirSync(postsDir,{recursive:true});
fs.mkdirSync(draftsDir,{recursive:true});

for(const staleSlug of [
  'aeo-geo-small-business-ai-recommendations',
  'texas-roofing-google-presence-benchmark',
  'get-more-google-reviews-for-roofing-company',
  'google-business-profile-roofers-checklist',
  'social-media-roofing-companies-content-calendar',
  'social-media-manager-vs-agency-vs-in-house',
  'roofing-marketing-agency-cost',
  'respond-negative-google-reviews-templates',
  'roofing-seo-practical-guide-texas-roofers'
]){
  fs.rmSync(path.join(draftsDir,staleSlug),{recursive:true,force:true});
}
fs.rmSync(path.join(draftsDir,'category','answer-engines'),{recursive:true,force:true});

const files=fs.readdirSync(postsDir).filter(f=>f.endsWith('.md'));
const posts=[];
for(const file of files){
  const parsed=parseFrontmatter(fs.readFileSync(path.join(postsDir,file),'utf8'));
  posts.push(parsed.data);
  const ogDir=path.join(publicDir,'og');
  fs.mkdirSync(ogDir,{recursive:true});
  const safeTitle=parsed.data.title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  fs.writeFileSync(path.join(ogDir,`${parsed.data.slug}.svg`),`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#060810"/><rect x="60" y="60" width="1080" height="510" rx="32" fill="#0c0f18" stroke="#38bdf8" stroke-opacity=".35"/><text x="120" y="150" fill="#38bdf8" font-family="Arial" font-size="28" font-weight="700">VISIBL DIGITAL · DRAFT</text><text x="120" y="290" fill="#eef0f6" font-family="Arial" font-size="48" font-weight="700">${safeTitle}</text><text x="120" y="470" fill="#6b7494" font-family="Arial" font-size="28">Texas roofing and home-service guidance</text></svg>`);
  const body=markdown(parsed.body);
  const headings=[...parsed.body.matchAll(/^## (.+)$/gm)].map(m=>{
    const id=m[1].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    return `<a href="#${id}">${inline(m[1])}</a>`;
  }).join('');
  parsed.data.faqs=[...parsed.body.matchAll(/^### FAQ: (.+)\n([\s\S]*?)(?=\n## |\n### |\n$)/gm)].map(m=>({q:m[1],a:m[2].replace(/[#*>\n]/g,' ').replace(/\s+/g,' ').trim().slice(0,500)}));
  const output=pageShell(parsed.data,body,headings);
  const dir=path.join(draftsDir,parsed.data.slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),output);
}

const categories=['local-seo','reviews','social-media','ai-search','industry-guides'];
for(const slug of categories){
  const dir=path.join(draftsDir,'category',slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html><html lang="en-US"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>${slug} Articles | Visibl Digital</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/styles/static.css"></head><body><main class="page"><div class="container"><h1>${slug} articles</h1><p>Published articles are excluded until the drafts are reviewed and published manually.</p></div></main></body></html>`);
}

const pageOneDir=path.join(draftsDir,'page','1');
fs.mkdirSync(pageOneDir,{recursive:true});
fs.writeFileSync(path.join(pageOneDir,'index.html'),`<!doctype html><html lang="en-US"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>Blog Page 1 | Visibl Digital</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/styles/static.css"></head><body><main class="page"><div class="container"><nav class="breadcrumb"><a href="/blog">Blog</a> / Page 1</nav><h1>Blog page 1</h1><p>Published posts will appear here after publication. Pagination is configured for twelve posts per page.</p></div></main></body></html>`);

const publishedPosts=posts.filter(post=>post.draft===false);
const feedItems=publishedPosts.map(post=>`<item><title>${post.title}</title><link>https://visibl.digital/blog/${post.slug}</link><guid>https://visibl.digital/blog/${post.slug}</guid><description>${post.description}</description><pubDate>${post.datePublished}</pubDate></item>`).join('');
fs.writeFileSync(path.join(draftsDir,'feed.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Visibl Digital Blog</title><link>https://visibl.digital/blog</link><description>Published online presence guidance for small businesses.</description>${feedItems}</channel></rss>`);
