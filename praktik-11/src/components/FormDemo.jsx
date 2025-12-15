import useForm from "../hooks/useForm";

export default function FormDemo() {
  const { values, handleChange } = useForm({ name: "" });

  return (
    <div className="card">
      <h2>Form Hook</h2>
      <input
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="Your name..."
      />
      <p>Output: {values.name}</p>
    </div>
  );
}
