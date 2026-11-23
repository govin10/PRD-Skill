from playwright.sync_api import sync_playwright
import os
U=os.environ.get('BASE_URL','http://localhost:4173/')
OUT=os.environ.get('OUT','e2e-out'); os.makedirs(OUT,exist_ok=True)
CHROME=os.environ.get('CHROME') or None
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':780}); pg.goto(U); pg.wait_for_selector('.home__head')
    S=lambda n: pg.screenshot(path=f'{OUT}/p_{n}.png')
    pg.evaluate("document.querySelector('details.panel').open=false")
    S('01_home')
    pg.click('text=Transfer Bank'); pg.click('text=Lanjutkan'); S('02_transfer_err')
    pg.select_option('#bank','BCA'); pg.fill('#accountNumber','1234567891'); pg.fill('#amount','100000'); pg.click('text=Lanjutkan'); S('03_confirm')
    pg.get_by_role('button',name='Konfirmasi').click(); pg.get_by_role('button',name='9',exact=True).click(); S('04_pin')
    def run(scen):
        pg.evaluate("document.querySelector('details.panel').open=true"); pg.check(f'input[value={scen}]'); pg.evaluate("document.querySelector('details.panel').open=false")
        pg.locator('.nav').get_by_text('Beranda').click() if pg.locator('.nav').count() else None
        pg.click('text=Transfer Bank'); pg.select_option('#bank','BCA'); pg.fill('#accountNumber','1234567891'); pg.fill('#amount','100000')
        pg.click('text=Lanjutkan'); pg.get_by_role('button',name='Konfirmasi').click(); pg.get_by_role('button',name='Lewati PIN (dummy)').click()
        pg.wait_for_selector('.hero',timeout=8000)
    pg.reload(); pg.wait_for_selector('.home__head')
    run('success'); S('05_result_success')
    pg.get_by_role('button',name='Kembali ke Beranda').click(); run('failed_known'); S('06_result_failed_known')
    pg.get_by_role('button',name='Kembali ke Beranda').click(); run('failed_unknown'); S('07_result_failed_unknown')
    pg.get_by_role('button',name='Lihat penjelasan & panduan').click(); S('08_issue_unknown')
    pg.get_by_role('button',name='Kembali').click(); pg.get_by_role('button',name='Kembali ke Beranda').click(); run('processing'); S('09_result_processing')
    pg.get_by_role('button',name='Detail Transaksi').click(); S('10_detail')
    pg.get_by_role('button',name='Kembali').click(); pg.get_by_role('button',name='Kembali ke Beranda').click()
    pg.locator('.nav').get_by_text('Riwayat').click(); S('11_history')
    pg.locator('.nav').get_by_text('Bantuan').click(); pg.locator('.faq button').nth(1).click(); S('12_help')
    pg.get_by_role('button',name='Hubungi Layanan Pelanggan').click(); S('13_support')
    b.close()
