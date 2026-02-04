import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const appendValue = (val) => setDisplay(display + val);
  const clearDisplay = () => setDisplay("");
  const deleteLast = () => setDisplay(display.slice(0, -1));

  const calculate = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay("Error");
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;
      if (/[0-9]/.test(key)) {
        appendValue(key);
      } else if (['+', '-', '*', '/', '.'].includes(key)) {
        appendValue(key);
      } else if (key === 'Enter') {
        calculate();
      } else if (key === 'Backspace') {
        deleteLast();
      } else if (key === 'Escape') {
        clearDisplay();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [display]);

  return (
    <div className="calculator">
      <input type="text" value={display} disabled />

      <div className="buttons">
        <button className="clear" onClick={clearDisplay}>Clear</button>
        <button className="delete" onClick={deleteLast}>DEL</button>
        <button className="operator" onClick={() => appendValue("/")}>÷</button>

        <button onClick={() => appendValue("7")}>7</button>
        <button onClick={() => appendValue("8")}>8</button>
        <button onClick={() => appendValue("9")}>9</button>
        <button className="operator" onClick={() => appendValue("*")}>×</button>

        <button onClick={() => appendValue("4")}>4</button>
        <button onClick={() => appendValue("5")}>5</button>
        <button onClick={() => appendValue("6")}>6</button>
        <button className="operator" onClick={() => appendValue("-")}>−</button>

        <button onClick={() => appendValue("1")}>1</button>
        <button onClick={() => appendValue("2")}>2</button>
        <button onClick={() => appendValue("3")}>3</button>
        <button className="operator" onClick={() => appendValue("+")}>+</button>

        <button onClick={() => appendValue(".")}>.</button>
        <button onClick={() => appendValue("0")}>0</button>
        <button className="equal" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;
