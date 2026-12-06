const Display = ({ previousValue, operator, currentValue }) => {
  return (
    <div className="calculator-display">
      <div className="previous-operand">
        {previousValue} {operator}
      </div>
      <div className="current-operand">{currentValue || "0"}</div>
    </div>
  );
};

export default Display;
