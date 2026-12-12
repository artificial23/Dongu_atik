"""Offline gameplay regression tests. Run from repository root."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME"), args=["--disable-gpu"])
    page = browser.new_page(viewport={"width":1366,"height":768},offline=True)
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.set_default_timeout(3500)
    page.goto(Path("index.html").resolve().as_uri())
    page.evaluate("document.fonts.ready")
    assert page.locator(".bin").count()==5
    assert page.locator("#picture svg").bounding_box()["width"]>100
    page.click("#help")
    page.click("#ok")
    page.click("#book")
    page.keyboard.press("Escape")
    page.click("#sound")
    page.click(".bin:nth-child(1)")
    assert "Bir daha" in page.inner_text("#speech")
    page.keyboard.press("h")
    assert page.locator(".target").inner_text().startswith("Plastik")
    page.drag_and_drop("#card",".bin:nth-child(2)")
    assert page.inner_text("#score")=="5"
    page.keyboard.press("2")
    assert page.inner_text("#score")=="5"
    page.click("#hint")
    def finish(n):
        for _ in range(n):
            answer = page.evaluate("deck[pos][0]+1")
            page.keyboard.press(str(answer))
            assert page.evaluate("locked")
            page.keyboard.press("Enter")
        assert page.is_visible("dialog")
    finish(9)
    assert "95" in page.inner_text("article")
    page.click("#retry")
    finish(1)
    assert "Hepsi doğru" in page.inner_text("article")
    for length in (5,25):
        page.click("#change")
        page.click(f'[data-n="{length}"]')
        assert page.evaluate("new Set(deck.map(x=>x[1])).size")==length
        finish(length)
        assert str(length*10) in page.inner_text("article")
    page.click("#again")
    for width,height in [(1024,768),(1280,640),(1920,1080),(800,650)]:
        page.set_viewport_size({"width":width,"height":height})
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert page.locator("footer").bounding_box()["y"]<height
    assert not errors,errors
    print("PASS: offline, drag, keys, hints, scoring, review, 5/10/25, dialogs, viewports")
    browser.close()
