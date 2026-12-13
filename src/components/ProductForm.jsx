import { useEffect, useId, useRef, useState } from "react";

const FIELDS = [["name", "Coffee Name"], ["description", "Description"], ["origin", "Origin"], ["price", "Price"]];
const EMPTY = { name: "", description: "", origin: "", price: "" };

export default function ProductForm({ initial = EMPTY, submitLabel, onSubmit }) {
  const id = useId();
  const firstInput = useRef(null);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  useEffect(() => firstInput.current.focus(), []);

  // Validate first, then send trimmed values with price as a number.
  async function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    FIELDS.forEach(([key, label]) => {
      if (!String(values[key]).trim()) found[key] = `${label} is required`;
    });
    if (!found.price && !(Number(values.price) > 0)) found.price = "Price must be a number above 0";
    setErrors(found);
    if (Object.keys(found).length) return;

    try {
      await onSubmit({
        name: values.name.trim(),
        description: values.description.trim(),
        origin: values.origin.trim(),
        price: Number(values.price),
      });
    } catch (err) {
      console.error("Save failed:", err);
      setErrors({ form: "Could not save. Check the server and try again." });
    }}

    return (
      <form className="panel" onSubmit={handleSubmit} noValidate>
        {FIELDS.map(([key, label], i) => (
          <div key={key}>
            <label htmlFor={id + key}>{label}</label>
            <input id={id + key} ref={i === 0 ? firstInput : null} value={values[key]}
              onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
            {errors[key] && <small role="alert">{errors[key]}</small>}
          </div>
        ))}
        <button type="submit">{submitLabel}</button>
        {errors.form && <small role="alert">{errors.form}</small>}
      </form>
    );
  }