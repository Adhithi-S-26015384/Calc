let expr = '';
let done = false;

function show() {
  document.getElementById('display').textContent = expr || '0';
}

function reset() {
  if (done || expr.startsWith('Cannot')) expr = '';
  done = false;
  document.getElementById('history').textContent = '';
}

function digit(d) {
  reset();
  const current = expr.split(/[-+×÷%]/).pop();
  if (d === '.') {
    if (current.includes('.')) return;
    if (current === '') d = '0.';
  }
  expr += d;
  show();
}

function operator(op) {
  if (expr.startsWith('Cannot')) expr = '';
  done = false;
  if (expr === '-' || (expr === '' && op !== '-')) return;
  if (/[-+×÷%]$/.test(expr)) expr = expr.slice(0, -1);
  expr += op;
  show();
}

function clearAll() {
  expr = '';
  reset();
  show();
}

function del() {
  if (done || expr.startsWith('Cannot')) return clearAll();
  expr = expr.slice(0, -1);
  show();
}

function calculate() {
  if (done || expr === '' || /[-+×÷%]$/.test(expr)) return;
  const t = expr.match(/(\d+\.?\d*|\.\d+)(e[+-]?\d+)?|[-+×÷%]/g);
  let i = 0, sign = 1;
  if (t[0] === '-') { sign = -1; i = 1; }
  const nums = [sign * Number(t[i])];
  const ops = [];

  // First pass: × ÷ %
  for (i++; i < t.length; i += 2) {
    const op = t[i], n = Number(t[i + 1]);
    if ((op === '÷' || op === '%') && n === 0) return finish('Cannot divide by zero');
    if (op === '×') nums[nums.length - 1] *= n;
    else if (op === '÷') nums[nums.length - 1] /= n;
    else if (op === '%') nums[nums.length - 1] %= n;
    else { ops.push(op); nums.push(n); }
  }

  // Second pass: + −
  let result = nums[0];
  ops.forEach((op, k) => {
    result = op === '+' ? result + nums[k + 1] : result - nums[k + 1];
  });
  finish(String(parseFloat(result.toPrecision(12))));
}

function finish(answer) {
  document.getElementById('history').textContent = expr + ' =';
  expr = answer;
  done = !answer.startsWith('Cannot');
  show();
}
