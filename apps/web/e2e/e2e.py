from playwright.sync_api import sync_playwright
import os
U=os.environ.get('BASE_URL','http://localhost:4173/')
OUT=os.environ.get('OUT','e2e-out'); os.makedirs(OUT,exist_ok=True)
CHROME=os.environ.get('CHROME') or None; res=[]
def ok(n,c): res.append(c); print(('PASS' if c else 'FAIL'),n)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    errs=[]
    for name,w,h in [('mobile',375,740),('tablet',768,1000),('desktop',1280,900),('wide',1600,1000)]:
        pg=b.new_page(viewport={'width':w,'height':h}); pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(U); pg.wait_for_selector('.home__head')
        ok(f'{name}: tanpa horizontal overflow', pg.evaluate('document.documentElement.scrollWidth<=window.innerWidth'))
        pg.screenshot(path=f'{OUT}/{name}_home.png'); pg.close()
    pg=b.new_page(viewport={'width':390,'height':780}); pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U)
    pg.click('.panel summary') if pg.locator('details.panel[open]').count()==0 else None
    def flow(scen):
        pg.locator('.nav').get_by_text('Beranda').click() if pg.locator('.nav').count() else None
        pg.check(f'input[value={scen}]'); pg.click('text=Transfer Bank')
        pg.select_option('#bank','BCA'); pg.fill('#accountNumber','1234567891'); pg.fill('#amount','100000')
        pg.click('text=Lanjutkan'); pg.get_by_role('button',name='Konfirmasi').click()
        for k in '123456': pg.get_by_role('button',name=k,exact=True).click()
        pg.wait_for_selector('.hero',timeout=8000)
    flow('failed_known'); ok('failed_known: Coba Kembali ada', pg.get_by_role('button',name='Coba Kembali').count()==1); pg.screenshot(path=f'{OUT}/m_failed.png')
    pg.get_by_role('button',name='Kembali ke Beranda').click()
    flow('processing'); ok('processing: tidak ada Coba Kembali', pg.get_by_role('button',name='Coba Kembali').count()==0); pg.screenshot(path=f'{OUT}/m_proc.png')
    pg.get_by_role('button',name='Lihat penjelasan & panduan').click(); pg.screenshot(path=f'{OUT}/m_issue.png')
    ok('issue: mobile tanpa overflow', pg.evaluate('document.documentElement.scrollWidth<=window.innerWidth'))
    pg.reload(); pg.wait_for_selector('.home__head')
    ok('persistensi setelah reload: transaksi baru tetap ada', pg.locator('[data-testid=tx-item]').first.inner_text().find('Sedang Diproses')>=0)
    pg.locator('.nav').get_by_text('Riwayat').click()
    ok('riwayat memuat ≥7 transaksi setelah reload', pg.locator('[data-testid=tx-item]').count()>=7)
    ok('tidak ada error JS', not errs); print(errs)
    b.close()
print('FAIL total:',res.count(False))
