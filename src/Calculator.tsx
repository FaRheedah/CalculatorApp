import { useState, useEffect, useRef, type JSX } from 'react';
import './app.css';

type Btn = {
  label: string;
  value?: string;
  span?: number;
  accent?: boolean;
  action?: 'input' | 'clear' | 'delete' | 'equals' | 'percent' | 'negate';
};

function Calculator(): JSX.Element {
  const [expr, setExpr] = useState<string>('');
  const [display, setDisplay] = useState<string>('0');
  const [error, setError] = useState<string | null>(null);
  const displayRef = useRef<HTMLDivElement | null>(null);

  const buttons: Btn[] = [
    { label: 'C', action: 'clear', accent: true },
    { label: '÷', value: '/', accent: true },
    { label: 'x', value: '*', accent: true },
    { label: '-', value: '-', accent: true },
    { label: '+', value: '+', accent: true },

    { label: '1' },
    { label: '2' },
    { label: '3' },
    { label: '4' },
    { label: '5' },
    { label: '6' },
    { label: '7' },
    { label: '8' },
    { label: '9' },
    { label: '0'},
    { label: '=', action: 'equals', accent: true },
    { label: '.' },
  ];

  useEffect(() => {
    if (expr === '') setDisplay('0');
  }, [expr]);

  const isSafeExpression = (s: string): boolean => {
    return /^[0-9+\-*/().\s]*$/.test(s);
  };

  const handleInput = (value: string) => {
    if (!isSafeExpression(value)) {
      setError('Invalid input');
      return;
    }
    setError(null);
    setExpr((prev) => prev + value);
    setDisplay((prev) => (prev === '0' ? value : prev + value));
  };

  const handleClear = () => {
    setExpr('');
    setDisplay('0');
    setError(null);
  };

  const handleDelete = () => {
    setExpr((prev) => prev.slice(0, -1));
    setDisplay((prev) => prev.slice(0, -1) || '0');
    setError(null);
  };

  const handleEquals = () => {
    if (!isSafeExpression(expr)) {
      setError('Invalid expression');
      return;
    }
    try {
      const result = new Function(`return ${expr}`)();
      if (isNaN(result) || !isFinite(result)) {
        setError('Invalid result');
        return;
      }
      setDisplay(result.toString());
      setExpr(result.toString());
      setError(null);
    } catch {
      setError('Calculation error');
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator-body">
        <div
          ref={displayRef}
          className="calculator-display"
          role="status"
          aria-live="polite"
        >
          {error || display}
        </div>

        <div className="calculator-buttons">
          {buttons.map((b, i) => {
            const classes = `calc-btn ${b.span && b.span > 1 ? 'span-2' : ''} ${
              b.accent ? 'accent' : 'neutral'
            }`;

            const handleClick = () => {
              if (b.action === 'clear') return handleClear();
              if (b.action === 'delete') return handleDelete();
              if (b.action === 'equals') return handleEquals();
              const val = b.value ?? b.label;
              handleInput(val);
            };

            return (
              <button
                key={i}
                onClick={handleClick}
                className={classes}
                aria-label={`Calculator button ${b.label}`}
              >
                <span>{b.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="calculator-footer">Made with ❤️ FaRheedah</div>
    </div>
  );
}

export default Calculator;
