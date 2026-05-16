from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service

from webdriver_manager.chrome import (
    ChromeDriverManager
)

import time

def scrape_enam_prices():

    try:

        options = webdriver.ChromeOptions()

        options.add_argument("--headless")

        options.add_argument(
            "--disable-blink-features=AutomationControlled"
        )

        driver = webdriver.Chrome(

            service=Service(
                ChromeDriverManager().install()
            ),

            options=options
        )

        url = (
            "https://enam.gov.in/web/dashboard/trade-data"
        )

        driver.get(url)

        # Wait for table data

        time.sleep(10)

        # Get full page source

        html = driver.page_source

        driver.quit()

        return {
            "success": True,
            "html": html[:5000]
        }

    except Exception as e:

        return {
            "error": True,
            "message": str(e)
        }