import { useState } from 'react';
import { CalculatorWrap, CalculatorDisplay, CalculatorKeypad, Keys, Operators } from '../../styles/Calculator/Calculator';

type Operator = '+' | '-' | 'x' | '/';

interface CalculatorState {
  currentValue: string;    // 현재 화면에 표시되는 숫자
  previousValue: string;   // 이전 화면에 표시되는 숫자
  operator: string | null; // 연산자
  isNewValue: boolean;     // 새로운 값인지 여부 (true: 새로운 값, false: 이전 값에 추가)
}

// 계산
const compute = (prev: string, current: string, op: Operator) => {
  const a = parseFloat(prev);
  const b = parseFloat(current);

  if (Number.isNaN(a) || Number.isNaN(b)) return current;

  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case 'x':
      return a * b;
    case '/':
      return a / b;
    default:
      return current;
  }
};

const Calculator = () => {
  const [state, setState] = useState<CalculatorState>({
    currentValue: '0',     // 현재 화면에 표시되는 숫자
    previousValue: '',     // 이전 화면에 표시되는 숫자
    operator: null,        // 연산자
    isNewValue: true,      // 새로운 값인지 여부 (true: 새로운 값, false: 이전 값에 추가)
  });

  // 숫자 버튼 클릭 시 호출
  const handleNumberClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    console.log(event.currentTarget.textContent);

    const value = event.currentTarget.textContent ?? '0';

    setState((prev: CalculatorState) => {
      // 새로운 값인 경우
      if (prev.isNewValue) {
        return {
          ...prev,
          currentValue: value,
          isNewValue: false,
        };
      }
      
      // 0에서 시작하는 경우
      if (prev.currentValue === '0') {
        return {
          ...prev,
          currentValue: value,
        };
      }

      return {
        ...prev,
        currentValue: prev.currentValue + value,
      };
    });
  };

  // 연산자 버튼 클릭 시 호출
  const handleOperatorClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    console.log(event.currentTarget.textContent);

    const opText = event.currentTarget.textContent;
    if (!opText) return;

    if (opText !== '+' && opText !== '-' && opText !== 'x' && opText !== '/') return;
    const op: Operator = opText;

    setState((prev: CalculatorState) => {
      // 연산자만 바뀌는 경우
      if (prev.operator && prev.isNewValue) {
        return {
          ...prev,
          operator: op,
        };
      }

      // 이전값이 없으면 현재값을 이전값으로 설정
      if (!prev.previousValue) {
        return {
          ...prev,
          previousValue: prev.currentValue,
          operator: op,
          isNewValue: true,
        };
      }

      // 이전값이 있으면 계산 후 결과를 현재값으로 설정
      if (prev.operator) {
        const result = compute(prev.previousValue, prev.currentValue, prev.operator as Operator);
        return {
          ...prev,
          currentValue: result,
          previousValue: result,
          operator: op,
          isNewValue: true,
        };
      }

      // 이전값 + 연산자 존재하면 계산 후 결과를 현재값으로 설정
      if (prev.operator) {
        const result = compute(prev.previousValue, prev.currentValue, prev.operator as Operator);
        return {
          ...prev,
          currentValue: result,
          previousValue: result,
          operator: op,
          isNewValue: true,
        };
      }
      
    });
  };

  // Clear 버튼 클릭 시 호출
  const handleClearClick = () => {
    console.log('Clear');
    setState({
      currentValue: '0',
      previousValue: '',
      operator: null,
      isNewValue: true,
    });
  };

  // 소수점 버튼 클릭 시 호출
  const handleDotClick = () => {
    console.log('.');
  };

  // Equal 버튼 클릭 시 호출
  const handleEqualClick = () => {
    console.log('=');

    setState((prev: CalculatorState) => {
      if (!prev.previousValue || !prev.operator) return prev;

      const result = compute(prev.previousValue, prev.currentValue, prev.operator as Operator);

      return {
        ...prev,
        currentValue: result,
        previousValue: '',
        operator: null,
        isNewValue: true,
      };
    });
  };

  // 디스플레이에 보이게 하기 (연산자 포함)
  const displayValue = (() => {
    if (!state.operator) return state.currentValue;

    if (state.isNewValue) return `${state.previousValue}${state.operator}`;

    return `${state.previousValue}${state.operator}${state.currentValue}`;
  })();


  return (
    <>
      <CalculatorWrap>
        <CalculatorDisplay>
          <div>
            {/* {state.currentValue} */}
            {displayValue}
          </div>
        </CalculatorDisplay>

        <CalculatorKeypad>
          <Keys>
            <div className="function">
              <button className="clear" onClick={handleClearClick}>Clear</button>
            </div>
            <div className="number">
              <button className="seven" onClick={handleNumberClick}>7</button>
              <button className="eight" onClick={handleNumberClick}>8</button>
              <button className="nine" onClick={handleNumberClick}>9</button>
              <button className="four" onClick={handleNumberClick}>4</button>
              <button className="five" onClick={handleNumberClick}>5</button>
              <button className="six" onClick={handleNumberClick}>6</button>
              <button className="one" onClick={handleNumberClick}>1</button>
              <button className="two" onClick={handleNumberClick}>2</button>
              <button className="three" onClick={handleNumberClick}>3</button>
              <button className="zero" onClick={handleNumberClick}>0</button>
              <button className="dot" onClick={handleDotClick}>.</button>
            </div>
          </Keys>

          <Operators>
            <button className="divide" onClick={handleOperatorClick}>/</button>
            <button className="multiply" onClick={handleOperatorClick}>x</button>
            <button className="subtract" onClick={handleOperatorClick}>-</button>
            <button className="add" onClick={handleOperatorClick}>+</button>
            <button className="equal" onClick={handleEqualClick}>=</button>
          </Operators>
        </CalculatorKeypad>
      </CalculatorWrap>
    </>
  )
}

export default Calculator

