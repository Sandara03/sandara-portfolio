"use client";
import { useState } from "react";

const projects = [
  {
    num: "01",
    cat: "Web App · E-Commerce",
    title: "AppsDev — E-Commerce Project",
    desc: "A full-stack e-commerce web application built for an AppsDev project. Features product listings, cart, and checkout functionality.",
    pills: ["React", "Node.js", "MySQL"],
    link: "https://appsdev-project-ecommers.vercel.app/",
  },
  {
    num: "02",
    cat: "Personal · Portfolio Website",
    title: "Sandara — Personal Portfolio",
    desc: "A personal portfolio website showcasing projects, skills, and contact information. Designed and deployed on Netlify.",
    pills: ["HTML/CSS", "JavaScript", "Netlify"],
    link: "https://sandaratan.netlify.app/",
  },
  {
    num: "03",
    cat: "Data Analytics · Dashboard",
    title: "TeaLive — Analytics Dashboard",
    desc: "An analytics dashboard for TeaLive — visualizing sales data, customer trends, and business performance metrics.",
    pills: ["React", "Data Viz", "Vercel"],
    link: "https://tealive-analytic.vercel.app/",
  },
  {
    num: "04",
    cat: "Database · School Project",
    title: "IM2 Project — GitHub Repository",
    desc: "An Information Management 2 project repository containing database design, SQL scripts, and backend logic.",
    pills: ["GitHub", "SQL", "Backend"],
    link: "https://github.com/Sandara03/IM2-PROJECT",
  },
  {
    num: "05",
    cat: "Google Sites · Group Project",
    title: "Dara-Rose-Ruffa — Group Website",
    desc: "A collaborative Google Sites project showcasing group work, research, and presentation materials for a school requirement.",
    pills: ["Google Sites", "Collaboration"],
    link: "https://sites.google.com/view/dara-rose-ruffa/home",
  },
];

export default function Projects() {
  const [search, setSearch] = useState("");
  const filtered = projects.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.cat.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.pills.some((x) => x.toLowerCase().includes(q))
    );
  });

  return (
    <>
      
      <section className="py-20 px-10 md:px-20 border-b-4 border-ink">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-14">
            <h1 className="font-display text-[clamp(48px,7vw,88px)] text-ink tracking-wide">MY PROJECTS</h1>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-border" />
              <span className="text-rust text-lg">✦</span>
              <div className="h-px w-16 bg-border" />
            </div>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" className="text-muted">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full bg-paper border-2 border-ink pl-10 pr-10 py-3 font-sans text-sm text-ink placeholder:text-muted outline-none focus:border-rust transition-colors tracking-wide"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute inset-y-0 right-4 flex items-center text-muted hover:text-rust text-xl">×</button>
            )}
          </div>

          {search && (
            <p className="font-sans text-xs text-muted uppercase tracking-widest mb-6">
              {filtered.length === 0
                ? "✦ No results found"
                : `✦ ${filtered.length} project${filtered.length > 1 ? "s" : ""} found`}
            </p>
          )}

          
          <div className="flex flex-col gap-3">
            {filtered.length > 0 ? (
              filtered.map((p) => (
                <div
                  key={p.num}
                  className="stamp-border bg-paper p-8 flex flex-col md:flex-row md:items-center gap-6 hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group"
                >
                  <span className="font-display text-5xl text-border leading-none shrink-0">{p.num}</span>

                  <div className="flex-1">
                    <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-rust mb-1">{p.cat}</p>
                    <h3 className="font-serif text-xl font-bold text-ink mb-2">{p.title}</h3>
                    <p className="font-sans text-sm text-brown leading-relaxed mb-3">{p.desc}</p>
                   
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-widest text-rust hover:text-ink transition-colors border-b border-rust hover:border-ink pb-0.5"
                    >
                      ✦ View Project ↗
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    {p.pills.map((pill) => (
                      <span key={pill} className="font-sans text-[10px] uppercase tracking-wider border border-border px-2.5 py-1 text-muted">
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="stamp-border bg-paper text-center py-16">
                <p className="font-display text-4xl text-border mb-3">¿?</p>
                <p className="font-sans text-sm text-muted">No projects match &quot;{search}&quot;</p>
                <button
                  onClick={() => setSearch("")}
                  className="mt-4 font-sans text-xs text-rust underline underline-offset-4 hover:text-ink transition-colors uppercase tracking-wider"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      
      <section className="py-20 px-10 md:px-20 bg-paper border-b-4 border-ink">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-14">
            <p className="font-sans text-[10px] tracking-[0.3em] text-muted uppercase mb-2">— Toolbox —</p>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] text-ink tracking-wide">TECH STACK</h2>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-border" />
              <span className="text-rust text-lg">✦</span>
              <div className="h-px w-16 bg-border" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: "⚛️", label: "React & Next.js" },
              { icon: "🗄️", label: "MySQL" },
              { icon: "🎨", label: "Figma" },
              { icon: "📦", label: "Node.js" },
              { icon: "🔧", label: "Git & GitHub" },
              { icon: "🌐", label: "HTML & CSS" },
            ].map((t) => (
              <div
                key={t.label}
                className="stamp-border bg-bg p-6 flex flex-col items-center gap-3 hover:bg-rust hover:text-bg hover:border-rust hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group cursor-default"
              >
                <span className="text-2xl">{t.icon}</span>
                <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted group-hover:text-bg text-center">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}