# 🛡️ How to Modify Selenium to Bypass Anti-Bot Detection for Web Scraping

This project demonstrates how to configure Selenium WebDriver with **Selenium Grid** to analyze and modify browser signals exposed to anti-bot detection systems.

It also includes reverse engineering of obfuscated JavaScript using **Webcrack** to inspect fingerprinting and detection mechanisms.

---

## 📺 Video Tutorial

I've created a full walkthrough explaining the Selenium configuration, browser fingerprinting techniques, anti-bot detection tests, and JavaScript deobfuscation process.

👉 [Watch the Video on YouTube](https://youtu.be/0iuXRMUcmJA?is=GQdn23qiQm8ABX7F)

---

## 🛠️ Tech Stack

- **Automation:** Selenium WebDriver
- **Infrastructure:** Selenium Grid
- **Browser Communication:** Chrome DevTools Protocol (CDP)
- **Browser:** Google Chrome
- **Reverse Engineering:** Webcrack
- **Language:** Python 🐍
- **Anti-Bot Testing:** BrowserScan, Device & Browser Info, FPScanner, Kylinbot reCAPTCHA Test

---

## 🔍 Browser Fingerprinting & Anti-Bot Detection

This project explores different browser signals that anti-bot systems can inspect to identify automated browsing sessions.

---

## 🔬 JavaScript Deobfuscation with Webcrack

As part of the reverse engineering process, I also deobfuscated the FPScanner JavaScript bundle to inspect its fingerprinting and detection logic.

Using Webcrack:

```bash
webcrack fpscanner_raw.js -o fpscanner
```

This produces a deobfuscated version of the JavaScript code, making it easier to investigate browser fingerprinting checks and understand how detection mechanisms work internally.

---

## 🏗️ Architecture

The setup uses **Selenium Grid** as the remote browser infrastructure.

A Python Selenium client connects to the Grid Hub, creates a remote Chrome session, and uses CDP to register JavaScript that executes before page scripts.

This allows browser signals to be inspected and tested across different anti-bot detection environments.

---

## 🚀 How to Run

### 1. Start the Infrastructure

Make sure you have Docker installed. Run the following command in the root directory:

```bash
docker compose -f pw-grid.yml up -d
```

### 🐍 Python (using uv)

```bash
cd python
uv venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
uv pip install -r requirements.txt

python sel.py
```

### 4. Test Browser Fingerprinting

The script includes several testing environments:

- [BrowserScan](https://browserscan.net/)
- [Device & Browser Info](https://deviceandbrowserinfo.com/are_you_a_bot)
- [FPScanner](https://fpscanner.com/demo/)

Uncomment the desired URL in the script to switch between testing environments.

---

## ⚠️ Disclaimer

This project is intended for educational purposes, browser automation research, and understanding anti-bot detection mechanisms. Use it responsibly and respect the terms of service of the websites you interact with.