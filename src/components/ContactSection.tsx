"use client";

import { FormEvent, useState } from "react";
import styles from "./ContactSection.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error || "Could not send message.");
      }

      setStatus("sent");
      form.reset();
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error ? submitError.message : "Could not send message right now.",
      );
    }
  };

  return (
    <section className={styles.contact}>
      <h2>
        We&apos;d love to hear from you,
        <br />
        Get in touch
      </h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formRow}>
          <label>
            Your Name
            <input name="name" type="text" placeholder="Enter your name" required />
          </label>
          <label>
            Your Email
            <input name="email" type="email" placeholder="Enter your email" required />
          </label>
        </div>
        <label>
          Your Message
          <textarea
            name="message"
            placeholder="Got questions, media inquiries, or want to collaborate? Reach out"
            required
          />
        </label>
        <div className={styles.formActions}>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Submit"}
          </button>
          <div>
            <a href="mailto:smoovenetwork247@gmail.com">
              EMAIL <span className={styles.angledArrow}>-&gt;</span>
            </a>
            <a href="tel:+233556627122">+233 55 662 7122</a>
            <a href="https://x.com/smoove_network" target="_blank" rel="noopener noreferrer">
              X @smoove_network <span className={styles.angledArrow}>-&gt;</span>
            </a>
            <a
              href="https://instagram.com/smoove_network"
              target="_blank"
              rel="noopener noreferrer"
            >
              IG @smoove_network <span className={styles.angledArrow}>-&gt;</span>
            </a>
          </div>
        </div>
        {status === "sent" ? (
          <p className={styles.success}>Message sent successfully. We will reach out soon.</p>
        ) : null}
        {status === "error" ? <p className={styles.error}>{error}</p> : null}
      </form>
    </section>
  );
}
