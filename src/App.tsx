import { useState } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';

type ButtonVariant = 'default' | 'operation' | 'equals' | 'clear';

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  default: 'bg-white hover:bg-gray-50 text-gray-800 shadow-md',
  operation: 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg',
  equals: 'bg-green-500 hover:bg-green-600 text-white shadow-lg',
  clear: 'bg-red-500 hover:bg-red-600 text-white shadow-lg',
};

function CalcButton({ children, onClick, className = '', variant = 'default' }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`text-xl font-semibold rounded-xl transition-all duration-200 active:scale-95 shadow-sm ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const calculate = (prev: number, current: number, op: string): number => {
    switch (op) {
      case '+': return prev + current;
      case '-': return prev - current;
      case '×': return prev * current;
      case '÷': return current !== 0 ? prev / current : 0;
      case '%': return prev % current;
      default: return current;
    }
  };

  const handleOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(display);
    } else if (operation) {
      const result = calculate(parseFloat(previousValue), inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(String(result));
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const handleEquals = () => {
    if (!operation || previousValue === null) return;
    const result = calculate(parseFloat(previousValue), parseFloat(display), operation);
    setDisplay(String(result));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <CalcIcon className="w-8 h-8 text-blue-500" />
            <h1 className="text-2xl font-bold text-gray-800">Calculator</h1>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 mb-6 shadow-inner">
            <div className="text-right">
              {operation && previousValue && (
                <div className="text-gray-400 text-sm mb-1">
                  {previousValue} {operation}
                </div>
              )}
              <div className="text-4xl font-bold text-white break-all">
                {display}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <CalcButton onClick={handleClear} variant="clear" className="col-span-2 py-4">
              AC
            </CalcButton>
            <CalcButton onClick={handleBackspace} variant="operation" className="py-4">
              ←
            </CalcButton>
            <CalcButton onClick={() => handleOperation('÷')} variant="operation" className="py-4">
              ÷
            </CalcButton>

            <CalcButton onClick={() => handleNumber('7')} className="py-4">7</CalcButton>
            <CalcButton onClick={() => handleNumber('8')} className="py-4">8</CalcButton>
            <CalcButton onClick={() => handleNumber('9')} className="py-4">9</CalcButton>
            <CalcButton onClick={() => handleOperation('×')} variant="operation" className="py-4">
              ×
            </CalcButton>

            <CalcButton onClick={() => handleNumber('4')} className="py-4">4</CalcButton>
            <CalcButton onClick={() => handleNumber('5')} className="py-4">5</CalcButton>
            <CalcButton onClick={() => handleNumber('6')} className="py-4">6</CalcButton>
            <CalcButton onClick={() => handleOperation('-')} variant="operation" className="py-4">
              −
            </CalcButton>

            <CalcButton onClick={() => handleNumber('1')} className="py-4">1</CalcButton>
            <CalcButton onClick={() => handleNumber('2')} className="py-4">2</CalcButton>
            <CalcButton onClick={() => handleNumber('3')} className="py-4">3</CalcButton>
            <CalcButton onClick={() => handleOperation('+')} variant="operation" className="py-4">
              +
            </CalcButton>

            <CalcButton onClick={() => handleNumber('0')} className="col-span-2 py-4">
              0
            </CalcButton>
            <CalcButton onClick={handleDecimal} className="py-4">.</CalcButton>
            <CalcButton onClick={handleEquals} variant="equals" className="py-4">
              =
            </CalcButton>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
