# Part 2 — Plan

## Project goal

We are designing a small, clickable website for a DJ service that helps a **birthday party planner request a quote for their event date**. The visitor should be able to understand what the DJ offers, what may affect the final price, and what happens after they send a request.

**Primary customer:** A person planning a birthday party who wants to compare what is included and ask how much a DJ would cost for their event.

**Customer's goal:** Send the DJ enough basic event information to receive a quote.

**Finish state:** The visitor sees a confirmation that their quote request was recorded for the demo and understands that it is not a confirmed booking or final price.

## What we learned from Part 1

- GigSalad shows that customers may request a quote from a specific performer or send a general request to matching providers.
- The Bash combines a DJ profile, event media, a starting price, and a quote button.
- Thumbtack explains that the final quote can depend on details such as event length, venue size, and extras.
- We chose to lead with **packages and what is included**, followed by a clear **Request a quote** button. A real performance clip can appear nearby if the team has permission to use it.
- We will focus on the birthday party planner rather than the student club organizer so the site supports one clear task.

These observations support showing package information and explaining price variables before the visitor submits a request. We did not submit quote requests to the researched websites, so our plan is based on the pages and help information we reviewed, not on a completed checkout or booking experience.

## Two ways to complete the same task

Both paths help the same birthday party planner request a quote. They lead to the same request form and confirmation screen.

| Path | How it works | Benefits | Trade-offs / tools |
| --- | --- | --- | --- |
| **1. Browse packages first** | The visitor opens the Packages section, reviews what is included and optional extras, then selects **Request a quote**. The form asks for event details. | Helps visitors understand the service before sharing details. Supports informed decisions about price. | Requires an extra step and clear package information. Use page sections/cards, anchor links, and a shared quote form. |
| **2. Quick quote from the home page** | The visitor selects the prominent **Request a quote** button on the home page and goes directly to the same form. A short package summary and pricing note remain visible or linked nearby. | Faster for visitors who already know they want to ask for a quote. | Some visitors may skip important package information. Keep the pricing note and package link easy to find. Use a prominent call-to-action and the same form. |

**Decision:** Build both paths, but make the package overview the main content on the home page. This follows our research while still giving returning or ready-to-book visitors a quicker route. Both paths use one consistent form so the team only has to maintain and test one set of fields.

## Proposed pages and visitor flow

1. **Home** — Clear headline for birthday DJ services, short introduction, package highlights, a visible **Request a quote** button, and a link to packages. Add a performance clip only if the team has a suitable clip and permission to use it.
2. **Packages** — A scannable explanation of what is included (for example, DJ time and sound equipment) and clearly labeled optional extras, if those details are confirmed by the team. Do not invent package prices or promises. Include a quote button.
3. **Request a quote** — One form reached from either path. Explain that the form starts a quote request and does not confirm a booking.
4. **Confirmation** — Show that the demo request was saved, summarize the non-sensitive event details, and explain that the final quote depends on event details and must be confirmed by the DJ.

### Quote form fields

- Name (or a first name for the demo)
- Email address (use a clearly fictional example during class testing; do not enter a real customer's contact information)
- Event date
- Event location or city (do not ask for a full home address in the prototype)
- Approximate event length
- Estimated budget range (optional; include a “not sure yet” choice)
- Optional extras of interest (only list extras the team can actually describe)
- Additional notes (optional; remind visitors not to include private or sensitive information)

Use required-field messages for the minimum information needed to make a quote request understandable. Validate the date and email format. Do not request payment details, passwords, or unrelated personal information.

## User stories and expected results

### Story 1 — Understand the service
**As a** birthday party planner, **I want** to see what the DJ package includes, **so that** I can decide whether the service may fit my event.

**Steps:** Open Home → scan the package highlights → open Packages for more details.

**Expected result:** The visitor can identify the main inclusions and distinguish included services from optional extras.

### Story 2 — Request a quote from Packages
**As a** birthday party planner who has reviewed the packages, **I want** to start a quote request from the Packages page, **so that** I can ask about my event without searching for the form.

**Steps:** Open Packages → select Request a quote → complete the form → submit.

**Expected result:** The visitor reaches the confirmation page and understands that the request is not a confirmed booking.

### Story 3 — Use the quick route
**As a** birthday party planner who is ready to ask about a date, **I want** to reach the quote form from the Home page, **so that** I can begin quickly.

**Steps:** Open Home → select the main Request a quote button → complete the same form → submit.

**Expected result:** The same form and confirmation appear; the visitor does not receive a different or conflicting process.

### Story 4 — Correct an incomplete request
**As a** visitor, **I want** clear messages when I miss a required field or enter an invalid date/email, **so that** I can fix the form before submitting.

**Steps:** Leave a required field blank or enter invalid information → submit → read the validation message → correct the field.

**Expected result:** The form identifies what needs attention, keeps the other entered information, and allows submission after correction.

### Story 5 — Understand what happens next
**As a** visitor, **I want** a clear confirmation and an explanation of the next step, **so that** I know whether I have requested a quote or booked a DJ.

**Steps:** Submit a valid demo request → read the confirmation.

**Expected result:** The page says the demo request was recorded, explains that the DJ would need to review the details and provide a quote, and clearly states that no booking is confirmed.

## Build and data plan

The project will be a static, clickable website hosted with GitHub Pages. Use HTML for page structure, CSS for the visual design and responsive layout, and JavaScript for navigation behavior, form validation, and the demo request.

For the class prototype, if we save a submitted demo request, JavaScript will store only the form's demo fields in the browser's **localStorage**. The confirmation screen can read that saved demo request after a page reload. A clearly labeled way to clear the saved demo request will be provided.

**Privacy limits:** This is a classroom demonstration, not a real quote-submission service. Do not collect real customer contact information or sensitive details. Use fictional information during testing. The request stays in that browser and is not sent to the DJ or to a server. Tell visitors this before they submit. Do not store payment information, passwords, or full street addresses. A future real service would need a secure backend, an appropriate privacy notice, and a safe process for handling customer information; localStorage alone is not suitable for real customer requests.

## Brand and content decisions

- **Personality:** Energetic, welcoming, and approachable.
- **Visual hierarchy:** A clear headline, short package summary, and one prominent quote button.
- **Mobile-first layout:** Keep package details and form labels readable on a phone; stack content rather than forcing narrow columns.
- **Honest persuasion:** Use only genuine performance media the team has permission to use. Label optional extras. Do not invent reviews, starting prices, availability, or package features. Explain that the final quote may change based on event length, location, venue needs, and selected extras.
- **Clear language:** Say “Request a quote,” not “Book now,” unless a real booking system is added.

## Team responsibilities

Fill in the names and GitHub usernames with the actual group members before submission. Each task should have one owner and a **different** teammate assigned to review it.

| Work area | Owner (name + GitHub username) | Different reviewer | Deliverable |
| --- | --- | --- | --- |
| Design and content | [Michelle ] | [Ximena] | Page layout, package wording, visual choices, and mobile layout notes |
| HTML and navigation | [Michelle] | [Ximena] | Home, Packages, Quote Request, and Confirmation page structure and links |
| CSS and responsive design | [Ximena] | [Michelle] | Consistent styling, readable type, and phone layout |
| JavaScript and form behavior | [Ximena] | [Michelle] | Validation, demo localStorage behavior, confirmation, and clear-data option |
| Testing and documentation | [Ximena] | [Michelle] | Test checklist, peer feedback notes, and README/project record updates |

Everyone should review the complete visitor flow, not only their own assigned part. Record each person's actual contribution and GitHub username in the shared project record.

## Review 4 — AI-assisted feedback and improvement

**Reviewer:** ChatGPT (AI-assisted reviewer; instructor-approved).  
**Review scope:** Part 2 plan, Version B quote page, and repository source files. This is an AI-assisted source review, not a human usability test.

**Customer task:** Imagine planning a birthday party. Find what may affect a DJ quote, review what the sample package includes, open the quote form, enter fictional demo information, submit it, and explain what the confirmation means.

### Feedback and team decision

The review identified that visitors should understand the sample package and the factors that can affect a quote before they complete the form. It also identified a need to make optional extras clearer and avoid suggesting that selecting an extra confirms its availability or price.

**Accepted:** Put the sample package and quote factors before the form; explain that event length, location/venue setup, and requested extras can affect the final quote; clarify that optional extras are only requests for discussion; state that the DJ must confirm services, pricing, and availability; and add an optional budget-range field so visitors can share their expectations without treating the selection as a promised price.

**Deferred:** A live price calculator or estimated price range is not being added yet. The team has not supplied an approved base price, included service duration, or prices for optional extras. Adding invented figures could mislead visitors. The budget field is only collected as optional context; it does not calculate, change, or promise a quote. If the team later agrees to use fictional classroom-demo prices, they must be clearly labeled as examples and not actual DJ rates.

**Not claimed:** No human outside-team test or human retry is reported in this section. The AI review does not count as a human usability test.

### Version B update summary

[Version B](https://ximenamacavilca12.github.io/is117-dj-service/quick-quote.html) gives birthday party planners a direct route to the quote form and lets them review the sample DJ package first. We added an optional estimated-budget dropdown with an “I'm not sure yet” option. The demo confirmation shows the selected budget and restores it when the request is reopened in the same browser.

We clarified what the sample package includes and why the final quote depends on the event length, location, venue setup, and selected extras. Customers can ask about add-ons such as fog machines, LED lights, and an LED robot performer. The DJ would confirm the final price and availability.

Both versions also include the optional add-ons selector, demo customer login, and interactive record scratch.

### Meaningful change made

Updated Version B, `quick-quote.html`, to make the quote process clearer:

- Moved the sample package and “what affects your quote” details above the quote form, so visitors can review the information before entering event details.
- Clarified that the sample package includes DJ service for the agreed event time and sound equipment.
- Explained that lighting may be discussed as an optional extra rather than promising it is included.
- Removed any implication that a fixed package price is available. The page explains that the final quote depends on event length, location/venue setup, and requested extras, and must be confirmed by the DJ.
- Added helper text explaining that selecting optional services only tells the DJ what the visitor wants to ask about; it does not confirm availability or pricing.
- Added an optional estimated-budget dropdown with ranges (Under $300, $300–$500, $500–$750, $750–$1,000, $1,000+, and “I'm not sure yet”). Visitors can leave it blank.
- Explained that the budget helps the DJ understand the visitor's expectations but does not guarantee a price or package.
- Updated the demo confirmation summary to show the selected budget, or “Not provided” when the visitor leaves it blank.
- Kept the form's privacy and classroom-demo wording: visitors should use fictional information, and submitting the form does not create a real booking or send a request to a DJ.

**Code change:** Commit [`cf270ae`](https://github.com/XimenaMacavilca12/is117-dj-service/commit/cf270ae6ea9728fe18eda09fa2fa53cecd57f9ae) updates `quick-quote.html` on the `main` branch.

### Review result and retry status

After the change, the same customer task was checked again against the updated source. The source confirms that the package details and quote factors appear before the form, optional extras have a clearer explanation, and the page does not present an unverified price as a real quote.

This was a **source-code review only**. It does not establish that a person completed the task in a browser. A human reviewer still needs to retry the same task without coaching. Record that person's name or team, date, where they hesitated, whether they completed the task, and what they understood. Do not fill in a result until the test actually happens.

### Issue tracking and remaining work

- **Feedback and improvement issue:** [Issue #1 — Review 4 feedback and improvement](https://github.com/XimenaMacavilca12/is117-dj-service/issues/1). The implementation and source-review notes were added to the issue.
- **Version B quote page:** [Open the Version B quote page](https://ximenamacavilca12.github.io/is117-dj-service/quick-quote.html).
- **Source file:** [`quick-quote.html`](./quick-quote.html).
- **Next step:** Ask an outside-team reviewer to repeat the customer task using the same prompt, without coaching, and add the actual result to Issue #1 and this project record.
- **Pricing decision:** Ask the team whether it has real approved pricing information or wants clearly fictional sample prices for a classroom demonstration. Until that decision is made, the page should not calculate or display a price range.
- **AI assistance:** ChatGPT helped review the page, recommend clearer quote wording, implement the source update, and draft this documentation. The team should inspect the changes and be able to explain them.

## Testing checklist

- [ ] **Task completion:** A peer can find package details and submit a demo quote request using both routes.
- [ ] **Content understanding:** A peer can explain what is included, what is optional, and why the final quote may vary.
- [ ] **Keyboard check:** Navigate links, buttons, and form fields using only the keyboard; confirm focus is visible and the form can be submitted without a mouse.
- [ ] **Phone check:** Test the pages at a narrow/mobile width; confirm text, buttons, package information, and form fields fit and remain readable.
- [ ] **Form check:** Test missing required fields, invalid email/date entries, a valid submission, reload behavior, and clearing the saved demo request.
- [ ] **Budget field check:** Submit once with a budget range and once with the field blank; confirm the selected range or “Not provided” appears in the confirmation summary and does not produce a calculated price.
- [ ] **Privacy check:** Confirm the prototype explains local demo storage, uses fictional test information, and does not ask for unnecessary private information.
- [ ] **Link check:** Confirm all navigation links and both quote buttons lead to the correct pages or form.

## Measurement

Our main measure will be **task success rate** during a short peer test: the number of testers who can find package information, explain the pricing note, and submit the demo quote request successfully, divided by the total number of testers.

Record the result with a simple tally sheet (successful / attempted) and note where people hesitate or misunderstand the page. We will not report a result until testing has actually taken place. The purpose of the measure is to identify whether the two routes make the quote-request task clear.

## Decisions to confirm before building

- Confirm the actual package inclusions and any optional extras with the team; do not publish unverified details.
- Confirm whether the team has permission to use a performance video or photos. If not, launch without them.
- Confirm the final names, GitHub usernames, task owners, and reviewers.
- Complete and document a real peer test, then record the feedback decisions.
- Check that GitHub Pages is enabled and add the published site URL to the shared project record after it is available.

## AI assistance, setup, and remaining work

- **AI assistance:** ChatGPT reviewed the project plan and repository, drafted the first version of the prototype HTML/CSS/JavaScript, and helped document the AI-assisted feedback and source review. The group should review the code, understand it, and make any changes needed before presenting it.
- **Setup:** The three website files are in the repository root. The prototype is a static site and does not require a package install or build command. GitHub Pages still needs to be enabled for the `main` branch using the repository root as the publishing source.
- **Remaining work:** Confirm actual package details and media permissions; verify the group members' full names and GitHub usernames; have the group test the site in a browser on desktop and mobile; complete a human repeat task test if required by the instructor; and verify the published Pages URL before submitting it as live.

## Submission record

- **Plan:** [Part 2 — Project plan](./plan.md)
- **Repository:** [IS117 DJ Service](https://github.com/XimenaMacavilca12/is117-dj-service)
- **Prototype source:** [index.html](./index.html) · [styles.css](./styles.css) · [script.js](./script.js)
- **Published website:** Pending — the source files are committed, but GitHub Pages publication has not been verified.
- **Review 4 feedback and improvement:** [Issue #1 — AI-assisted feedback and improvement](https://github.com/XimenaMacavilca12/is117-dj-service/issues/1)
- **Group members:** Michelle and Ximena (confirm full names and GitHub usernames before submitting).
- **Contributions:** Update this record with each person's actual work and the work they reviewed. Do not infer contributions from the planned responsibility table.
