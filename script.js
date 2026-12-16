// 2026 figures: BC from BC_2026_Gross_to_Net_Salary_100K_to_220K.pdf ($100K-$220K)
// plus supplied data ($40K-$60K, $70K-$90K, $230K-$500K); AB from supplied data.
const salaryRowsByProvince = {
  BC: [
    { gross: 40000, net: 33347 },
    { gross: 50000, net: 40753 },
    { gross: 60000, net: 47935 },
    { gross: 70000, net: 54525 },
    { gross: 80000, net: 61332 },
    { gross: 90000, net: 68369 },
    { gross: 100000, net: 75549 },
    { gross: 110000, net: 82501 },
    { gross: 120000, net: 89243 },
    { gross: 130000, net: 95414 },
    { gross: 140000, net: 101585 },
    { gross: 150000, net: 107552 },
    { gross: 160000, net: 113482 },
    { gross: 170000, net: 119412 },
    { gross: 180000, net: 125342 },
    { gross: 190000, net: 131027 },
    { gross: 200000, net: 136449 },
    { gross: 210000, net: 141839 },
    { gross: 220000, net: 147230 },
    { gross: 230000, net: 152446 },
    { gross: 240000, net: 157836 },
    { gross: 250000, net: 163227 },
    { gross: 260000, net: 168603 },
    { gross: 270000, net: 173500 },
    { gross: 280000, net: 178150 },
    { gross: 290000, net: 182800 },
    { gross: 300000, net: 187450 },
    { gross: 310000, net: 192100 },
    { gross: 320000, net: 196750 },
    { gross: 330000, net: 201400 },
    { gross: 340000, net: 206050 },
    { gross: 350000, net: 210700 },
    { gross: 360000, net: 215524 },
    { gross: 370000, net: 220174 },
    { gross: 380000, net: 224824 },
    { gross: 390000, net: 229474 },
    { gross: 400000, net: 234124 },
    { gross: 410000, net: 238774 },
    { gross: 420000, net: 243424 },
    { gross: 430000, net: 248074 },
    { gross: 440000, net: 252724 },
    { gross: 450000, net: 257374 },
    { gross: 460000, net: 262024 },
    { gross: 470000, net: 266674 },
    { gross: 480000, net: 271324 },
    { gross: 490000, net: 275974 },
    { gross: 500000, net: 280624 }
  ],
  AB: [
    { gross: 40000, net: 33332, monthly: 2778 },
    { gross: 50000, net: 40541, monthly: 3378 },
    { gross: 60000, net: 47691, monthly: 3974 },
    { gross: 70000, net: 54107, monthly: 4509 },
    { gross: 80000, net: 60698, monthly: 5058 },
    { gross: 90000, net: 67509, monthly: 5626 },
    { gross: 100000, net: 74459, monthly: 6205 },
    { gross: 110000, net: 81409, monthly: 6784 },
    { gross: 120000, net: 88258, monthly: 7355 },
    { gross: 130000, net: 94658, monthly: 7888 },
    { gross: 140000, net: 101058, monthly: 8421 },
    { gross: 150000, net: 107458, monthly: 8955 },
    { gross: 160000, net: 113766, monthly: 9480 },
    { gross: 170000, net: 119966, monthly: 9997 },
    { gross: 180000, net: 126166, monthly: 10514 },
    { gross: 190000, net: 132083, monthly: 11007 },
    { gross: 200000, net: 137854, monthly: 11488 },
    { gross: 210000, net: 143624, monthly: 11969 },
    { gross: 220000, net: 149395, monthly: 12450 },
    { gross: 230000, net: 155165, monthly: 12930 },
    { gross: 240000, net: 160936, monthly: 13411 },
    { gross: 250000, net: 166686, monthly: 13890 },
    { gross: 260000, net: 172342, monthly: 14362 },
    { gross: 270000, net: 177642, monthly: 14803 },
    { gross: 280000, net: 182942, monthly: 15245 },
    { gross: 290000, net: 188242, monthly: 15687 },
    { gross: 300000, net: 193542, monthly: 16128 },
    { gross: 310000, net: 198842, monthly: 16570 },
    { gross: 320000, net: 204142, monthly: 17012 },
    { gross: 330000, net: 209442, monthly: 17453 },
    { gross: 340000, net: 214742, monthly: 17895 },
    { gross: 350000, net: 220042, monthly: 18337 },
    { gross: 360000, net: 225342, monthly: 18778 },
    { gross: 370000, net: 230642, monthly: 19220 },
    { gross: 380000, net: 235855, monthly: 19655 },
    { gross: 390000, net: 241055, monthly: 20088 },
    { gross: 400000, net: 246255, monthly: 20521 },
    { gross: 410000, net: 251455, monthly: 20955 },
    { gross: 420000, net: 256655, monthly: 21388 },
    { gross: 430000, net: 261855, monthly: 21821 },
    { gross: 440000, net: 267055, monthly: 22255 },
    { gross: 450000, net: 272255, monthly: 22688 },
    { gross: 460000, net: 277455, monthly: 23121 },
    { gross: 470000, net: 282655, monthly: 23555 },
    { gross: 480000, net: 287855, monthly: 23988 },
    { gross: 490000, net: 293055, monthly: 24421 },
    { gross: 500000, net: 298255, monthly: 24855 }
  ]
};

const provinceNames = { BC: 'British Columbia', AB: 'Alberta' };
let province = 'BC';
let salaryRows = salaryRowsByProvince[province];

// Both datasets cover the same salary range.
const MIN_SALARY = 40000;
const MAX_SALARY = 500000;
const REFERENCE_SALARY = 100000;

// Maxed-out 2026 CPP + CPP2 + EI from the source notes, used as a fixed
// bar split for both provinces.
const MAX_PAYROLL_DEDUCTIONS = 5769.52;

const cad = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  maximumFractionDigits: 0
});
const cadCents = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const el = (id) => document.getElementById(id);
const range = el('salaryRange');
const input = el('salaryInput');
let currentSalary = Number(range.value);

function clampSalary(value) {
  return Math.min(MAX_SALARY, Math.max(MIN_SALARY, value));
}

function interpolatedNet(income) {
  let lower = salaryRows[0];
  let upper = salaryRows[1];

  if (income <= MIN_SALARY) {
    lower = salaryRows[0];
    upper = salaryRows[1];
  } else if (income >= MAX_SALARY) {
    lower = salaryRows[salaryRows.length - 2];
    upper = salaryRows[salaryRows.length - 1];
  } else {
    for (let i = 0; i < salaryRows.length - 1; i += 1) {
      if (income >= salaryRows[i].gross && income <= salaryRows[i + 1].gross) {
        lower = salaryRows[i];
        upper = salaryRows[i + 1];
        break;
      }
    }
  }

  const fraction = upper.gross === lower.gross
    ? 0
    : (income - lower.gross) / (upper.gross - lower.gross);
  return lower.net + fraction * (upper.net - lower.net);
}

function deductionsAt(income) {
  return income - interpolatedNet(income);
}

function monthlyNetAt(gross, net) {
  const row = salaryRows.find((item) => item.gross === gross && item.monthly !== undefined);
  return row ? row.monthly : Math.round(net / 12);
}

function estimate(grossSalary, rrspPercent = 0, matchRate = 100) {
  const gross = clampSalary(grossSalary);
  const baseNet = interpolatedNet(gross);
  const baseDeductions = gross - baseNet;
  const payroll = MAX_PAYROLL_DEDUCTIONS;
  const employeeRrsp = gross * (rrspPercent / 100);

  // The RRSP contribution lowers taxable income, so estimate the tax saved
  // from the same interpolated deductions curve used for the source figures.
  const taxSaved = employeeRrsp > 0
    ? deductionsAt(gross) - deductionsAt(gross - employeeRrsp)
    : 0;
  const employerRrsp = employeeRrsp * (matchRate / 100);
  const net = baseNet - employeeRrsp + taxSaved;
  const tax = baseDeductions - payroll - taxSaved;
  const deductions = gross - net;

  return {
    gross,
    net,
    deductions,
    tax,
    payroll,
    employeeRrsp,
    employerRrsp,
    totalRrsp: employeeRrsp + employerRrsp,
    taxSaved,
    rate: (deductions / gross) * 100
  };
}

function buildTable() {
  const body = el('salaryTableBody');
  body.replaceChildren();

  salaryRows.forEach((row) => {
    const details = estimate(row.gross);
    const tr = document.createElement('tr');
    tr.dataset.gross = String(row.gross);

    const grossCell = document.createElement('td');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'row-link';
    button.dataset.salary = String(row.gross);
    button.textContent = cad.format(row.gross);
    grossCell.appendChild(button);

    const values = [
      grossCell,
      cad.format(Math.round(details.net)),
      cad.format(monthlyNetAt(row.gross, details.net)),
      cad.format(Math.round(details.deductions)),
      `${details.rate.toFixed(1)}%`
    ];

    values.forEach((value) => {
      if (typeof value === 'string') {
        const td = document.createElement('td');
        td.textContent = value;
        tr.appendChild(td);
      } else {
        tr.appendChild(value);
      }
    });

    body.appendChild(tr);
  });
}

function updateBarLabels() {
  const barWidth = el('breakdownBar').clientWidth;

  ['barNet', 'barRRSP', 'barTax', 'barPayroll'].forEach((id) => {
    const segment = el(id);
    const targetWidth = ((parseFloat(segment.style.width) || 0) / 100) * barWidth;
    el(`${id}Pct`).hidden = targetWidth < 36;
  });
}

window.addEventListener('resize', updateBarLabels);

function minimumSalaryFor(monthlyExpenses, rrspPercent) {
  if (!Number.isFinite(monthlyExpenses) || monthlyExpenses <= 0) return null;

  for (let salary = MIN_SALARY; salary <= MAX_SALARY; salary += 1000) {
    if (estimate(salary, rrspPercent).net / 12 >= monthlyExpenses) return salary;
  }
  return null;
}

function setExpenseResult(valueEl, monthlyEl, button, salary, rrspPercent) {
  if (salary === null) {
    valueEl.textContent = 'Above $500,000';
    monthlyEl.textContent = 'No salary in this table covers it.';
    button.disabled = true;
    button.removeAttribute('data-salary');
    return;
  }

  const details = estimate(salary, rrspPercent);
  const monthlyTakeHome = monthlyNetAt(salary, details.net);
  valueEl.textContent = cad.format(salary);
  monthlyEl.textContent = `${cad.format(monthlyTakeHome)} take-home per month`;
  button.disabled = false;
  button.dataset.salary = String(salary);
}

function renderExpenseView(configuredPercent, rrspEnabled) {
  const monthly = Number(el('monthlyExpenses').value);
  const [noRrspButton, withRrspButton] = document.querySelectorAll('.expense-use');
  const withRrspResult = el('withRrspResult');

  withRrspResult.hidden = !rrspEnabled;
  document.querySelector('.expense-results').classList.toggle('single', !rrspEnabled);
  el('withRrspLabel').textContent = `With ${configuredPercent}% RRSP matching`;

  if (!Number.isFinite(monthly) || monthly <= 0) {
    el('minSalaryNoRrsp').textContent = '—';
    el('minSalaryWithRrsp').textContent = '—';
    el('noRrspMonthly').textContent = 'Enter an amount above $0.';
    el('withRrspMonthly').textContent = 'Enter an amount above $0.';
    noRrspButton.disabled = true;
    withRrspButton.disabled = true;
    el('expenseNote').textContent = 'Enter your monthly expenses to see the minimum salary.';
    return;
  }

  const noRrsp = minimumSalaryFor(monthly, 0);
  setExpenseResult(el('minSalaryNoRrsp'), el('noRrspMonthly'), noRrspButton, noRrsp, 0);

  let note = `Annual spending: ${cad.format(Math.round(monthly * 12))}. Uses the lowest $1,000 salary step whose estimated take-home covers it.`;

  if (rrspEnabled) {
    const withRrsp = minimumSalaryFor(monthly, configuredPercent);
    setExpenseResult(el('minSalaryWithRrsp'), el('withRrspMonthly'), withRrspButton, withRrsp, configuredPercent);
    if (noRrsp !== null && withRrsp !== null && withRrsp > noRrsp) {
      note += ` Matching adds ${cad.format(withRrsp - noRrsp)} to the salary you need.`;
    }
  } else {
    withRrspButton.disabled = true;
  }

  el('expenseNote').textContent = note;
}

function render(grossSalary) {
  currentSalary = clampSalary(grossSalary);
  const rounded = Math.round(currentSalary / 1000) * 1000;
  const rrspEnabled = el('rrspToggle').checked;
  const configuredPercent = Number(el('rrspPercent').value);
  const rrspPercent = rrspEnabled ? configuredPercent : 0;
  const matchRate = Number(el('rrspMatchRate').value);
  const result = estimate(rounded, rrspPercent, matchRate);
  const rrspOn = rrspPercent > 0;

  el('rrspPercent').disabled = !rrspEnabled;
  el('rrspMatchRate').disabled = !rrspEnabled;
  el('rrspPercentOutput').textContent = `${configuredPercent}%`;
  el('rrspMatchRateOutput').textContent = `${matchRate}%`;
  el('rrspDetails').hidden = !rrspEnabled;
  document.querySelector('.rrsp-rates').classList.toggle('is-disabled', !rrspEnabled);
  el('rrspNote').textContent = `Your contribution comes out before tax and your employer adds ${
    matchRate === 100 ? 'the same amount' : `${matchRate}% of it`
  }. The bar shows your contribution as part of gross pay; the employer match is extra.`;

  if (rrspEnabled) {
    el('rrspEmployee').textContent = cad.format(Math.round(result.employeeRrsp));
    el('rrspEmployer').textContent = cad.format(Math.round(result.employerRrsp));
    el('rrspTotal').textContent = cad.format(Math.round(result.totalRrsp));
    el('rrspTaxSaved').textContent = cad.format(Math.round(result.taxSaved));
  }

  range.value = String(rounded);
  input.value = String(rounded);
  el('salaryOutput').textContent = cad.format(rounded);
  el('breakdownTotal').textContent = `${cad.format(rounded)} gross`;

  el('netAnnualLabel').textContent = rrspOn ? 'Annual take-home pay' : 'Annual net pay';
  el('netAnnualNote').textContent = rrspOn ? 'after tax, CPP/EI and RRSP' : 'after all deductions';
  el('netMonthlyLabel').textContent = rrspOn ? 'Average monthly take-home' : 'Average monthly net';
  el('netMonthlyNote').textContent = rrspOn ? 'take-home ÷ 12' : 'annual net ÷ 12';
  el('deductionsNote').textContent = rrspOn ? 'tax + CPP/EI + RRSP' : 'tax + CPP/EI';
  el('rateNote').textContent = rrspOn ? 'share incl. RRSP contribution' : 'share of gross salary';

  el('netAnnual').textContent = cad.format(Math.round(result.net));
  el('netMonthly').textContent = cad.format(monthlyNetAt(rounded, result.net));
  el('deductions').textContent = cad.format(Math.round(result.deductions));
  el('effectiveRate').textContent = `${result.rate.toFixed(1)}%`;

  const netPct = (result.net / rounded) * 100;
  const rrspPct = (result.employeeRrsp / rounded) * 100;
  const taxPct = (result.tax / rounded) * 100;
  const payrollPct = (result.payroll / rounded) * 100;
  const pct = (value) => `${value.toFixed(1)}%`;

  el('barNet').style.width = `${netPct}%`;
  el('barRRSP').style.width = `${rrspPct}%`;
  el('barTax').style.width = `${taxPct}%`;
  el('barPayroll').style.width = `${payrollPct}%`;
  el('barNetPct').textContent = pct(netPct);
  el('barRRSPPct').textContent = pct(rrspPct);
  el('barTaxPct').textContent = pct(taxPct);
  el('barPayrollPct').textContent = pct(payrollPct);
  el('barNet').title = `${cad.format(Math.round(result.net))} take-home pay (${pct(netPct)})`;
  el('barRRSP').title = `${cad.format(Math.round(result.employeeRrsp))} RRSP contribution (${pct(rrspPct)})`;
  el('barTax').title = `${cadCents.format(result.tax)} income tax (${pct(taxPct)})`;
  el('barPayroll').title = `${cadCents.format(result.payroll)} CPP/EI (${pct(payrollPct)})`;
  el('breakdownBar').setAttribute(
    'aria-label',
    rrspOn
      ? 'Breakdown of gross salary into take-home pay, your RRSP contribution, income tax, and CPP/EI'
      : 'Breakdown of gross salary into take-home pay, income tax, and CPP/EI'
  );

  el('legendNet').textContent = cad.format(Math.round(result.net));
  el('legendRRSP').textContent = cad.format(Math.round(result.employeeRrsp));
  el('legendTax').textContent = cadCents.format(result.tax);
  el('legendNetPct').textContent = `(${pct(netPct)})`;
  el('legendRRSPPct').textContent = `(${pct(rrspPct)})`;
  el('legendTaxPct').textContent = `(${pct(taxPct)})`;
  el('legendPayrollPct').textContent = `(${pct(payrollPct)})`;
  el('rrspLegendItem').hidden = !rrspOn;
  updateBarLabels();

  if (rounded >= MAX_SALARY) {
    el('nextRaise').textContent = 'This is the top salary in the 2026 table, so there is no next step to compare.';
  } else {
    const nextGross = Math.min(rounded + 10000, MAX_SALARY);
    const extraNet = estimate(nextGross, rrspPercent).net - result.net;
    const extraGross = nextGross - rounded;
    const keptCents = Math.round((extraNet / extraGross) * 100);
    el('nextRaise').textContent = `A raise to ${cad.format(nextGross)} would add about ${cad.format(Math.round(extraNet))} of annual take-home pay — roughly ${keptCents}¢ of each extra dollar.`;
  }

  if (rounded === REFERENCE_SALARY) {
    el('baselineCompare').textContent = 'This is the $100,000 reference point used for comparisons.';
  } else {
    const grossDifference = rounded - REFERENCE_SALARY;
    const netDifference = result.net - estimate(REFERENCE_SALARY, rrspPercent).net;
    const grossWord = grossDifference >= 0 ? 'more' : 'less';
    const netWord = netDifference >= 0 ? 'more' : 'less';
    el('baselineCompare').textContent = `That is ${cad.format(Math.abs(grossDifference))} ${grossWord} gross, with about ${cad.format(Math.round(Math.abs(netDifference)))} ${netWord} annual take-home pay.`;
  }

  document.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('active', Number(chip.dataset.salary) === rounded);
  });

  document.querySelectorAll('#salaryTableBody tr').forEach((tr) => {
    tr.classList.toggle('selected', Number(tr.dataset.gross) === rounded);
  });

  renderExpenseView(configuredPercent, rrspEnabled);

  const rrspStatus = rrspOn
    ? ` ${cad.format(Math.round(result.totalRrsp))} total RRSP contribution including employer match.`
    : '';
  el('liveStatus').textContent = `${cad.format(rounded)} gross. ${cad.format(Math.round(result.net))} annual take-home pay. ${cad.format(Math.round(result.deductions))} in deductions.${rrspStatus}`;
}

function setProvince(code) {
  if (!salaryRowsByProvince[code]) return;

  province = code;
  salaryRows = salaryRowsByProvince[code];

  document.querySelectorAll('.province-button').forEach((button) => {
    const active = button.dataset.province === code;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  el('heroEyebrow').textContent = `${provinceNames[code]} · 2026 · CAD`;
  el('table-heading').textContent = `Full 2026 ${code} salary table`;
  el('bcTaxNotes').hidden = code !== 'BC';
  el('abTaxNotes').hidden = code !== 'AB';
  el('bcSources').hidden = code !== 'BC';
  el('abSources').hidden = code !== 'AB';
  document.title = `2026 ${provinceNames[code]} Salary Explorer — Gross to Net`;

  buildTable();
  render(currentSalary);
}

range.addEventListener('input', (event) => render(Number(event.target.value)));

el('rrspToggle').addEventListener('change', () => render(currentSalary));
el('rrspPercent').addEventListener('input', () => render(currentSalary));
el('rrspMatchRate').addEventListener('input', () => render(currentSalary));

input.addEventListener('change', (event) => {
  const typed = Number(event.target.value);
  if (!Number.isFinite(typed) || typed === 0) {
    render(currentSalary);
    return;
  }
  render(clampSalary(typed));
});

document.querySelectorAll('.province-button').forEach((button) => {
  button.addEventListener('click', () => setProvince(button.dataset.province));
});

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => render(Number(chip.dataset.salary)));
});

el('monthlyExpenses').addEventListener('input', () => render(currentSalary));

document.querySelectorAll('.expense-use').forEach((button) => {
  button.addEventListener('click', () => {
    const salary = Number(button.dataset.salary);
    if (!salary) return;
    render(salary);
    document.querySelector('.explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    range.focus({ preventScroll: true });
  });
});

el('salaryTableBody').addEventListener('click', (event) => {
  const button = event.target.closest('.row-link');
  if (!button) return;
  render(Number(button.dataset.salary));
  document.querySelector('.explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
  range.focus({ preventScroll: true });
});

setProvince(province);
