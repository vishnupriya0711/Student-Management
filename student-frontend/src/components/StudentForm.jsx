import { useState } from "react";
// this is the comment for Student form
const emptyForm = { name: "", email: "", course: "" };

function StudentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? { name: initial.name, email: initial.email, course: initial.course }
      : emptyForm
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave(form);
    if (ok && !initial) setForm(emptyForm); // clear after adding
  };

  return (
    <form className="card student-form" onSubmit={handleSubmit}>
      <h3>{initial ? `Edit student #${initial.id}` : "Add student"}</h3>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="course" placeholder="Course" value={form.course} onChange={handleChange} required />
      <div className="row">
        <button type="submit">{initial ? "Update" : "Add"}</button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

export default StudentForm
