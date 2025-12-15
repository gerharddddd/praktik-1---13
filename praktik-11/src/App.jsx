import CounterDemo from "./components/CounterDemo";
import FormDemo from "./components/FormDemo";
import ApiDemo from "./components/ApiDemo";
import LocalStorageDemo from "./components/LocalStorageDemo";
import ToggleDemo from "./components/ToggleDemo";

export default function App() {
  return (
    <div className="container">
      <h1>Praktik 11 - Custom Hooks</h1>

      <CounterDemo />
      <FormDemo />
      <LocalStorageDemo />
      <ToggleDemo />
      <ApiDemo />
    </div>
  );
}
