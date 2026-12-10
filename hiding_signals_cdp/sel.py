from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait

BASE = "localhost:4444"


class SeleniumGridBridge:
    def __init__(self):
        chrome_options = self._get_chrome_options()
        self.driver = webdriver.Remote(
            command_executor=f"http://{BASE}", options=chrome_options
        )
        script_stealth = """
    // Lock stack call manipulation
    Object.defineProperty(Error, 'prepareStackTrace', {
        get: function() { return undefined; },
        set: function() {}
    });

    // Remove 'cdc' property from Selenium
    delete window.cdc_adoQpoasnfa76pfcZLmcfl_Array;
    delete window.cdc_adoQpoasnfa76pfcZLmcfl_Object;
    delete window.cdc_adoQpoasnfa76pfcZLmcfl_Promise;
    delete window.cdc_adoQpoasnfa76pfcZLmcfl_Symbol;
    delete window.cdc_adoQpoasnfa76pfcZLmcfl_JSON;
    delete window.cdc_adoQpoasnfa76pfcZLmcfl_Proxy;
    delete window.cdc_adoQpoasnfa76pfcZLmcfl_Window;
    delete window.$cdc_asdjflasutopfhvcZLmcfl_;
    """

        self.driver.execute_cdp_cmd(
            "Page.addScriptToEvaluateOnNewDocument", {"source": script_stealth}
        )

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.driver:
            print("Cleaning up: Closing Selenium driver...")
            self.driver.quit()

    def _get_chrome_options(self) -> Options:
        chrome_options = Options()
        arguments = [
            "--start-maximized",
            "--disable-blink-features=AutomationControlled",
        ]
        for argument in arguments:
            chrome_options.add_argument(argument)
        chrome_options.add_experimental_option("excludeSwitches", ["enable-automation"])
        chrome_options.add_experimental_option("useAutomationExtension", False)
        return chrome_options

    def get_cdp_url(self) -> str:
        return f"ws://{BASE}/session/{self.driver.session_id}/se/cdp"


if __name__ == "__main__":
    with SeleniumGridBridge() as bridge:
        # url_to_visit = "https://browserscan.net"
        # url_to_visit = "https://deviceandbrowserinfo.com/are_you_a_bot"
        url_to_visit = "https://fpscanner.com/demo/"
        bridge.driver.get(url_to_visit)

        WebDriverWait(bridge.driver, 30).until(
            lambda driver: (
                driver.execute_script("return document.readyState") == "complete"
            )
        )
        ua = bridge.driver.execute_script("return navigator.userAgent")
        print(ua)
        print(bridge.driver.page_source)
