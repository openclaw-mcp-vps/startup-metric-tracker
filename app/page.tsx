export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For Solo Founders &amp; Early-Stage Startups
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Track Key Startup Metrics<br />
          <span className="text-[#58a6ff]">Across All Your Tools</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Connect Stripe, Google Analytics, and more. See your MRR, CAC, and LTV in one clean dashboard — no spreadsheets, no context switching.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Access — $22/mo
        </a>
        <div className="mt-16 grid grid-cols-3 gap-6 text-center">
          {[
            ["MRR", "Monthly Recurring Revenue"],
            ["CAC", "Customer Acquisition Cost"],
            ["LTV", "Lifetime Value"],
          ].map(([metric, label]) => (
            <div key={metric} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-2xl font-bold text-[#58a6ff] mb-1">{metric}</div>
              <div className="text-xs text-[#8b949e]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$22</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Stripe MRR & revenue sync",
              "Google Analytics traffic data",
              "CAC & LTV calculations",
              "Real-time KPI dashboard",
              "Email digest reports",
              "Cancel anytime",
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-base"
          >
            Start Tracking Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            [
              "Which tools does it connect to?",
              "Currently supports Stripe for revenue metrics and Google Analytics for traffic data. More integrations are added regularly.",
            ],
            [
              "Do I need technical skills to set it up?",
              "No. Setup takes under 5 minutes — just connect your accounts via OAuth and your metrics start populating immediately.",
            ],
            [
              "Can I cancel anytime?",
              "Yes. There are no long-term contracts. Cancel your subscription at any time from your account settings.",
            ],
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Startup Metric Tracker. All rights reserved.
      </footer>
    </main>
  );
}
