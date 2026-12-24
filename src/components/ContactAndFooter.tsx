"use client";

import { useState } from "react";
import { OWNER } from "@/data/portfolio";

const INQUIRY_TYPES = [
  "Java Backend Developer Role",
  "Project Collaboration",
  "Spring Boot / AWS Freelance",
];

export default function ContactAndFooter() {
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [launched, setLaunched] = useState(false);

  const buildEmailParams = () => {
    const subject = `[${inquiryType}] Inquiry from ${name || "Portfolio Visitor"}`;
    const body = `Hi Pritam,\n\nInquiry Type: ${inquiryType}\nName: ${
      name || "N/A"
    }\nReply-To: ${senderEmail || "N/A"}\n\nMessage:\n${
      message || "Let's connect regarding a backend opportunity or collaboration."
    }\n`;
    return { subject, body };
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${OWNER.email}`;
    }
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEmailParams();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      OWNER.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setLaunched(true);
    setTimeout(() => setLaunched(false), 4000);
  };

  const { subject: mailtoSubject, body: mailtoBody } = buildEmailParams();
  const mailtoHref = `mailto:${OWNER.email}?subject=${encodeURIComponent(
    mailtoSubject
  )}&body=${encodeURIComponent(mailtoBody)}`;

  return (
    <div className="surface-night bg-[#0a0a0b] text-[#f2eee8]">
      {/* CONTACT / COLLABORATE SECTION */}
      <section
        id="contact"
        className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-lumen-pulse" />
              <span>Open for Work &amp; Collaboration</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
              Need a Java backend developer or want to collaborate?
            </h2>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed">
              Whether you&apos;re hiring for a Java / Spring Boot backend role, building distributed cloud systems, or looking to collaborate on an engineering project — drop me an email directly.
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${OWNER.email}`}
                  className="text-xl sm:text-2xl font-semibold text-white hover:text-[var(--accent)] transition-colors"
                >
                  {OWNER.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3.5 py-1.5 rounded-full border border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.14em] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {copied ? "Copied ✓" : "Copy Email"}
                </button>
              </div>
              <p className="font-mono-tech text-xs text-white/50">
                {OWNER.phone} · {OWNER.college}
              </p>
            </div>
          </div>

          {/* Right Interactive Email Composer (No backend required — direct mailto) */}
          <form
            onSubmit={handleSendEmail}
            className="lg:col-span-7 rounded-3xl border border-white/12 bg-[#111113] p-6 sm:p-9 space-y-6"
          >
            <div>
              <label className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/50 mb-3">
                What are we talking about?
              </label>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                    className={`px-4 py-2 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                      inquiryType === type
                        ? "bg-[var(--accent)] border-[var(--accent)] text-white"
                        : "border-white/15 text-white/75 hover:border-white/40"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/50 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/50 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/50 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the backend role, architecture challenge, or project..."
                className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--accent)] resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold hover:brightness-110 transition-all cursor-pointer"
                >
                  <span>
                    {launched ? "Opening Gmail Compose ✓" : `Email ${OWNER.email}`}
                  </span>
                  <span>→</span>
                </button>
                <a
                  href={mailtoHref}
                  className="px-4 py-3 rounded-full border border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/75 hover:border-white/40 hover:text-white transition-colors"
                >
                  Mail App ↗
                </a>
              </div>
              <span className="font-mono-tech text-[11px] text-white/45">
                Opens Gmail compose pre-filled
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-5 sm:px-8 lg:px-12 py-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white/45 mb-2">
                Say hello
              </p>
              <a
                href={`mailto:${OWNER.email}`}
                className="text-2xl sm:text-4xl font-bold tracking-tight hover:text-[var(--accent)] transition-colors"
              >
                {OWNER.email}
              </a>
            </div>

            <div className="space-y-2 md:text-right">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white/45">
                Elsewhere
              </p>
              <div className="flex flex-wrap md:justify-end gap-4 text-sm font-medium">
                <a
                  href={OWNER.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={OWNER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={`mailto:${OWNER.email}`}
                  className="hover:text-[var(--accent)] transition-colors"
                >
                  Email ↗
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs text-white/45">
            <span>© {OWNER.fullName} · Java Backend &amp; Cloud Portfolio</span>
            <a
              href="#top"
              className="uppercase tracking-[0.18em] text-white/75 hover:text-[var(--accent)] transition-colors"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
