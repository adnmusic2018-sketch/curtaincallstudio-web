import sys, asyncio, json
from playwright.async_api import async_playwright

URL="http://127.0.0.1:8093/index.html"

async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={"width":1600,"height":1000})
        errs=[]
        pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type in ("error","warning") else None)
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        reqfail=[]
        pg.on("requestfailed", lambda r: reqfail.append(r.url))
        await pg.goto(URL, wait_until="networkidle")
        await pg.wait_for_timeout(1200)
        # section screenshot
        await pg.evaluate("document.querySelector('#tiktok').scrollIntoView()")
        await pg.wait_for_timeout(900)
        await pg.screenshot(path="_check/section_reaction.png")
        await pg.evaluate("window.scrollTo(0,0)")
        await pg.wait_for_timeout(500)
        # language checks
        out={}
        for lang in ["ko","en","ja"]:
            await pg.click(f'.lang-btn[data-lang="{lang}"]')
            await pg.wait_for_timeout(400)
            out[lang]=await pg.evaluate("""() => ({
              lang: document.documentElement.lang,
              h1: document.querySelector('.hero-title').innerText.replace(/\\n/g,' | '),
              lead: document.querySelector('.hero-lead').innerText.slice(0,60),
              nav: [...document.querySelectorAll('.nav a')].map(a=>a.textContent).join('/'),
              cta: document.querySelector('.header-cta').textContent,
              badges: [...document.querySelectorAll('.platforms__list li')].map(l=>l.textContent.trim()),
              where: document.querySelector('.platforms__label').textContent,
              priceA: document.querySelector('#pricing .price-block__title').textContent + ' // ' + document.querySelector('#pricing .price-block__sub').textContent,
              scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth
            })""")
        print(json.dumps(out, ensure_ascii=False, indent=1))
        print("console:", errs)
        print("reqfailed:", reqfail)
        await b.close()
asyncio.run(main())
