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
