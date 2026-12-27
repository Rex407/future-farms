"use client";
import { useState } from "react";
import { SERVICES } from "../data/services";
import { useSiteContent } from "./SiteContentProvider";

export default function ContactForm() {
  const [msg, setMsg] = useState("");
  const { content } = useSiteContent();

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nService: ${f.get("service")}\n\n${f.get("message")}`;
    // Opens the visitor's email app. To send straight to your inbox,
    // replace this with a fetch() to Formspree / Web3Forms / your own API route.
    window.location.href = `mailto:${content.contact.email}?subject=${encodeURIComponent("Consultation request: " + f.get("service"))}&body=${encodeURIComponent(body)}`;
    setMsg("Opening your email app to send the request.");
  }

  return (
    <form onSubmit={onSubmit}>
      <label>Full name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>
        Service needed
        <select name="service" defaultValue="Other">
          <option value="Other">Other / not sure</option>
          {SERVICES.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
        </select>
      </label>
      <label>Message<textarea name="message" required /></label>
      <button className="btn" type="submit">Send request</button>
      <div id="msg" role="status">{msg}</div>
    </form>
  );
}
