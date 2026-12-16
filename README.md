# 2026 Salary Explorer

A small static page for exploring estimated 2026 gross-to-net salary
expectations in British Columbia and Alberta, from $40,000 to $500,000 CAD.

## How to use it

Open `index.html` in a browser. There is no build step, install, or local server
required.

## Deployment

Every push to `main` deploys the site to GitHub Pages via
`.github/workflows/deploy-pages.yml`, published at
<https://pzelnip.github.io/base_salary_explorer/>.

## Features

- Switch between **British Columbia** and **Alberta** figures.
- Explore a salary with the slider, a typed amount, or quick-pick buttons.
- See annual net pay, average monthly net pay, total deductions, effective
  deduction rate, and a visual breakdown of each gross dollar.
- Optionally model employer RRSP matching (0.5–10% contribution, matched at
  20–100%, e.g. "50% of the first 6%") and see the resulting contribution,
  match, and estimated tax saved.
- Enter monthly expenses to find the lowest $1,000 salary step whose estimated
  take-home covers them, with and without RRSP matching.
- Open the collapsed salary table to browse all source figures and click a row
  to explore that salary.

## Files

- `index.html` — page structure and controls.
- `styles.css` — layout and styling.
- `script.js` — salary data, interpolation, calculations, and interactions.
- `BC_2026_Gross_to_Net_Salary_100K_to_220K.pdf` — source for the BC $100K–$220K
  figures.  This was an export from a quick Google search on net pay deductions
  from a handful of annual salary values.

## Data and caveats

- BC figures come from the PDF (mostly Google AI generated) for $100K–$220K,
  with additional supplied figures for the rest of the range. Alberta figures
  are supplied data for $40K–$500K.
- Salaries between the listed values are linearly interpolated, so results are
  estimates rather than an exact paycheque calculation.  No
  warranties/guarantees about the accuracy of information here at all.
- RRSP estimates assume the employee contribution is pre-tax and matched
  dollar-for-dollar by the employer. Tax saved is derived from the interpolated
  deduction curve; RRSP room, deadlines, and payroll details are not modelled.
- The breakdown bar uses the BC source notes’ maxed 2026 CPP/EI figure
  ($5,769.52) as a fixed slice for both provinces. At lower salaries actual
  CPP/EI is lower and income tax correspondingly higher, while total deductions
  stay as supplied.
- Alberta monthly figures are stored as supplied to preserve the source table’s
  rounding, including values that round down on `.5`.
- This is for illustration only, not tax or financial advice.

## Tech

Built entirely (vibe coded) with Opencode using the Big Pickle free model.
