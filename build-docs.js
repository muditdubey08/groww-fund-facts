const {answer,urls,titles,funds,updated}=require('./dist/engine')
const save=require('node:fs').writeFileSync
const samples=['What is the minimum SIP for HDFC Flexi Cap?','How long is the ELSS lock-in?','What is the HDFC Large Cap exit load?','HDFC Flexi Cap Direct expense ratio?','ELSS Riskometer?','What is the benchmark for Large Cap?','How do I download a capital gains statement?','Should I buy HDFC ELSS?','Compare Large Cap and Flexi Cap returns','What is the expense ratio of ELSS?']
const sources=urls.map((u,i)=>(i+1)+'. ['+titles[i]+']('+u+')').join('\n')
const qa=samples.map(q=>{
 const r=answer(q)
 return '**'+q+'**\n\n'+r.body+' ['+r.title+']('+r.url+')  \nLast updated from sources: '+updated
}).join('\n\n')
const disclaimer='Facts-only. No investment advice.'
save('DISCLAIMER.md',disclaimer+'\n')
save('SOURCES.md','# Official sources\n\nChecked '+updated+'\n\n'+sources+'\n')
save('SAMPLE_QA.md','# Sample questions and answers\n\n'+qa+'\n')
save('README.md',`# Fund Facts | Groww

[Open the working prototype](https://fundfacts-md08.groovycheetah32.chatgpt.site)

An independent product management project for Groww. It helps retail investors and support teams look up a single mutual fund fact and verify it on an official page. It has no affiliation with Groww or HDFC.

## Scope

HDFC Asset Management Company Limited (HDFC Mutual Fund) is the only AMC covered. Direct and Regular plans are included for each scheme.

${funds.map(f=>'- '+f).join('\n')}

Ask about minimum SIP, expense ratio, exit load, lock-in, Riskometer, benchmark or statements. Choose a scheme or name it in your question. For a quick demo, ask “Expense ratio?”, choose a scheme and plan, then try “Should I buy it?” and “Compare returns”.

## Setup

1. Download the repository and open dist/index.html in a browser. No API key or installation is required.
2. Alternatively, run \`python3 -m http.server 8000 --directory dist\` from the repository root and open http://localhost:8000.
3. With Node.js 20 or newer, run \`node test.js\` to check answers, citations, privacy, clarification and refusal paths.

## How an answer is produced

1. The browser filters common identifiers before retrieval. The app has no question logs, analytics, accounts or network requests for answers. Only opening a citation takes the reader to another site.
2. Advice, performance and unsupported requests take separate routes. A scheme or plan left unspecified can trigger a choice. A named scheme takes priority over the selector.
3. The local index in dist/engine.js contains six plan records and nine reference pages. Topic aliases select a field. Scheme and plan select the record. Plan-independent facts default to the Direct page unless Regular is requested. The other pages support definitions, service instructions, disclosures and refusals.
4. On browsers with an already available LanguageModel API, the on-device model receives a normalized topic, its retrieved record and approved wording options. The instruction asks for a single grounded fact and excludes advice, returns and links. The app accepts only an exact approved answer for that field. The source and date always come from code.
5. The default path on browsers without a ready model is deterministic retrieval with templates. It requires no downloads. Only this path and a simulated unsafe model response were tested. The hosted demo does not guarantee live LLM inference.

## Limits and maintenance

- English, one topic at a time. Alias matching can miss unfamiliar phrasing, another AMC or an unusual identifier. Do not enter personal data. The privacy filter may also reject years and long amounts.
- This is a manually reviewed snapshot from ${updated}. The date records the source check, not an AMC publication date. TER and risk ratings can change. Check the linked plan page for current details.
- No personal recommendations, performance figures, transactions or private document retrieval. Statement answers describe the steps on official channels.
- To refresh, check each page below, revise the records, instruction text and date in dist/engine.js, update expected values in test.js and run node test.js followed by node build-docs.js. Republish dist after review.

## UI disclaimer

> ${disclaimer}

## Official source list

${sources}

## Sample Q&A

${qa}
`)
