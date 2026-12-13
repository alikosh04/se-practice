import json, pathlib, sys
from playwright.sync_api import sync_playwright
cases = json.loads(pathlib.Path(__file__).with_name('cases.json').read_text())
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox', '--allow-file-access-from-files'])
    page = browser.new_page(viewport={'width': 1000, 'height': 760})
    # Sandbox browser blocks URL navigation. Load the actual local markup and scripts inline.
    root = pathlib.Path(__file__).resolve().parents[1] / 'code'
    page.set_content((root / 'index.html').read_text().replace('<script type="module" src="output.js"></script>', ''))
    source = '\n'.join((root / name).read_text() for name in ('validate.js', 'logic.js', 'output.js'))
    source = '\n'.join(line for line in source.splitlines() if not line.startswith('import ')).replace('export function', 'function')
    page.add_script_tag(content=source)
    for tid, category, q, s, expected in cases:
        page.locator('#quantity').fill('' if q is None else str(q))
        page.locator('#stock').fill('' if s is None else str(s))
        page.get_by_role('button').click()
        if category == 'repeated':
            page.get_by_role('button').click()
        actual = page.locator('#result').inner_text()
        print(f'{tid}: {actual} | {"PASS" if actual == expected else "FAIL"}')
        if tid == 'T1' and '--screenshot' in sys.argv:
            page.screenshot(path='evidence/code-demo.png')
    browser.close()
