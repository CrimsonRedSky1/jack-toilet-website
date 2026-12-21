"""Refresh the static service pages and SEO files. No runtime/build dependency."""
from pathlib import Path
import json
import re
from html import escape

ROOT = Path(__file__).resolve().parents[1]
pages = json.loads((ROOT / 'scripts/service-pages.json').read_text())
BASE = json.loads((ROOT / 'site-config.json').read_text())['url'].rstrip('/') + '/'
if not BASE.startswith('https://'):
    raise ValueError('Set an HTTPS deployment URL in site-config.json')

def icon(name):
    return f'<svg aria-hidden="true"><use href="#i-{name}"/></svg>'

business = {'@type':'Plumber','@id':BASE+'#business','name':'TNEdraincare','legalName':'Thong Nian Engineering','parentOrganization':{'@type':'Organization','name':'Thong Nian Engineering'},'url':BASE,'logo':BASE+'assets/tne-logo.jpg','image':BASE+'assets/thong-nian-icon.png','telephone':'+65 6980 8000','email':'plumbing@thongnian.com','areaServed':{'@type':'Country','name':'Singapore'},'address':{'@type':'PostalAddress','streetAddress':'5053 Ang Mo Kio Industrial Park 2 #01-1103','addressLocality':'Singapore','addressCountry':'SG'}}

def head(title, description, url, prefix, graph, photo='bathroom-hero.jpg', preload=False):
    jsonld = json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False).replace('<', chr(92)+'u003c')
    return f'''<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#093e42">
<title>{escape(title)}</title>
<meta name="description" content="{escape(description, quote=True)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="{url}">
<meta property="og:locale" content="en_SG">
<meta property="og:type" content="website">
<meta property="og:site_name" content="TNEdraincare">
<meta property="og:title" content="{escape(title, quote=True)}">
<meta property="og:description" content="{escape(description, quote=True)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}assets/{photo}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{prefix}assets/favicon.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="{prefix}assets/apple-touch-icon.png" sizes="180x180">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet">
{f'<link rel="preload" as="image" href="{prefix}assets/{photo}">' if preload else ''}
<link rel="stylesheet" href="{prefix}styles.css">
<script src="{prefix}scripts/main.js" defer></script>
<script type="application/ld+json">{jsonld}</script>
</head>'''

home = (ROOT / 'index.html').read_text()
# Explicit HTML targets also work when the site is opened using file://.
for page in pages:
    home = home.replace(f'href="{page["slug"]}/"', f'href="{page["slug"]}/index.html"')
# Shared service navigation is always generated from the service catalogue.
navitems = '<a href="#services">Services overview</a>'+''.join(f'<a href="{p["slug"]}/index.html">{escape(p["name"])}</a>' for p in pages)
dropdown = f'<details class="nav-services"><summary>Our services {icon("chevron")}</summary><div class="service-menu">{navitems}</div></details>'
if '<details class="nav-services">' in home:
    home = re.sub(r'<details class="nav-services">.*?</details>',lambda m:dropdown,home,flags=re.S)
else:
    home = home.replace('<a href="#services">Our services</a>',dropdown,1)
explore = '<div><h3>Explore</h3>'+''.join(f'<a href="{p["slug"]}/index.html">{escape(p["name"].removesuffix(" services"))}</a>' for p in pages)+'<a href="#faq">Common questions</a></div>'
home = re.sub(r'<div><h3>Explore</h3>.*?</div>',lambda m:explore,home,flags=re.S)
homegraph = [business,{'@type':'WebSite','@id':BASE+'#website','name':'TNEdraincare','url':BASE,'publisher':{'@id':BASE+'#business'}},{'@type':'WebPage','@id':BASE+'#webpage','url':BASE,'name':'TNEdraincare | Toilet, Drain & Mould Care Singapore','isPartOf':{'@id':BASE+'#website'},'about':{'@id':BASE+'#business'}}]
home = re.sub(r'<head>.*?</head>',lambda m:head('TNEdraincare | Toilet, Drain & Mould Care Singapore','TNEdraincare by Thong Nian Engineering. Toilet, drain and mould care for Singapore homes and businesses. Enquire about assessment and servicing.',BASE,'',homegraph,preload=True),home,flags=re.S)
(ROOT / 'index.html').write_text(home)

# Reuse the existing visual shell and actual enquiry form, without runtime template fetching.
shell = home.split('<body id="top">',1)[1].split('<main id="main">',1)[0]
footer = home.split('<footer class="site-footer">',1)[1].split('</footer>',1)[0]
footer = '<footer class="site-footer">'+footer+'</footer>'
contact = re.search(r'<section class="contact section".*?</section>',home,re.S).group(0)

def nested(markup):
    markup = re.sub(r'(src|href)="(assets/|scripts/|styles.css)',r'\1="../\2',markup)
    markup = markup.replace('href="#top"','href="../index.html"')
    for anchor in ('why-tne','services','process','faq'):
        markup = markup.replace(f'href="#{anchor}"',f'href="../index.html#{anchor}"')
    for p in pages:
        markup = markup.replace(f'href="{p["slug"]}/index.html"',f'href="../{p["slug"]}/index.html"')
    return markup

for page in pages:
    slug=page['slug'];url=BASE+slug+'/'
    faqs=[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in page['faqs']]
    graph=[business,{'@type':'Service','@id':url+'#service','name':page['h1'],'serviceType':page['name'],'description':page['description'],'url':url,'provider':{'@id':BASE+'#business'},'areaServed':{'@type':'Country','name':'Singapore'}},{'@type':'WebPage','@id':url+'#webpage','url':url,'name':page['title'],'description':page['description'],'mainEntity':{'@id':url+'#service'},'breadcrumb':{'@id':url+'#breadcrumb'}},{'@type':'BreadcrumbList','@id':url+'#breadcrumb','itemListElement':[{'@type':'ListItem','position':1,'name':'Home','item':BASE},{'@type':'ListItem','position':2,'name':page['name'],'item':url}]},{'@type':'FAQPage','@id':url+'#faq','mainEntity':faqs}]
    symptoms=''.join(f'<article class="reveal">{icon(n)}<h3>{escape(t)}</h3><p>{escape(b)}</p></article>' for (t,b),n in zip(page['signs'],('search','water','calendar')))
    related=''.join(f'<a href="../{p["slug"]}/index.html">{icon("toilet" if "toilet-odour-removal" in p["slug"] else "drain")}<span>{escape(p["name"])}</span></a>' for p in pages if p['slug']!=slug)
    questions=''.join(f'<details><summary>{escape(q)}<svg class="disclosure-icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary><p>{escape(a)}</p></details>' for q,a in page['faqs'])
    copy=lambda items:''.join(f'<p>{escape(t)}</p>' for t in items)
    form=contact.replace(f'<option>{escape(page["issue"])}</option>',f'<option selected>{escape(page["issue"])}</option>')
    form=form.replace(f'<option>{escape(page["property"])}</option>',f'<option selected>{escape(page["property"])}</option>')
    body=f'''<main id="main">
<section class="service-hero">
<div class="container"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">{escape(page['name'])}</span></nav>
<div class="service-hero-grid"><div><p class="eyebrow">{escape(page['eyebrow'])}</p><h1>{escape(page['h1'])}</h1><p class="service-lead">{escape(page['lead'])}</p><a class="button" href="#contact">Discuss your service {icon('chat')}</a><a class="service-phone" href="tel:+6569808000">Call +65 6980 8000</a></div><img src="../assets/{page['image']}" alt="{escape(page['alt'])}" width="800" height="640" fetchpriority="high"></div></div>
</section>
<section class="section service-intro"><div class="container service-editorial"><div><p class="eyebrow reveal">A CLEARER PICTURE</p><h2 class="reveal">{escape(page['intro_title'])}</h2></div><div class="prose reveal">{copy(page['intro'])}</div></div></section>
<section class="service-signs"><div class="container"><p class="eyebrow reveal">WHAT TO SHARE WITH THE TEAM</p><div class="symptom-grid">{symptoms}</div></div></section>
<section class="section service-scope"><div class="container service-editorial"><div><p class="eyebrow reveal">WHAT THE SERVICE INVOLVES</p><h2 class="reveal">{escape(page['scope_title'])}</h2></div><div class="prose reveal">{copy(page['scope'])}<div class="scope-note">{icon('check')}<p>Confirm assessment charges, the recommended scope and the quotation before work begins.</p></div></div></div></section>
<section class="service-preparation"><div class="container preparation-grid"><div><p class="eyebrow reveal">BEFORE YOU ENQUIRE</p><h2 class="reveal">A few details.<br><em>A helpful start.</em></h2></div><ul class="preparation-list">{''.join(f'<li class="reveal">{icon("check")}<span>{escape(t)}</span></li>' for t in page['prepare'])}</ul></div></section>
<section class="section faq" id="service-faq"><div class="container faq-layout"><div class="faq-intro"><p class="eyebrow reveal">YOUR QUESTIONS</p><h2 class="reveal">Know what<br><em>to expect.</em></h2></div><div class="questions reveal">{questions}</div></div></section>
<section class="related-services"><div class="container"><p class="eyebrow">EXPLORE RELATED SERVICES</p><div class="related-links">{related}</div></div></section>
{form}
</main>'''
    html='<!doctype html>\n<html lang="en-SG">\n'+head(page['title'],page['description'],url,'../',graph,page['image'],True)+'\n<body id="top">\n'+nested(shell).replace('href="../index.html#faq"', 'href="#service-faq"')+body+nested(footer).replace('href="../index.html">Back to top', 'href="#top">Back to top')+'\n</body>\n</html>\n'
    folder=ROOT/slug;folder.mkdir(exist_ok=True);(folder/'index.html').write_text(html)

urls=[BASE]+[BASE+p['slug']+'/' for p in pages]
(ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{escape(url)}</loc></url>\n' for url in urls)+'</urlset>\n')
(ROOT/'robots.txt').write_text('User-agent: *\nAllow: /\n\nSitemap: '+BASE+'sitemap.xml\n')
print(f'Refreshed homepage metadata, {len(pages)} static service pages, sitemap and robots.txt for {BASE}')
