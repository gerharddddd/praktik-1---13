import useCounter from "../hooks/useCounter";

export default function CounterDemo() {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div className="card">
      <h2>Counter Hook</h2>
      <p style={{ fontSize: "40px" }}>{count}</p>
      <button onClick={increment}> + </button>
      <button onClick={decrement}> - </button>
      <button onClick={reset}> Reset </button>
    </div>
  );
}
