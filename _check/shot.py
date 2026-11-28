import sys, asyncio
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8093/index.html"
OUT = sys.argv[2] if len(sys.argv) > 2 else "_check/desktop.png"
W = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
H = int(sys.argv[4]) if len(sys.argv) > 4 else 1000
LANG = sys.argv[5] if len(sys.argv) > 5 else "ko"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
        errs=[]
        pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type in ("error","warning") else None)
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        resp = await pg.goto(URL, wait_until="networkidle")
        print("status", resp.status if resp else None)
        if LANG != "ko":
            await pg.click(f'.lang-btn[data-lang="{LANG}"]')
            await pg.wait_for_timeout(600)
        await pg.wait_for_timeout(1800)
        info = await pg.evaluate("""() => ({
          scrollW: document.documentElement.scrollWidth,
          clientW: document.documentElement.clientWidth,
          heroH: document.querySelector('.hero').getBoundingClientRect().height,
          imgs: [...document.querySelectorAll('.mosaic-tile img')].map(i=>({src:i.currentSrc.split('/').pop(), w:Math.round(i.getBoundingClientRect().width), h:Math.round(i.getBoundingClientRect().height), ok:i.complete&&i.naturalWidth>0})),
          nav: [...document.querySelectorAll('.nav a')].map(a=>a.textContent),
          title: document.title
        })""")
        print(info)
        print("console:", errs)
        await pg.screenshot(path=OUT)
        await b.close()

asyncio.run(main())
