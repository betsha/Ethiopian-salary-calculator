function calculateSalary() {
  const gross = parseFloat(document.getElementById("gross").value);
  let tax = 0;

  if (gross <= 2000) {
    tax = 0;
  } else if (gross <= 4000) {
    tax = gross * 0.15 - 300;
  } else if (gross <= 7000) {
    tax = gross * 0.20 - 500;
  } else if (gross <= 10000) {
    tax = gross * 0.25 - 850;
  } else if (gross <= 14000) {
    tax = gross * 0.30 - 1350;
  } else {
    tax = gross * 0.35 - 2050;
  }

  const pension = gross * 0.07;
  const net = gross - tax - pension;

  document.getElementById("tax").textContent = tax.toFixed(2) + " ETB";
  document.getElementById("pension").textContent = pension.toFixed(2) + " ETB";
  document.getElementById("net").textContent = net.toFixed(2) + " ETB";
}