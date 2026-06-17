import { useEffect, useState, type FormEvent, type ReactNode } from "react";

/* ============ ICONS (inline SVG) ============ */
const Icon = {
  Logo: ({ className = "w-10 h-10" }: { className?: string }) => (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8B1E5B" />
          <stop offset="100%" stopColor="#D9468F" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" stroke="url(#lg1)" strokeWidth="1.5" />
      <path
        d="M24 12 C 18 16, 14 20, 14 26 C 14 31, 18 34, 24 34 C 30 34, 34 31, 34 26 C 34 20, 30 16, 24 12 Z"
        fill="url(#lg1)"
        opacity="0.92"
      />
      <path
        d="M24 20 C 22 22, 22 25, 24 27 C 26 25, 26 22, 24 20 Z"
        fill="white"
        opacity="0.9"
      />
    </svg>
  ),
  WhatsApp: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  ),
  Menu: ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="7" x2="21" y2="7" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="17" x2="21" y2="17" />
    </svg>
  ),
  Close: ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  ),
  Phone: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Location: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Clock: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Star: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  Arrow: ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  ),
  Heart: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Shield: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  Sparkle: ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
};

/* ============ SERVICE ICONS ============ */
const ServiceIcons = {
  Beauty: ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8 6 6 9 6 13a6 6 0 0 0 12 0c0-4-2-7-6-11z" />
      <path d="M12 13v6" />
      <circle cx="12" cy="21" r="1.5" fill="currentColor" />
    </svg>
  ),
  Baby: ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12h.01M15 12h.01M10 16c.5.5 1 .7 2 .7s1.5-.2 2-.7" />
      <circle cx="12" cy="12" r="9" />
      <path d="M4 8c2-3 5-4 8-4s6 1 8 4" />
    </svg>
  ),
  Heart: ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Sparkle: ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Ribbon: ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
      <path d="M8 14l-3 7 3-1 2 2 1-7" />
      <path d="M16 14l3 7-3-1-2 2-1-7" />
    </svg>
  ),
  Shield: ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};

/* ============ HOOK: Scroll reveal ============ */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ============ HEADER ============ */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", label: "الرئيسية" },
    { href: "#about", label: "عن الطبيبة" },
    { href: "#services", label: "الخدمات" },
    { href: "#booking", label: "الحجز" },
    { href: "#contact", label: "تواصل" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-2 glass shadow-[0_10px_40px_-15px_rgba(139,30,91,0.25)]"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative">
            <Icon.Logo className="w-11 h-11 drop-shadow-sm" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`font-bold text-lg transition-colors ${scrolled ? "text-[#8B1E5B]" : "text-white"}`}>
              أنوثة كلينك
            </span>
            <span className={`text-[11px] tracking-wider transition-colors ${scrolled ? "text-[#2D1B2E]/60" : "text-white/70"}`}>
              أنوثة · Beauty · Care
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                scrolled
                  ? "text-[#2D1B2E]/75 hover:text-[#8B1E5B] hover:bg-[#FFF1F7]"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://wa.me/201000000000"
            target="_blank"
            rel="noreferrer"
            className="btn-gradient px-6 py-2.5 text-sm flex items-center gap-2"
          >
            <Icon.WhatsApp className="w-4 h-4" />
            احجزي موعد
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-full transition-colors ${
            scrolled ? "text-[#8B1E5B] hover:bg-[#FFF1F7]" : "text-white hover:bg-white/10"
          }`}
          aria-label="القائمة"
        >
          {open ? <Icon.Close /> : <Icon.Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden absolute top-full inset-x-0 glass mobile-menu-enter">
          <nav className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl text-[#2D1B2E] font-medium hover:bg-[#FFF1F7] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://wa.me/201000000000"
              target="_blank"
              rel="noreferrer"
              className="btn-gradient px-6 py-3 mt-3 text-center flex items-center justify-center gap-2"
            >
              <Icon.WhatsApp className="w-4 h-4" />
              احجزي موعدك الآن
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* BG image with zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover animate-slow-zoom"
          style={{ opacity: 0.28 }}
        />
        <div className="absolute inset-0 hero-overlay" />
        {/* Gradient bottom */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FCF8FB] to-transparent" />
      </div>

      {/* Decorative floating circles */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-[#D9468F]/20 blur-3xl animate-floating" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-[#8B1E5B]/25 blur-3xl animate-floating" style={{ animationDelay: "1.5s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full py-32 md:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-dark text-white text-xs md:text-sm px-4 py-2 rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[#D9468F] animate-pulse" />
            عيادة نسائية متخصصة · خبرة واحتراف
          </div>

          <h1 className="text-white font-black text-4xl sm:text-5xl md:text-7xl leading-[1.15] mb-6 animate-fade-up">
            د. آية محمد مصطفى
          </h1>

          <div className="flex items-center gap-3 mb-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <span className="gold-line" />
            <span className="text-[#C9A96E] text-xs md:text-sm tracking-[0.3em] uppercase font-medium">
              Premium Women's Clinic
            </span>
          </div>

          <h2 className="text-white/95 text-xl md:text-3xl font-light mb-4 animate-fade-up" style={{ animationDelay: "0.35s" }}>
            أنوثة كلينك
          </h2>
          <p className="text-white/80 text-base md:text-lg font-light leading-relaxed max-w-2xl mb-10 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            للتجميل النسائي والتوليد — رحلة من العناية الفاخرة والثقة، بأعلى معايير الجودة والخصوصية.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.65s" }}>
            <a
              href="#booking"
              className="btn-gradient px-8 py-4 text-base md:text-lg flex items-center gap-3 animate-pulse-glow"
            >
              احجزي موعدك الآن
              <Icon.Arrow className="w-5 h-5 rotate-180" />
            </a>
            <a
              href="https://wa.me/201000000000"
              target="_blank"
              rel="noreferrer"
              className="btn-outline px-8 py-4 text-base md:text-lg flex items-center gap-3"
            >
              <Icon.WhatsApp className="w-5 h-5" />
              واتساب
            </a>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl animate-fade-up" style={{ animationDelay: "0.8s" }}>
            {[
              { n: "+10", l: "سنوات خبرة" },
              { n: "+2500", l: "سيدة سعيدة" },
              { n: "100%", l: "خصوصية تامة" },
            ].map((s, i) => (
              <div key={i} className="glass-dark rounded-2xl p-4 md:p-5 text-white">
                <div className="text-2xl md:text-3xl font-bold text-gradient bg-gradient-to-r from-white to-[#FFD6EC] bg-clip-text text-transparent">
                  {s.n}
                </div>
                <div className="text-xs md:text-sm text-white/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest flex flex-col items-center gap-2 animate-floating">
        <span>اسحب للأسفل</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}

/* ============ SECTION TITLE ============ */
function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-14 ${center ? "text-center" : "text-right"}`}>
      <div className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : "justify-end"}`}>
        <span className="gold-line" />
        <span className="text-xs tracking-[0.3em] uppercase text-[#8B1E5B] font-semibold">
          {eyebrow}
        </span>
        <span className="gold-line" />
      </div>
      <h2 className="text-3xl md:text-5xl font-bold text-[#2D1B2E] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#2D1B2E]/65 text-base md:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ============ ABOUT ============ */
function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#FCF8FB] overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#D9468F]/10 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#8B1E5B]/10 blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image side */}
          <div className="reveal relative">
            <div className="relative mx-auto max-w-md">
              {/* Decorative frame */}
              <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] opacity-20 blur-xl" />
              <div className="relative rounded-[32px] overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] p-1">
                <div className="w-full h-full rounded-[30px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=80"
                    alt="د. آية محمد مصطفى"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {/* Placeholder overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8B1E5B]/90 to-[#D9468F]/80 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <Icon.Logo className="w-20 h-20 mx-auto mb-4" />
                      <div className="font-bold text-2xl">د. آية محمد مصطفى</div>
                      <div className="text-sm text-white/80 mt-2 tracking-widest">MD · Specialist</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 glass luxury-card rounded-2xl p-5 shadow-2xl animate-floating">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] flex items-center justify-center text-white">
                    <Icon.Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-[#2D1B2E] text-sm">معتمدة رسمياً</div>
                    <div className="text-xs text-[#2D1B2E]/60">وزارة الصحة</div>
                  </div>
                </div>
              </div>

              {/* Experience badge */}
              <div className="absolute -top-6 -right-6 glass luxury-card rounded-2xl p-5 shadow-2xl animate-floating" style={{ animationDelay: "2s" }}>
                <div className="text-center">
                  <div className="text-3xl font-black text-gradient">+10</div>
                  <div className="text-xs text-[#2D1B2E]/70 mt-1">سنوات خبرة</div>
                </div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="reveal reveal-delay-1">
            <SectionTitle eyebrow="عن الطبيبة" title={<span className="text-gradient">د. آية محمد مصطفى</span>} center={false} />

            <p className="text-[#2D1B2E]/75 text-base md:text-lg leading-[1.9] mb-6">
              استشارية التجميل النسائي والتوليد، تقدم رعاية طبية متكاملة تجمع بين الخبرة العلمية الراسخة والفهم العميق لاحتياجات المرأة.
            </p>
            <p className="text-[#2D1B2E]/75 text-base md:text-lg leading-[1.9] mb-8">
              تؤمن د. آية بأن كل سيدة تستحق عناية فاخرة تليق بها — في بيئة آمنة وخاصة تماماً، باستخدام أحدث التقنيات العالمية.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { t: "تخصص دقيق", d: "تجميل نسائي وتوليد" },
                { t: "خصوصية تامة", d: "بيئة آمنة ومحترمة" },
                { t: "تقنيات حديثة", d: "أحدث الأجهزة العالمية" },
                { t: "متابعة مستمرة", d: "رعاية قبل وبعد الجلسة" },
              ].map((f, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-white/60 border border-[#8B1E5B]/8 hover:border-[#D9468F]/40 transition-colors">
                  <div className="mt-1 w-8 h-8 rounded-full bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-[#2D1B2E] text-sm">{f.t}</div>
                    <div className="text-xs text-[#2D1B2E]/60 mt-0.5">{f.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <a href="#booking" className="btn-gradient inline-flex items-center gap-2 px-7 py-3.5 text-sm">
              احجزي استشارتك
              <Icon.Arrow className="w-4 h-4 rotate-180" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ SERVICES ============ */
const services = [
  {
    icon: ServiceIcons.Sparkle,
    title: "تجميل المنطقة الحساسة",
    desc: "حلول متطورة لتجديد وشد المنطقة الحساسة بأحدث التقنيات الآمنة.",
  },
  {
    icon: ServiceIcons.Beauty,
    title: "تفتيح وترطيب",
    desc: "بروتوكولات احترافية للتفتيح والترطيب بمنتجات طبية معتمدة عالمياً.",
  },
  {
    icon: ServiceIcons.Baby,
    title: "متابعة الحمل",
    desc: "رعاية شاملة خلال رحلة الحمل، مع متابعة دقيقة لصحة الأم والجنين.",
  },
  {
    icon: ServiceIcons.Heart,
    title: "صحة المرأة",
    desc: "فحوصات دورية واستشارات طبية شاملة لصحة المرأة في كل المراحل.",
  },
  {
    icon: ServiceIcons.Ribbon,
    title: "العلاج بالليزر",
    desc: "تقنيات ليزر حديثة وآمنة لمختلف احتياجات التجميل النسائي.",
  },
  {
    icon: ServiceIcons.Shield,
    title: "استشارات خاصة",
    desc: "جلسات استشارية سرية في بيئة راقية تضمن خصوصيتك التامة.",
  },
];

function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-gradient-to-b from-[#FCF8FB] to-[#FFF1F7] overflow-hidden">
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#D9468F]/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full bg-[#8B1E5B]/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="reveal">
          <SectionTitle
            eyebrow="خدماتنا"
            title={<>خدمات <span className="text-gradient">مصممة لكِ</span></>}
            subtitle="مجموعة متكاملة من الخدمات الطبية النسائية المتخصصة، بأعلى معايير الجودة والخصوصية."
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className={`reveal luxury-card p-8 md:p-10 group relative overflow-hidden`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Decorative gradient blob */}
              <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-gradient-to-br from-[#8B1E5B]/0 to-[#D9468F]/10 group-hover:from-[#8B1E5B]/10 group-hover:to-[#D9468F]/20 blur-2xl transition-all duration-700" />

              <div className="relative">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] text-white flex items-center justify-center mb-6 shadow-lg shadow-[#D9468F]/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                  <s.icon className="w-8 h-8" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-[#2D1B2E] mb-3 group-hover:text-[#8B1E5B] transition-colors">
                  {s.title}
                </h3>
                <p className="text-[#2D1B2E]/70 text-sm md:text-base leading-relaxed mb-5">
                  {s.desc}
                </p>

                <div className="flex items-center gap-2 text-[#8B1E5B] font-semibold text-sm opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all">
                  اعرفي أكثر
                  <Icon.Arrow className="w-4 h-4 rotate-180" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FEATURES STRIP ============ */
function Features() {
  const items = [
    { icon: Icon.Heart, title: "رعاية شاملة", desc: "متابعة دقيقة في كل خطوة" },
    { icon: Icon.Shield, title: "خصوصية تامة", desc: "سرية كاملة وموثوقة" },
    { icon: Icon.Star, title: "خبرة واحتراف", desc: "أكثر من 10 سنوات من التميز" },
    { icon: Icon.Sparkle, title: "تقنيات حديثة", desc: "أحدث الأجهزة العالمية" },
  ];
  return (
    <section className="py-16 bg-[#2D1B2E] relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((it, i) => (
            <div key={i} className="reveal text-center text-white">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] flex items-center justify-center mb-4 shadow-lg shadow-[#D9468F]/30">
                <it.icon className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-base md:text-lg mb-1">{it.title}</h4>
              <p className="text-white/60 text-xs md:text-sm">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
function Testimonials() {
  const reviews = [
    {
      name: "سارة أ.",
      role: "سيدة",
      text: "تجربة راقية جداً من أول تواصل. الدكتورة آية محترفة ومتفهمة، والعيادة نظيفة وفاخرة. أنصح بها بشدة.",
    },
    {
      name: "نور م.",
      role: "عميلة دائمة",
      text: "أفضل عيادة تعاملت معها. الاهتمام بالتفاصيل والخصوصية شيء غير عادي. شكراً د. آية على كل شيء.",
    },
    {
      name: "مريم ح.",
      role: "زوجة وأم",
      text: "تابعت حملي مع د. آية وكانت متابعة دقيقة ومطمئنة. تشعرين أنك بين يدي أمينة ومحترفة في نفس الوقت.",
    },
  ];
  return (
    <section className="py-24 md:py-32 bg-[#FCF8FB]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="reveal">
          <SectionTitle
            eyebrow="آراء عميلاتنا"
            title={<>ثقة <span className="text-gradient">سيداتنا</span> شرفنا</>}
            subtitle="تجارب حقيقية من سيدات وثقن بنا في أهم لحظاتهن."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="reveal luxury-card p-8 relative"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="absolute top-6 left-6 text-6xl font-serif text-[#D9468F]/20 leading-none">"</div>
              <div className="flex gap-1 mb-4 text-[#D9468F]">
                {[...Array(5)].map((_, j) => (
                  <Icon.Star key={j} className="w-4 h-4" />
                ))}
              </div>
              <p className="text-[#2D1B2E]/80 leading-relaxed mb-6 relative z-10">
                {r.text}
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#8B1E5B]/10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] text-white flex items-center justify-center font-bold">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-bold text-[#2D1B2E] text-sm">{r.name}</div>
                  <div className="text-xs text-[#2D1B2E]/60">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ BOOKING ============ */
function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", service: "استشارة عامة", date: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text =
      `مرحباً د. آية 🌸%0A` +
      `أرغب في حجز موعد:%0A%0A` +
      `الاسم: ${form.name}%0A` +
      `الهاتف: ${form.phone}%0A` +
      `الخدمة: ${form.service}%0A` +
      `التاريخ المفضل: ${form.date || "حسب المتاح"}%0A` +
      `ملاحظات: ${form.message || "—"}`;
    window.open(`https://wa.me/201000000000?text=${text}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="booking" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-[#2D1B2E] via-[#4A1638] to-[#8B1E5B]">
      {/* BG decorative */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#D9468F]/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#8B1E5B]/40 blur-3xl" />
        <div className="absolute inset-0 dot-pattern opacity-10" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left text */}
          <div className="reveal text-white">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-12 h-px bg-[#C9A96E]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] font-semibold">
                حجز موعد
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              احجزي <span className="bg-gradient-to-r from-[#FFD6EC] to-[#D9468F] bg-clip-text text-transparent">استشارتك</span> اليوم
            </h2>
            <p className="text-white/75 text-base md:text-lg leading-relaxed mb-10 max-w-lg">
              املئي النموذج وسنتواصل معكِ عبر واتساب خلال دقائق لتأكيد الموعد. خصوصيتك مضمونة 100%.
            </p>

            <div className="space-y-4">
              {[
                { icon: Icon.Phone, label: "اتصلي بنا", value: "+20 100 000 0000" },
                { icon: Icon.WhatsApp, label: "واتساب", value: "رد فوري على مدار الساعة" },
                { icon: Icon.Clock, label: "مواعيد العمل", value: "السبت - الخميس · 10 ص - 9 م" },
                { icon: Icon.Location, label: "العنوان", value: "القاهرة - مصر الجديدة" },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl glass-dark">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B1E5B] to-[#D9468F] flex items-center justify-center shrink-0">
                    <c.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-white/60">{c.label}</div>
                    <div className="font-semibold text-white">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className="reveal reveal-delay-1">
            <form onSubmit={submit} className="glass rounded-[32px] p-8 md:p-10 shadow-2xl">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-[#FFF1F7] text-[#8B1E5B] text-xs font-bold px-4 py-1.5 rounded-full mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9468F] animate-pulse" />
                  نموذج حجز سريع
                </div>
                <h3 className="text-2xl font-bold text-[#2D1B2E]">معلومات الحجز</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2D1B2E]/70 mb-2 mr-1">الاسم الكامل</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="اكتبي اسمك هنا"
                    className="luxury-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2D1B2E]/70 mb-2 mr-1">رقم الهاتف</label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="01xxxxxxxxx"
                    className="luxury-input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2D1B2E]/70 mb-2 mr-1">الخدمة</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="luxury-input"
                    >
                      <option>استشارة عامة</option>
                      <option>تجميل المنطقة الحساسة</option>
                      <option>تفتيح وترطيب</option>
                      <option>متابعة الحمل</option>
                      <option>العلاج بالليزر</option>
                      <option>صحة المرأة</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2D1B2E]/70 mb-2 mr-1">التاريخ</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="luxury-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2D1B2E]/70 mb-2 mr-1">ملاحظات (اختياري)</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="أي تفاصيل تودين مشاركتها..."
                    className="luxury-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gradient w-full py-4 text-base font-bold flex items-center justify-center gap-2 mt-2"
                >
                  {sent ? (
                    <>تم الإرسال بنجاح ✓</>
                  ) : (
                    <>
                      <Icon.WhatsApp className="w-5 h-5" />
                      إرسال عبر واتساب
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-[#2D1B2E]/50 mt-3">
                  🔒 معلوماتك سرية ولن تُشارك مع أي طرف
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer id="contact" className="relative bg-[#2D1B2E] text-white pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-10" />
      <div className="absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-[#D9468F]/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <Icon.Logo className="w-12 h-12" />
              <div>
                <div className="font-bold text-xl">أنوثة كلينك</div>
                <div className="text-xs text-white/60">للتجميل النسائي والتوليد</div>
              </div>
            </div>
            <p className="text-white/65 text-sm leading-relaxed max-w-md mb-5">
              رحلة من العناية الفاخرة والثقة، تقدّمها د. آية محمد مصطفى بأعلى معايير الجودة والخصوصية.
            </p>
            <div className="flex gap-3">
              {["wa", "ig", "fb"].map((s) => (
                <a
                  key={s}
                  href="https://wa.me/201000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-[#8B1E5B] hover:to-[#D9468F] flex items-center justify-center transition-all"
                  aria-label={s}
                >
                  {s === "wa" ? <Icon.WhatsApp className="w-4 h-4" /> : <Icon.Star className="w-4 h-4" />}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold mb-5 text-sm tracking-wider">روابط سريعة</h4>
            <ul className="space-y-3 text-sm text-white/65">
              {[
                { h: "#home", l: "الرئيسية" },
                { h: "#about", l: "عن الطبيبة" },
                { h: "#services", l: "الخدمات" },
                { h: "#booking", l: "احجزي موعد" },
              ].map((x) => (
                <li key={x.h}>
                  <a href={x.h} className="hover:text-[#D9468F] transition-colors">
                    {x.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-5 text-sm tracking-wider">تواصلي معنا</h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-center gap-2"><Icon.Phone className="w-4 h-4 text-[#D9468F]" /> +20 100 000 0000</li>
              <li className="flex items-center gap-2"><Icon.Location className="w-4 h-4 text-[#D9468F]" /> القاهرة - مصر الجديدة</li>
              <li className="flex items-center gap-2"><Icon.Clock className="w-4 h-4 text-[#D9468F]" /> السبت - الخميس</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-8 text-xs text-white/50">
          <div>© {new Date().getFullYear()} أنوثة كلينك. جميع الحقوق محفوظة.</div>
          <div>صُمم بـ ♡ لخدمة سيدات مصر</div>
        </div>
      </div>
    </footer>
  );
}

/* ============ FLOATING WHATSAPP ============ */
function FloatingWA() {
  return (
    <a
      href="https://wa.me/201000000000"
      target="_blank"
      rel="noreferrer"
      className="floating-wa"
      aria-label="تواصل عبر واتساب"
    >
      <Icon.WhatsApp className="w-7 h-7" />
    </a>
  );
}

/* ============ APP ============ */
export default function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-[#FCF8FB] font-sans text-[#2D1B2E]">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Features />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
