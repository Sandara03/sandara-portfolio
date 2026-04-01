import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-bg border-t-4 border-ink">
      <div className="max-w-5xl mx-auto px-10 md:px-20">

        {/* Top */}
        <div className="py-14 flex flex-wrap justify-between gap-10 border-b border-white/10">
          <div>
            <p className="font-display text-3xl tracking-widest mb-1">
              SANDARA<span className="text-rust">.</span>
            </p>
            <p className="font-sans text-[11px] tracking-wider text-white/40 max-w-[220px] leading-relaxed uppercase">
              A IT student from CPC, building meaningful digital experiences.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-rust mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-sans text-[12px] tracking-wider uppercase text-white/50 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-rust mb-4">Connect</h4>
            <p className="font-sans text-[12px] text-white/50 mb-1 tracking-wide">tajanlangitsandara32@gmail.com</p>
            <p className="font-sans text-[12px] text-white/50 tracking-wide">Cordova, Cebu</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-5 flex flex-wrap justify-between items-center gap-3">
          <p className="font-sans text-[11px] text-white/30 tracking-widest uppercase">
            © {new Date().getFullYear()} Sandara Tajanlangit. All Rights Reserved.
          </p>
          <p className="font-sans text-[11px] text-white/30 tracking-widest uppercase">
            BS Information Technology · Cordova, <span className="text-rust">Cebu</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
