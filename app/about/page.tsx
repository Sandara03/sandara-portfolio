import Image from "next/image";

export default function About() {
  const skills = ["HTML/CSS",,"React","Next.js","MySQL","Figma","Git","UI/UX","Node.js"];

  return (
    <>

      <section className="py-20 px-10 md:px-20 border-b-4 border-ink">
        <div className="max-w-5xl mx-auto">

        
          <div className="text-center mb-14">
            <h1 className="font-display text-[clamp(48px,7vw,88px)] text-ink tracking-wide">ABOUT ME</h1>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-border" />
              <span className="text-rust text-lg">✦</span>
              <div className="h-px w-16 bg-border" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 items-start">

            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <div className="stamp-border w-[260px] h-[300px] overflow-hidden bg-paper">
                  <Image src="/images/profile.jpg" alt="Sandara Tajanlangit" fill className="object-cover object-top" priority />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-ink text-bg font-sans text-[9px] tracking-[0.2em] uppercase px-4 py-1 whitespace-nowrap">
                  Sandara · Cordova Cebu
                </div>
              </div>

        
              <div className="w-full mt-6 stamp-border bg-paper p-6">
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted mb-4 text-center">— Profile Card —</p>
                <ul className="space-y-2">
                  {[
                    ["Degree", "BS Information Technology"],
                    ["Year", "3rd Year"],
                    ["Location", "Cordova, Cebu"],
                    ["Status", "Open to Learning New"],
                  ].map(([k, v]) => (
                    <li key={k} className="flex justify-between text-sm border-b border-border pb-2">
                      <span className="font-sans text-muted text-xs uppercase tracking-wider">{k}</span>
                      <span className="font-serif italic text-brown">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="stamp-border bg-paper p-8 mb-8">
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted mb-4">— Biography —</p>
                <p className="font-serif text-xl italic text-ink leading-relaxed mb-4">
                  &ldquo;I&apos;m Sandara Tajanlangit — a third-year BSIT student with a strong passion for learning and building impactful digital solutions.&rdquo;
                </p>
                <p className="font-sans text-sm text-brown leading-relaxed mb-3">
                  I thrive at the intersection of logic and creativity. From writing algorithms to designing user interfaces, I enjoy every part of the software development process.
                </p>
                <p className="font-sans text-sm text-brown leading-relaxed">
                  Outside of academics, I actively participate in hackathons, contribute to team projects, and continuously sharpen my skills. I&apos;m eager to find an internship where I can apply what I&apos;ve learned and grow further.
                </p>
              </div>

            
              <div className="stamp-border bg-paper p-6">
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted mb-4">— Skills & Tools —</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span key={s} className="font-sans text-[11px] tracking-wider uppercase border border-border px-3 py-1.5 text-brown hover:bg-rust hover:text-bg hover:border-rust transition-all cursor-default">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-10 md:px-20 bg-paper border-b-4 border-ink">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-14">
            <p className="font-sans text-[10px] tracking-[0.3em] text-muted uppercase mb-2">— Background —</p>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] text-ink tracking-wide">EDUCATION & HOBBIES</h2>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-border" />
              <span className="text-rust text-lg">✦</span>
              <div className="h-px w-16 bg-border" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="stamp-border bg-bg p-8">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted mb-6">— Education —</p>
              {[
                { school: "Cordova Public College", degree: "BS Information Technology", year: "Present", note: "3rd Year" },
                { school: "Cordova National High School", degree: "ICT Strand", year: "2022 — 2023", note: "With Honors" },
                { school: "Cordova Central School", year: "2016-2017"},

              ].map((e) => (
                <div key={e.school} className="mb-6 pb-6 border-b border-border last:border-none last:mb-0 last:pb-0">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-serif text-lg font-bold text-ink">{e.school}</p>
                    <span className="font-sans text-[10px] text-muted bg-paper px-2 py-0.5">{e.year}</span>
                  </div>
                  <p className="font-sans text-sm text-brown">{e.degree}</p>
                  <p className="font-sans text-xs text-rust mt-1 uppercase tracking-wider">{e.note}</p>
                </div>
              ))}
            </div>

            <div className="stamp-border bg-bg p-8">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted mb-6">— Hobbies —</p>
              {[
                { title: "Coding & Project Building"},
                { title: "UI/UX Design Practice"},
                { title: "Continuous Learning"},
              ].map((a) => (
                <div key={a.title} className="mb-6 pb-6 border-b border-border last:border-none last:mb-0 last:pb-0">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-serif text-lg font-bold text-ink">{a.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
