# Ex.06 Design of a Standard Calculator
## Date: 22/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Calculator</title>
      <link rel="stylesheet" href="style.css">
    </head>
    <body>
      <main class="calc">
        <h1>Calculator</h1>
        <div class="screen">
          <div id="history"></div>
          <div id="display">0</div>
        </div>
        <div class="keys">
          <button class="clear" onclick="clearAll()">C</button>
          <button class="clear" onclick="del()">DEL</button>
          <button class="op" onclick="operator('%')">%</button>
          <button class="op" onclick="operator('÷')">÷</button>
          <button onclick="digit('7')">7</button>
          <button onclick="digit('8')">8</button>
          <button onclick="digit('9')">9</button>
          <button class="op" onclick="operator('×')">×</button>
          <button onclick="digit('4')">4</button>
          <button onclick="digit('5')">5</button>
          <button onclick="digit('6')">6</button>
          <button class="op" onclick="operator('-')">−</button>
          <button onclick="digit('1')">1</button>
          <button onclick="digit('2')">2</button>
          <button onclick="digit('3')">3</button>
          <button class="op" onclick="operator('+')">+</button>
          <button onclick="digit('0')">0</button>
          <button onclick="digit('.')">.</button>
          <button class="equals" onclick="calculate()">=</button>
        </div>
        <p>Designed by Adhithi S</p>
      </main>
      <script src="script.js"></script>
    </body>
    </html>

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
## OUTPUT:
<img width="297" height="471" alt="Screenshot 2026-12-22 095308" src="https://github.com/user-attachments/assets/e247141e-26b4-45a0-b0e2-bf68b3468bf3" />


<img width="292" height="500" alt="Screenshot 2026-12-22 095325" src="https://github.com/user-attachments/assets/94eedc9c-996a-4cb3-949f-e316180588aa" />

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
