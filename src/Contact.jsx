import React, { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="contact-success" role="status">
        <span aria-hidden="true">✉</span>
        <h2>Thanks for reaching out!</h2>
        <p>Your message is ready for our team. We'll be in touch soon.</p>
        <button
          className="text-button"
          onClick={() => setSubmitted(false)}
          type="button"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" autoComplete="name" required />
      <label htmlFor="contact-email">Email</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows="5" required />
      <button className="button button-primary" type="submit">
        Send message
      </button>
      <p className="form-note">This demo form doesn't send data to a server.</p>
    </form>
  );
}
