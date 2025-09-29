import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
import time

class BarberShopTests(unittest.TestCase):
    def setUp(self):
        self.driver = webdriver.Chrome()
        self.driver.get("http://localhost:3000")

    def tearDown(self):
        self.driver.quit()

    def test_1_register_klient(self):
        driver = self.driver
        driver.find_element(By.LINK_TEXT, "Register Klient").click()
        time.sleep(1)
        driver.find_element(By.NAME, "emri").send_keys("TestUser")
        driver.find_element(By.NAME, "email").send_keys("testuser@example.com")
        driver.find_element(By.NAME, "password").send_keys("123")
        driver.find_element(By.TAG_NAME, "form").submit()
        time.sleep(1)
        self.assertIn("Login", driver.page_source)

    def test_2_login_klient(self):
        driver = self.driver
        driver.find_element(By.LINK_TEXT, "Login Klient").click()
        driver.find_element(By.NAME, "email").send_keys("testuser@example.com")
        driver.find_element(By.NAME, "password").send_keys("password123")
        driver.find_element(By.TAG_NAME, "form").submit()
        time.sleep(1)
        self.assertIn("Dashboard i Klientit", driver.page_source)

    def test_3_navigo_tek_berberet(self):
        self.test_2_login_klient()
        driver = self.driver
        driver.find_element(By.XPATH, "//button[contains(text(),'Zgjedh Berberin')]").click()
        time.sleep(1)
        self.assertIn("Zgjedh Berberin", driver.page_source)

    def test_4_krijo_rezervim(self):
        self.test_3_navigo_tek_berberet()
        driver = self.driver
        driver.find_element(By.XPATH, "//select").click()
        driver.find_element(By.XPATH, "//select/option[2]").click()
        driver.find_element(By.NAME, "dataRezervimit").send_keys("2025-12-31T14:00")
        driver.find_element(By.TAG_NAME, "form").submit()
        time.sleep(1)
        self.assertIn("Dashboard i Klientit", driver.page_source)

    def test_5_anulo_rezervim(self):
        self.test_2_login_klient()
        driver = self.driver
        time.sleep(2)
        buttons = driver.find_elements(By.XPATH, "//button[contains(text(),'Anulo')]")
        if buttons:
            buttons[0].click()
            time.sleep(1)
            self.assertIn("Rezervimi u anulua me sukses", driver.page_source)

    def test_6_login_berber(self):
        driver = self.driver
        driver.find_element(By.LINK_TEXT, "Login Berber").click()
        driver.find_element(By.NAME, "emri").send_keys("Eranddssssd")
        driver.find_element(By.NAME, "password").send_keys("123456")
        driver.find_element(By.TAG_NAME, "form").submit()
        time.sleep(1)
        self.assertIn("Dashboard i Berberit", driver.page_source)

    def test_7_shfaq_rezervime_berber(self):
        self.test_6_login_berber()
        driver = self.driver
        time.sleep(2)
        self.assertIn("Rezervimet për ty", driver.page_source)

    def test_8_anulo_rezervim_berber(self):
        self.test_6_login_berber()
        driver = self.driver
        time.sleep(2)
        buttons = driver.find_elements(By.XPATH, "//button[contains(text(),'Anulo')]")
        if buttons:
            buttons[0].click()
            time.sleep(1)
            self.assertIn("Rezervimi u anulua me sukses", driver.page_source)

if __name__ == "__main__":
    unittest.main()
