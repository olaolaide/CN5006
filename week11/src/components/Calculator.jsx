import { useState } from "react";
import Display from "./Display";
import Button from "./Button";

const Calculator = () => {
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState("");
  const [operator, setOperator] = useState(null);
  const [overwrite, setOverwrite] = useState(false);

  const handleDigit = (digit) => {
    if (currentValue === "Error") {
      setCurrentValue(digit);
      setOverwrite(false);
      return;
    }

    if (overwrite) {
      setCurrentValue(digit);
      setOverwrite(false);
      return;
    }

    if (currentValue === "0" && digit === "0") return;
    if (currentValue === "0" && digit !== ".") {
      setCurrentValue(digit);
    } else {
      setCurrentValue(`${currentValue}${digit}`);
    }
  };

  const handleDecimal = () => {
    if (overwrite || currentValue === "Error") {
      setCurrentValue("0.");
      setOverwrite(false);
      return;
    }
    if (!currentValue.includes(".")) {
      setCurrentValue(`${currentValue}.`);
    }
  };

  const calculate = (first, second, op) => {
    const num1 = parseFloat(first);
    const num2 = parseFloat(second);

    if (isNaN(num1) || isNaN(num2)) return "";

    switch (op) {
      case "+":
        return String(num1 + num2);
      case "-":
        return String(num1 - num2);
      case "*":
        return String(num1 * num2);
      case "/":
        if (num2 === 0) return "Error";
        return String(num1 / num2);
      default:
        return second;
    }
  };

  const handleOperator = (selectedOp) => {
    if (currentValue === "Error") return;

    if (previousValue && operator && !overwrite) {
      const result = calculate(previousValue, currentValue, operator);
      setPreviousValue(result === "Error" ? "" : result);
      setCurrentValue(result);
      setOperator(result === "Error" ? null : selectedOp);
      setOverwrite(true);
      return;
    }

    setPreviousValue(currentValue);
    setOperator(selectedOp);
    setOverwrite(true);
  };

  const handleEquals = () => {
    if (!operator || !previousValue || overwrite) return;

    const result = calculate(previousValue, currentValue, operator);
    setCurrentValue(result);
    setPreviousValue("");
    setOperator(null);
    setOverwrite(true);
  };

  const handleClear = () => {
    setCurrentValue("0");
    setPreviousValue("");
    setOperator(null);
    setOverwrite(false);
  };

  return (
    <div className="calculator-container">
      <Display
        previousValue={previousValue}
        operator={operator}
        currentValue={currentValue}
      />

      <div className="calculator-keypad">
        <Button
          label="C"
          onClick={handleClear}
          className="span-three clear-btn"
        />
        <Button label="/" onClick={handleOperator} className="operator-btn" />

        <Button label="7" onClick={handleDigit} />
        <Button label="8" onClick={handleDigit} />
        <Button label="9" onClick={handleDigit} />
        <Button label="*" onClick={handleOperator} className="operator-btn" />

        <Button label="4" onClick={handleDigit} />
        <Button label="5" onClick={handleDigit} />
        <Button label="6" onClick={handleDigit} />
        <Button label="-" onClick={handleOperator} className="operator-btn" />

        <Button label="1" onClick={handleDigit} />
        <Button label="2" onClick={handleDigit} />
        <Button label="3" onClick={handleDigit} />
        <Button label="+" onClick={handleOperator} className="operator-btn" />

        <Button label="0" onClick={handleDigit} className="span-two" />
        <Button label="." onClick={handleDecimal} />
        <Button label="=" onClick={handleEquals} className="equals-btn" />
      </div>
    </div>
  );
};

export default Calculator;
