import React from "react";


export const HomePage: React.FC = () => {
  const products = React.useMemo(
    () => [
      { title: "Product One", desc: "High-quality solutions designed for performance." },
      { title: "Product Two", desc: "Reliable tools built for modern needs." },
      { title: "Product Three", desc: "Trusted by professionals worldwide." },
    ],
    []
  );

  return (
    <main className="flex-1 p-12 space-y-32 bg-gray-50">
      <header className="md:hidden fixed top-0 left-0 right-0 bg-white shadow p-4 flex justify-between items-center z-50 border-b border-gray-200">
        <h2 className="text-xl font-bold text-green-900">ESDAN</h2>
        <button aria-label="Open menu" className="p-2">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </header>

      <section id="about" className="scroll-mt-20 pt-6">
        <div className="bg-white shadow-md rounded-xl p-10 border border-gray-200">
          <h1 className="text-5xl font-bold text-green-900 mb-4">Welcome to ESDAN</h1>
          <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">Delivering quality, reliability and innovation. Learn how our services empower organizations worldwide.</p>
        </div>
      </section>

      <section id="objectives" className="scroll-mt-20">
        <h2 className="text-4xl font-bold text-green-800 mb-6">Our Objectives</h2>
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 max-w-4xl">
          <p className="text-lg text-gray-700 leading-relaxed">Our objectives are centered on providing stable, scalable and secure solutions to our partners and customers.</p>
        </div>
      </section>

      <section id="mission" className="scroll-mt-20">
        <h2 className="text-4xl font-bold text-green-800 mb-10">Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <article key={idx} className="bg-white p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-2xl font-semibold text-green-900 mb-2">{product.title}</h3>
              <p className="text-gray-600">{product.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="membership" className="scroll-mt-20">
        <h2 className="text-4xl font-bold text-green-800 mb-6">Membership & Eligibility</h2>
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 max-w-3xl">
          <p className="text-lg text-gray-700 leading-relaxed">Details on membership criteria and how to become a partner.</p>
        </div>
      </section>

      <section id="targets" className="scroll-mt-20">
        <h2 className="text-4xl font-bold text-green-800 mb-6">Targets</h2>
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 max-w-3xl">
          <p className="text-lg text-gray-700 leading-relaxed">Short- and long-term targets that drive our roadmap.</p>
        </div>
      </section>

      <section id="liaisons" className="scroll-mt-20">
        <h2 className="text-4xl font-bold text-green-800 mb-6">Liaison Partners</h2>
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 max-w-3xl">
          <p className="text-lg text-gray-700 leading-relaxed">A curated list of our trusted liaison partners.</p>
        </div>
      </section>

      <section id="executives" className="scroll-mt-20">
        <h2 className="text-4xl font-bold text-green-800 mb-6">Executives</h2>
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 max-w-3xl">
          <p className="text-lg text-gray-700 leading-relaxed">Leadership team and executive bios.</p>
        </div>
      </section>

      <section id="HelpDesk" className="scroll-mt-20">
        <h2 className="text-4xl font-bold text-green-800 mb-6">Help Desk</h2>
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 max-w-3xl">
          <p className="text-lg text-gray-700 leading-relaxed">Find answers to common questions or reach out for support.</p>
        </div>
      </section>
    </main>
  );
};