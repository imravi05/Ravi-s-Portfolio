"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setStatus("Message sent ✅");
      setForm({ name: "", email: "", message: "" });
    } else {
      setStatus("Something went wrong ❌");
    }
  };

  return (
    <section id="contact" className="px-6 md:px-16 py-20">
      <h2 className="text-3xl font-bold mb-10">Contact Me</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl flex flex-col gap-4"
      >
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="p-3 rounded-lg bg-gray-900 outline-none"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className="p-3 rounded-lg bg-gray-900 outline-none"
          required
        />

        <textarea
          placeholder="Your Message"
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
          className="p-3 rounded-lg bg-gray-900 outline-none h-32"
          required
        />

        <button className="bg-white text-black py-3 rounded-lg">
          Send Message
        </button>

        {status && (
          <p className="text-gray-400">{status}</p>
        )}
      </form>
    </section>
  );
}