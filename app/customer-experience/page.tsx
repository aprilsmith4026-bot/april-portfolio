import Link from "next/link";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Customer & Partner Experience | April Smith",
  description: "Customer training, implementation, carrier communication, and operational problem solving.",
};

const experiences = [
  {
    title: "Customer implementation & adoption",
    detail: "I delivered account-specific transportation management system training to customers, vendors, carriers, and internal users. I prepared demonstrations, explained business rules, created how-to guides and videos, and helped users transition to live operations.",
    href: "/work/tms-implementation",
    link: "Explore TMS implementation",
  },
  {
    title: "Trading partner coordination",
    detail: "I worked with carriers during EDI testing and migration, coordinated production cutovers, communicated readiness and next steps, and helped investigate issues following the transition.",
    href: "/work/edi-migration",
    link: "Explore integration migration",
  },
  {
    title: "Carrier communication & freight billing",
    detail: "In accounts payable, I worked with carriers on freight billing inquiries, researched discrepancies and accessorial exceptions, and coordinated resolution with the appropriate internal teams.",
  },
  {
    title: "Cargo claims",
    detail: "My cargo claims experience developed my ability to communicate about sensitive operational issues, organize information, and work with stakeholders toward resolution.",
  },
];

export default function CustomerExperience() {
  return (
    <main className={`${roboto.className} min-h-screen bg-white text-zinc-950`}>
      <header className="bg-black text-white">
        <div className="mx-auto max-w-6xl px-8 py-12 sm:py-16">
          <Link href="/" className="text-sm font-medium text-zinc-400 hover:text-white">← Back to portfolio</Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.22em] text-sky-400">Customer &amp; Partner Experience</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">Connecting people, processes, and technology.</h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-zinc-300">My experience goes beyond technical integrations. I help customers and business partners understand systems, navigate operational changes, and resolve problems.</p>
          <div className="mt-12 grid gap-6 border-t border-zinc-800 pt-8 sm:grid-cols-3">
            {[
              ["200+", "Accounts supported through implementation activities"],
              ["300+", "Hours of customer and internal training"],
              ["90%+", "Active EDI traffic migrated in a coordinated team effort"],
            ].map(([value, label]) => (
              <div key={value}><p className="text-3xl font-bold">{value}</p><p className="mt-2 text-sm leading-6 text-zinc-400">{label}</p></div>
            ))}
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-8 py-16">
        <h2 className="text-3xl font-bold tracking-tight">Where I worked directly with people</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {experiences.map((item) => (
            <article key={item.title} className="border-t border-zinc-300 pt-6">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-zinc-700">{item.detail}</p>
              {item.href && <Link href={item.href} className="mt-4 inline-block font-medium text-blue-700 hover:underline">{item.link} →</Link>}
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-8 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">How I work</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Make the complex clear.</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Understand the issue", "Listen, clarify the business need, and distinguish symptoms from the underlying problem."],
              ["Explain the next step", "Translate technical details into practical instructions that make sense to the person using the process."],
              ["Follow through", "Coordinate with the appropriate teams, validate the outcome, and communicate what happens next."],
            ].map(([title, detail]) => (
              <article key={title} className="border-t border-zinc-300 pt-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-zinc-700">{detail}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-8 py-16">
        <h2 className="text-3xl font-bold tracking-tight">Building better experiences through process improvement</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-700">I look for opportunities to reduce manual work, make ownership clear, and improve the way teams serve their business partners. My process improvement work complements my direct customer and carrier experience.</p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
          <Link href="/work/edi-onboarding" className="font-medium text-blue-700 hover:underline">Onboarding automation →</Link>
          <Link href="/work/edi-operations" className="font-medium text-blue-700 hover:underline">Workflow optimization →</Link>
          <Link href="/work/shared-inbox" className="font-medium text-blue-700 hover:underline">Shared inbox consolidation →</Link>
        </div>
      </section>
      <footer className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-8 py-10">
          <Link href="/#selected-work" className="font-semibold text-blue-700 hover:underline">Back to Selected Work</Link>
          <a href="mailto:aprilsmith4026@gmail.com" className="font-semibold text-blue-700 hover:underline">Contact April</a>
        </div>
      </footer>
    </main>
  );
}
