from playwright.sync_api import sync_playwright
import os
U=os.environ.get('BASE_URL','http://localhost:4173/')
OUT=os.environ.get('OUT','e2e-out'); os.makedirs(OUT,exist_ok=True)
CHROME=os.environ.get('CHROME') or None
AX=open(os.path.join(os.path.dirname(__file__),'..','..','..','node_modules','axe-core','axe.min.js')).read()
def audit(pg,label):
    pg.evaluate(AX)
    r=pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})")
    v=r['violations']; print(label,'violations:',len(v))
    for x in v: print('  -',x['id'],x['impact'],[n['target'] for n in x['nodes']][:3])
    return len(v)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':780}); pg.goto(U); pg.wait_for_selector('.home__head')
    tot=audit(pg,'home')
    pg.click('text=Transfer Bank'); tot+=audit(pg,'transfer-form')
    pg.click('text=Lanjutkan'); tot+=audit(pg,'transfer-errors')
    pg.reload(); pg.wait_for_selector('.home__head')
    for scen in ['failed_known','processing']:
        pg.locator('details.panel').evaluate('d=>d.open=true'); pg.check(f'input[value={scen}]'); pg.click('text=Transfer Bank')
        pg.select_option('#bank','BCA'); pg.fill('#accountNumber','1234567891'); pg.fill('#amount','100000')
        pg.click('text=Lanjutkan'); pg.get_by_role('button',name='Konfirmasi').click(); tot+=0
        for k in '123456': pg.get_by_role('button',name=k,exact=True).click()
        pg.wait_for_selector('.hero',timeout=8000); tot+=audit(pg,'result-'+scen)
        pg.get_by_role('button',name='Lihat penjelasan & panduan').click(); tot+=audit(pg,'issue-'+scen)
        pg.goto(U); pg.wait_for_selector('.home__head')
    pg.locator('.nav').get_by_text('Riwayat').click(); tot+=audit(pg,'history')
    pg.locator('.nav').get_by_text('Bantuan').click(); tot+=audit(pg,'help')
    print('TOTAL',tot); b.close()
