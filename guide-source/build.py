import re, json, subprocess, sys, html
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
src=open('guide.src.html').read()
chapters=re.findall(r'<section class="chapter" id="(c-[a-z]+)" data-title="([^"]+)" data-sub="([^"]+)"',src)
# quick "How do I" entries: (anchor, label)
QUICK=[('q-login','Log in'),('q-add-recipe','Add a new recipe'),('q-edit-recipe','Edit a recipe'),('q-quick-edit','Change collections on lots of recipes'),('q-timer','Add a Cook Mode timer'),
('q-upload-computer','Upload photos from my computer'),('q-upload-phone','Upload photos from my phone'),('q-recipe-photo','Add or change a recipe photo'),('q-replace-photo','Replace any photo'),('q-where-photos','Find where a picture is changed'),
('q-alt','Add a photo description (alt text)'),('q-crop','Crop or rotate a photo'),('q-delete-photo','Delete a photo'),('q-coming-soon','Use the Coming Soon graphics'),('q-video','Add a video to a recipe'),
('q-add-collection','Add a new collection'),('q-collection-photo','Change a collection’s photo or order'),('q-easter','Change the season (e.g. Christmas → Easter)'),('q-emoji','Change the seasonal emoji'),('q-hide-season','Hide the seasonal card'),
('q-show-season','Bring the seasonal card back'),('q-moods','Change the mood buttons'),('q-customiser','Use the Customiser'),('q-home-words','Change homepage words'),('q-featured','Choose the featured recipe'),
('q-latest','Change “Latest Recipes”'),('q-slideshow','Change slideshow photos'),('q-home-video','Change the Watch & Cook Along video'),('q-video-thumb','Change the video thumbnail'),('q-video-words','Change the video words & quick facts'),
('q-video-button','Change the “Get the Recipe” button'),('q-video-hide','Hide/show the video section'),('q-intro','Turn the intro on or off'),('q-flip-cards','Edit the “Get to know me” cards'),('c-menus','Change the menus'),
('q-connect-ml','Connect MailerLite'),('q-subscribers','See my subscriber list'),('q-send-newsletter','Send my monthly newsletter'),('q-signup-words','Change sign-up box wording'),('q-admin-email','Change where messages are emailed'),
('c-brand','Change logo or social links'),('q-footer','Change the footer'),('c-colours','Find my brand colour codes'),('q-font-file','Upload The Seasons font'),('c-privacy','Change the cookie banner'),
('q-ga','Set up Google Analytics'),('q-gsc','Set up Google Search Console'),('q-seo','Check a recipe’s SEO'),('q-ads-on','Turn on adverts'),('q-backup-cloud','Connect backups to Google Drive'),
('q-updates','Update WordPress & plugins'),('q-costs','Check costs & renewals'),('q-users','Add a helper'),('c-faq','Fix a problem')]
for a,_ in QUICK: assert f'id="{a}"' in src, a
COL=[('Button green','--btn','#4F6F61','Buttons, the green band and mood buttons'),('Deep sage','--sage-dd','#3F594D','Footer accents, links, dark green text'),('Sage','--sage-d','#557565','Secondary green'),
('Soft sage','--sage','#8BAA9B','Lines and icons'),('Pale sage','--sage-l','#DCE8E1','Light green panels and borders'),('Mint wash','--sage-xl','#EEF4F0','Light backgrounds and the “Photo coming soon” tile'),
('Pink','--pink','#FF7EB9','Highlights, Start Cook Mode, badges'),('Deep pink','--pink-d','#B8366F','Pink text and highlighted words'),('Blush','--pink-l','#FFE4F0','Soft pink backgrounds, the seasonal card'),
('Cream','--bg','#F8F5EF','Page background'),('White','--surface','#FFFFFF','Cards and boxes'),('Line','--line','#E5E0D6','Thin dividing lines'),
('Ink','--ink','#2B2D2B','Headings'),('Body text','--text','#3B3D3A','Paragraphs'),('Grey','--muted','#666B67','Small print and captions')]
def rgb(h): h=h[1:]; return ', '.join(str(int(h[i:i+2],16)) for i in (0,2,4))
cols='<div class="sw">'+''.join(f'<div><i style="background:{h}"></i><p><b>{n}</b><code>{h}</code> · RGB {rgb(h)}<br>{u}</p></div>' for n,_,h,u in COL)+'</div>'
def fill(pages):
    toc=''.join(f'<a href="#{cid}"><span class="n">{i+1}</span><span class="tt">{html.escape(t,quote=False)}<small>{s}</small></span><span class="pg">{pages.get(cid,"")}</span></a>' for i,(cid,t,s) in enumerate(chapters))
    toc+=f'<a href="#c-faq" style="display:none"></a>'
    quick=''.join(f'<a href="#{a}">{html.escape(l)} <span>{pages.get(a,"")}</span></a>' for a,l in QUICK)
    return src.replace('{{TOC}}',toc).replace('{{QUICK}}',quick).replace('{{COLOURS}}',cols)
anchors=[c[0] for c in chapters]+[a for a,_ in QUICK]
js=r'''
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2],{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const ids=JSON.parse(process.argv[4]);
if(process.argv[5]==='mark'){await p.evaluate(ids=>{ids.forEach(id=>{const e=document.getElementById(id);if(!e)return;const m=document.createElement('span');m.textContent='@@'+id+'@@';m.style.cssText='font-size:2px;color:#fff;position:absolute';e.prepend(m);});},ids);}
await p.pdf({path:process.argv[3],format:'A4',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true});await b.close();})();
'''
open('pdf.js','w').write(js)
import os; here=os.path.abspath('.')
# pass 1: find pages
open('pass.html','w').write(fill({}))
subprocess.run(['node','pdf.js',here+'/pass.html',here+'/pass.pdf',json.dumps(anchors),'mark'],check=True)
pages={}
for i,pg in enumerate(PdfReader('pass.pdf').pages):
    for m in re.findall(r'@@([a-z0-9-]+)@@',pg.extract_text().replace('\n','')):
        pages.setdefault(m,i+1)
missing=[a for a in anchors if a not in pages]; print('missing',missing)
open('guide.html','w').write(fill(pages))
subprocess.run(['node','pdf.js',here+'/guide.html',here+'/raw.pdf',json.dumps(anchors),'no'],check=True)
# page-number footer on every page except the cover
r=PdfReader('raw.pdf'); w=PdfWriter(clone_from=r); n=len(r.pages)
c=canvas.Canvas('num.pdf',pagesize=A4)
for i in range(n):
    if i>0:
        c.setFont('Helvetica',7.5); c.setFillColorRGB(.4,.42,.4)
        c.drawString(16*2.8346,9*2.8346,'Amy Louise Crisp · Website Guide · Danville Design Studio'); c.drawRightString(A4[0]-16*2.8346,9*2.8346,str(i+1))
    c.showPage()
c.save(); nr=PdfReader('num.pdf')
for i,pg in enumerate(w.pages): pg.merge_page(nr.pages[i])
w.add_metadata({'/Title':'Your Website Guide · Amy Louise Crisp','/Author':'Danville Design Studio'})
w.write('Amy-Louise-Crisp-Website-Guide.pdf'); print('pages',n)
