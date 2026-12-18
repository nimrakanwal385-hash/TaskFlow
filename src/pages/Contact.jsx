
import { useState } from "react";
import Header from "../components/Header";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting TaskFlow!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="dashboard-container">
      <Header title="Contact Us" subtitle="We would love to hear from you." />

      <form className="task-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input required value={form.name}
          onChange={e => setForm({...form, name: e.target.value})} />

        <label>Email</label>
        <input type="email" required value={form.email}
          onChange={e => setForm({...form, email: e.target.value})} />

        <label>Message</label>
        <textarea required rows="5" value={form.message}
          onChange={e => setForm({...form, message: e.target.value})} />

        <button className="save-button" type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
