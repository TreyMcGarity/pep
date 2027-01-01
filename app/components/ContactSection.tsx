"use client";

import { FormEvent, useState } from "react";
import StageHeading from "./StageHeading";

export default function ContactSection() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/trey.mcgarity99@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          subject,
          message: body,
          _captcha: "false",
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      setSubject("");
      setBody("");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <StageHeading
        index="03"
        label="Contact"
        title="Let’s build something useful together"
        description="If you have a product idea, a team need, or a role that fits this kind of work, I’d love to hear about it."
      />
      <div>
        <div>
          <form onSubmit={handleSubmit} className="brackets space-y-4 border border-white/15 bg-(--panel)/85 p-5 backdrop-blur-sm sm:p-8">
            <div>
              <label htmlFor="subject" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                required
                maxLength={120}
                className="w-full border border-white/15 bg-(--panel-2) px-4 py-3 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/60 focus:border-(--accent)/60 focus:shadow-[0_0_0_3px_rgba(143,179,198,0.12)]"
                placeholder="What would you like to discuss?"
              />
            </div>

            <div>
              <label htmlFor="body" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
                Body
              </label>
              <textarea
                id="body"
                name="message"
                value={body}
                onChange={(event) => setBody(event.target.value)}
                required
                rows={6}
                className="w-full resize-y border border-white/15 bg-(--panel-2) px-4 py-3 text-[15px] leading-7 text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/60 focus:border-(--accent)/60 focus:shadow-[0_0_0_3px_rgba(143,179,198,0.12)]"
                placeholder="Share details about your project, role, or idea."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-(--accent) px-6 py-3 font-mono text-sm font-bold uppercase tracking-[0.2em] text-black shadow-[0_0_24px_rgba(143,179,198,0.3)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>

            {status === "success" ? (
              <p className="text-sm text-emerald-300">Message sent successfully.</p>
            ) : null}
            {status === "error" ? (
              <p className="text-sm text-rose-300">Unable to send right now. Please try again.</p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
