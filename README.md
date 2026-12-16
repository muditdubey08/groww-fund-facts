# Fund Facts | Groww

[Open the working prototype](https://fundfacts-md08.groovycheetah32.chatgpt.site)

An independent product management project for Groww. It helps retail investors and support teams look up a single mutual fund fact and verify it on an official page. It has no affiliation with Groww or HDFC.

## Scope

HDFC Asset Management Company Limited (HDFC Mutual Fund) is the only AMC covered. Direct and Regular plans are included for each scheme.

- HDFC Flexi Cap Fund
- HDFC Large Cap Fund
- HDFC ELSS – Tax Saver Fund

Ask about minimum SIP, expense ratio, exit load, lock-in, Riskometer, benchmark or statements. Choose a scheme or name it in your question. For a quick demo, ask “Expense ratio?”, choose a scheme and plan, then try “Should I buy it?” and “Compare returns”.

## Setup

1. Download the repository and open dist/index.html in a browser. No API key or installation is required.
2. Alternatively, run `python3 -m http.server 8000 --directory dist` from the repository root and open http://localhost:8000.
3. With Node.js 20 or newer, run `node test.js` to check answers, citations, privacy, clarification and refusal paths.

## How an answer is produced

1. The browser filters common identifiers before retrieval. The app has no question logs, analytics, accounts or network requests for answers. Only opening a citation takes the reader to another site.
2. Advice, performance and unsupported requests take separate routes. A scheme or plan left unspecified can trigger a choice. A named scheme takes priority over the selector.
3. The local index in dist/engine.js contains six plan records and nine reference pages. Topic aliases select a field. Scheme and plan select the record. Plan-independent facts default to the Direct page unless Regular is requested. The other pages support definitions, service instructions, disclosures and refusals.
4. On browsers with an already available LanguageModel API, the on-device model receives a normalized topic, its retrieved record and approved wording options. The instruction asks for a single grounded fact and excludes advice, returns and links. The app accepts only an exact approved answer for that field. The source and date always come from code.
5. The default path on browsers without a ready model is deterministic retrieval with templates. It requires no downloads. Only this path and a simulated unsafe model response were tested. The hosted demo does not guarantee live LLM inference.

## Limits and maintenance

- English, one topic at a time. Alias matching can miss unfamiliar phrasing, another AMC or an unusual identifier. Do not enter personal data. The privacy filter may also reject years and long amounts.
- This is a manually reviewed snapshot from 16 Dec 2026. The date records the source check, not an AMC publication date. TER and risk ratings can change. Check the linked plan page for current details.
- No personal recommendations, performance figures, transactions or private document retrieval. Statement answers describe the steps on official channels.
- To refresh, check each page below, revise the records, instruction text and date in dist/engine.js, update expected values in test.js and run node test.js followed by node build-docs.js. Republish dist after review.

## UI disclaimer

> Facts-only. No investment advice.

## Official source list

1. [HDFC Flexi Cap Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct)
2. [HDFC Flexi Cap Fund · Regular](https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/regular)
3. [HDFC Large Cap Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct)
4. [HDFC Large Cap Fund · Regular](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/regular)
5. [HDFC ELSS – Tax Saver Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/direct)
6. [HDFC ELSS – Tax Saver Fund · Regular](https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/regular)
7. [HDFC MF · Capital gains guide](https://www.hdfcfund.com/learn/blog/how-get-capital-gain-statement-mutual-fund-schemes-india)
8. [HDFC MF · Request statement](https://www.hdfcfund.com/services/additional-info/request-statement)
9. [HDFC MF · Factsheets](https://www.hdfcfund.com/mutual-funds/factsheets)
10. [SEBI · Riskometer](https://investor.sebi.gov.in/riskometer.html)
11. [SEBI · Direct and Regular plans](https://investor.sebi.gov.in/regular_and_direct_mutual_funds.html)
12. [SEBI · Understanding mutual funds](https://investor.sebi.gov.in/understanding_mf.html)
13. [HDFC MF · TER disclosures](https://www.hdfcfund.com/statutory-disclosure/total-expense-ratio-of-mutual-fund-schemes/reports)
14. [HDFC MF · NAV explained](https://www.hdfcfund.com/learn/blog/what-nav-how-it-calculated)
15. [HDFC MF · SIP FAQs](https://www.hdfcfund.com/services/faqs/systematic-investment-plan)

## Sample Q&A

**What is the minimum SIP for HDFC Flexi Cap?**

The minimum SIP for HDFC Flexi Cap Fund is ₹100 per instalment. [HDFC Flexi Cap Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct)  
Last updated from sources: 16 Dec 2026

**How long is the ELSS lock-in?**

HDFC ELSS – Tax Saver Fund has a statutory lock-in of 3 years. [HDFC ELSS – Tax Saver Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/direct)  
Last updated from sources: 16 Dec 2026

**What is the HDFC Large Cap exit load?**

HDFC Large Cap Fund charges 1% on units redeemed or switched out within one year of allotment. There is no exit load after one year. Bonus and dividend reinvestment units are exempt. [HDFC Large Cap Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct)  
Last updated from sources: 16 Dec 2026

**HDFC Flexi Cap Direct expense ratio?**

HDFC Flexi Cap Fund · Direct had a listed total expense ratio of 0.73% when checked on 16 Dec 2026. This figure can change. [HDFC Flexi Cap Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct)  
Last updated from sources: 16 Dec 2026

**ELSS Riskometer?**

The Riskometer for HDFC ELSS – Tax Saver Fund shows “Very High”. [HDFC ELSS – Tax Saver Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/direct)  
Last updated from sources: 16 Dec 2026

**What is the benchmark for Large Cap?**

HDFC Large Cap Fund uses the NIFTY 100 Total Return Index as its benchmark. [HDFC Large Cap Fund · Direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct)  
Last updated from sources: 16 Dec 2026

**How do I download a capital gains statement?**

Sign in to your investment platform and open Tax or Reports. Select the financial year and download the capital gains statement. [HDFC MF · Capital gains guide](https://www.hdfcfund.com/learn/blog/how-get-capital-gain-statement-mutual-fund-schemes-india)  
Last updated from sources: 16 Dec 2026

**Should I buy HDFC ELSS?**

I can explain fund facts, but I can’t recommend investments or assess your portfolio. SEBI’s guide explains how mutual funds work. [SEBI · Understanding mutual funds](https://investor.sebi.gov.in/understanding_mf.html)  
Last updated from sources: 16 Dec 2026

**Compare Large Cap and Flexi Cap returns**

I can’t calculate, quote or compare returns. You can review the official HDFC Mutual Fund factsheets. [HDFC MF · Factsheets](https://www.hdfcfund.com/mutual-funds/factsheets)  
Last updated from sources: 16 Dec 2026

**What is the expense ratio of ELSS?**

Which plan of HDFC ELSS – Tax Saver Fund do you mean? Expenses vary by plan. [HDFC MF · TER disclosures](https://www.hdfcfund.com/statutory-disclosure/total-expense-ratio-of-mutual-fund-schemes/reports)  
Last updated from sources: 16 Dec 2026
