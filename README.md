# Ex04 Simple Calculator - React Project
## Date: 07-12-2026
## Name : Anand K
## Reg No : 212224040022

## AIM
To develop a Simple Calculator using React.js with a clean, minimalistic, and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App using Vite (`npm create vite@latest ex04-simple-calculator -- --template react`).

### STEP 2
Open a terminal and run:
```bash
cd ex04-simple-calculator
npm install
npm run dev
```

### STEP 3
Inside the `src/` folder, create `Calculator.jsx` and define the calculator state and arithmetic evaluation logic.

### STEP 4
Plan the UI: Display screen, number buttons (`0`–`9`, `.`), operators (`+`, `-`, `*`, `/`), clear (`C`), backspace (`⌫`), and equal (`=`).

### STEP 5
Create `Calculator.css` in `src/` with a simple, minimalistic, muted color palette.

### STEP 6
Open `src/App.jsx` and render `Calculator` along with the footer (`Anand K 212224040022`).

### STEP 7
Start the development server:
```bash
npm run dev
```

### STEP 8
Open the local URL in the browser and test the calculator by entering numbers and operations.

## PROGRAM

### `src/App.jsx`
```jsx
import Calculator from './Calculator';

export default function App() {
  return (
    <div className="app-shell">
      <div>
        <header className="app-header">
          <p className="app-eyebrow">Ex.04 · React</p>
          <h1 className="app-title">Simple Calculator</h1>
        </header>

        <main>
          <Calculator />
        </main>
      </div>

      <footer className="app-footer">Anand K 212224040022</footer>
    </div>
  );
}
```

### `src/Calculator.jsx`
```jsx
import { useState } from 'react';
import './Calculator.css';

const OPERATORS = ['+', '-', '*', '/'];

/**
 * Evaluates a simple arithmetic expression (+, -, *, /) without using eval.
 */
function evaluateExpression(expr) {
  const tokens = expr.match(/(\d+\.?\d*|\.\d+|[+\-*/])/g);
  if (!tokens || tokens.length === 0) return '0';

  const numbers = [];
  const ops = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (OPERATORS.includes(token)) {
      if (token === '-' && (i === 0 || OPERATORS.includes(tokens[i - 1]))) {
        const next = tokens[i + 1];
        if (next && !OPERATORS.includes(next)) {
          numbers.push(-parseFloat(next));
          i += 1;
          continue;
        }
      }
      ops.push(token);
    } else {
      numbers.push(parseFloat(token));
    }
  }

  if (numbers.length === 0 || numbers.some(Number.isNaN)) return 'Error';

  // Handle * and / first
  const reducedNums = [numbers[0]];
  const reducedOps = [];

  for (let i = 0; i < ops.length; i += 1) {
    const op = ops[i];
    const nextNum = numbers[i + 1];
    if (nextNum === undefined) break;

    if (op === '*' || op === '/') {
      const prevNum = reducedNums.pop();
      if (op === '/' && nextNum === 0) return 'Error';
      reducedNums.push(op === '*' ? prevNum * nextNum : prevNum / nextNum);
    } else {
      reducedOps.push(op);
      reducedNums.push(nextNum);
    }
  }

  // Handle + and -
  let result = reducedNums[0];
  for (let i = 0; i < reducedOps.length; i += 1) {
    const op = reducedOps[i];
    const nextNum = reducedNums[i + 1];
    if (nextNum === undefined) break;
    result = op === '+' ? result + nextNum : result - nextNum;
  }

  if (!Number.isFinite(result)) return 'Error';
  return String(Number(result.toFixed(8)));
}

export default function Calculator() {
  const [input, setInput] = useState('0');
  const [history, setHistory] = useState('');

  const handleDigit = (digit) => {
    setInput((prev) => {
      if (prev === 'Error') return digit;
      if (prev === '0' && digit !== '.') return digit;
      if (digit === '.') {
        const parts = prev.split(/[+\-*/]/);
        if (parts[parts.length - 1].includes('.')) return prev;
      }
      return prev + digit;
    });
  };

  const handleOperator = (op) => {
    setInput((prev) => {
      if (prev === 'Error') return '0';
      const lastChar = prev.slice(-1);
      if (OPERATORS.includes(lastChar)) {
        return prev.slice(0, -1) + op;
      }
      return prev + op;
    });
  };

  const handleClear = () => {
    setInput('0');
    setHistory('');
  };

  const handleBackspace = () => {
    setInput((prev) => {
      if (prev === 'Error' || prev.length <= 1) return '0';
      return prev.slice(0, -1);
    });
  };

  const handleEquals = () => {
    const trimmed = OPERATORS.includes(input.slice(-1)) ? input.slice(0, -1) : input;
    const result = evaluateExpression(trimmed);
    setHistory(`${trimmed} =`);
    setInput(result);
  };

  return (
    <section className="calculator" aria-label="Simple Calculator">
      <div className="calc-display">
        <div className="calc-expression">{history || '\u00A0'}</div>
        <div className="calc-value" data-testid="display">
          {input}
        </div>
      </div>

      <div className="calc-grid">
        <button type="button" className="calc-btn calc-btn--muted" onClick={handleClear}>
          C
        </button>
        <button type="button" className="calc-btn calc-btn--muted" onClick={handleBackspace} aria-label="Backspace">
          ⌫
        </button>
        <button type="button" className="calc-btn calc-btn--operator" onClick={() => handleOperator('/')}>
          ÷
        </button>
        <button type="button" className="calc-btn calc-btn--operator" onClick={() => handleOperator('*')}>
          ×
        </button>

        {['7', '8', '9'].map((d) => (
          <button key={d} type="button" className="calc-btn" onClick={() => handleDigit(d)}>
            {d}
          </button>
        ))}
        <button type="button" className="calc-btn calc-btn--operator" onClick={() => handleOperator('-')}>
          −
        </button>

        {['4', '5', '6'].map((d) => (
          <button key={d} type="button" className="calc-btn" onClick={() => handleDigit(d)}>
            {d}
          </button>
        ))}
        <button type="button" className="calc-btn calc-btn--operator" onClick={() => handleOperator('+')}>
          +
        </button>

        {['1', '2', '3'].map((d) => (
          <button key={d} type="button" className="calc-btn" onClick={() => handleDigit(d)}>
            {d}
          </button>
        ))}
        <button type="button" className="calc-btn calc-btn--equals" onClick={handleEquals}>
          =
        </button>

        <button type="button" className="calc-btn calc-btn--zero" onClick={() => handleDigit('0')}>
          0
        </button>
        <button type="button" className="calc-btn" onClick={() => handleDigit('.')}>
          .
        </button>
      </div>
    </section>
  );
}
```

### `src/Calculator.css`
```css
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 1rem 1.5rem;
}

.app-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.app-eyebrow {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6b706b;
  margin-bottom: 0.25rem;
}

.app-title {
  font-size: 1.35rem;
  font-weight: 500;
  color: #2c2e2c;
}

.calculator {
  width: 100%;
  max-width: 320px;
  background-color: #faf9f6;
  border: 1px solid #e2e0d8;
  border-radius: 16px;
  padding: 1.25rem;
  box-shadow: 0 8px 24px rgba(44, 46, 44, 0.04);
}

.calc-display {
  background-color: #f0eee6;
  border: 1px solid #e2e0d8;
  border-radius: 10px;
  padding: 0.9rem 1rem;
  margin-bottom: 1rem;
  text-align: right;
  min-height: 78px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
}

.calc-expression {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.85rem;
  color: #6b706b;
  min-height: 1.15rem;
  word-break: break-all;
}

.calc-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.85rem;
  font-weight: 500;
  color: #2c2e2c;
  margin-top: 0.2rem;
  word-break: break-all;
}

.calc-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.55rem;
}

.calc-btn {
  appearance: none;
  border: 1px solid #e2e0d8;
  background-color: #ffffff;
  color: #2c2e2c;
  font-size: 1.05rem;
  font-weight: 500;
  height: 52px;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.08s ease;
}

.calc-btn:hover {
  background-color: #f0eee6;
}

.calc-btn:active {
  transform: scale(0.97);
}

.calc-btn--muted {
  background-color: #ebe9e1;
  color: #4a4d4a;
}

.calc-btn--muted:hover {
  background-color: #e0ddd3;
}

.calc-btn--operator {
  background-color: #e6eae7;
  color: #3f4f49;
}

.calc-btn--operator:hover {
  background-color: #d8dfda;
}

.calc-btn--equals {
  background-color: #5c6f68;
  border-color: #5c6f68;
  color: #ffffff;
  grid-row: span 2;
  height: auto;
}

.calc-btn--equals:hover {
  background-color: #4a5a54;
}

.calc-btn--zero {
  grid-column: span 2;
}

.app-footer {
  margin-top: 2rem;
  font-size: 0.85rem;
  color: #6b706b;
  letter-spacing: 0.02em;
  text-align: center;
}
```

## OUTPUT
![alt text](image.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
