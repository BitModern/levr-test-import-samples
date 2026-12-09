"""Sign-in tests for the practice page, driven by Selenium WebDriver."""

from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait


def message_text(driver):
    """Wait for the status message to show text, then return it."""
    WebDriverWait(driver, 5).until(
        lambda d: d.find_element(By.ID, "message").text.strip() != ""
    )
    return driver.find_element(By.ID, "message").text


def submit(driver):
    driver.find_element(By.ID, "submit").click()


def test_signs_in_with_a_known_account(driver, app_url):
    driver.get(app_url)
    driver.find_element(By.ID, "email").send_keys("taylor@acme.test")
    driver.find_element(By.ID, "password").send_keys("Correct1")
    submit(driver)

    assert message_text(driver) == "Signed in as taylor@acme.test."


def test_rejects_an_unknown_email_address(driver, app_url):
    driver.get(app_url)
    driver.find_element(By.ID, "email").send_keys("nobody@acme.test")
    driver.find_element(By.ID, "password").send_keys("Correct1")
    submit(driver)

    assert message_text(driver) == "We do not recognise that email address."


def test_asks_for_both_fields_when_one_is_empty(driver, app_url):
    driver.get(app_url)
    driver.find_element(By.ID, "email").send_keys("taylor@acme.test")
    driver.find_element(By.ID, "password").send_keys("")
    submit(driver)

    assert message_text(driver) == "Enter both an email address and a password."
