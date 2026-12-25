# Growth log

What was changed for organic growth, when, and why. Newest first. Use it to compare Search Console data before and after each batch.

## 2026-12-03: refresh two pages for people, no new page

Why: Google's guide on generative AI search (see "Content pace and Google guidance (Dec 2026)" at the end of this file) asks for useful, non-commodity content and warns against separate pages for query variations. The site already has 41 use cases, seven of them about bank reconciliation, so this batch strengthens existing pages instead of adding one. Search Console: "ai bank reconciliation" at position 94 on `/use-cases/automated-bank-reconciliation`, "ai receptionist for accountants" at 55 and "ai receptionist for accounting firms" at 24 on `/use-cases/ai-receptionist-for-accounting-firms`.

- **`/use-cases/automated-bank-reconciliation`** (pillar): the lead now answers "what is AI bank reconciliation" in 55 words (was about 65), with the same facts. New section "Which reconciliation guide should you read?" after the hero, listing the seven sibling pages (does not balance, card processor payouts, QuickBooks matching, 10 person firm, AI vs rules vs manual, tool evaluation checklist, year-end cleanup), each with one "Read this if ..." sentence written only from what that page already says. The rest of the page is unchanged, including `seeAlso`, so "Keep reading" still lists them too.
- **Template**: optional `guides` on a use case (`heading`, `items: { slug, readIf }[]`), rendered by `app/components/guide-list.tsx` as its own section after the hero, in the existing `nf-links` link style. An unknown slug fails the build. Only the pillar page uses it; other pages are unchanged.
- **`/use-cases/ai-receptionist-for-accounting-firms`**: new section "How calls are sorted, and what the caller hears" (through the existing optional `causes` list, after the steps): document drop-off, appointment request, status question, new client enquiry and anything needing a person, each saying what the caller hears. Its intro says the AI never gives tax advice and never says whether a return has been prepared, filed or accepted. Two new FAQs: whether it can tell a caller where their return is (no, the question goes to the accountant), and how it handles a caller who is upset (polite, no promises on fees, refunds or timing, offers a person, flags the message). No deadlines, thresholds, prices or results. Nothing repeated from the buyer checklist or the answering service comparison.
- **Dates**: only the two refreshed pages take 2026-12-03 (`GROWTH_BATCH_12`). The seven guide pages keep their dates.
- **Watch**: position for "ai bank reconciliation" and "ai in bank reconciliation" (94), clicks from the pillar to the guide pages (Clarity), and "ai receptionist for accountants" (55) and "ai receptionist for accounting firms" (24).
- No new page, no new JSON-LD types (the FAQs use the existing FAQPage builder). Indexing logic and `lib/site.ts` were not touched.

## 2026-12-02: why a bank reconciliation does not balance, quick answers on two posts

Why: Search Console (7 days) shows "ai bank reconciliation" (9 impressions, position 94), "ai in bank reconciliation" (6, position 94), "ai receptionist for accountants" (14, position 40) and "ai automation for small business los angeles" (8, position 76). `/blog/deloitte-wa-suspended-ai-report-errors` has 7 impressions at position 8, `/blog/ai-costs-accounting-software-pricing` 1 at position 4 and `/blog/clients-check-accountants-with-ai` 2 at position 6; the last two had no FAQ.

- **New page** (41 use cases): `/use-cases/why-bank-reconciliation-does-not-balance`, "Why your bank reconciliation does not balance", title "Why Your Bank Reconciliation Does Not Balance" (45 characters, no suffix so it stays under 60). Targets "ai bank reconciliation", "bank reconciliation does not balance" and "bank reconciliation off by small amount". A troubleshooting angle, distinct from the five existing reconciliation pages (what AI matching is, a 10 person firm, the tool checklist, the approaches comparison and card payouts): a 58 word answer-first lead, a `leadLink` to the payout page, "Where AI helps and where a person decides" (flags likely duplicates, near-amount matches, ranks causes; a person decides on anything unexplained, adjusting entries, reconciled periods and deleting lines), the not-advice notice, key facts, seven ordered steps to find the difference (account and date, opening balance, the exact difference, timing items, counts and totals, the common causes, fix the source), a list of eight common causes with how to spot each (timing items, duplicates, transposed digits, missing fees or interest, wrong period, split or merged processor deposits, wrong account, changed opening balance), a made-up $60.00 difference traced to a $15.00 unrecorded fee and a $45.00 transposition, labelled as an illustration, and five FAQs. No clients, results, prices, deadlines or thresholds. Parent service AI Accounting, related Custom CRM and Workflow Automation. Reuses the bank reconciliation scene image with its existing alt text.
- **Template**: optional `causes` on a use case (heading, optional intro, titled items), rendered after the steps. Existing pages are unchanged.
- **Links to it**: `seeAlso` on `automated-bank-reconciliation` and `ai-payment-processor-payout-reconciliation`, the "Books that are always behind" card on `/locations/los-angeles`, the "Month-end without the scramble" card on `/locations/santa-monica` (its first card link), and the generated lists on `/services/ai-accounting`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **Striking distance links**: `/use-cases/ai-receptionist-for-accounting-firms` (position 40) gained a link from the "Calls that nobody picks up" card on `/locations/los-angeles` (it had none) and one sentence in "My take" on `/blog/clients-check-accountants-with-ai`, next to the survey point that quick replies matter most.
- **`/blog/ai-costs-accounting-software-pricing`**: a "Quick answers" FAQ with four questions (whether AI costs will raise software prices, whether vendors plan to pass costs on, why AI costs are rising for firms, what to check before renewal). Each answer is 40 to 60 words, answers in its first sentence and uses only facts from the post and its Accounting Today sources; the last is labelled as my opinion. Post body unchanged. `dateModified` 2026-12-02.
- **`/blog/clients-check-accountants-with-ai`**: a "Quick answers" FAQ with four questions (whether clients check their accountant with AI, whether they want to know about AI use, what clients care about most, how accountants should respond). Same rules; the last is labelled as my opinion. Plus the one linking sentence above. `dateModified` 2026-12-02.
- **Dates**: only the new page takes 2026-12-02 (`GROWTH_BATCH_11`), plus the two posts through their `dateModified`. Los Angeles, Santa Monica and the two use cases that only gained a link keep their dates.
- **Watch**: position for "ai bank reconciliation" and "ai in bank reconciliation" (94), impressions for the new page on "does not balance" and "off by" queries, "ai receptionist for accountants" (40) and clicks on the two posts at positions 4 and 6.
- No new JSON-LD types (the FAQs use the existing FAQPage builder). Indexing logic was not touched.

## 2026-12-01: questions to ask before hiring an AI consultant, quick answers on two posts

Why: Search Console (7 days) shows "ai consulting pasadena" (18 impressions, position 58), "ai automation pasadena" (12, position 61) and "ai automation for small business los angeles" (9, position 77). `/locations/pasadena` has 31 impressions at position 58 and `/locations/los-angeles` 6 at position 84. `/blog/ai-recommends-quickbooks-first` has 4 impressions at position 31 and `/blog/accounting-firms-ai-adoption-no-policy` 3 at position 8.7; neither had a FAQ.

- **New page** (40 use cases): `/use-cases/questions-to-ask-before-hiring-an-ai-consultant`, "Questions to ask before hiring an AI consultant", title "Questions to Ask Before Hiring an AI Consultant" (47 characters, no suffix so it stays under 60). Targets "ai consulting pasadena", "ai automation pasadena" and "ai consultant los angeles". Same structure as the AI receptionist buyer checklist: a 58 word answer-first lead, a `leadLink` to the five first projects page, a "Good signs and red flags" list (guaranteed results, vague deliverables, no review step, admin passwords by email, refusal to document), key facts, ten questions for any consultant including Hiroshi (process and measure, ownership of accounts and automations, data, what happens when the AI is wrong, who reviews, changes and failures, monthly running costs beyond the fee, leaving with everything, what can be verified, when they say no), where the owner still decides (in the human review text), privacy notes (no passwords by email, named user with least access), a worked example scoping one first project at an assumed eight person Pasadena accounting practice, labelled as assumptions, and five FAQs. No clients, results, prices, timelines or awards; remote-first, no office claimed. Parent service Custom CRM and Workflow Automation, related AI Agents. Reuses the Custom CRM service scene image with its existing alt text.
- **Template**: optional `canLabel` and `cannotLabel` on `scope`, so the two columns can read "Good signs" and "Red flags" instead of "It can" and "It cannot". Existing pages are unchanged.
- **Links to it**: `seeAlso` on `first-ai-automation-projects-small-business-los-angeles` and `ai-receptionist-buyer-checklist`, the "Tools that do not talk" card on `/locations/los-angeles`, the "What the first call covers" card on `/locations/pasadena`, and the generated lists on `/services/custom-crm-and-workflows`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **`/locations/pasadena`**: in "What does AI consulting in Pasadena involve?", "What the first call covers" gained one sentence (bring your own checklist: ownership, running costs and how the firm could walk away deserve a written answer) and a link to the new page. Wording written for Pasadena only, checked by the overlap test.
- **`/blog/ai-recommends-quickbooks-first`**: a "Quick answers" FAQ with four questions (which software AI recommends most, how the study was done, why QuickBooks comes first, whether to choose the AI's pick). Each answer is 40 to 60 words, answers in its first sentence and uses only facts from the post and its sources; the last is labelled as my opinion. Post body unchanged. `dateModified` 2026-12-01.
- **`/blog/accounting-firms-ai-adoption-no-policy`**: a "Quick answers" FAQ with four questions (how many firms use AI, whether they have a policy, what worries them most, what to ask your accountant). Same rules; the last is labelled as my opinion. Post body unchanged. `dateModified` 2026-12-01.
- **Dates**: the new page and `/locations/pasadena` take 2026-12-01 (`GROWTH_BATCH_10`), plus the two posts through their `dateModified`. Los Angeles and the two use cases that only gained a link keep their dates.
- **Watch**: position for "ai consulting pasadena" (58), "ai automation pasadena" (61) and "ai automation for small business los angeles" (77), impressions for the new page on "ai consultant" queries, and clicks on the Rightworks post (8.7) and the QuickBooks post (31).
- No new JSON-LD types (the FAQs use the existing FAQPage builder). Indexing logic was not touched.

## 2026-11-30: ChatGPT vs accounting software AI vs custom automation

Why: Search Console (7 days) shows "chatgpt accounting" (5 impressions, position 67), "chat gpt for accounting" (position 20), "chatgpt for accounting" (position 62) and "gpt invoice reconciliation software" (position 61). `/blog/chatgpt-for-accounting-launch` has 15 impressions at position 43, `/blog/blue-j-deloitte-canada-ai-tax-research` 12 at position 16 and `/use-cases/automated-bank-reconciliation` 9 at position 94 ("ai bank reconciliation").

- **New page** (39 use cases): `/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation`, "ChatGPT vs accounting software AI vs custom automation", title "ChatGPT vs Accounting AI vs Custom Automation" (45 characters, no suffix so it stays under 60). Targets "chatgpt for accounting", "chatgpt accounting" and "gpt invoice reconciliation". Same structure as the invoice entry comparison: a 59 word answer-first lead, a `leadLink` to the invoice entry comparison, key facts, the three categories compared in the steps list (a general AI chat assistant used by hand, AI built into accounting software, custom AI automation connected to your books and bank feeds) on setup effort, connection to live books, repeatability, audit trail, data handling, review effort and best fit, what a chat assistant is genuinely good for, when it is the wrong tool, when to choose each of the other two, where a person must still decide, human review and privacy notes (check the plan's data terms, remove personal identifiers, no promise about any named product's terms), a worked example with made-up volume and minutes labelled as assumptions (300 bank lines: about 5.3, 3.3 and 2.8 hours, and the result says the custom build may not be worth it on its own) and five FAQs. Categories only: ChatGPT is named because it is the query, and the only product fact (ChatGPT for Accounting plugins, launched 18 November 2026, with a person approving) comes from the existing blog post. No prices, statistics, deadlines or thresholds. Parent service AI Accounting, related Custom CRM and Workflow Automation. Reuses the AI Accounting service scene image with its existing alt text.
- **Links to it**: `seeAlso` on `ai-transaction-matching-for-quickbooks`, `ai-expense-categorization`, `ai-month-end-close-checklist` and `ai-vs-ocr-vs-manual-invoice-entry`, the "Books that are always behind" card on `/locations/los-angeles`, one sentence in "My take" on `/blog/chatgpt-for-accounting-launch`, and the generated lists on `/services/ai-accounting`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **`/blog/chatgpt-for-accounting-launch`**: already had a four question "Quick answers" FAQ (2026-11-28), so none was added. One linking sentence in "My take" ("Before you choose, compare a chat assistant, built-in AI and custom automation."). To stay inside the checker's 650 word limit for post copy, the repeated take line "It prepares drafts. It does not replace the books or the accountant." was removed; the same point stays in "What it means for you" and the FAQ. Facts unchanged. `dateModified` 2026-11-30.
- **`/blog/blue-j-deloitte-canada-ai-tax-research`**: the first question is now "What is Blue J?" (was "What is Blue J, and what does it do?"), and its answer starts with a definition from the post ("an AI-powered tax research platform used by tax and legal professionals"). Four questions, 58 words in that answer. `dateModified` 2026-11-30. The post body is unchanged.
- **Dates**: only the new page takes 2026-11-30 (`GROWTH_BATCH_9`), plus the two posts through their `dateModified`. Pages that only gained a link keep their dates.
- **Watch**: position for the three ChatGPT accounting queries (20 to 67) and "gpt invoice reconciliation software" (61), whether the ChatGPT for Accounting post moves up from 43, and clicks on the Blue J post (16).
- No new JSON-LD types (the FAQs use the existing FAQPage builder). Indexing logic was not touched.

## 2026-11-29: invoice entry comparison and quick answers on two posts

Why: Search Console (7 days) shows `/use-cases/ai-accounts-payable-invoice-capture` at position 79 for "ai invoice capture", the query "gpt invoice reconciliation software" at position 46 and `/blog/kpmg-clara-intelligence-ai-audit` at position 16 with 31 impressions (queries "kpmg clara", "kpmg clara intelligence", "kpmg clara ai"). `/blog/deloitte-wa-suspended-ai-report-errors` is brand new and the top Clarity entry page.

- **New page** (38 use cases): `/use-cases/ai-vs-ocr-vs-manual-invoice-entry`, "AI vs OCR vs manual invoice entry: which fits?", title "AI vs OCR vs Manual Invoice Entry | Hiroshi Murakami" (52 characters). Targets "ai invoice capture" and "ai invoice processing vs ocr". Same structure as the bank reconciliation comparison: a 59 word answer-first lead, key facts, the three categories compared in the steps list (manual keying, template or rules-based OCR, AI invoice capture with review) on setup effort, new layouts, messy scans, cost behaviour, review effort and best fit, when to choose each, when not to use AI, where a person must still decide (approvals, duplicates, unusual coding, bank detail changes, payments), human review and privacy notes, a worked example with made-up volume and minutes labelled as assumptions (200 invoices: about 13.3, 9.8 and 4.7 hours) and five FAQs. Categories only, no vendors, no prices or statistics. Parent service AI Accounting, related Custom CRM and Workflow Automation. Reuses the receipt capture scene image with its existing alt text.
- **Template**: optional `leadLink` on a use case, a short line under the lead linking a closely related use case. Used on `ai-accounts-payable-invoice-capture` to link the new page.
- **Links to it**: the `leadLink` and `seeAlso` on `ai-accounts-payable-invoice-capture`, `seeAlso` on `ai-expense-categorization` and `ai-month-end-close-checklist`, a line under the related links on the savings calculator, the "Books that are always behind" card on `/locations/los-angeles`, and the generated lists on `/services/ai-accounting`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **`/blog/deloitte-wa-suspended-ai-report-errors`**: a "Quick answers" FAQ with four questions (why WA suspended Deloitte, what errors were in the report, whether Deloitte apologised and refunded the fee, whether it is the first such case). Each answer is 40 to 60 words, answers in its first sentence and uses only facts already in the post and its sources. No opinion answers. The post body is unchanged; `dateModified` stays 2026-11-29 (the publish date).
- **`/blog/kpmg-clara-intelligence-ai-audit`**: the existing FAQ defined KCi but not KPMG Clara itself. New first question "What is KPMG Clara?" (first sentence: KPMG's global smart audit platform), and the KCi question shortened to "What is KPMG Clara intelligence (KCi)?" with its answer unchanged. Five questions, facts from the post only. `dateModified` 2026-11-29. The post body is unchanged.
- **Dates**: only the new page takes 2026-11-29 (`GROWTH_BATCH_8`), plus the two posts through their `dateModified`. Pages that only gained a link keep their dates.
- **Watch**: position for "ai invoice capture" (79) and "ai invoice processing vs ocr", clicks and position for the "kpmg clara" queries (16), and whether the Deloitte post keeps entry traffic.
- No new JSON-LD types (the FAQs use the existing FAQPage builder). Indexing logic was not touched.

## 2026-11-28: quick answers on three posts and a payout reconciliation page

Why: Search Console (7 days) shows `/blog/thomson-reuters-cocounsel-agentic-tax-compliance` at position 7.4 with 5 impressions, `/blog/blue-j-deloitte-canada-ai-tax-research` at position 6, `/blog/chatgpt-for-accounting-launch` at position 30 with 3 impressions and `/blog/ai-recommends-quickbooks-first` at position 90. The query "ai receptionist for accountants" sits at position 41 (19 impressions) and "ai bank reconciliation" at 92.

- **Three posts**: a "Quick answers" FAQ with four questions each, worded as people search (what CoCounsel for tax is and how it uses AI for tax research, when the workflows roll out, how invoice checking works; what ChatGPT for Accounting is, whether it changes the books without approval, whether it can close the books; what Blue J is, what the Deloitte Canada deal covers, why Deloitte chose it). Each answer is 40 to 60 words, answers in its first sentence and uses only facts already in the post and its sources. The fourth answer on each post is labelled as my opinion. `dateModified` 2026-11-28, which `lib/routes.ts` reads for the sitemap. The post bodies are unchanged.
- **New page** (37 use cases): `/use-cases/ai-payment-processor-payout-reconciliation`, "Reconcile card processor payouts with AI". Targets "payout reconciliation" and "bank deposit does not match sales report". Explains why a card processor deposit never equals the sales report (batched payouts, fees netted out, refunds, chargebacks and dispute holds, timing across days and weekends, tips and sales tax inside the gross), six steps (export the payout report, match each payout to one deposit, split it, post fees as an expense and sales as revenue, investigate unmatched items, decide on disputes and write-offs), a "Where AI helps and where a person decides" scope list, a 60 word answer-first lead, key facts, a worked example with made-up figures labelled as assumptions ($2,400.00 gross, $69.60 fees, $85.00 refund, $50.00 dispute hold, $2,195.40 net), five FAQs, human review and privacy notes and the "General information only, not tax or accounting advice" notice. No processor is named: the page says "your card processor". Parent service AI Accounting, related Custom CRM and Workflow Automation. Reuses the bank reconciliation scene image.
- **Links to it**: `seeAlso` on `automated-bank-reconciliation`, `ai-vs-rules-vs-manual-bank-reconciliation` and `ai-month-end-close-checklist`, the "Books that are always behind" card on `/locations/los-angeles`, the "People sign off on what matters" card on `/locations/pasadena`, and the generated lists on `/services/ai-accounting`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **Dates**: only the new page takes 2026-11-28 (`GROWTH_BATCH_7`), plus the three posts through their `dateModified`. Pages that only gained a link keep their dates.
- **Watch**: position and clicks for the CoCounsel and Blue J posts (already on page one), whether the ChatGPT for Accounting post moves up from 30, and impressions for the new page on payout and deposit mismatch queries.
- No new JSON-LD types (the FAQs use the existing FAQPage builder). Indexing logic was not touched.

## 2026-11-27: KPMG post quick answers and a year-end cleanup checklist

Why: Search Console (7 days) shows `/blog/kpmg-clara-intelligence-ai-audit` at position 13.6 with 5 impressions and the query "kpmg ai audit" at position 48, "ai invoice capture" at position 79 and an AI expense categorization style page at position 46. The growth log TODO from 2026-11-26 asked for a seasonal year-end checklist with a distinct angle.

- **`/blog/kpmg-clara-intelligence-ai-audit`**: a "Quick answers" FAQ with four questions (what KCi is and what KPMG announced on 17 November 2026, whether it checks every transaction, who is responsible, how an owner can prepare). Each answer is 40 to 60 words, answers in its first sentence and uses only facts already in the post and the KPMG source; the preparation answer is labelled as my opinion. `dateModified` 2026-11-27, which `lib/routes.ts` reads for the sitemap. The post body is unchanged.
- **New page** (36 use cases): `/use-cases/ai-year-end-bookkeeping-cleanup-checklist`, "AI year-end bookkeeping cleanup checklist for small business". Nine year-end steps for December and January before the books go to the tax preparer (uncategorized and duplicate lines, reconciling bank, card and loan accounts through the last day of the year, vendor totals and W-9s, unpaid invoices and write-offs, payroll and sales tax liabilities, fixed assets, owner spending, receipts, the package for the accountant), each saying where AI helps and where a person decides. Distinct from the month-end close checklist: it covers once-a-year items. A 58 word answer-first lead, key facts, an assumption-labelled worked example, five FAQs, human review and privacy notes (W-9s hold taxpayer identification numbers). No deadlines or dollar thresholds: the page tells readers to confirm them with their accountant or the IRS. Parent service AI Accounting, related AI Follow-Ups. Reuses the receipt capture scene image.
- **Template**: optional `notice` on a use case, shown under the lead as a prominent line. The new page uses it for "General information only, not tax or accounting advice".
- **Links to it**: `seeAlso` on `ai-month-end-close-checklist` and `automated-bank-reconciliation`, the "Books that are always behind" card on `/locations/los-angeles`, the "People sign off on what matters" card on `/locations/pasadena`, and the generated lists on `/services/ai-accounting`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **Dates**: only the new page takes 2026-11-27 (`GROWTH_BATCH_6`), plus the KPMG post through its `dateModified`. Pages that only gained a link keep their dates.
- **Watch**: position for "kpmg ai audit" and clicks on the KPMG post, impressions for the new page on year-end cleanup queries through December and January.
- No new JSON-LD types (the FAQs use the existing FAQPage builder). Indexing logic was not touched.

## 2026-11-26: answer-first accountants page and five first projects

Why: Search Console (7 days) shows "ai receptionist for accountants" at 5 impressions, position 43, on `/use-cases/ai-receptionist-for-accounting-firms`, "ai automation pasadena" (13, pos 71) and "ai consulting pasadena" (19, pos 59) on `/locations/pasadena`, and "ai automation for small business los angeles" (3, pos 81) on `/locations/los-angeles`.

- **`/use-cases/ai-receptionist-for-accounting-firms`**: H1, title ("AI Receptionist for Accountants | Hiroshi Murakami") and description now match the query. The lead is a 56 word direct answer, followed by a new "What it can and cannot handle" list (optional `scope` on a use case, `app/components/scope-list.tsx`). The rest of the page and its facts are unchanged.
- **New page** (35 use cases): `/use-cases/first-ai-automation-projects-small-business-los-angeles`, five first projects ranked from least to most effort (follow-ups, lead replies, AI receptionist, receipt capture, connecting tools), with assumed effort ranges, payback in words, key facts, an assumption-labelled worked example and six FAQs. Categories only, no vendors. Parent service Custom CRM and Workflow Automation, related AI Follow-Ups. Reuses the connecting tools scene image.
- **Links to it**: the "Tools that do not talk" card on `/locations/los-angeles`, the "What gets built first" card on `/locations/pasadena`, `seeAlso` on `connecting-disconnected-tools` and `unanswered-quote-follow-ups`, and the generated lists on `/services/custom-crm-and-workflows`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **Dates**: only the two pages above take 2026-11-26 (`GROWTH_BATCH_5`). The pages that only gained a link keep their dates.
- **Watch**: position for "ai receptionist for accountants" and "ai automation for small business los angeles", and impressions for the new page.
- No new JSON-LD types. Indexing logic was not touched.

## 2026-11-25: comparison pages for AI citation

Why: the brief for this batch cites an arXiv GEO study (https://arxiv.org/abs/2606.20065) in which "best-of" and comparison pages take about 21 percent of AI search citations. The paper could not be opened in this session, so the figure is unverified and appears nowhere on the site.

- **Two new pages** (34 use cases), comparing approaches rather than named vendors, with no prices or statistics:
  - `/use-cases/ai-vs-rules-vs-manual-bank-reconciliation`: spreadsheet, rules or AI with review, including when not to use AI. Targets "ai in bank reconciliation", "ai bank reconciliation" and "transaction matching using ai".
  - `/use-cases/ai-receptionist-vs-answering-service-vs-voicemail`: voicemail, answering service, in-house person or AI receptionist, including when AI is a poor fit. Targets "ai receptionist los angeles" and "ai receptionist for small business".
  - Both have key facts, a worked example labelled as assumptions and a FAQ. The template has no table, so the comparison is the structured steps list. Both reuse existing scene images.
- **Links**: `seeAlso` both ways with the two reconciliation pages, the QuickBooks page and both buyer checklists (the AI receptionist and reconciliation ones). Los Angeles links the receptionist comparison from "Calls that nobody picks up": the optional `link` on a city point became `links`. Lists on the service pages, hub, `/llms.txt` and `/llms-full.txt` are generated.
- **Pasadena**: new section "What does AI consulting in Pasadena involve?". Key facts unchanged.
- **Template**: a use case title that ends in a question mark shows it as the ember dot, instead of "?.", on the page and in its Open Graph image (`lib/og.tsx`).
- **Dates**: the two new pages, the four linking use cases, Los Angeles and Pasadena take 2026-11-25 (`GROWTH_BATCH_4`). Service pages and `/use-cases` keep their dates, because only their generated lists changed.
- **Watch**: impressions and position for the target queries and "ai consulting pasadena", and which of these pages AI search cites.
- Indexing logic was not touched.

## 2026-11-24: AI receptionist buyer checklist

One page and a few internal links, as Google's November 2026 core update finishes. No new schema types.

- **New page** (32 use cases): `/use-cases/ai-receptionist-buyer-checklist`, "How to choose an AI receptionist". The angle is evaluation: what happens when it is wrong, handover, disclosure, access, call data, a test on 20 past calls and what to measure. The worked example is labelled as assumptions. It reuses the AI Receptionist service image.
- **Links to it**: `seeAlso` on `missed-calls-at-the-front-desk` and `ai-receptionist-for-accounting-firms`, the "Calls that nobody picks up" card on `/locations/los-angeles` (new optional `link` on a city point), and the generated use case lists on `/services/ai-receptionist`, `/use-cases`, `/llms.txt` and `/llms-full.txt`.
- **Dates**: the new page, the two linking use cases and Los Angeles take 2026-11-24 (`GROWTH_BATCH_3`). `/services/ai-receptionist` and `/use-cases` keep their dates, because only their generated lists changed.
- **Watch**: position for "ai receptionist los angeles" (52 on `/services/ai-receptionist`) and "ai automation for small business los angeles" (80 on `/locations/los-angeles`), and impressions for the new page.
- Indexing logic was not touched.

## 2026-11-23: about page work experience

Source: the owner's own LinkedIn export. No education was supplied, so none is shown.

- **`/about`**: Background section with four roles (TriSage Solutions, Ledgerline, Gusto, Brex), "What I believe", "Details on LinkedIn" and a background question in the FAQ. The TriSage figures are labelled "From my LinkedIn profile" and as neither audited nor case studies. Copy in `content/about.ts`.
- **Schema**: Person `worksFor` lists the business and TriSage Solutions (name only), `description` mentions finance and technology, four new `knowsAbout` items. `@id` and `sameAs` are unchanged. No alumniOf, education or awards.
- **`/llms.txt` and `/llms-full.txt`**: the companies, roles and dates, generated from `content/about.ts`. The full file also has the role details.

## 2026-11-23: about page, full llms.txt, llms-full.txt and RSS

Goal: a clearer entity for Hiroshi Murakami and easier discovery by AI assistants and feed readers.

- **About page** `/about` (`app/about/page.tsx`, copy in `content/about.ts`): one-sentence definition, key facts, the eight services, the three steps, what is not offered, profiles with `rel="me"`, four questions. Portrait at `public/images/shared/hiroshi-murakami.webp` (800 by 1000). Linked from the footer, the deep page header (from 1024 px), the home About section and `/llms.txt`. No experience, education or credentials: a TODO in the code marks where they go once the owner supplies them.
- **Schema**: ProfilePage (main entity `/#person`), BreadcrumbList and FAQPage on `/about`. The shared Person now has `image`, `description` and `mainEntityOfPage` (`/about`); `@id`, `url` and `sameAs` are unchanged.
- **`/llms.txt`**: lists all 31 use cases grouped by service (before: AI accounting only), `/about`, `/llms-full.txt` and the feed.
- **`/llms-full.txt`**: text of the about page, services (summary, steps, human review, questions), use case summaries, the calculator and each post's main points.
- **`/feed.xml`**: RSS 2.0, linked on `/blog` and through `rel="alternate"` on every page. The author is in `dc:creator`, because the RSS `author` element needs an email address.

## 2026-11-23: key facts, visible dates and one evaluation page

Small batch while Google's November 2026 core update rolls out: quality over volume.

- **Key facts**: optional `keyFacts` ("The short version", `app/components/key-facts.tsx`) in the hero of service, use case and city pages. Filled on `/locations/pasadena`, `/locations/los-angeles`, `/use-cases/automated-bank-reconciliation`, `/use-cases/ai-transaction-matching-for-quickbooks`, `/services/ai-receptionist` and `/services/ai-accounting`. Not added to JSON-LD: no existing node has a natural place for them. City key facts count in the overlap test.
- **Last updated**: shown on every service, use case and city page (`app/components/last-updated.tsx`), read from `lib/routes.ts` through `lastModifiedFor()`, so it matches the sitemap. AI accounting pages used to take the date of the newest blog post. They now take the date of their own content, so untouched AI accounting use cases moved back from 2026-11-23 to 2026-11-22.
- **New page** (31 use cases): `/use-cases/ai-reconciliation-tool-evaluation-checklist`, "How to evaluate an AI reconciliation tool". Linked from both reconciliation pages, the savings calculator and the two posts below. It reuses the bank reconciliation scene image. New optional `stepsHeading`, because its steps are a checklist rather than how the AI works.
- **Posts**: one inline link each from `/blog/numica-buys-retiring-accounting-firms` and `/blog/ai-agents-tax-benchmark` (`dateModified` 2026-11-23).
- Indexing logic was not touched.

## 2026-11-22: answer-first pages, schema, long-tail use cases and a free tool

Starting point: new domain, close to zero clicks, average positions around 60 to 90. Queries seen in Search Console: "ai consulting pasadena", "ai automation pasadena", "ai bank reconciliation", "transaction matching using ai", "ai receptionist los angeles", "ai automation for small business los angeles". The plan: long-tail pages with direct answers first, a free interactive tool that can earn links, and GEO (answer-first copy, structured data and consistent entity data so AI search can cite the site).

### Entity and schema (`lib/schema.ts`)
- New `Person` entity for Hiroshi Murakami (`@id` `/#person`): job title "AI automation and AI accounting consultant", `knowsAbout` AI accounting automation and related topics, `sameAs` Instagram and Facebook from `lib/site.ts`. No LinkedIn URL exists in the repo, so none was added. No credentials, employers or results.
- The home `ProfessionalService` now points to the Person as founder, and blog `Article` authors are the same Person (with `datePublished` and `dateModified`, already present before).
- New `faqJsonLd()`: FAQPage built from the questions each page shows. Used on home, all service pages, city pages, use cases and posts that have a FAQ, and the calculator.
- New `toolJsonLd()`: WebApplication (free, runs in the browser) plus breadcrumb and FAQ.

### Answer-first rewrites and FAQs (ten pages)
The first one or two sentences now answer the page's main question directly:
- Home: lead names the offer, and a new "Common questions" FAQ (five questions).
- `/services/ai-accounting`: "AI accounting uses AI to do the first pass of bookkeeping..." (existing six FAQs, now also in JSON-LD).
- `/services/ai-receptionist`: "An AI receptionist is a phone assistant that..." plus a Los Angeles FAQ (six in total).
- `/use-cases/automated-bank-reconciliation`: defines AI bank reconciliation and transaction matching; five FAQs; title "AI Bank Reconciliation and Matching".
- `/locations/pasadena`: AI consulting and AI automation in Pasadena, remote-first; two new FAQs; the accounting firm receptionist use case added.
- `/locations/los-angeles`: what AI automation means for a small Los Angeles business; two new FAQs (AI receptionist, time saved).
- `/locations/beverly-hills`: when AI fits a Beverly Hills practice; two new FAQs (confirmations, no in-person visits).
- `/blog/ai-agents-tax-benchmark` and `/blog/numica-buys-retiring-accounting-firms`: answer-first leads and a "Quick answers" FAQ from the source facts (opinion answers say so); `dateModified` 2026-11-22.
City copy stays unique per city: no shared passages were written on purpose, but run `npm run check` to confirm the overlap test.

### Six new long-tail use cases (30 in total)
Each has a problem, why the usual tools fall short, steps, outcomes, requirements, human review and privacy notes, a worked example whose figures are labelled assumptions (not client results), a FAQ and links to its service, a sibling, a related service, four cities and related use cases (`seeAlso`):
- `/use-cases/bank-reconciliation-for-a-10-person-firm`
- `/use-cases/ai-transaction-matching-for-quickbooks`
- `/use-cases/ai-accounts-payable-invoice-capture`
- `/use-cases/ai-month-end-close-checklist`
- `/use-cases/ai-expense-categorization`
- `/use-cases/ai-receptionist-for-accounting-firms`
They appear on the use cases hub and their service page automatically, and are linked from related use cases, the Pasadena page and the Numica post. They reuse existing scene images (alt text describes the picture), because image generation was not available in this session.

### Free tool
- `/tools/accounting-automation-savings-calculator`: inputs for weekly bookkeeping hours, hourly cost, bank and card accounts and monthly invoices; output is a range of hours and dollars saved per month, with every assumption listed on the page from the same constants (`content/tools.ts`). Client component, no storage, no network requests. Linked from the shared footer, the AI Accounting service page and the AI accounting use cases. WebApplication and FAQPage JSON-LD.

### llms.txt
- `/llms.txt` is generated by `app/llms.txt/route.ts` rather than a file in `public/`, so its absolute URLs come from `SITE_URL` (no hard-coded domain). It lists the services, AI accounting use cases, cities, posts, the calculator and the contact routes.

### Unchanged
- Indexing logic: `INDEXABLE`, `ROBOTS`, `app/robots.ts`, `app/sitemap.ts` and the X-Robots-Tag header in `next.config.ts` were not touched. New pages are in `lib/routes.ts`, so they reach the sitemap only when the site is indexable.

### Verification
- `npm run build` and `npm run lint` pass. No em or en dashes in the source or the built HTML, no lowercase "AI" in the built HTML, titles 60 characters or fewer and descriptions 155 or fewer (checked against the build output).
- `npm run check` could not be run in this session (the command needed an approval that was not available). Run it before committing.

### What to watch
- Search Console, 4 to 8 weeks after deploying: impressions and position for the six target queries and the new use case URLs; whether the calculator gets impressions for "bookkeeping automation savings" style queries.
- Request indexing for the six new use cases and the calculator after deploying, and submit the sitemap again.

## Content pace and Google guidance (Dec 2026)

Source: Google Search Central, guide on optimizing for generative AI search, https://developers.google.com/search/docs/fundamentals/ai-optimization-guide . In short: make useful, non-commodity content for people; do not create separate pages for every variation of a query (that counts as scaled content abuse); there is no need to chunk content or rewrite it just for AI; Google ignores llms.txt.

Rules from 2026-12-03:

- **Pause new use case pages** until at least the December core update has settled.
- **After that, at most 2 new pages a week**, and only for a genuinely distinct topic that no existing page covers.
- **Prefer refreshing and consolidating**: improve an existing page, or merge two that overlap, before adding one.
- **Never create pages for query variations.** A new wording of a query someone already ranks for belongs on the existing page (a sentence, a FAQ or a section), not on a new URL.
- **llms.txt**: keep `/llms.txt` and `/llms-full.txt` as they are (they are generated and cost nothing to keep), but spend no more effort on them.

### 2026-12-05 refresh batch
- Xero JAX post: four Quick answers (pos 35). /locations/beverly-hills (pos 46): answer-first lead, "Three calls AI should never take" section with privacy log box, one FAQ. No new page (pause stays until the December core update settles). Commit 257c7b5.

### 2026-12-06 refresh batch
- Deloitte WA post (pos 9, 27 impressions): new "A five minute check for AI-prepared numbers" section and one FAQ, dateModified 2026-12-06. Reconciliation pillar (pos 91 to 94, "ai powered reconciliation" pos 66): lead now defines AI powered bank reconciliation directly (matches, reason per match, exceptions, named sign-off). No new page (pause stays: the December core update has not started yet).

### 2026-12-07 refresh batch
- /services/ai-receptionist (pos 65): forwarding mode decision guide, first two weeks checklist, two FAQs, remote-first local wording. Quick answers on the SEC and tax authorities posts. No new page (December core update not started). Commit c01b94b.

### 2026-12-08 refresh batch
- Xero JAX post (pos 22 to 59 for Xero AI bookkeeping queries): two more FAQs (complete automation, what to switch on first). AI vs OCR vs manual invoice entry (pos 19): lead defines the difference, two FAQs. Payout reconciliation (pos 59): lead answers why a payout does not match the sales report, one FAQ on report contents. No new page (December core update not started).

### 2026-12-10 refresh batch
- Why reconciliation does not balance (pos 73 for "why does my bank statement not balance"): lead now answers that query in its first two sentences (timing items, a duplicated or missing line, transposed digits, an opening balance carried from an earlier month, a bank feed overlap) and says to check the opening balance first; one FAQ on why the statement does not balance with the books. No "few cents" FAQ, because the existing "off by a small amount" FAQ already covers it.
- Copilot accounting skills post (pos 13): four Quick answers (what it does, availability and licensing, approval before posting, training on data). AI policy post (pos 25) already had four, so it gained two (what a policy should include, labelled as opinion, and whether AI increases revenue). Both dateModified 2026-12-10. No new page (pause stays until the December core update settles).

### 2026-12-10 Week 1 site pages
- /locations/pasadena (queries "ai consulting pasadena", "ai automation pasadena"): title "AI Consulting and Automation in Pasadena", description and lead now say what AI consulting in Pasadena involves in the first sentence (free audit, one task, built on your own sources, a named reviewer). Three FAQs: consulting vs automation, how the cost is worked out (no prices invented), working alongside an IT provider, accountant or practice manager. New point links to the savings calculator and two posts (AI output checks, AI policy).
- /use-cases/automated-bank-reconciliation (queries "ai bank reconciliation", "ai in bank reconciliation"): H1 "AI bank reconciliation, without days of matching each month", title "AI Bank Reconciliation: How It Works", lead names the three jobs AI does in bank reconciliation. Three FAQs: AI vs bank rules, what happens to an unmatched line, how often it should run. `readNext`: calculator, month-end close checklist, Xero JAX and AI agents approval posts.
- /use-cases/ai-receptionist-for-accounting-firms (query "ai receptionist for accountants"): title "AI Receptionist for Accountants and CPA Firms", lead defines it and lists what it does and never does. Three FAQs: how the cost is worked out, when to set it up before tax season, confidentiality. `readNext`: bank reconciliation, AI policy and insurance posts; seeAlso gains the answering service comparison.
- All three, and /about, end with the new `ContactBlock` (booking, optional email from `NEXT_PUBLIC_CONTACT_EMAIL`, Instagram, Facebook, LinkedIn). Case study template added, unpublished. No new public page.
- To watch in Search Console, 4 to 8 weeks after deploying: position and CTR for the five queries above on these three URLs.

### 2026-12-11 refresh batch
- Why reconciliation does not balance (queries "reconciliation discrepancy", pos 75): new FAQ defining a reconciliation discrepancy and how to resolve one (find the amount and which side is higher, rule out timing items, duplicates and missing lines, fix the source entry rather than plugging a balancing line).
- Payout reconciliation (queries "ai powered reconciliation" pos 66, "machine learning reconciliation" pos 84): new FAQ on whether AI reconciliation is the same as machine learning reconciliation (learned matching from approved matches, each proposed match shown with its reason, a person approves exceptions; no performance claims).
- The Xero JAX post already has six Quick answers, so it was left alone. No new page: the December core update is still preannounced, and a December 2026 spam update started rolling out on 2026-12-08, so the pause on new pages stays.

### 2026-12-12 refresh batch
- /services/ai-receptionist ("ai receptionist kiosk", pos 57): new FAQ "Is an AI receptionist the same as a receptionist kiosk?" (it answers phone calls, no kiosk, screen or hardware, calls arrive by forwarding from the existing number; website chat and messages are the AI customer support assistant).
- /locations/los-angeles ("ai receptionist los angeles", pos 87): new FAQ on how an AI receptionist works for a Los Angeles business (remote, existing number forwarded, calls at any hour, urgent, sensitive or unclear calls to a named person). The existing "Do you set up AI receptionists" FAQs on both pages were kept, so the new ones answer different questions.
- IRSAC post (pos 24): four Quick answers (OPR Issue Number 2026-19, public AI tools and Sec. 7216, AI not a "person" under Circular 230, extending guidance to all PTIN holders). AI-powered tax authorities post (pos 13.6): three Quick answers (IRS AI plans for 2027, whether AI replaces tax professionals, expectations for AI agents). All facts come from each post's own reported sections. Both dateModified 2026-12-12.
- Xero JAX post (pos 35 to 56 for "xero ai bookkeeping automation", "xero automated bookkeeping"): one FAQ on whether JAX costs extra, the one distinct question not yet answered (taken from the post's glance: no extra charge currently, Xero may change terms and pricing). dateModified 2026-12-12.
- No new page: the pause on new pages stays until the December core update settles.

### 2026-12-15 refresh batch
- CTR rewrite of page title and description only (H1, slug and datePublished unchanged, dateModified 2026-12-15), for posts on page one with zero clicks. Each now leads with the words a searcher types and states the post's own takeaway or number:
  - TurboTax post (20 impressions, pos 6.5): "TurboTax Intelligence: AI Preps, an Expert Signs and Files"; description says that for certain DIY filers an expert reviews, signs, files and takes accountability for accuracy.
  - AI accounting benchmark post (7 impressions, pos 6.7): "AI Accounting Benchmark: C+ to B-, Best Model at 91.1%"; description names DualEntry and says some tasks still fail.
  - Deloitte WA post (4 impressions, pos 5.8): "Deloitte AI Report Errors: WA Suspension, A$166,000 Refund"; description gives the suspension length and the A$260m and A$311m summation errors.
  - SEC post (31 impressions, pos 8.6, 1 click): "SEC on AI in Financial Reporting: Keep Human Oversight"; description names Kurt Hohl and the three audit committee questions. Changed because the old title did not say who was speaking.
- Digits post (pos 17.5, 11 impressions): it already had four Quick answers, so it gained one FAQ, whether the agents cost extra (Digits' own pitch: no agent stack, no extra agent subscription, no hard-to-predict token costs; access through Certified Firm partners). dateModified 2026-12-15.
- To watch in Search Console, 2 to 4 weeks after deploying: CTR on these five URLs at similar positions.
- No new page: the pause on new pages stays until the December core update settles.

### 2026-12-16 refresh batch
- /locations/burbank ("burbank ai services" pos 35, "ai services burbank" pos 37): title "AI Services in Burbank for Media Vendors", description leads with "AI services in Burbank", and the first sentence of the lead names what a production vendor, post house or rental company can get (AI receptionist, follow-ups, invoice capture and bank reconciliation with a person reviewing, a custom CRM for project work). H1 unchanged. New FAQ "What AI services can a Burbank business get?" matches common problems to services and links all eight in the text.
- City FAQ answers can now carry optional inline links (`links` on `CityFaq` in `content/locations.ts`, rendered by `app/locations/[city]/page.tsx`). The answer stays plain text, so the FAQ JSON-LD is unaffected. Only Burbank uses it so far.
- /services/custom-crm-and-workflows ("custom crm workflow", pos 23): the lead now opens with a one sentence definition (who does what when a lead, job or invoice moves to the next stage, a named owner, a person approving). New FAQ "What is a custom CRM workflow?" explains the parts of one rule with a job done to invoice example. Title, description and H1 unchanged. The use cases were left alone: this assumes the service page is the one that ranks, so confirm the URL in Search Console.
- To watch in Search Console, 2 to 4 weeks after deploying: position and CTR for these three queries on these two URLs.
- No new page: the pause on new pages stays until the December core update settles.

### 2026-12-17 batch 24
- Goal: get pages that URL Inspection (2026-12-17) showed as "discovered" or "unknown" found through internal links from pages Google already crawls. Links only, no copy rewrite, no new page, titles, descriptions and H1s unchanged.
- "Keep reading" (`related`) links added on crawled posts, each dateModified 2026-12-17:
  - SEC financial reporting post: BDO AI estimates and audit evidence post, faster month-end reporting use case.
  - Digits ledger agents post: faster month-end reporting, AI reconciliation tool evaluation checklist.
  - AI accounting benchmark post: BDO AI estimates and audit evidence post, ChatGPT vs accounting software AI vs custom automation.
  - Xero JAX post: ChatGPT vs accounting software AI vs custom automation, AI reconciliation tool evaluation checklist.
- City point links (`links` on a `CityPoint`), lastModified 2026-12-17:
  - /locations/pasadena, "What gets built first": internal knowledge assistant (the page already had it as a use case card; this is the in-content link next to the "search over its own standards and templates" example).
  - /locations/los-angeles, "Leads that wait until tomorrow": unanswered quote follow-ups.
  - /locations/burbank, "Weekly status and market notes": automated research and reporting (also already a card there). Culver City added to Burbank's "Nearby in Los Angeles County" neighbours, as the other media and studio city.
- Home page (lastModified now 2026-12-17 via `HOME_EDITED` in `lib/routes.ts`): one sentence under the use case grid linking the internal knowledge assistant and automated research and reporting.
- Gaps, not forced: unanswered quote follow-ups has only one new linking page (Los Angeles); the home page already links it as a highlight. Internal knowledge assistant and automated research get one new linking page each (home) plus an in-content link on a page that already carried their card. Culver City was already linked from the home page area band and the Los Angeles neighbours. No crawled post fits the agent or follow-up use cases.
- To watch: URL Inspection on these eight URLs in 1 to 3 weeks after deploying; request indexing again only if still "discovered".

### 2026-12-22 batch 25
- New post `/blog/quickbooks-in-claude-ledger-access-approval` (published 2026-12-22, service AI accounting): Intuit and Anthropic's QuickBooks in Claude plugin, which adds read and write access to the general ledger, with the owner approving changes before they are saved, plus the Intuit Accountant Suite plugin (beta). Single source: Anthropic's launch article (https://claude.com/resources/articles/intuit-quickbooks-in-claude). Launch dated "early December 2026" in the copy. Adoption figures (85,000+ businesses, 80% repeat users, 120,000+ reconciliations; the 62% bank connection figure was cut to fit the 650 word limit) are labelled as the companies' own, not independently verified.
- "My take" (labelled opinion): copy the approval step and traceable ID, a person still reviews a reconciliation before it is final, test on a closed month first, and a business on Xero or several systems may want a workflow around its own books. Inline links to automated bank reconciliation, the reconciliation tool checklist, the chat assistant vs built-in AI vs custom automation comparison and the AI recommends QuickBooks, Xero JAX and ChatGPT for Accounting posts.
- Images: `quickbooks-in-claude-ledger-approval-hero.webp` (hero) and `quickbooks-in-claude-ledger-approval-accountant.webp` (inline after the approval section), 1600 by 900 WebP, captioned as AI-generated illustrations.
- Registration is automatic from `POSTS` (sitemap, /blog, home, feed, llms.txt, AI accounting "From the blog"). "Keep reading" link to the new post added on the ChatGPT for Accounting and AI recommends QuickBooks posts, both dateModified 2026-12-22.
- To watch: indexing of the new URL in 1 to 2 weeks, and queries around "quickbooks claude" in Search Console.

### 2026-12-23 batch 26
- New post `/blog/pcaob-staff-guidance-auditors-ai-financial-reporting` (published 2026-12-23, service AI accounting): the PCAOB's staff guidance of Dec. 17, 2026 for auditors when a company uses AI ("Super Intelligence", SI, in the regulator's wording) in financial reporting. Sources: the PCAOB news release and CPA Practice Advisor (Dec. 22, 2026), which describes SI as a rebranding of "artificial intelligence" by the Trump administration. The copy lists the five topics, quotes one sentence from Chairman Demetrios (Jim) Logothetis, says it complements SEC Chief Accountant Kurt Hohl's statement, and states it is staff guidance on applying existing standards, not a new standard. No numbers beyond the date.
- "My take" (labelled opinion): aimed at auditors of public companies, a small business is not an SEC registrant and is not covered, but the questions travel (where did an AI-prepared number come from, who looked at it, what could the AI not see), tied to a person reviewing and a log of what the AI proposed and who approved. Inline links to the SEC post, BDO AI estimates post, automated bank reconciliation, the reconciliation tool checklist and the accountants check AI output post.
- Images: `pcaob-ai-staff-guidance-audit-hero.webp` (hero) and `pcaob-ai-staff-guidance-audit-evidence.webp` (inline after the five topics section), 1600 by 900 WebP, captioned as AI-generated illustrations.
- Registration is automatic from `POSTS` (sitemap, /blog, home, feed, llms.txt, AI accounting "From the blog"). "Keep reading" link to the new post added on the SEC financial reporting and BDO AI estimates posts, both dateModified 2026-12-23.
- To watch: indexing of the new URL in 1 to 2 weeks, and queries around "pcaob ai guidance" and "pcaob super intelligence" in Search Console.

### 2026-12-24 batch 27
- New post `/blog/irs-form-w-9-transition-period-electronic-signatures` (published 2026-12-24, service AI accounting): IRS Announcement 2026-20 on Form W-9, announced Tuesday, Dec. 8, 2026, for forms submitted on or after Dec. 7, 2026. Sources: the announcement (PDF), the Journal of Accountancy report and KPMG TaxNewsFlash. The copy covers the transition period for prior versions (the later of six months after the revision date or the end of the calendar year shown on the updated form, accepted forms stay valid), electronic signatures in any form without the requester's own system and the four authentication and verification requirements, and the alignment with the Form W-8 series. It states the current form dates from March 2024, mentions the June 2026 draft (digital asset broker certification, new exempt payee code, Form 1099-DA references) and says no final revised form is out per the sources. Marked not tax or legal advice.
- "My take" (labelled opinion): little to do today; get the W-9 before the first payment, keep it in the vendor file with the date received, match name and TIN before paying, check every paid vendor before 1099-NEC season in January; an AI request-and-collect workflow with a person reviewing missing or mismatched forms. Inline links to AI accounting, faster month-end reporting, the year-end bookkeeping cleanup checklist, the reconciliation tool checklist and the accountants check AI output post.
- New post `/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data` (published 2026-12-24, service AI accounting): Journal of Accountancy report on a nexos.AI survey of 1,002 respondents, labelled a vendor survey by a company that sells AI tools. Figures used only as reported (59%, 50% daily, 26% paying, two-thirds generative AI, 29% agents, 81% executives, 72% Gen Z, 42% familiarity, 37% faster or easier) and the three pieces of nexos.AI advice. The company styles its name with a lowercase domain ending; it is written "nexos.AI" in copy because the checker and CLAUDE.md require "AI" in capitals. Marked not legal advice.
- "My take" (labelled opinion): ask the team without blame, list data never to paste (bank logins, full account numbers, SSNs and TINs, payroll files, customer lists), one approved tool per task, a one page rule, a person reviewing AI output that touches the books. Inline links to the IRS Advisory Council post (shadow AI), the accounting firms AI policy post, internal knowledge assistant, AI accounting and the ChatGPT vs accounting software AI vs custom automation comparison.
- Images: no new images. Image generation through the OpenClaw CLI was not available in this session, so both posts reuse existing 1600 by 900 blog images with alt text written for what they show: W-9 post `ai-agents-spending-money-trust-human-approval-hero.webp` (hero) and `irs-advisory-council-ai-guidance-tax-preparers-review.webp` (inline after the e-signature section); unapproved AI tools post `accounting-firms-ai-adoption-no-policy-hero.webp` (hero) and `do-accountants-check-ai-output-review.webp` (inline after the reasons section). Replace with dedicated images later if wanted.
- Registration is automatic from `POSTS` (sitemap, /blog, home, feed, llms.txt, AI accounting "From the blog"). The two new posts link each other under "Keep reading", and the unapproved AI tools post also links the AI accounting benchmark post, which had dropped to one linking page once the two new posts pushed it out of the newest posts lists. "Keep reading" links added on the IRS Advisory Council AI guidance post (both new posts) and the accounting firms AI policy post (unapproved AI tools post), both dateModified 2026-12-24.
- To watch: indexing of the two new URLs in 1 to 2 weeks, and queries around "w-9 electronic signature", "announcement 2026-20" and "unapproved AI tools at work" in Search Console.

### 2026-12-25 batch 28
- New post `/blog/chatgpt-search-ranking-relevance-recency-intent` (published 2026-12-25, service AI accounting): OpenAI's help-center document "ChatGPT search recommendation, ranking, and personalization" (updated Dec. 24, 2026), with the Search Engine Roundtable report as a second source. The copy covers how ChatGPT search turns a prompt and conversation into one or more queries (the "fan-out queries" label is attributed to Search Engine Roundtable, not OpenAI), the three ranking factors with OpenAI's own examples (relevance: seasonal allergies; recency: train delays, election results; intent: passport renewal guide vs form), other search providers influencing the Sources panel, the Memory example ("vegetarian dinner recipes" vs "dinner recipes") and location, including an estimated area from the IP address. It says plainly the document is not a checklist for site owners and promises no site a place in the answer. No numbers.
- "My take" (labelled opinion): for accounting firms, bookkeepers and small businesses the three factors map to ordinary good practice: one specific page per service and per place, honest dates updated only when something real changes, pages that match the question (a guide for "how do I", a contact or booking page for "who can do this near me"), say where you work in plain words, and classic search still matters. We try to build our pages this way, with no ranking claim. Inline links to AI accounting, /locations and the AI recommends QuickBooks post.
- Images: `chatgpt-search-ranking-sources-hero.webp` (hero) and `chatgpt-search-ranking-sources-factors.webp` (inline after the three ranking factors section), 1600 by 900 WebP, captioned as AI-generated illustrations.
- Fresh hero images for two batch 27 posts, replacing the reused images: W-9 post now uses `irs-form-w-9-transition-period-hero.webp`, unapproved AI tools post uses `employees-unapproved-ai-tools-hero.webp`, both abstract, AI-generated, no text, with new alt text and the same captions. Inline images unchanged. Both posts dateModified 2026-12-25.
- Registration is automatic from `POSTS` (sitemap, /blog, home, feed, llms.txt, AI accounting "From the blog"). "Keep reading" link to the new post added on the AI recommends QuickBooks and ChatGPT for Accounting posts, both dateModified 2026-12-25.
- To watch: indexing of the new URL in 1 to 2 weeks, and queries around "chatgpt search ranking" and "how chatgpt search ranks results" in Search Console.
