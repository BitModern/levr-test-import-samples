"""Fixtures for the Selenium sample.

`app_url` serves the practice sign-in page in ../app on a free local port for
the whole test session. `driver` starts headless Chrome for each test. Selenium
Manager, part of Selenium 4, finds Chrome and fetches the matching driver, so
there is nothing else to install.
"""

import functools
import http.server
import threading
from pathlib import Path

import pytest
from selenium import webdriver

SAMPLE_DIR = Path(__file__).resolve().parent
APP_DIR = SAMPLE_DIR.parent / "app"


def pytest_configure(config):
    """Write the JUnit report to results/junit.xml in this folder.

    pytest resolves a relative --junitxml path against the directory it was
    started from, so `pytest selenium-pytest` from the repository root would
    otherwise write ./results/junit.xml there. Anchoring it here keeps the
    report where the README's `levr push` looks for it.
    """
    xmlpath = getattr(config.option, "xmlpath", None)
    if xmlpath and not Path(xmlpath).is_absolute():
        config.option.xmlpath = str(SAMPLE_DIR / xmlpath)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


@pytest.fixture(scope="session")
def app_url():
    if not (APP_DIR / "index.html").is_file():
        pytest.exit(
            f"The practice page is missing: {APP_DIR / 'index.html'}. "
            "Keep the app folder next to selenium-pytest.",
            returncode=1,
        )
    handler = functools.partial(QuietHandler, directory=str(APP_DIR))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    yield f"http://127.0.0.1:{server.server_address[1]}/"
    server.shutdown()
    server.server_close()


@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless=new")
    options.add_argument("--window-size=1280,800")
    browser = webdriver.Chrome(options=options)
    yield browser
    browser.quit()
