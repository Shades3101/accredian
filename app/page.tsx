import { Footer } from "@/components/footer";
import { LeadForm } from "@/components/lead-form";
import { Navbar } from "@/components/navbar";

const navItems = [
  { label: "Programs", href: "#programs" },
  { label: "Why Accredian", href: "#why-us" },
  { label: "Impact", href: "#impact" },
  { label: "Testimonials", href: "#testimonials" },
];

const programCards = [
  {
    title: "Leadership Accelerator",
    text: "Build future-ready managers through blended modules, live labs, and practical assessments.",
  },
  {
    title: "Tech Upskilling Tracks",
    text: "Role-based learning journeys for frontend, backend, data, and cloud teams with measurable outcomes.",
  },
  {
    title: "Early Career Foundations",
    text: "Structured onboarding programs to improve productivity, retention, and team alignment.",
  },
];

const impactMetrics = [
  { label: "Enterprise Learners", value: "75K+" },
  { label: "Hiring Partners", value: "300+" },
  { label: "Avg. Completion Rate", value: "92%" },
  { label: "NPS from Teams", value: "4.8/5" },
];

export default function Home() {
  return (
    <div className="text-slate-900">
      <Navbar items={navItems} />

      <main>
        <section id="home" className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
              Enterprise Learning Solutions
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 lg:text-5xl">
              Upskill teams with outcome-first programs that scale
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Recreate business impact with structured learning tracks, expert mentorship, and measurable progress dashboards.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">
                Speak with us
              </a>
              <a href="#programs" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400">
                Explore programs
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-cyan-500 p-8 text-white shadow-xl">
            <p className="text-sm uppercase tracking-widest text-blue-100">Trusted by high-growth companies</p>
            <h2 className="mt-4 text-2xl font-semibold">Build a workforce that adapts faster</h2>
            <p className="mt-4 text-sm leading-relaxed text-blue-100">
              Curriculum aligned to business goals, periodic skill benchmarking, and support from dedicated customer success managers.
            </p>
          </div>
        </section>

        <section id="programs" className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Programs built for enterprise outcomes</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {programCards.map((card) => (
              <article key={card.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="why-us" className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-8">
          <div className="rounded-3xl bg-slate-900 px-8 py-10 text-slate-100">
            <h2 className="text-3xl font-bold tracking-tight">Why teams choose Accredian Enterprise</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div>
                <h3 className="text-lg font-semibold text-white">Custom Learning Paths</h3>
                <p className="mt-2 text-sm text-slate-300">Programs map to real job families and business priorities.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Mentor-Led Cohorts</h3>
                <p className="mt-2 text-sm text-slate-300">Interactive sessions, projects, and office hours improve completion.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Live Progress Dashboards</h3>
                <p className="mt-2 text-sm text-slate-300">Track learner progress and skill growth across teams in one place.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="impact" className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Learning impact at a glance</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {impactMetrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200">
                <p className="text-3xl font-bold text-blue-700">{metric.value}</p>
                <p className="mt-2 text-sm text-slate-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8">
            <h2 className="text-3xl font-bold tracking-tight">What our partners say</h2>
            <p className="mt-5 text-base text-slate-600">
              &quot;Accredian helped us build a structured upskilling engine for our engineering team. The hands-on format and reporting clarity made adoption easy.&quot;
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-800">Head of Talent Development, SaaS Enterprise</p>
          </div>
        </section>

        <section id="contact" className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Ready to launch your team upskilling program?</h2>
            <p className="mt-4 text-slate-600">
              Tell us your goals, current team structure, and learning priorities. We will share a tailored rollout plan.
            </p>
          </div>
          <LeadForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}
