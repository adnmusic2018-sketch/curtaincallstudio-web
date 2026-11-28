import asyncio, json
from playwright.async_api import async_playwright
URL="https://adnmusic2018-sketch.github.io/curtaincallstudio-web/"

async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        # desktop 1600
        pg=await b.new_page(viewport={"width":1600,"height":1000})
        errs=[]
        pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type in ("error","warning") else None)
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        r=await pg.goto(URL+"?v=1", wait_until="networkidle")
        print("HTTP", r.status)
        await pg.wait_for_timeout(2500)
        await pg.screenshot(path="/workspace/downloads/curtaincall_v2_1_hero.png")
        d=await pg.evaluate("""() => ({
          scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
          heroH: document.querySelector('.hero').getBoundingClientRect().height,
          h1: document.querySelector('.hero-title').innerText.replace(/\\n/g,' | '),
          nav: [...document.querySelectorAll('.nav a')].map(a=>a.textContent).join(' '),
          cta: document.querySelector('.header-cta').textContent,
          css: [...document.styleSheets].map(s=>s.href).filter(Boolean),
          jsver: document.documentElement.outerHTML.match(/site\\.js\\?v=[\\w]+/)?.[0],
          imgsOk: [...document.querySelectorAll('.mosaic-tile img')].every(i=>i.complete&&i.naturalWidth>0),
          imgs: document.querySelectorAll('.mosaic-tile img').length,
          badges: [...document.querySelectorAll('.platforms__list li')].map(l=>l.textContent.trim()),
          priceA: document.querySelector('#pricing .price-block__title').textContent
        })""")
        print(json.dumps(d, ensure_ascii=False, indent=1))
        print("console desktop:", errs)
        # sections
        await pg.evaluate("document.querySelector('#tiktok').scrollIntoView()")
        await pg.wait_for_timeout(800)
        await pg.screenshot(path="/workspace/downloads/curtaincall_v2_1_reaction.png")
        await pg.evaluate("document.querySelector('#pricing').scrollIntoView()")
        await pg.wait_for_timeout(800)
        await pg.screenshot(path="/workspace/downloads/curtaincall_v2_1_pricing.png")
        # lang
        for lang in ["en","ja","ko"]:
            await pg.evaluate("window.scrollTo(0,0)")
            await pg.click(f'.lang-btn[data-lang="{lang}"]')
            await pg.wait_for_timeout(500)
            t=await pg.evaluate("() => [document.documentElement.lang, document.querySelector('.hero-title').innerText.replace(/\\n/g,' | '), document.querySelector('.platforms__where, .platforms__label').textContent]")
            print(lang, t)
        # mobile
        pg2=await b.new_page(viewport={"width":390,"height":844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        errs2=[]
        pg2.on("console", lambda m: errs2.append(f"{m.type}: {m.text}") if m.type in ("error","warning") else None)
        pg2.on("pageerror", lambda e: errs2.append(f"pageerror: {e}"))
        await pg2.goto(URL+"?v=2", wait_until="networkidle")
        await pg2.wait_for_timeout(2200)
        await pg2.screenshot(path="/workspace/downloads/curtaincall_v2_1_mobile.png")
        m=await pg2.evaluate("() => ({scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth, heroH: document.querySelector('.hero').getBoundingClientRect().height})")
        print("mobile", m, "console:", errs2)
        await pg2.click("#menuBtn")
        await pg2.wait_for_timeout(500)
        await pg2.screenshot(path="/workspace/downloads/curtaincall_v2_1_mobile_menu.png")
        mm=await pg2.evaluate("() => [...document.querySelectorAll('#mobileMenu a')].map(a=>a.textContent)")
        print("mobile menu:", mm)
        await b.close()
asyncio.run(main())
