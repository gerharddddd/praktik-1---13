import useApi from "../hooks/useApi";

export default function ApiDemo() {
  const data = useApi("https://jsonplaceholder.typicode.com/todos/1");

  return (
    <div className="card">
      <h2>API Hook</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
