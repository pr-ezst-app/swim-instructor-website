import { useState } from "react";
import Icon from "@/components/ui/icon";
import { Button } from "@/components/ui/button";

type IN = Parameters<typeof Icon>[0]["name"];

const HERO_IMG = "https://cdn.ezst.app/projects/74b00588-99e6-4707-9fca-b27b2425dbe9/files/7e90eca8-3073-4bfb-a700-09ac07ba47a9.jpg";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const PROGRAMS = [
  {
    level: "Beginner",
    color: "bg-emerald-100 text-emerald-700",
    icon: "Waves",
    title: "Water Introduction",
    age: "Ages 3–7",
    description:
      "A gentle, nurturing start for young swimmers. Kids learn to feel comfortable in water, basic floating, kicking, and breath control through games and positive reinforcement.",
    skills: ["Water comfort", "Floating & buoyancy", "Arm & leg coordination", "Breath control basics"],
  },
  {
    level: "Intermediate",
    color: "bg-blue-100 text-blue-700",
    icon: "Zap",
    title: "Stroke Development",
    age: "Ages 6–12",
    description:
      "For swimmers who already know the basics. Focus on refining freestyle and backstroke technique, building endurance, and introducing breaststroke.",
    skills: ["Freestyle refinement", "Backstroke technique", "Breaststroke intro", "Flip turns"],
  },
  {
    level: "Advanced",
    color: "bg-violet-100 text-violet-700",
    icon: "Trophy",
    title: "Competitive Excellence",
    age: "Ages 10+",
    description:
      "High-performance training for competitive swimmers. Master all four strokes, starts, turns, and race strategy. Tailored programs for swimmers aiming for team or competitive events.",
    skills: ["All 4 strokes mastered", "Starts & turns", "Race pacing strategy", "Endurance training"],
  },
];

const SERVICES = [
  { icon: "User", title: "Private Lessons", desc: "One-on-one focused coaching tailored to your pace and goals." },
  { icon: "Users", title: "Group Classes", desc: "Small groups of 3–5 for an engaging, social learning experience." },
  { icon: "Baby", title: "Parent & Tot", desc: "Bond with your little one while introducing them to water safety." },
  { icon: "Award", title: "Adult Beginner", desc: "Never too late! Friendly, judgment-free lessons for adults." },
  { icon: "Shield", title: "Water Safety", desc: "Essential life-saving skills and survival swimming techniques." },
  { icon: "Calendar", title: "Swim Camps", desc: "Intensive week-long summer camps for rapid skill development." },
];

const PRICING = [
  {
    name: "Single",
    price: "$65",
    per: "per lesson",
    features: ["1 private lesson (45 min)", "Personalized feedback", "Progress notes", "Flexible scheduling"],
    highlight: false,
  },
  {
    name: "Monthly Pack",
    price: "$220",
    per: "8 lessons/month",
    features: ["8 lessons (45 min each)", "Progress tracking", "Email support", "Priority booking", "Free makeup lesson"],
    highlight: true,
  },
  {
    name: "Group Class",
    price: "$35",
    per: "per session",
    features: ["45-min group session", "Max 5 students", "Fun, social setting", "Weekly schedule"],
    highlight: false,
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    text: "My daughter went from terrified of water to swimming laps in just 3 months. The patience and encouragement made all the difference.",
    stars: 5,
  },
  {
    name: "James T.",
    text: "As an adult beginner I was nervous, but the lessons were so welcoming. I can actually swim properly now!",
    stars: 5,
  },
  {
    name: "Linda K.",
    text: "Both my kids are enrolled. The structured levels mean they're always challenged but never overwhelmed. Highly recommend!",
    stars: 5,
  },
];

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", level: "", message: "" });

  const handleScroll = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full wave-bg flex items-center justify-center">
              <Icon name="Waves" size={16} className="text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-[#1a8bb5]">SwimPro</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => handleScroll(l.href)}
                className="nav-link text-sm font-medium text-foreground/70 hover:text-[#1a8bb5]"
              >
                {l.label}
              </button>
            ))}
          </div>

          <Button
            className="hidden md:flex wave-bg text-white hover:opacity-90 border-0"
            onClick={() => handleScroll("#booking")}
          >
            Book a Lesson
          </Button>

          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-border px-4 pb-4 pt-2 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => handleScroll(l.href)}
                className="text-left py-2 text-sm font-medium text-foreground/70 hover:text-[#1a8bb5]"
              >
                {l.label}
              </button>
            ))}
            <Button
              className="wave-bg text-white mt-2 border-0"
              onClick={() => handleScroll("#booking")}
            >
              Book a Lesson
            </Button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 wave-bg water-pattern" />
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: `url(${HERO_IMG})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0 wave-bg opacity-70" />

        <div className="absolute w-64 h-64 rounded-full border border-white/20 top-20 right-20 ripple" style={{ animationDelay: "0s" }} />
        <div className="absolute w-48 h-48 rounded-full border border-white/15 bottom-32 left-10 ripple" style={{ animationDelay: "1.2s" }} />
        <div className="absolute w-32 h-32 rounded-full border border-white/10 top-1/3 left-1/4 ripple" style={{ animationDelay: "0.6s" }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white section-fade">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-6">
              <Icon name="Star" size={14} className="text-yellow-300" />
              <span>Certified Professional Swim Instructor</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-4">
              Learn to Swim<br />
              <span className="text-yellow-300">with Confidence</span>
            </h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-md">
              Friendly, professional swim lessons for all ages and skill levels — from first splashes to competitive strokes.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 font-semibold text-base px-8 border-0"
                onClick={() => handleScroll("#booking")}
              >
                Book Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/60 text-white hover:bg-white/10 bg-transparent text-base px-8"
                onClick={() => handleScroll("#services")}
              >
                Explore Programs
              </Button>
            </div>

            <div className="flex gap-8 mt-10">
              {[["200+", "Students Taught"], ["8 yrs", "Experience"], ["98%", "Satisfaction"]].map(([num, lbl]) => (
                <div key={lbl}>
                  <div className="font-display text-2xl font-bold text-white">{num}</div>
                  <div className="text-white/60 text-xs mt-0.5">{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:block relative section-fade" style={{ animationDelay: "0.2s" }}>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img src={HERO_IMG} alt="Swim Lesson" className="w-full h-80 object-cover" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <Icon name="CheckCircle" size={20} className="text-emerald-600" />
              </div>
              <div>
                <div className="font-semibold text-sm text-foreground">Next class available</div>
                <div className="text-xs text-muted-foreground">Tomorrow, 10:00 AM</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-background">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="relative rounded-3xl overflow-hidden">
              <img src={HERO_IMG} alt="Instructor" className="w-full h-96 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                <div className="flex items-center gap-2">
                  <Icon name="Award" size={16} className="text-[#1a8bb5]" />
                  <span className="text-sm font-semibold">Red Cross Certified</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[#1a8bb5] font-semibold text-sm uppercase tracking-widest mb-3">About Me</p>
            <h2 className="font-display text-4xl font-bold text-foreground mb-5 leading-snug">
              Your Friendly Guide to the Water
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Hi! I'm a certified professional swim instructor with over 8 years of experience helping swimmers of all ages discover the joy of the water. My teaching philosophy centers on building confidence first — technique follows naturally.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Whether you're a nervous 3-year-old, an adult who never learned, or a competitive teen looking to sharpen their strokes — I create a safe, encouraging space where every swimmer thrives.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "GraduationCap", text: "Red Cross Certified" },
                { icon: "Heart", text: "Child-Safe Background Check" },
                { icon: "Users", text: "All Ages Welcome" },
                { icon: "Clock", text: "Flexible Scheduling" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#e8f6fc] flex items-center justify-center flex-shrink-0">
                    <Icon name={icon as IN} size={16} className="text-[#1a8bb5]" />
                  </div>
                  <span className="text-sm font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="services" className="py-24 bg-[#e8f6fc]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-[#1a8bb5] font-semibold text-sm uppercase tracking-widest mb-3">Programs</p>
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">From First Splash to Full Stroke</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Structured levels that meet each swimmer where they are and take them further than they imagined.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {PROGRAMS.map((p) => (
              <div key={p.level} className="bg-white rounded-3xl p-6 shadow-sm border border-border card-hover">
                <div className="flex items-center justify-between mb-4">
                  <span className={`badge-level ${p.color}`}>{p.level}</span>
                  <div className="w-10 h-10 rounded-full bg-[#e8f6fc] flex items-center justify-center">
                    <Icon name={p.icon as IN} size={18} className="text-[#1a8bb5]" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold mb-1">{p.title}</h3>
                <p className="text-xs text-muted-foreground mb-3 font-medium">{p.age}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.description}</p>
                <ul className="space-y-2">
                  {p.skills.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <Icon name="Check" size={14} className="text-[#1a8bb5] flex-shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-5 flex gap-4 border border-border card-hover">
                <div className="w-10 h-10 rounded-xl wave-bg flex items-center justify-center flex-shrink-0">
                  <Icon name={s.icon as IN} size={18} className="text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">{s.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-[#1a8bb5] font-semibold text-sm uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">Simple, Transparent Rates</h2>
          <p className="text-muted-foreground max-w-md mx-auto">No hidden fees. Invest in skills that last a lifetime.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PRICING.map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl p-7 border card-hover relative overflow-hidden ${
                p.highlight
                  ? "wave-bg text-white border-transparent shadow-xl"
                  : "bg-white border-border"
              }`}
            >
              {p.highlight && (
                <div className="absolute top-4 right-4">
                  <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
                </div>
              )}
              <p className={`text-sm font-semibold mb-2 ${p.highlight ? "text-white/70" : "text-muted-foreground"}`}>{p.name}</p>
              <div className="flex items-end gap-1 mb-1">
                <span className={`font-display text-4xl font-bold ${p.highlight ? "text-white" : "text-foreground"}`}>{p.price}</span>
              </div>
              <p className={`text-xs mb-6 ${p.highlight ? "text-white/60" : "text-muted-foreground"}`}>{p.per}</p>

              <ul className="space-y-3 mb-7">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Icon name="Check" size={14} className={p.highlight ? "text-yellow-300" : "text-[#1a8bb5]"} />
                    <span className={p.highlight ? "text-white/90" : ""}>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full font-semibold border-0 ${
                  p.highlight
                    ? "bg-white text-[#1a8bb5] hover:bg-white/90"
                    : "wave-bg text-white hover:opacity-90"
                }`}
                onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 bg-[#e8f6fc]/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[#1a8bb5] font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="font-display text-3xl font-bold">What Parents & Students Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-border card-hover">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Icon key={i} name="Star" size={14} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">"{t.text}"</p>
                <p className="font-semibold text-sm">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[#1a8bb5] font-semibold text-sm uppercase tracking-widest mb-3">Book a Lesson</p>
            <h2 className="font-display text-4xl font-bold text-foreground mb-4 leading-snug">
              Ready to Make a Splash?
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Fill out the form and I'll get back to you within 24 hours to schedule your first lesson. The first trial lesson is free for new students!
            </p>

            <div className="space-y-4">
              {[
                { icon: "MapPin", text: "Indoor pool, heated year-round" },
                { icon: "Clock", text: "Lessons available 7 days a week" },
                { icon: "Phone", text: "Quick response within 24 hours" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#e8f6fc] flex items-center justify-center">
                    <Icon name={icon as IN} size={16} className="text-[#1a8bb5]" />
                  </div>
                  <span className="text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-border">
            <h3 className="font-display text-xl font-semibold mb-6">Request Your Free Trial</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    placeholder="Jane Smith"
                    className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a8bb5]/40 bg-background"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">Phone</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a8bb5]/40 bg-background"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Email</label>
                <input
                  type="email"
                  placeholder="jane@example.com"
                  className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a8bb5]/40 bg-background"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Skill Level</label>
                <select
                  className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a8bb5]/40 bg-background"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                >
                  <option value="">Select a level...</option>
                  <option value="beginner">Beginner (no experience)</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced / Competitive</option>
                  <option value="adult">Adult Beginner</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Message (optional)</label>
                <textarea
                  rows={3}
                  placeholder="Tell me about your goals or questions..."
                  className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a8bb5]/40 bg-background resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full wave-bg text-white border-0 hover:opacity-90 py-3 text-sm font-semibold">
                Book My Free Trial Lesson
              </Button>
              <p className="text-center text-xs text-muted-foreground">No payment required. I'll confirm within 24 hours.</p>
            </form>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 wave-bg water-pattern">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-3">Have Questions?</h2>
          <p className="text-white/70 mb-8 max-w-md mx-auto">Reach out anytime — I'm happy to chat about programs, scheduling, or anything else.</p>

          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { icon: "Mail", label: "Email", value: "hello@swimpro.com" },
              { icon: "Phone", label: "Phone", value: "+1 (555) 123-4567" },
              { icon: "Instagram", label: "Instagram", value: "@swimpro" },
            ].map(({ icon, label, value }) => (
              <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-white border border-white/20">
                <Icon name={icon as IN} size={20} className="mx-auto mb-2 text-yellow-300" />
                <p className="text-xs text-white/60 mb-1">{label}</p>
                <p className="font-medium text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full wave-bg flex items-center justify-center">
              <Icon name="Waves" size={14} className="text-white" />
            </div>
            <span className="font-display font-semibold text-[#5ec8ed]">SwimPro</span>
          </div>
          <p className="text-white/40 text-xs">© 2024 SwimPro. All rights reserved.</p>
          <div className="flex gap-4">
            {NAV_LINKS.slice(0, 4).map((l) => (
              <button
                key={l.label}
                onClick={() => handleScroll(l.href)}
                className="text-xs text-white/40 hover:text-white/80 transition-colors"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}