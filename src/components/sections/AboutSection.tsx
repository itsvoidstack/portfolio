"use client";

export default function AboutSection() {
  const focusAreas = [
    { title: "BUILDING", desc: "Practical AI platforms & web tools." },
    { title: "LEARNING", desc: "Agentic workflows & RAG architectures." },
    { title: "EXPLORING", desc: "Full-stack systems & digital products." },
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 border-b border-[var(--border)] bg-[var(--background)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Clean Swiss Section Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 mb-16 font-mono text-xs text-[var(--muted)]">
          <span className="text-[var(--accent)] font-semibold tracking-widest uppercase">ABOUT</span>
          <span className="tracking-widest uppercase text-[11px]">PORTFOLIO 2026</span>
        </div>

        {/* Editorial Typographic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 items-start">
          
          {/* Main Statement */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-[length:var(--text-heading)] font-black text-[var(--foreground)] uppercase leading-[1.08] tracking-tight mb-8">
                I LIKE TURNING IDEAS INTO{" "}
                <span className="text-[var(--accent)]">THINGS</span>
                <br className="hidden sm:block" />
                YOU CAN ACTUALLY{" "}
                <span
                  className="font-display font-black tracking-tight text-transparent"
                  style={{
                    WebkitTextStroke: "1.5px var(--foreground)",
                  }}
                >
                  USE.
                </span>
              </h2>
            </div>

            {/* CTA Button directly connected to MY JOURNEY section */}
            <div className="pt-2">
              <a
                href="#journey"
                className="inline-flex items-center px-6 py-3.5 bg-[var(--foreground)] text-[var(--background)] hover:bg-[var(--accent)] hover:text-white transition-colors duration-300 font-mono text-xs font-bold uppercase tracking-widest shadow-[var(--shadow-grounded)]"
              >
                EXPLORE MY JOURNEY
              </a>
            </div>
          </div>

          {/* Supporting Copy & Quote */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 pl-0 lg:pl-10 border-l-0 lg:border-l border-[var(--border-subtle)]">
            <div className="space-y-6">
              <p className="font-sans text-[length:var(--text-subhead)] font-medium text-[var(--foreground)] leading-snug">
                Computer Science student developing an interest in artificial intelligence, full-stack development, and creating impactful digital products.
              </p>

              <p className="font-sans text-[length:var(--text-body)] text-[var(--muted)] leading-relaxed">
                I learn best by building — experimenting with ideas, turning them into practical applications, and exploring technologies that challenge the way I think.
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[var(--accent)] shrink-0 inline-block" />
                <p className="font-mono text-xs text-[var(--accent)] font-semibold tracking-wide">
                  &ldquo;Learning by building, shipping, and staying curious.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Swiss Hairline Information Grid (De-cardified) */}
        <div className="pt-12 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* CURRENT FOCUS Column */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs text-[var(--muted)] tracking-widest uppercase block mb-6 font-medium">
              CURRENT FOCUS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {focusAreas.map((item) => (
                <div
                  key={item.title}
                  className="pt-4 border-t border-[var(--border)]"
                >
                  <span className="font-mono text-xs font-bold uppercase text-[var(--foreground)] block">
                    {item.title}
                  </span>
                  <p className="font-sans text-xs text-[var(--muted)] leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ROLE & ETHOS Column */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs text-[var(--muted)] tracking-widest uppercase block mb-6 font-medium">
              ROLE &amp; ETHOS
            </span>
            <div className="pt-4 border-t border-[var(--border)] font-mono text-xs">
              <span className="text-[var(--foreground)] font-bold uppercase tracking-wider text-xs block mb-2">
                STUDENT &amp; CREATIVE DEVELOPER
              </span>
              <p className="font-sans text-xs text-[var(--muted)] leading-relaxed">
                Focused on purposeful software engineering, thoughtful UX, and clean architecture.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
