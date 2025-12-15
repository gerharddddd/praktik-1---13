import useLocalStorage from "../hooks/useLocalStorage";

export default function LocalStorageDemo() {
  const [name, setName] = useLocalStorage("username", "");

  return (
    <div className="card">
      <h2>LocalStorage Hook</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Saved name"
      />
      <p>Saved: {name}</p>
    </div>
  );
}
