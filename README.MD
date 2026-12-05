![Playwright Tests](https://github.com/ameliaaprina2005/JOBSHEET-ame-s/actions/workflows/playwright.yml/badge.svg)

# Playwright Test Suite — Sauce Demo

Pengujian otomatis end-to-end (E2E) pada [Sauce Demo](https://www.saucedemo.com/) menggunakan [Playwright](https://playwright.dev/) dan pola **Page Object Model (POM)**.

## Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.js
│   └── InventoryPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── 02-login-pom.spec.js
│   ├── 03-belanja-keranjang.spec.js
│   ├── 04-inventory-lanjutan.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
└── package.json