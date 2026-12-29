import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHero, Section, ComingSoon } from "../components/ui/ui";
import { contact, EMAIL } from "../content/site";
import useSeo from "../hooks/useSeo";
import "./Contact.css";

const STAGES = contact.stages.map((s) => s.value);

const Contact = () => {
  useSeo("/contact/");
  const [params] = useSearchParams();
  const fromLink = params.get("stage");
  const isQuestion = fromLink === "question";
  const initialStage = STAGES.includes(fromLink) ? fromLink : isQuestion ? "not-sure" : "";

  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/contact.php", { method: "POST", body: new FormData(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "send-failed");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err.message === "send-failed" || err.message === "Failed to fetch" ? "" : err.message);
    }
  };

  return (
    <>
      <PageHero eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />

      <Section>
        <div className="contact-layout">
          {status === "sent" ? (
            <div className="contact-form contact-done" role="status">
              <h2>Thank you. Your message is on its way.</h2>
              <p>We’ll read it and direct it to the right team.</p>
              <button type="button" className="form-button" onClick={() => setStatus("idle")}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="form-row">
                <label className="field">
                  <span>Name</span>
                  <input className="form-input" name="name" required maxLength={120} autoComplete="name" />
                </label>
                <label className="field">
                  <span>Company</span>
                  <input className="form-input" name="company" maxLength={160} autoComplete="organization" />
                </label>
              </div>
              <label className="field">
                <span>Phone or email</span>
                <input className="form-input" name="reach" required maxLength={160} autoComplete="email" />
              </label>
              <div className="form-row">
                <label className="field">
                  <span>Country</span>
                  <select className="form-input" name="country" required defaultValue="">
                    <option value="" disabled>Choose a country</option>
                    {contact.countries.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>My stage</span>
                  <select className="form-input" name="stage" required defaultValue={initialStage}>
                    <option value="" disabled>Choose your stage</option>
                    {contact.stages.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="field">
                <span>{isQuestion ? "Your question" : "Message"}</span>
                <textarea className="form-textarea" name="message" required maxLength={4000} />
              </label>
              {/* Spam trap: hidden from people, filled in by bots */}
              <label className="hp" aria-hidden="true">
                Website <input name="website" tabIndex={-1} autoComplete="off" />
              </label>

              {status === "error" && (
                <p className="form-error" role="alert">
                  {error || "Your message could not be sent."} Please try again, or email us at{" "}
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
              <button type="submit" className="form-button" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : contact.button}
              </button>
            </form>
          )}

          <aside className="contact-aside">
            <h2 className="sub-heading">{contact.detailsTitle}</h2>
            <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <ul className="contact-phones">
              {contact.phones.map((p) => (
                <li key={p.country}>
                  <span>{p.country}:</span> <a href={`tel:${p.tel}`}>{p.number}</a>
                </li>
              ))}
            </ul>
            <ComingSoon text={contact.soon.join(" · ")} />
          </aside>
        </div>
      </Section>
    </>
  );
};

export default Contact;
