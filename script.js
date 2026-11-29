// 2026 figures transcribed from BC_2026_Gross_to_Net_Salary_100K_to_220K.pdf
// ($100K-$220K) and from additional supplied data ($230K-$350K).
const salaryRows = [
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
  { gross: 350000, net: 210700 }
];

// Maxed-out 2026 CPP + CPP2 + EI from the source notes.
const MAX_PAYROLL_DEDUCTIONS = 5769.52;
const MIN_SALARY = salaryRows[0].gross;
const MAX_SALARY = salaryRows[salaryRows.length - 1].gross;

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

function estimate(grossSalary) {
  const gross = clampSalary(grossSalary);
  let lower = salaryRows[0];
  let upper = salaryRows[1];

  for (let i = 0; i < salaryRows.length - 1; i += 1) {
    if (gross >= salaryRows[i].gross && gross <= salaryRows[i + 1].gross) {
      lower = salaryRows[i];
      upper = salaryRows[i + 1];
      break;
    }
  }

  const fraction = upper.gross === lower.gross
    ? 0
    : (gross - lower.gross) / (upper.gross - lower.gross);
  const net = lower.net + fraction * (upper.net - lower.net);
  const deductions = gross - net;

  return {
    gross,
    net,
    deductions,
    tax: deductions - MAX_PAYROLL_DEDUCTIONS,
    payroll: MAX_PAYROLL_DEDUCTIONS,
    rate: (deductions / gross) * 100
  };
}

function buildTable() {
  const body = el('salaryTableBody');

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
      cad.format(Math.round(details.net / 12)),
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

function render(grossSalary) {
  currentSalary = clampSalary(grossSalary);
  const rounded = Math.round(currentSalary / 1000) * 1000;
  const result = estimate(rounded);

  range.value = String(rounded);
  input.value = String(rounded);
  el('salaryOutput').textContent = cad.format(rounded);
  el('breakdownTotal').textContent = `${cad.format(rounded)} gross`;

  el('netAnnual').textContent = cad.format(Math.round(result.net));
  el('netMonthly').textContent = cad.format(Math.round(result.net / 12));
  el('deductions').textContent = cad.format(Math.round(result.deductions));
  el('effectiveRate').textContent = `${result.rate.toFixed(1)}%`;

  el('barNet').style.width = `${(result.net / rounded) * 100}%`;
  el('barTax').style.width = `${(result.tax / rounded) * 100}%`;
  el('barPayroll').style.width = `${(result.payroll / rounded) * 100}%`;
  el('legendNet').textContent = cad.format(Math.round(result.net));
  el('legendTax').textContent = cadCents.format(result.tax);

  if (rounded >= MAX_SALARY) {
    el('nextRaise').textContent = 'This is the top salary in the 2026 table, so there is no next step to compare.';
  } else {
    const nextGross = Math.min(rounded + 10000, MAX_SALARY);
    const extraNet = estimate(nextGross).net - result.net;
    const extraGross = nextGross - rounded;
    const keptCents = Math.round((extraNet / extraGross) * 100);
    el('nextRaise').textContent = `A raise to ${cad.format(nextGross)} would add about ${cad.format(Math.round(extraNet))} of annual take-home pay — roughly ${keptCents}¢ of each extra dollar.`;
  }

  if (rounded === MIN_SALARY) {
    el('baselineCompare').textContent = 'This is the starting point used for comparisons in this table.';
  } else {
    const extraNet = result.net - estimate(MIN_SALARY).net;
    el('baselineCompare').textContent = `That is ${cad.format(rounded - MIN_SALARY)} more gross, adding about ${cad.format(Math.round(extraNet))} to annual take-home pay.`;
  }

  document.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('active', Number(chip.dataset.salary) === rounded);
  });

  document.querySelectorAll('#salaryTableBody tr').forEach((tr) => {
    tr.classList.toggle('selected', Number(tr.dataset.gross) === rounded);
  });

  el('liveStatus').textContent = `${cad.format(rounded)} gross. ${cad.format(Math.round(result.net))} annual net pay. ${cad.format(Math.round(result.deductions))} in deductions.`;
}

range.addEventListener('input', (event) => render(Number(event.target.value)));

input.addEventListener('change', (event) => {
  const typed = Number(event.target.value);
  if (!Number.isFinite(typed) || typed === 0) {
    render(currentSalary);
    return;
  }
  render(clampSalary(typed));
});

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => render(Number(chip.dataset.salary)));
});

el('salaryTableBody').addEventListener('click', (event) => {
  const button = event.target.closest('.row-link');
  if (!button) return;
  render(Number(button.dataset.salary));
  document.querySelector('.explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
  range.focus({ preventScroll: true });
});

buildTable();
render(currentSalary);
