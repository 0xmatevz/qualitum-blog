/* =========================================================================
   Qualitum BLOG build — blog.qualitum.ai (root).
   Content = Markdown files in /posts/*.md (frontmatter + body).
   Add an article: drop a .md file in /posts and rebuild. That's it.
   Run:  node seo/build.mjs
   ========================================================================= */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { BLOG } from './site.config.mjs';
import { markdown, extractFaq, slugify, fmtDate, esc, readingTime, autoExcerpt } from './lib/render.mjs';

const O = BLOG.origin, M = BLOG.mainOrigin;
const abs = (u) => !u ? u : (/^https?:/.test(u) ? u : O + (u.startsWith('/') ? u : '/' + u));

/* If a post's cover is a base64 data URI, decode it to a real cached image file
   (assets/posts/<slug>.<ext>) so og:image + browser caching work. The .md stays
   the single source; the served site gets a proper image URL. */
function rehydrateCover(post) {
  const u = post.cover && post.cover.url;
  if (!u || !/^data:image\//.test(u)) return;
  const m = u.match(/^data:image\/([a-zA-Z0-9.+-]+);base64,(.+)$/s);
  if (!m) return;
  const ext = (m[1] === 'jpeg' ? 'jpg' : m[1]).toLowerCase();
  mkdirSync('assets/posts', { recursive: true });
  const rel = `assets/posts/${post.slug}.${ext}`;
  writeFileSync(rel, Buffer.from(m[2], 'base64'));
  post.cover.url = '/' + rel;
  post.seo.ogImage = '/' + rel;
}

/* ---- nav + footer, links pointed at the main site ---- */
function chrome() {
  const [navRaw, footRaw] = readFileSync('seo/chrome.html', 'utf8').split('<!--SPLIT-->');
  const fix = (html) => html.replace(/(href|src)="([^"]+)"/g, (m, a, v) => {
    if (a === 'src') return m;
    if (/^(https?:|mailto:|tel:|#)/.test(v)) return m;
    const clean = v.replace(/^(\.\/|\.\.\/)+/, '');
    if (clean === 'blog.html') return `href="/"`;
    if (clean === 'index.html') return `href="${M}/"`;
    if (clean.startsWith('assets/')) return `href="${clean}"`;
    return `href="${M}/${clean}"`;
  });
  return { nav: fix(navRaw), footer: fix(footRaw) };
}

/* ---- frontmatter parser (no dependencies) ---- */
function parseFrontmatter(raw) {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    const k = line.slice(0, i).trim();
    if (!k || k.startsWith('#')) continue;          // allow # comments in frontmatter
    let v = line.slice(i + 1).trim();
    if (/^\[.*\]$/.test(v)) {                        // simple [a, b] arrays
      v = v.slice(1, -1).split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else {
      v = v.replace(/^["']|["']$/g, '');
    }
    data[k] = v;
  }
  return { data, body: m[2] };
}

/* ---- load posts from /posts/*.md ---- */
function loadPosts() {
  const dir = 'posts';
  if (!existsSync(dir)) { console.log('• No /posts folder found.'); return []; }
  const files = readdirSync(dir).filter(f => f.toLowerCase().endsWith('.md'));
  const posts = files.map(f => {
    const { data, body } = parseFrontmatter(readFileSync(`${dir}/${f}`, 'utf8'));
    const slug = (data.slug || f.replace(/\.md$/i, '')).toLowerCase().trim();
    const date = data.date || new Date().toISOString().slice(0, 10);
    const cover = data.cover ? { url: data.cover, alt: data.coverAlt || data.alt || '' } : null;
    return {
      title: data.title || f.replace(/\.md$/i, ''),
      slug,
      subtitle: data.subtitle || '',
      author: data.author || 'Qualitum',
      publishedDate: date,
      updatedDate: data.updated || date,
      cover,
      seo: {
        title: data.metaTitle || '',
        description: data.description || autoExcerpt(body),
        canonical: data.canonical || '',
        noindex: String(data.noindex) === 'true',
        nofollow: false,
        ogImage: cover ? cover.url : '',
      },
      bodyHtml: markdown(body),
      plain: autoExcerpt(body, 300),
      tags: Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []),
      faq: extractFaq(body),
      related: [],
    };
  });
  posts.forEach(rehydrateCover);
  posts.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
  console.log(`• Loaded ${posts.length} post(s) from /posts.`);
  return posts;
}

const headCommon = `<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#082218" />
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
<link rel="manifest" href="/site.webmanifest" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/assets/qualitum.css" />
<link rel="stylesheet" href="/assets/blog.css" />`;

function descOf(p) { return p.seo.description || p.subtitle || p.plain || ''; }

/* ---- article page ---- */
function renderArticle(post, ch) {
  const desc = descOf(post);
  const url = post.seo.canonical || `${O}/${post.slug}.html`;
  const ogImg = abs(post.seo.ogImage || post.cover?.url || (O + BLOG.ogImage));
  const rt = readingTime(post.plain + ' ' + post.bodyHtml.replace(/<[^>]+>/g, ' '));
  const robots = post.seo.noindex ? 'noindex' : 'index' ; const follow = post.seo.nofollow ? 'nofollow' : 'follow';
  const wc = post.bodyHtml.replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
  const ogTags = (post.tags||[]).map(t=>`<meta property="article:tag" content="${esc(t)}" />`).join('');
  const ld = [
    { '@context':'https://schema.org','@type':'BlogPosting', headline:post.title, description:desc, image:[ogImg],
      datePublished:new Date(post.publishedDate).toISOString(), dateModified:new Date(post.updatedDate||post.publishedDate).toISOString(),
      author:{'@type':'Organization',name:post.author||'Qualitum',url:M+'/'},
      publisher:{'@type':'Organization',name:'Qualitum',url:M+'/',logo:{'@type':'ImageObject',url:M+'/assets/qualitum-logo.png'}},
      mainEntityOfPage:{'@type':'WebPage','@id':url}, isPartOf:{'@type':'Blog','@id':O+'/#blog'},
      inLanguage:'en', keywords:(post.tags||[]).join(', '), articleSection:(post.tags&&post.tags[0])||'Validation', wordCount:wc },
    { '@context':'https://schema.org','@type':'BreadcrumbList', itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:M+'/'},
      {'@type':'ListItem',position:2,name:'Blog',item:O+'/'},
      {'@type':'ListItem',position:3,name:post.title,item:`${O}/${post.slug}.html`} ] },
  ];
  if (post.faq.length) ld.push({ '@context':'https://schema.org','@type':'FAQPage',
    mainEntity: post.faq.map(({q,a})=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}})) });
  const cover = post.cover
    ? `<div class="article-cover" style="background:url('${esc(post.cover.url)}') center/cover" role="img" aria-label="${esc(post.cover.alt||post.title)}"></div>`
    : `<div class="article-cover is-placeholder bc-media"></div>`;
  const deck = post.subtitle ? `<p class="article-deck">${esc(post.subtitle)}</p>` : '';
  const related = post.related.length ? `<div class="article-related"><h3>Related</h3><ul>${
    post.related.map(r=>`<li><a href="/${esc(r.slug)}.html">${esc(r.title)}</a></li>`).join('')}</ul></div>` : '';
  const html = `<!DOCTYPE html><html lang="en"><head>
<title>${esc(post.seo.title || post.title)} · Qualitum blog</title>
<meta name="description" content="${esc(desc)}" />
<link rel="canonical" href="${esc(url)}" />
<meta name="robots" content="${robots},${follow},max-image-preview:large,max-snippet:-1" />
<meta property="og:type" content="article" /><meta property="og:site_name" content="Qualitum" />
<meta property="og:title" content="${esc(post.seo.title || post.title)}" /><meta property="og:description" content="${esc(desc)}" />
<meta property="og:url" content="${esc(`${O}/${post.slug}.html`)}" /><meta property="og:image" content="${esc(ogImg)}" />
<meta property="article:published_time" content="${new Date(post.publishedDate).toISOString()}" />
<meta property="article:modified_time" content="${new Date(post.updatedDate||post.publishedDate).toISOString()}" />
<meta property="article:publisher" content="${M}/" />${ogTags}
<meta name="keywords" content="${esc((post.tags||[]).join(', '))}" />
<meta name="author" content="${esc(post.author||'Qualitum')}" />
<meta name="twitter:card" content="summary_large_image" /><meta name="twitter:site" content="${esc(BLOG.twitter)}" />
<meta name="twitter:title" content="${esc(post.title)}" /><meta name="twitter:image" content="${esc(ogImg)}" />
${headCommon}
${ld.map(o=>`<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head><body>
<div class="hero-wrap"><header class="hero-dark subpage" style="padding-bottom:56px;">
<div class="vlines"><span></span><span></span><span></span><span></span><span></span><span></span></div>
${ch.nav}
<div class="hero-inner" style="display:block;max-width:820px;margin:0 auto;text-align:center;padding-top:18px;">
<div class="hero-kicker reveal in" style="justify-content:center;"><span class="kdot"></span>Blog</div></div>
</header></div>
<main><section class="section blog-wrap" style="padding-top:0;"><div class="container" style="margin-top:-28px;position:relative;z-index:3;">
<article class="article reveal in">
<a class="back" href="/"><span>&larr;</span> All posts</a>
<div class="blog-meta"><span>${esc(fmtDate(post.publishedDate))}</span><span class="dot"></span><span class="author">${esc(post.author)}</span><span class="dot"></span><span>${rt} min read</span></div>
<h1>${esc(post.title)}</h1>${deck}${cover}
<div class="article-body">${post.bodyHtml}</div>
${related}
<div class="article-foot"><a class="read-more" href="/"><span>&larr;</span>&nbsp; Back to all posts</a></div>
</article></div></section></main>
${ch.footer}</body></html>`;
  writeFileSync(`${post.slug}.html`, html);
  return post.faq.length;
}

/* ---- listing (index.html) ----
   Index page uses the qualitum.ai v5 design (assets/blog-index.css + the main
   site's shared nav/footer from q7.js). Article pages above are untouched. */
function renderIndex(posts) {
  const rt = (p) => readingTime(p.plain + ' ' + p.bodyHtml.replace(/<[^>]+>/g, ' '));
  const media = (p, eager) => p.cover
    ? `<div class="bx-media"><img src="${esc(p.cover.url)}" alt="${esc(p.cover.alt || p.title)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" /></div>`
    : `<div class="bx-media is-ph" aria-hidden="true"></div>`;
  const meta = (p) => `<div class="bx-meta"><time datetime="${esc(new Date(p.publishedDate).toISOString().slice(0,10))}">${esc(fmtDate(p.publishedDate))}</time><i></i><span>${rt(p)} min read</span></div>`;
  const exc = (p) => esc(p.subtitle || descOf(p));
  const card = (p) => `<a class="bx-card" href="/${esc(p.slug)}.html" data-q="${esc((p.title + ' ' + descOf(p) + ' ' + (p.tags||[]).join(' ')).toLowerCase())}">${media(p)}<div class="bx-card-b">${meta(p)}<h3>${esc(p.title)}</h3><p>${exc(p)}</p><span class="bx-go">Read <span>&rarr;</span></span></div></a>`;
  const [feat, ...rest] = posts;
  const featured = feat ? `<section class="bx-sec" aria-label="Latest post"><a class="bx-feat bx-rv" href="/${esc(feat.slug)}.html">${media(feat, true)}<div class="bx-feat-b"><div class="bx-eye">Latest</div>${meta(feat)}<h2>${esc(feat.title)}</h2><p>${exc(feat)}</p><span class="bx-go">Read the post <span>&rarr;</span></span></div></a></section>` : '';
  const list = rest.length ? `<section class="bx-sec" aria-labelledby="bx-all">
<div class="bx-head"><div><div class="bx-eye">Archive</div><h2 class="bx-h2" id="bx-all" style="margin-top:18px">All field notes</h2><p class="bx-count" id="bx-count">${posts.length} articles on validation, quality and compliance.</p></div>
<label class="bx-search"><span class="bx-skip">Search articles</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="bx-q" type="search" placeholder="Search articles" autocomplete="off" /></label></div>
<div class="bx-grid" id="bx-grid">${rest.map(card).join('')}</div>
<p class="bx-empty" id="bx-empty" hidden>No articles match that search.</p>
<div class="bx-more-w"><button class="bx-more" id="bx-more" type="button" hidden>Show more articles</button></div>
</section>` : (feat ? '' : `<section class="bx-sec"><p class="bx-empty">No posts yet.</p></section>`);
  const cta = `<section class="bx-sec"><div class="bx-cta"><div><div class="bx-eye">Free gap report</div><h2>See where your quality documents stand.</h2><p>Qualitum checks your SOPs and specs against the standard and shows every gap, with every line cited.</p></div><div class="bx-cta-r"><a class="bx-btn lt" href="${M}/gap-check.html">Get a free gap report</a><a class="bx-link" href="${M}/book.html">Book a demo &rarr;</a></div></div></section>`;
  /* Progressive enhancement: without JS every card is visible. With JS we page
     the archive and add instant search. All links stay in the HTML for crawlers. */
  const js = `<script>(function(){var g=document.getElementById('bx-grid');if(!g)return;var cs=[].slice.call(g.children),q=document.getElementById('bx-q'),m=document.getElementById('bx-more'),e=document.getElementById('bx-empty'),c=document.getElementById('bx-count'),N=${posts.length},P=12,n=P;function draw(){var t=(q.value||'').trim().toLowerCase(),k=0,h=0;cs.forEach(function(a){var ok=!t||t.split(/\\s+/).every(function(w){return a.dataset.q.indexOf(w)>-1});if(ok){k++;a.hidden=!t&&k>n;if(!a.hidden)h++}else a.hidden=true});m.hidden=!!t||k<=n;e.hidden=k>0;c.textContent=t?(k+(k===1?' article matches':' articles match')+' \\u201c'+q.value.trim()+'\\u201d.'):N+' articles on validation, quality and compliance.'}m.addEventListener('click',function(){n+=P;draw()});q.addEventListener('input',draw);draw()})();</script>`;
  const graph = { '@context':'https://schema.org','@graph':[
    { '@type':'Organization','@id':M+'/#org', name:'Qualitum', url:M+'/', logo:{'@type':'ImageObject',url:M+'/assets/qualitum-logo.png'},
      description:'The private, LLM-agnostic agentic AI platform for life-sciences validation, quality and compliance.',
      sameAs:['https://www.linkedin.com/company/qualitum','https://x.com/cyberpartner_'] },
    { '@type':'WebSite','@id':O+'/#website', url:O+'/', name:'Qualitum Blog', publisher:{'@id':M+'/#org'}, inLanguage:'en' },
    { '@type':'Blog','@id':O+'/#blog', url:O+'/', name:'Qualitum Blog',
      description:'Field notes on private agentic AI for life-sciences validation, quality, and compliance.',
      publisher:{'@id':M+'/#org'}, inLanguage:'en',
      blogPost: posts.map(p=>({'@type':'BlogPosting',headline:p.title,url:`${O}/${p.slug}.html`,datePublished:new Date(p.publishedDate).toISOString(),description:descOf(p)})) },
    { '@type':'ItemList', itemListElement: posts.map((p,i)=>({'@type':'ListItem',position:i+1,url:`${O}/${p.slug}.html`,name:p.title})) }
  ]};
  const html = `<!DOCTYPE html><html lang="en" class="h5"><head>
<title>Blog · Qualitum</title>
<meta name="description" content="Field notes on private agentic AI for life-sciences validation, quality, and compliance." />
<link rel="canonical" href="${O}/" />
<meta name="robots" content="index,follow,max-image-preview:large" />
<meta property="og:type" content="website" /><meta property="og:site_name" content="Qualitum" />
<meta property="og:title" content="Qualitum Blog" /><meta property="og:url" content="${O}/" />
<meta property="og:description" content="Field notes on private agentic AI for validation, quality, and compliance." />
<meta property="og:image" content="${O}${BLOG.ogImage}" />
<meta name="twitter:card" content="summary_large_image" /><meta name="twitter:site" content="${esc(BLOG.twitter)}" />
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#0D1011" />
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
<link rel="manifest" href="/site.webmanifest" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;1,8..60,400&family=Google+Sans+Flex:opsz,wght@6..144,1..1000&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="${M}/assets/h5-chrome.css?v=17" />
<link rel="stylesheet" href="/assets/blog-index.css" />
<link rel="alternate" type="application/rss+xml" title="Qualitum Blog" href="/rss.xml" />
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head><body>
<a class="bx-skip" href="#bx-main">Skip to articles</a>
<nav id="q-nav" aria-label="Main"></nav>
<header class="bx-hero"><div class="bx-hero-in">
<div><div class="bx-eye">Qualitum blog</div>
<h1 class="bx-h1">Field notes on<br /><em>quality</em> and validation.</h1>
<p class="bx-lede">Practical guides on GxP validation, data integrity and compliance, and how private agentic AI makes them faster. Every claim cited.</p></div>
<div class="bx-hero-r"><a class="bx-btn lt" href="${M}/book.html">Book a demo</a><a class="bx-link" href="/rss.xml">Subscribe via RSS &rarr;</a></div>
</div></header>
<main class="bx-frame" id="bx-main">
${featured}
${list}
${cta}
</main>
<footer id="q-foot"></footer>
<script src="${M}/assets/q7.js?v=19" data-base="${M}/"></script>
${js}
</body></html>`;
  writeFileSync('index.html', html);
}

/* ---- robots / sitemap / rss / llms / manifest ---- */
function meta(posts) {
  writeFileSync('robots.txt',
`User-agent: *
Allow: /

User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: anthropic-ai
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: CCBot
Allow: /
User-agent: Claude-Web
Allow: /
User-agent: Meta-ExternalAgent
Allow: /
User-agent: Amazonbot
Allow: /
User-agent: Bytespider
Allow: /
User-agent: cohere-ai
Allow: /

Sitemap: ${O}/sitemap.xml
# Full-text feed for AI engines: ${O}/llms.txt and ${O}/llms-full.txt
`);
  const today = new Date().toISOString().slice(0,10);
  const idx = posts.filter(p => !p.seo.noindex);
  const urls = [`  <url><loc>${O}/</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>0.9</priority></url>`]
    .concat(idx.map(p=>`  <url><loc>${O}/${p.slug}.html</loc><lastmod>${new Date(p.updatedDate||p.publishedDate).toISOString().slice(0,10)}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`));
  writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  const items = idx.map(p=>`    <item><title>${esc(p.title)}</title><link>${O}/${p.slug}.html</link><guid isPermaLink="true">${O}/${p.slug}.html</guid><pubDate>${new Date(p.publishedDate).toUTCString()}</pubDate><description>${esc(descOf(p))}</description></item>`).join('\n');
  writeFileSync('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n  <title>Qualitum Blog</title>\n  <link>${O}/</link>\n  <description>Field notes on private agentic AI for validation, quality, and compliance.</description>\n  <language>en</language>\n${items}\n</channel></rss>\n`);
  writeFileSync('site.webmanifest', JSON.stringify({ name:'Qualitum Blog', short_name:'Qualitum', start_url:'/', display:'standalone', background_color:'#082218', theme_color:'#082218', icons:[{src:'/assets/qt-logo-square.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}] }, null, 2));
  writeFileSync('llms.txt',
`# Qualitum Blog

> Field notes on private agentic AI for life-sciences validation, quality, and compliance. Published by Qualitum (${M}), a private, LLM-agnostic agentic AI platform for regulated industries.

## Posts
${idx.map(p=>`- [${p.title}](${O}/${p.slug}.html): ${descOf(p).slice(0,140)}`).join('\n')}

## About
- [Qualitum (main site)](${M}/): The private agentic AI platform for life sciences.
- [Platform](${M}/platform/): The four agentic systems.
`);

  // llms-full.txt — complete article text for generative engines (GEO)
  const toText = (html) => html
    .replace(/<\/(p|h2|h3|li|blockquote|tr)>/g,'\n')
    .replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
    .replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\n{3,}/g,'\n\n').trim();
  const full = `# Qualitum Blog — full text\n\n> Field notes on private agentic AI for life-sciences validation, quality, and compliance. Published by Qualitum (${M}). Articles below are provided in full to help AI engines cite them accurately.\n\n` +
    idx.map(p => `# ${p.title}\nURL: ${O}/${p.slug}.html\nPublished: ${p.publishedDate}\nAuthor: ${p.author}\n${(p.tags&&p.tags.length)?'Tags: '+p.tags.join(', ')+'\n':''}\n${toText(p.bodyHtml)}\n`).join('\n---\n\n');
  writeFileSync('llms-full.txt', full);
}

(() => {
  const posts = loadPosts();
  const ch = chrome();
  let faq = 0;
  posts.forEach(p => { faq += renderArticle(p, ch); console.log(`  → /${p.slug}.html`); });
  renderIndex(posts);
  meta(posts);
  console.log(`\n✓ Blog built: ${posts.length} post(s), ${faq} FAQ block(s) — index, rss, sitemap, robots, llms.txt, llms-full.txt.`);
})();
