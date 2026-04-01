"use client";
import { useState } from "react";

const links = [
  { 
    label: "Email", 
    value: "tajanlangitsandara32@gmail.com", 
    href: "mailto:tajannlangitsandara32@gmail.com" 
  },
  { 
    label: "Facebook", 
    value: "facebook.com/sandara", 
    href: "https://www.facebook.com/media/set/?set=a.101220263542595&type=3" 
  },
  { 
    label: "Instagram", 
    value: "@itsmedara3", 
    href: "https://www.instagram.com/itsmedara3/" 
  },
  { 
    label: "GitHub", 
    value: "github.com/Sandara03", 
    href: "https://github.com/Sandara03" 
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <>
      {/* ── TOP SECTION ── */}
      <section className="py-20 px-10 md:px-20 border-b-4 border-ink">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <p className="font-sans text-[10px] tracking-[0.3em] text-muted uppercase mb-2">
              — Reach Out —
            </p>
            <h1 className="font-display text-[clamp(48px,7vw,88px)] text-ink tracking-wide">
              GET IN TOUCH
            </h1>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-border" />
              <span className="text-rust text-lg">✦</span>
              <div className="h-px w-16 bg-border" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Left Side */}
            <div className="stamp-border bg-paper p-8">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted mb-4">
                — Let’s Connect —
              </p>

              <p className="font-serif text-xl italic text-ink leading-relaxed mb-8">
                &ldquo;Open to opportunities, collaborations, and meaningful conversations — feel free to reach out anytime.&rdquo;
              </p>

              <div className="space-y-0 border-t-2 border-ink">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-between items-center py-3.5 border-b border-border font-sans text-sm text-brown hover:text-rust transition-colors group"
                  >
                    <span className="tracking-wide">{l.value}</span>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-widest text-muted">
                        {l.label}
                      </span>
                      <span className="text-muted group-hover:text-rust transition-colors">
                        ↗
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side — Form */}
            <form
              onSubmit={handleSubmit}
              className="stamp-border bg-paper p-8 flex flex-col gap-6"
            >
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted">
                — Send a Message —
              </p>

              {/* Inputs */}
              {[
                { label: "Your Name", type: "text", placeholder: "Juan dela Cruz" },
                { label: "Email Address", type: "email", placeholder: "you@email.com" },
              ].map((f) => (
                <div key={f.label} className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted">
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    required
                    className="bg-bg border-b-2 border-ink py-2 font-sans text-sm text-ink outline-none focus:border-rust transition-colors placeholder:text-muted/50"
                  />
                </div>
              ))}

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted">
                  Message
                </label>
                <textarea
                  placeholder="What's on your mind?"
                  required
                  rows={4}
                  className="bg-bg border-b-2 border-ink py-2 font-sans text-sm text-ink outline-none focus:border-rust transition-colors resize-none placeholder:text-muted/50"
                />
              </div>

              {/* Success Message */}
              {sent && (
                <div className="font-sans text-sm text-rust border-l-4 border-rust bg-bg px-4 py-3">
                  ✦ Message sent! I&apos;ll get back to you soon.
                </div>
              )}

              {/* Button */}
              <button
                type="submit"
                className="stamp-border-rust self-start bg-rust text-bg font-sans text-[11px] tracking-[0.15em] uppercase px-6 py-3 hover:bg-ink hover:border-ink hover:shadow-none transition-all"
              >
                ✦ Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── BOTTOM SECTION ── */}
      <section className="py-20 px-10 md:px-20 bg-paper border-b-4 border-ink">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-14">
            <p className="font-sans text-[10px] tracking-[0.3em] text-muted uppercase mb-2">
              — Open For —
            </p>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] text-ink tracking-wide">
              AVAILABILITY
            </h2>

            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-border" />
              <span className="text-rust text-lg">✦</span>
              <div className="h-px w-16 bg-border" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                num: "I",
                icon: "📅",
                title: "Internship",
                desc: "Open to internship opportunities and eager to gain real-world experience.",
              },
              {
                num: "II",
                icon: "💼",
                title: "Freelance",
                desc: "Available for small projects including web design and development.",
              },
              {
                num: "III",
                icon: "🤝",
                title: "Collaboration",
                desc: "Open to collaborating on projects,and creative ideas.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="stamp-border bg-bg p-8 hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                <div className="font-display text-5xl text-border mb-2">
                  {item.num}
                </div>
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-display text-xl text-ink tracking-wide mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-brown leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}