"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { site } from "@/data/site";
import Social from "./Social";
import type { OrbState } from "./ContactOrb";

const ContactOrb = dynamic(() => import("./ContactOrb"), { ssr: false });

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  const [state, setState] = useState<OrbState>("idle");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setErrors({});
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus("sent");
        setState("sent");
        form.reset();
      } else {
        setStatus("error");
        setState("idle");
        if (json.errors) setErrors(json.errors);
        else setServerError("Your message was not sent. Try again, or email me directly.");
      }
    } catch {
      setStatus("error");
      setState("idle");
      setServerError("The connection failed. Check your network and try again.");
    }
  }

  return (
    <section className="section" id="contact">
      <div className="wrap contact">
        <div className="contact-main">
          <h2 className="h2">Start a project</h2>
          <p className="lede">
            Tell me what you are making, when it needs to be finished and where it will be seen.
            I reply within two working days.
          </p>

          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="done"
                className="sent"
                role="status"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <h3>Message sent</h3>
                <p>Thanks. I will reply to your email within two working days.</p>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setStatus("idle");
                    setState("idle");
                  }}
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="form"
                onSubmit={submit}
                noValidate
                onFocus={() => setState("typing")}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setState("idle");
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="row">
                  <label>
                    <span>Name</span>
                    <input name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                    {errors.name && <em id="e-name" role="alert">{errors.name}</em>}
                  </label>
                  <label>
                    <span>Email</span>
                    <input name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                    {errors.email && <em id="e-email" role="alert">{errors.email}</em>}
                  </label>
                </div>
                <label>
                  <span>Project type</span>
                  <select name="project" defaultValue="Real estate reel">
                    <option>Real estate reel</option>
                    <option>Brand or retail reel</option>
                    <option>Story or explainer reel</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label>
                  <span>Your message</span>
                  <textarea name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-msg" : undefined} />
                  {errors.message && <em id="e-msg" role="alert">{errors.message}</em>}
                </label>
                {serverError && (
                  <p className="form-error" role="alert">
                    {serverError}
                  </p>
                )}
                <button className="btn btn-solid" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending message" : "Send message"}
                </button>
                <p className="small">
                  {site.email ? (
                    <>
                      Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a>
                    </>
                  ) : (
                    <>Prefer a DM? Find me on Instagram below.</>
                  )}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <ContactOrb state={state} />
      </div>

      <div className="wrap">
        <Social />
        <footer className="foot">
          <span>
            {site.name}, {new Date().getFullYear()}
          </span>
          <span>{site.location}</span>
        </footer>
      </div>
    </section>
  );
}
