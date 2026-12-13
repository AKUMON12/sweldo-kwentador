# Estimate sweldo sa kwentador

A zero-dependency, browser-based semi-monthly payroll estimation tool built with vanilla HTML, CSS, and JavaScript. Designed with a tactile Philippine accounting ledger and payslip aesthetic, it enables team members with varying daily rates and tax deductions to quickly tally worked duty dates across the 15th and 30th cutoff periods and view real-time net payout estimates without installing any software or setting up a backend server.

---

## Table of Contents

1. [Overview](#overview)
2. [Key Features](#key-features)
3. [Payroll Calculation Logic](#payroll-calculation-logic)
4. [Example Walkthrough](#example-walkthrough)
5. [Project Structure](#project-structure)
6. [Running Locally](#running-locally)
7. [Free Deployment Guide](#free-deployment-guide)
8. [Customization](#customization)
9. [Disclaimer](#disclaimer)

---

## Overview

In semi-monthly payroll schedules where compensation depends on actual days on duty (excluding uncompensated weekends and holidays), manually counting calendar shifts and applying individual daily rates, tax deductions, allowances, and overtime can be repetitive and error-prone.

**Estimate sweldo sa kwentador** solves this in a single lightweight `index.html` file:
- **No installations or build tools required** — runs natively in any modern desktop or mobile web browser.
- **Tactile Payslip Interface** — styled after a classic accounting tally sheet with warm bond-paper tones, crisp ink borders, tabular numerals for exact decimal alignment, and double-underlined totals.
- **Instant Live Computation** — updates net payout estimates on every keystroke with zero page reloads.

---

## Key Features

- **Customizable Daily Rate (`₱`):** Allows each member to input their own daily basic rate (pre-filled with `597.70` as a baseline default).
- **Semi-Monthly Cutoff Sections:**
  - **1st Cutoff (15th Payout):** Covers duty dates from the **26th of the previous month through the 10th of the current month**.
  - **2nd Cutoff (30th Payout):** Covers duty dates from the **11th through the 25th of the current month**, automatically including the **₱2,000.00 rice allowance**.
- **Per-Cutoff Tax Deduction Input:** Supports individual tax deduction values for both the 15th and 30th pay periods.
- **Auto-Comma Formatting on Spacebar:** Pressing `Space` after typing a calendar date automatically appends `, ` and prevents duplicate commas if pressed multiple times.
- **Smart Duty-Day Counter:** Parses comma-separated entries, ignores trailing spaces or empty items, and counts the exact number of valid duty days rather than summing the calendar numbers.
- **Auto-Clear Leading Zero:** Typing a digit (`0–9`) into the Daily Rate, Tax Deduction, or Overtime fields automatically clears the default `0` so numbers enter cleanly without manual backspacing.
- **Negative-Payout Guard (`Math.max(0, ...)`):** Ensures estimated payouts stay cleanly at `₱ 0.0` before duty days are entered, even if a tax deduction is typed first.
- **One-Click Clear Sheet:** Resets all dates, taxes, and overtime hours while restoring the default daily rate and returning focus to the 15th-cutoff date field.

---

## Payroll Calculation Logic

### Constants & User Inputs

| Component | Type | Value / Unit | Application Rule |
| :--- | :--- | :--- | :--- |
| **Daily Rate** | User Input | `₱` per day (Default: `597.70`) | Multiplied by the count of valid duty dates entered for that cutoff |
| **Overtime Hourly Rate** | Fixed Constant | `₱ 93.30` / hour | Multiplied by overtime hours entered for that cutoff |
| **Rice Allowance** | Fixed Constant | `₱ 2,000.00` | Added exclusively to the **30th-day (2nd cutoff)** payout |
| **Tax Deduction** | User Input | `₱` per cutoff (Default: `0`) | Subtracted once per cutoff period when at least 1 duty day or OT hour is logged |

### Formulas

1. **15th-Day Payout (26th – 10th):**
   $$\text{Net}_{15\text{th}} = \max\Big(0,\ (\text{Duty Days}_{15\text{th}} \times \text{Daily Rate}) + (\text{OT Hours}_{15\text{th}} \times 93.30) - \text{Tax}_{15\text{th}}\Big)$$

2. **30th-Day Payout (11th – 25th):**
   $$\text{Net}_{30\text{th}} = \max\Big(0,\ (\text{Duty Days}_{30\text{th}} \times \text{Daily Rate}) + 2000.00 + (\text{OT Hours}_{30\text{th}} \times 93.30) - \text{Tax}_{30\text{th}}\Big)$$

3. **Combined Monthly Total:**
   $$\text{Total Monthly Estimate} = \text{Net}_{15\text{th}} + \text{Net}_{30\text{th}}$$

---

## Example Walkthrough

Using a daily rate of **₱597.70** and a tax deduction of **₱587.50** per cutoff:

- **1st Cutoff (15th Payout):**
  - **Dates entered:** `26, 27, 28, 1, 2, 3, 4, 5, 7, 9, 10` $\rightarrow$ **11 duty days**
  - **Tax deduction:** `587.50`
  - **Overtime:** `0` hours
  - **Calculation:** $(11 \times 597.70) + (0 \times 93.30) - 587.50 = 6,574.70 - 587.50 =$ **`₱ 5,987.2`**

- **2nd Cutoff (30th Payout):**
  - **Dates entered:** `11, 12, 14, 15, 16, 17, 18, 21, 22, 23` $\rightarrow$ **10 duty days**
  - **Tax deduction:** `587.50`
  - **Overtime:** `1` hour (`₱93.30`)
  - **Rice allowance:** `₱2,000.00`
  - **Calculation:** $(10 \times 597.70) + 2,000.00 + (1 \times 93.30) - 587.50 = 5,977.00 + 2,000.00 + 93.30 - 587.50 =$ **`₱ 7,482.8`**

- **Combined Monthly Total:**
  - $5,987.20 + 7,482.80 =$ **`₱ 13,470`**

---

## Project Structure

```text
sweldo-kwentador/
├── index.html      # Complete application (HTML5 structure, CSS3 ledger theme, and Vanilla JS logic)
└── README.md       # Project documentation
```

---

## Running Locally

1. Clone or download this repository to your computer:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   ```
2. Open the project folder in **VS Code** or your file explorer.
3. Double-click `index.html` to open it in any browser (Chrome, Edge, Safari, Firefox), or right-click `index.html` in VS Code and select **Open with Live Server**.

---

## Free Deployment Guide

### Option 1: GitHub Pages
1. Push `index.html` and `README.md` to a **Public** GitHub repository on the `main` branch.
2. Open your repository on GitHub and navigate to **Settings > Pages**.
3. Under **Build and deployment > Source**, choose **Deploy from a branch**.
4. Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
5. Access your live calculator at `https://<your-username>.github.io/<repo-name>/`.

### Option 2: Netlify Drop
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `sweldo-kwentador` folder (or `index.html`) onto the page to publish immediately with a free HTTPS link.

---

## Customization

To adjust the built-in default rates, open `index.html` and edit the constants at the top of the `<script>` section:

```javascript
const DEFAULT_DAILY_RATE = 597.70; // Default starting daily rate (can be edited in the UI)
const RICE_ALLOWANCE = 2000.00;    // Added only on the 30th payout
const OT_RATE = 93.30;             // Hourly overtime rate
```

---

## Disclaimer

This tool is designed as a personal salary estimation aid. Official payouts may vary slightly depending on company-specific policies, statutory government contributions (SSS, PhilHealth, Pag-IBIG), holiday premium multipliers, or adjustments reflected on your official payslip.