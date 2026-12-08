import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const tools = [
  { icon: "✍️", name: "AI Writer", desc: "Articles, blogs, YouTube scripts, captions, emails and SEO content in Hindi, English, Marathi or Hinglish." },
  { icon: "📈", name: "AI Business Planner", desc: "Business ideas, plans, SWOT analysis, startup cost estimates and projections with clear assumptions." },
  { icon: "📣", name: "AI Marketing Assistant", desc: "Social posts, ad copy, video hooks, hashtags and content calendars." },
  { icon: "💬", name: "AI Assistant", desc: "Ask questions, brainstorm, summarize, translate and get step-by-step guidance." },
];

const plans = [
  { name: "Free", price: "₹0", note: "forever", features: ["Limited daily generations", "Basic AI tools", "Standard access"], cta: "Start free", highlight: false },
  { name: "Pro", price: "₹299", note: "per month", features: ["Higher usage limits", "All AI tools", "Generation history"], cta: "Choose Pro", highlight: true },
  { name: "Premium", price: "₹599", note: "per month", features: ["Highest usage allowance", "Priority processing where supported", "Advanced tools and features"], cta: "Choose Premium", highlight: false },
];

const faqs = [
  { q: "Is AI HUB free to start?", a: "Yes. The Free plan has limited daily generations so you can try the tools." },
  { q: "Which languages are supported?", a: "Hindi, English, Marathi and Hinglish." },
  { q: "Can I cancel anytime?", a: "Paid plans are planned with monthly and yearly billing and cancellation support." },
  { q: "Are prices final?", a: "No. Prices shown are proposed and may change before launch." },
];

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-4 pb-16 pt-14 text-center md:pt-24">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(139,92,246,0.3),transparent),radial-gradient(40%_40%_at_85%_20%,rgba(34,211,238,0.15),transparent)]" />
          <p className="mx-auto mb-4 w-fit rounded-full border border-line bg-surface px-3 py-1 text-xs text-slate-300">One account. Four AI tools.</p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
            Your all-in-one <span className="gradient-text">AI productivity</span> platform
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-slate-400 md:text-lg">
            Write content, plan your business, market your brand and get answers in your own language, all from one place.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/register" className="btn-primary">Get started free</Link>
            <a href="#tools" className="btn-ghost">Explore tools</a>
          </div>
        </section>

        <section id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
          <h2 className="text-center text-3xl font-bold text-white">Everything you need</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {tools.map((t) => (
              <article key={t.name} className="card transition hover:border-brand-purple/60">
                <div className="text-2xl" aria-hidden>{t.icon}</div>
                <h3 className="mt-3 text-lg font-semibold text-white">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{t.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
          <h2 className="text-center text-3xl font-bold text-white">Simple pricing</h2>
          <p className="mt-2 text-center text-sm text-slate-500">Proposed prices, subject to change. Yearly billing will be added later.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`card flex flex-col ${p.highlight ? "border-brand-purple" : ""}`}>
                <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                <p className="mt-3"><span className="text-4xl font-extrabold text-white">{p.price}</span> <span className="text-sm text-slate-500">{p.note}</span></p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-300">
                  {p.features.map((f) => <li key={f}>✓ {f}</li>)}
                </ul>
                <Link to="/register" className={`mt-6 ${p.highlight ? "btn-primary" : "btn-ghost"}`}>{p.cta}</Link>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-14">
          <h2 className="text-center text-3xl font-bold text-white">FAQ</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="card !p-4">
                <summary className="cursor-pointer font-medium text-white">{f.q}</summary>
                <p className="mt-2 text-sm text-slate-400">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="px-4 pb-20 text-center">
          <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-gradient-to-br from-brand-purple/20 to-brand-cyan/10 p-10">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Ready to build faster?</h2>
            <Link to="/register" className="btn-primary mt-6">Create free account</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
