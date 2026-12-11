# AI log: capstone (Toolshop release 2.4)

I used Claude as an assistant throughout the capstone. AI use was agreed in stand-up, on condition that I review everything. I ran every command and test myself and checked results against the live site and API.

## What I used it for

| Day | What I used AI for | What I checked or changed |
|---|---|---|
| Wed | Ideas for questions to the product owner and for risks, and a first draft of the test plan layout | Chose and ranked the risks and scenarios myself, from my own exploration of the site. Updated the plan after the product owner's answers |
| Wed | The setup for the GitHub Actions workflow | Pushed it and checked the run was green |
| Thu | Drafting the S1 UI test, the home page object and the S3/S4 API test | Ran each test and checked the products and prices it reported against the site and API. Swapped the sort direction to prove S3/S4 could fail |
| Thu | Reading the S1 failures | First failure (timeout): the page uses the QUERY method with the parameters in the body, so my test was waiting for the wrong request. Second (Combination Pliers): the test sorted before the first list loaded. I fixed both in the test. The third failure I confirmed myself as a product problem by moving the price slider (DEF-01) |
| Thu | Slides for the workshop presentation | Changed the structure after deciding it was confusing. Checked every number on the slides against the API |
| Fri | Drafting the S7, S10, S14 and S24 API tests | Ran them, checked the results and confirmed DEF-02 by sending the request myself |
| Fri | Wording of the defect reports, README, test plan updates and release recommendation | Checked every price, product name and test result against the test output. Chose the severities and the recommendation (hold) based on my own release criteria |

## What I did without AI

- Exploring the site and the API
- The S23 check by hand and its screenshot
- The fresh-clone check, the CI checks, and deciding what was a test problem and what was a product problem

## What I didn't share

No API keys, passwords or `.env` content were shared with AI.

## What I learned about using AI

It's quick at drafting tests, but its first S1 test assumed a normal GET request and timed out. Only running the test against the real site showed that. AI drafts have to be run and checked, not trusted.
