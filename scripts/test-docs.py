"""After build:docs, serve apps/demo-html/dist and run with Python Playwright."""
import os
import re
from playwright.sync_api import sync_playwright

root = os.getenv('DOCS_URL', 'http://127.0.0.1:7071/').rstrip('/') + '/'
base = root + '#/'
errors = []
with sync_playwright() as playwright:
    engine = getattr(playwright, os.getenv('BROWSER', 'chromium'))
    browser = engine.launch(executable_path=os.getenv('BROWSER_PATH'))
    page = browser.new_page(viewport={'width': 1440, 'height': 940}, reduced_motion='reduce')
    page.set_default_timeout(6000)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    # A third-party ad script is unrelated to site rendering and requires external network access.
    page.route('https://pagead2.googlesyndication.com/**',
               lambda route: route.fulfill(content_type='application/javascript', body=''))
    page.goto(base + 'drawer')
    page.wait_for_selector('.my-page-rail')
    page.locator('.my-page-rail button[aria-expanded=false]').evaluate_all('els => els.forEach(e => e.click())')
    page.wait_for_timeout(150)
    links = set(page.locator('.my-page-rail a').evaluate_all('els => els.map(e => e.hash.slice(2))'))
    assert {'drawer', 'toolbar', 'password', 'density', 'list', 'tabs', 'statistic', 'result', 'loading'} <= links

    def visit(slug):
        page.goto(base + slug)
        page.wait_for_function("""slug => location.hash === '#/' + slug &&
            document.querySelector('main > .my-stack')?.innerText.length > 0""", arg=slug)
        page.evaluate('() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (slug, page.viewport_size)
        if os.getenv('CAPTURE') and slug in ('tabs', 'toolbar', 'density', 'password', 'list', 'statistic', 'result', 'loading'):
            page.locator('main .my-preview-viewport').first.screenshot(
                path=os.path.join(os.environ['CAPTURE'], f"{page.locator('html').get_attribute('lang')}-{slug}-{page.viewport_size['width']}.png"))

    for width in (320, 375, 839, 1280):
        page.set_viewport_size({'width': width, 'height': 860})
        theme = '浅色' if width in (375, 1280) else '深色'
        switch = page.get_by_label('切换' + theme, exact=True)
        if switch.count():
            switch.first.click()
        for link in sorted(links):
            visit(link)
        print(width, theme, len(links), 'pages')

    # Both the app badge and the overflow count share the icon transform.
    visit('dock')
    badges = page.locator('.my-dock-item .my-dock-tile > .my-dock-badge')
    badges.nth(1).wait_for()
    assert badges.count() == 2
    assert all(position == 'absolute' for position in
               badges.evaluate_all('els => els.map(el => getComputedStyle(el).position)'))

    visit('notification-bell')
    page.set_viewport_size({'width': 390, 'height': 844})
    page.locator('main .my-preview-viewport button[aria-haspopup=dialog]').first.click()
    panel = page.locator('.my-notify-panel')
    panel.wait_for()
    for width, height in ((390, 844), (320, 568), (844, 390)):
        page.set_viewport_size({'width': width, 'height': height})
        page.wait_for_function('''() => {
            const box = document.querySelector('.my-notify-panel').getBoundingClientRect()
            return box.width > 0 && box.height > 0 && box.left >= 11.5 && box.top >= 11.5
                && box.right <= innerWidth - 11.5 && box.bottom <= innerHeight - 11.5
        }''')
    page.keyboard.press('Escape')
    panel.wait_for(state='hidden')
    page.set_viewport_size({'width': 1280, 'height': 860})

    visit('toolbar')
    toolbar = page.locator('.my-toolbar')
    more = toolbar.get_by_role('button', name='更多操作')
    assert not more.is_visible()
    page.get_by_text('模拟窄窗口', exact=True).click()
    more.click()
    page.get_by_role('menuitem', name='删除').click()
    page.get_by_text('已选择「删除」，仅作演示。', exact=True).wait_for()
    visit('tabs')
    tabs = page.locator('.my-tabs')
    tabs.get_by_role('tab', name='进行中').press('ArrowRight')
    assert tabs.get_by_role('tabpanel').inner_text().startswith('山间徒步')
    visit('password')
    password = page.locator('#sample-pass')
    password.fill('sample')
    page.get_by_role('button', name='显示密码').click()
    assert password.get_attribute('type') == 'text'
    page.get_by_role('button', name='隐藏密码').click()
    assert password.get_attribute('type') == 'password'
    visit('density')
    sizes = []
    for label in ('紧凑', '标准', '宽松'):
        page.get_by_role('tab', name=label, exact=True).click()
        sizes.append(page.locator('.my-list button').first.bounding_box()['height'])
    assert sizes == [32, 36, 44], sizes
    page.set_viewport_size({'width': 375, 'height': 800})
    page.get_by_role('button', name='打开导航').click()
    page.get_by_role('dialog').wait_for()
    page.keyboard.press('Escape')
    page.get_by_role('dialog').wait_for(state='hidden')
    # Language switches preserve the component and the deployment prefix.
    page.locator('a[hreflang=en]').click()
    page.wait_for_url(root + 'en/#/density')
    page.get_by_role('button', name='Open navigation').click()
    page.get_by_role('dialog').wait_for()
    page.keyboard.press('Escape')
    page.get_by_role('dialog').wait_for(state='hidden')
    page.locator('a[hreflang=zh-CN]').click()
    page.wait_for_url(base + 'density')
    page.get_by_role('button', name='打开导航').wait_for()
    page.goto(root + 'en/')
    page.get_by_role('heading', name='Quick start', exact=True).wait_for()
    assert page.locator('html').get_attribute('lang') == 'en'
    assert "locale: 'en'" in page.locator('main.my-page-main').inner_text()
    demos = [root + name + '/en/' for name in ('playground', 'html')]
    assert page.locator('a.my-card-link').evaluate_all('els => els.map(e => e.href)') == demos
    base = root + 'en/#/'
    for width in (320, 375, 839, 1280):
        page.set_viewport_size({'width': width, 'height': 860})
        theme = 'light' if width in (375, 1280) else 'dark'
        switch = page.get_by_label('Switch to ' + theme + ' mode', exact=True)
        if switch.count():
            switch.first.click()
        for link in sorted(links):
            visit(link)
            content = page.locator('main.my-page-main').inner_text()
            assert not re.search('[一-龥]', content), link
            assert page.title().endswith(' · MingYue UI'), link
        print(width, theme, len(links), 'English pages')

    page.locator('.my-page-rail button[aria-expanded=false]').evaluate_all('els => els.forEach(e => e.click())')
    assert set(page.locator('.my-page-rail a').evaluate_all('els => els.map(e => e.hash.slice(2))')) == links
    page.get_by_role('button', name='Search docs', exact=True).click()
    query = page.get_by_placeholder('Search components, classes or commands…')
    page.get_by_role('group', name='Quick actions', exact=True).wait_for()
    query.fill('MyPasswordInput')
    query.press('Enter')
    page.wait_for_url(base + 'password')
    password.fill('sample')
    page.get_by_role('button', name='Show password').click()
    assert password.get_attribute('type') == 'text'
    page.get_by_role('button', name='Hide password').click()
    assert password.get_attribute('type') == 'password'
    visit('ai-toolkit')
    for spec in ('llms.txt', 'manifest.json'):
        href = page.locator('a[href$="' + spec + '"]').evaluate('el => el.href')
        assert href == root + spec and page.request.get(href).ok, href
    page.set_viewport_size({'width': 375, 'height': 800})
    for url in demos:
        page.goto(url)
        switch = page.locator('a[hreflang=zh-CN]')
        switch.wait_for()
        assert page.locator('html').get_attribute('lang') == 'en'
        assert not re.search('[一-龥]', page.locator('body').inner_text().replace('中文', '')), url
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), url
        if url == demos[0]:
            assert page.get_by_role('link', name='HTML').evaluate('el => el.href') == demos[1]
        else:
            page.locator('#btn-toast').click()
            page.locator('#toast-stack .my-toast').wait_for()
        switch.click()
        page.wait_for_url(url.removesuffix('en/'))
        assert page.locator('a[hreflang=en]').evaluate('el => el.href') == url
    assert not errors, errors[:5]
    print('Interactions passed')
    browser.close()
