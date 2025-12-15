import useToggle from "../hooks/useToggle";

export default function ToggleDemo() {
  const [on, toggle] = useToggle(false);

  return (
    <div className="card">
      <h2>Toggle Hook</h2>
      <p>Status: {on ? "ON" : "OFF"}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}
