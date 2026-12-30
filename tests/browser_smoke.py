"""Optional browser verification; run npm run build first and pip install playwright."""
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes
import os
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parents[1]
dist = root / "dist"
with sync_playwright() as p:
    executable = os.environ.get("CHROMIUM_PATH")
    browser = p.chromium.launch(headless=True, executable_path=executable or None, args=['--no-sandbox'])
    page = browser.new_page(viewport={"width":1280,"height":900}, accept_downloads=True)
    errors, external = [], []
    page.on("pageerror",lambda e:errors.append(str(e)))
    def serve(route):
        url=urlsplit(route.request.url)
        if url.netloc != "studio.test":
            external.append(route.request.url); route.abort(); return
        path=(dist / (url.path.lstrip("/") or "index.html")).resolve()
        if not path.is_relative_to(dist) or not path.is_file():
            route.fulfill(status=404,body="Not found");return
        route.fulfill(path=str(path),content_type=mimetypes.guess_type(path)[0] or "application/octet-stream")
    page.route("**/*",serve)
    page.goto("https://studio.test/")
    page.locator(".card").last.wait_for()
    assert page.locator(".card").count()==240
    page.get_by_role("button",name="Mathematics · 20").click()
    assert page.locator(".card").count()==20
    page.get_by_role("button",name="All subjects").click()
    page.get_by_role("textbox",name="Search concepts").fill("PCA")
    assert 0 < page.locator(".card").count()<240
    page.get_by_role("textbox",name="Search concepts").fill("")
    page.screenshot(path=str(root/"docs"/"gallery-preview.png"))
    page.get_by_role("button",name="বাংলা",exact=True).click()
    assert page.locator(".card").count()==240
    assert page.locator("html").get_attribute("lang")=="bn"
    page.get_by_role("button",name="English",exact=True).click()
    page.get_by_role("button",name="Interactive labs").click()
    for name in ["Vector scaling","Mean & median","Fit a straight line","Classification threshold","Sigmoid neuron","Membership function","Attention weights"]:
        page.get_by_role("button",name=name,exact=True).click()
        slider=page.locator("input[type=range]")
        original=page.locator(".metrics").inner_text()
        slider.fill("50")
        assert page.locator(".metrics").inner_text()!=original
        slider.fill("-50")
        page.get_by_role("button",name="Reset",exact=True).click()
        assert page.locator(".metrics").inner_text()==original
    page.screenshot(path=str(root/"docs"/"lab-preview.png"))
    page.get_by_role("button",name="Datasets",exact=True).click()
    options=page.locator("select option").evaluate_all("(options)=>options.map(o=>o.value)")
    assert len(options)==9
    for key in options:
        page.locator("select").select_option(key)
        with page.expect_download() as d:
            page.get_by_role("button",name="Download CSV").click()
        assert d.value.suggested_filename==key+"-synthetic.csv"
        n=len(Path(d.value.path()).read_text().splitlines())-1
        assert n in [72,80,60,14,12,8]
    page.set_viewport_size({"width":360,"height":760})
    for destination in ["Concept gallery","Interactive labs","Datasets"]:
        page.get_by_role("button",name=destination,exact=True).click()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),destination
    page.get_by_role("button",name="Concept gallery",exact=True).click()
    page.screenshot(path=str(root/"docs"/"mobile-preview.png"))
    assert not errors,errors
    assert not external,external
    print("PASS: 240 gallery cards, subject/search filters, Bangla, 7 slider/reset workflows, 9 CSV downloads, 360px width, no page errors or external requests.")
    browser.close()
