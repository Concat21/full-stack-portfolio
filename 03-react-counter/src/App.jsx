import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([0]);

  function updateCount(amount) {
    setCount(current => {
      const next = current + amount;
      setHistory(items => [...items.slice(-7), next]);
      return next;
    });
  }
  function reset() {
    setCount(0);
    setHistory([0]);
  }

  return <main className="page">
    <section className="counter-card">
      <p className="eyebrow">React fundamentals</p>
      <h1>Counter app</h1>
      <p className="intro">A small demonstration of state, events and controlled inputs.</p>
      <div className={`count ${count < 0 ? "negative" : count > 0 ? "positive" : ""}`} aria-live="polite">{count}</div>
      <label className="step-label">Step size
        <input type="number" min="1" max="100" value={step} onChange={e => setStep(Math.max(1, Number(e.target.value) || 1))}/>
      </label>
      <div className="actions">
        <button onClick={() => updateCount(-step)} aria-label="Decrease count">− Decrease</button>
        <button onClick={() => updateCount(step)} aria-label="Increase count">+ Increase</button>
      </div>
      <button className="reset" onClick={reset}>Reset counter</button>
      <div className="history"><h2>Recent values</h2><ol>{history.slice().reverse().map((value, index) => <li key={`${index}-${value}`}>{value}</li>)}</ol></div>
    </section>
  </main>;
}