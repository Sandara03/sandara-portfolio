import Image from "next/image";

export default function Home() {
  return (
    <>
   
      <section className="min-h-[calc(100vh-72px)] flex flex-col justify-center px-10 md:px-20 relative overflow-hidden border-b-4 border-ink">

      
        <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-border" />
        <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-border" />
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-border" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-border" />

      
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mt-10">

          <div className="flex-1 max-w-xl">
           
            <div className="inline-block bg-rust text-bg font-sans text-[10px] tracking-[0.2em] uppercase px-3 py-1 mb-6">
              ✦ Student Portfolio · BS Information Technology ✦
            </div>

           
            <h1 className="font-display text-[clamp(64px,10vw,120px)] leading-none text-ink tracking-wide mb-2">
              SANDARA
            </h1>
            <h2 className="font-display text-[clamp(40px,6vw,72px)] leading-none text-rust tracking-widest mb-8">
              TAJANLANGIT
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-border" />
              <span className="font-sans text-[10px] tracking-[0.3em] text-muted uppercase">BSIT Student</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <p className="font-serif text-base text-brown leading-relaxed mb-10 max-w-md italic">
              &ldquo;Turning complex problems into simple, beautiful, and functional digital solutions — one line of code at a time.&rdquo;
            </p>

            <div className="flex gap-4 flex-wrap">
              <a href="/projects" className="stamp-border bg-ink text-bg font-sans text-[11px] tracking-[0.15em] uppercase px-6 py-3 hover:bg-rust hover:border-rust hover:shadow-none transition-all">
                 View Projects
              </a>
              <a href="/contact" className="stamp-border bg-transparent text-ink font-sans text-[11px] tracking-[0.15em] uppercase px-6 py-3 hover:bg-gold hover:border-gold hover:shadow-none transition-all">
                Contact Me
              </a>
            </div>
          </div>

        
          <div className="shrink-0 flex flex-col items-center gap-4">
           
            <div className="relative">
              <div className="stamp-border w-[300px] h-[340px] overflow-hidden bg-paper">
                <Image
                   src="/image/profile.png"
                      alt="Sandara Tajanlangit"
                         fill
                           className="object-cover object-top"
                           priority
                          />
              </div>
              
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-rust text-bg font-sans text-[9px] tracking-[0.2em] uppercase px-4 py-1 whitespace-nowrap">
                Cristina Sandara Tajanlangit 
              </div>
            </div>
          
            <div className="mt-6 font-sans text-[10px] tracking-[0.3em] text-muted uppercase">
              ✦ ✦ ✦
            </div>
          </div>

        </div>
      </section>

    
      <section className="py-20 px-10 md:px-20 bg-paper border-b-4 border-ink">
        <div className="max-w-5xl mx-auto">

       
          <div className="text-center mb-14">
            <p className="font-sans text-[10px] tracking-[0.3em] text-muted uppercase mb-2">— Services —</p>
            <h2 className="font-display text-[clamp(36px,5vw,64px)] text-ink tracking-wide">WHAT I DO</h2>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-border" />
              <span className="text-rust text-lg">✦</span>
              <div className="h-px w-16 bg-border" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { num: "I", icon: "🖥️", title: "Frontend Dev", desc: "Building clean, responsive interfaces using React, Next.js, HTML & CSS." },
              { num: "II", icon: "🎨", title: "UI/UX Design", desc: "Designing intuitive and user-friendly interfaces with Figma." },
              { num: "III", icon: "🗄️", title: "Backend & DB", desc: "Server-side logic and database management with Node.js, Java & MySQL." },
            ].map((item) => (
              <div key={item.title} className="stamp-border bg-bg p-8 hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                <div className="font-display text-5xl text-border mb-2">{item.num}</div>
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-display text-xl text-ink tracking-wide mb-3">{item.title}</h3>
                <p className="font-sans text-sm text-brown leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-px bg-border border border-border mt-10">
            {[
              { num: "5+", label: "Projects Done" },
              { num: "3rd", label: "Year Student" },
              { num: "100%", label: " COMMITMENT TO LEARNING" },
            ].map((s) => (
              <div key={s.label} className="bg-paper text-center py-8">
                <p className="font-display text-5xl text-rust">{s.num}</p>
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
    