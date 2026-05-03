export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Local SEO Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Find and Fix Local Business<br />
          <span className="text-[#58a6ff]">Citation Errors Fast</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Scan 50+ directories for NAP (Name, Address, Phone) inconsistencies.
          Get a prioritized action plan with direct links to fix every listing.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {["Google My Business", "Yelp", "Yellow Pages", "Bing Places", "Apple Maps", "50+ more"].map((d) => (
            <span key={d} className="bg-[#161b22] border border-[#30363d] text-sm px-3 py-1 rounded-full">{d}</span>
          ))}
        </div>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors"
        >
          Start Audit — $14/mo
        </a>
        <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🔍", title: "Deep Scan", desc: "Crawls 50+ citation sources automatically" },
            { icon: "⚠️", title: "NAP Mismatch Detection", desc: "Flags every name, address & phone discrepancy" },
            { icon: "✅", title: "Fix-It Checklist", desc: "Prioritized list with direct links to each listing" }
          ].map((f) => (
            <div key={f.title}>
              <div className="text-3xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$14<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to dominate local search</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Scan 50+ citation directories",
              "Unlimited business locations",
              "NAP inconsistency reports",
              "Prioritized fix-it action plan",
              "Direct links to each listing",
              "Monthly re-scan & alerts"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "What is a citation and why does it matter for local SEO?",
              a: "A citation is any online mention of your business name, address, and phone number. Inconsistent citations confuse search engines and hurt your local rankings. Fixing them is one of the highest-ROI local SEO tasks."
            },
            {
              q: "Which directories does the tool scan?",
              a: "We scan 50+ sources including Google My Business, Yelp, Yellow Pages, Bing Places, Apple Maps, Foursquare, TripAdvisor, Facebook, and dozens of niche and regional directories."
            },
            {
              q: "How quickly will I see results after fixing citations?",
              a: "Most businesses see ranking improvements within 4–8 weeks of fixing major NAP inconsistencies. The tool re-scans monthly so you can track progress over time."
            }
          ].map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Local SEO Citation Audit Tool. All rights reserved.
      </footer>
    </main>
  );
}
