import { useState } from 'react';

export default function MesaMedicalPeptideWebsiteMockup() {
  const [selectedDose, setSelectedDose] = useState('5 MG');
  const [recoveryStackSelected, setRecoveryStackSelected] = useState(true);
  const [nadSelected, setNadSelected] = useState(true);

  const vialImages = {
    semaglutide: {
      '2.5 MG': '/images/semaglutide-2.5mg.png',
      '5 MG': '/images/semaglutide-5mg.png',
      '10 MG': '/images/semaglutide-10mg.png',
      '20 MG': '/images/semaglutide-20mg.png',
    },
    tirzepatide: {
      '10 MG': '/images/tirzepatide-10mg.png',
      '20 MG': '/images/tirzepatide-20mg.png',
      '30 MG': '/images/tirzepatide-30mg.png',
    },
    retatrutide: {
      '5 MG': '/images/retatrutide-5mg.png',
      '10 MG': '/images/retatrutide-10mg.png',
      '20 MG': '/images/retatrutide-20mg.png',
    },
    sermorelin: { '5 MG': '/images/sermorelin-5mg.png' },
    ipamorelin: {
      '5 MG': '/images/ipamorelin-5mg.png',
      '10 MG': '/images/ipamorelin-10mg.png',
    },
    nad: { '500 MG': '/images/nad-500mg.png' },
    tb500: {
      '5 MG': '/images/tb500-5mg.png',
      '10 MG': '/images/tb500-10mg.png',
    },
    bpc157: {
      '5 MG': '/images/bpc-157-5mg.png',
      '10 MG': '/images/bpc-157-10mg.png',
    },
    ghkcu: { '100 MG': '/images/ghk-cu-100mg.png' },
    wolverine: { '20 MG': '/images/wolverine-stack-20mg.png' },
  };

  const semaglutideImages = vialImages.semaglutide;

  const getBasePrice = () => {
    if (selectedDose === '2.5 MG') return 189;
    if (selectedDose === '5 MG') return 125;
    if (selectedDose === '10 MG') return 150;
    return 175;
  };

  const total = () => getBasePrice() + (nadSelected ? 110 : 0) + (recoveryStackSelected ? 249 : 0);

  const trustPoints = ['Clinically guided plans', 'Fast discreet shipping', 'No membership fees', 'Ongoing support'];

  const featuredProducts = [
    {
      name: 'Semaglutide',
      desc: 'Appetite control and steady weight loss support.',
      price: 'Starting at $125',
      badge: 'Most Popular',
      doses: ['2.5 MG', '5 MG', '10 MG', '20 MG'],
      image: vialImages.semaglutide['5 MG'],
    },
    {
      name: 'Tirzepatide',
      desc: 'Dual-action support for stronger metabolic results.',
      price: 'Starting at $150',
      badge: 'Enhanced Results',
      doses: ['10 MG', '20 MG', '30 MG'],
      image: vialImages.tirzepatide['10 MG'],
    },
    {
      name: 'Retatrutide',
      desc: 'Advanced next-generation weight loss support.',
      price: 'Starting at $185',
      badge: 'Advanced Support',
      doses: ['5 MG', '10 MG', '20 MG'],
      image: vialImages.retatrutide['5 MG'],
    },
  ];

  const productPages = [
    { name: 'Semaglutide', accent: 'Weight Loss', price: 'From $125', doses: ['2.5 MG', '5 MG', '10 MG', '20 MG'], image: vialImages.semaglutide['5 MG'], description: 'Semaglutide supports appetite regulation and helps reduce cravings so patients can stay consistent with long-term weight loss goals.', benefits: ['Reduced hunger', 'Improved portion control', 'Steady weight loss', 'Provider-guided plan'] },
    { name: 'Tirzepatide', accent: 'Weight Loss', price: 'From $150', doses: ['10 MG', '20 MG', '30 MG'], image: vialImages.tirzepatide['10 MG'], description: 'Tirzepatide provides dual-action appetite and metabolic support for patients seeking stronger results.', benefits: ['Stronger appetite support', 'Metabolic support', 'Progressive dosing'] },
    { name: 'Retatrutide', accent: 'Advanced', price: 'From $185', doses: ['5 MG', '10 MG', '20 MG'], image: vialImages.retatrutide['5 MG'], description: 'Retatrutide is positioned as an advanced option for patients seeking premium weight loss support.', benefits: ['Advanced appetite control', 'Premium support', 'High-performance option'] },
    { name: 'BPC-157', accent: 'Recovery', price: 'From $95', doses: ['5 MG', '10 MG'], image: vialImages.bpc157['5 MG'], description: 'BPC-157 supports recovery, healing, tissue repair, and gut health.', benefits: ['Recovery support', 'Tissue repair', 'Gut support'] },
    { name: 'TB-500', accent: 'Recovery', price: 'From $95', doses: ['5 MG', '10 MG'], image: vialImages.tb500['5 MG'], description: 'TB-500 supports mobility, recovery, and performance consistency.', benefits: ['Mobility support', 'Recovery support', 'Performance support'] },
    { name: 'Sermorelin', accent: 'Wellness', price: 'From $100', doses: ['5 MG'], image: vialImages.sermorelin['5 MG'], description: 'Sermorelin supports sleep, recovery, and natural hormone optimization.', benefits: ['Sleep support', 'Recovery', 'Hormone optimization'] },
    { name: 'Ipamorelin', accent: 'Wellness', price: 'From $125', doses: ['5 MG', '10 MG'], image: vialImages.ipamorelin['5 MG'], description: 'Ipamorelin supports growth hormone release, recovery, sleep, and body composition.', benefits: ['GH support', 'Recovery', 'Sleep quality'] },
    { name: 'NAD+', accent: 'Wellness', price: 'From $110', doses: ['500 MG'], image: vialImages.nad['500 MG'], description: 'NAD+ supports cellular energy, focus, clarity, and wellness optimization.', benefits: ['Energy', 'Focus', 'Cellular health'] },
    { name: 'GHK-CU Glow', accent: 'Aesthetic', price: 'From $95', doses: ['100 MG'], image: vialImages.ghkcu['100 MG'], description: 'GHK-CU Glow supports skin, hair, collagen, and aesthetic wellness.', benefits: ['Skin support', 'Collagen', 'Glow'] },
    { name: 'Wolverine Stack', accent: 'Recovery', price: 'From $115', doses: ['20 MG'], image: vialImages.wolverine['20 MG'], description: 'Wolverine Stack is a simplified recovery stack for healing, mobility, and performance.', benefits: ['Enhanced recovery', 'Mobility', 'Healing support'] },
  ];

  const services = ['Medical Weight Loss', 'Red Light Therapy', 'IV Therapy', 'Neuropathy Care', '3D Body Scanner'];

  return (
    <div className="min-h-screen bg-[#f4f4f2] pb-24 text-slate-900">
      <div className="bg-[#ef8d22] py-2 text-center text-sm font-bold text-white">Limited Time: Free Shipping + Bundle Savings Applied</div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <img src="/images/mesa-logo.png" alt="Mesa Medical Logo" className="h-10 w-auto" />
          <nav className="hidden gap-8 text-sm font-semibold text-slate-700 md:flex">
            <a href="#treatments">Treatments</a>
            <a href="#catalog">Catalog</a>
            <a href="#checkout">Checkout</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
          <button className="rounded-2xl bg-[#ef8d22] px-5 py-3 text-sm font-black text-white shadow-lg">Start My Program</button>
        </div>
      </header>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-[#e7b84d]/40 bg-[#fff7ef] px-4 py-2 text-sm font-semibold">Medically Guided Weight Loss & Wellness</div>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">Sustainable weight loss and optimized health <span className="text-[#ef8d22]">without the guesswork</span></h1>
            <p className="mt-6 max-w-2xl text-xl text-slate-600">Clinically guided peptide therapies with provider support, transparent pricing, fast shipping, and a cleaner path from consult to results.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-2xl bg-[#ef8d22] px-6 py-4 font-black text-white shadow-lg">Start My Program</button>
              <button className="rounded-2xl border border-slate-300 bg-white px-6 py-4 font-bold">Explore Peptides</button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {trustPoints.map((item) => <div key={item} className="rounded-3xl border bg-white p-5 font-black shadow-sm">{item}</div>)}
            </div>
          </div>

          <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-2xl">
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d9861f]">Most Popular Treatment</div>
            <div className="mt-2 text-4xl font-black">Semaglutide</div>
            <p className="mt-2 text-slate-600">Appetite control, reduced cravings, and provider-guided weight loss support.</p>
            <div className="mt-6 grid grid-cols-4 gap-3">
              {['2.5 MG', '5 MG', '10 MG', '20 MG'].map((dose) => {
                const isSelected = selectedDose === dose;
                const isRecommended = dose === '10 MG';
                return (
                  <button key={dose} onClick={() => setSelectedDose(dose)} className={`rounded-2xl border px-3 py-3 text-center text-sm font-black transition ${isSelected ? 'border-[#ef8d22] bg-[#fff4e9] text-[#ef8d22]' : 'border-slate-200 bg-white hover:border-[#ef8d22]'}`}>
                    {isRecommended && <div className="mb-1 text-[9px]">RECOMMENDED</div>}
                    {dose}
                    <div className="mt-1 text-[10px] text-slate-500">{dose === '2.5 MG' ? 'Compounded' : 'Clinic'}</div>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 text-xs text-slate-500">2.5mg is compounded by our pharmacy. All other doses are reconstituted in-clinic.</div>
            <div className="mt-8 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-center">
              <div className="flex h-[320px] items-center justify-center justify-self-center rounded-[28px] bg-white p-4">
                <img src={semaglutideImages[selectedDose]} alt={`Semaglutide ${selectedDose} vial`} className="h-full w-auto object-contain" />
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d9861f]">Selected Program</div>
                <div className="mt-2 text-3xl font-black">${getBasePrice()}<span className="text-base font-semibold text-slate-500"> / month</span></div>
                <ul className="mt-4 space-y-2 text-slate-700">
                  <li>• Appetite control support</li>
                  <li>• Provider-guided dosing</li>
                  <li>• Fast, discreet shipping</li>
                </ul>
                <button className="mt-6 w-full rounded-2xl bg-[#ef8d22] px-6 py-4 font-black text-white shadow-lg">Get Started</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="treatments" className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d9861f]">Featured Treatments</div>
        <h2 className="mt-3 text-4xl font-black md:text-5xl">Choose the program that fits your goals</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <div key={product.name} className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-64 items-center justify-center rounded-[26px] bg-white p-4">
                <img src={product.image} alt={`${product.name} vial`} className="h-full w-auto object-contain" />
              </div>
              <div className="mt-6 inline-flex rounded-full bg-[#fff4e9] px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#d9861f]">{product.badge}</div>
              <div className="mt-4 text-3xl font-black">{product.name}</div>
              <div className="mt-3 text-slate-600">{product.desc}</div>
              <div className="mt-5 flex flex-wrap gap-2">{product.doses.map((dose) => <span key={dose} className="rounded-2xl border bg-white px-3 py-2 text-sm font-bold">{dose}</span>)}</div>
              <div className="mt-6 text-xl font-black">{product.price}</div>
              <button className="mt-6 rounded-2xl bg-[#15263d] px-5 py-3 text-sm font-black text-white">View Treatment</button>
            </div>
          ))}
        </div>
      </section>

      <section id="catalog" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d9861f]">Product Catalog</div>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">Full product catalog with vial images</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {productPages.map((product) => (
              <div key={product.name} className="rounded-[32px] border border-slate-200 bg-[#f8f8f8] p-7 shadow-sm">
                <div className="grid gap-6 md:grid-cols-[180px_1fr] md:items-start">
                  <div className="flex h-72 items-center justify-center rounded-[26px] bg-white p-4 shadow-sm">
                    <img src={product.image} alt={`${product.name} vial`} className="h-full w-auto object-contain" />
                  </div>
                  <div>
                    <div className="inline-flex rounded-full bg-[#fff4e9] px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#d9861f]">{product.accent}</div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-3xl font-black">{product.name}</h3>
                        <p className="mt-3 max-w-xl text-slate-600">{product.description}</p>
                      </div>
                      <div className="rounded-2xl border bg-white px-4 py-3 text-right shadow-sm"><div className="text-xs uppercase text-slate-500">Pricing</div><div className="font-black">{product.price}</div></div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">{product.doses.map((dose) => <span key={dose} className="rounded-2xl border bg-white px-3 py-2 text-sm font-bold">{dose}</span>)}</div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">{product.benefits.map((benefit) => <div key={benefit} className="rounded-2xl bg-white px-4 py-3 text-sm font-bold shadow-sm">{benefit}</div>)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="checkout" className="bg-[#0f1928] py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="text-sm uppercase tracking-[0.2em] text-[#e7b84d]">Checkout Experience</div>
            <h2 className="mt-3 text-4xl font-black">Simple, high-converting checkout flow</h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 text-slate-900">
              <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <div className="font-black">Only 7 new patient spots left this week</div>
                <div>Provider capacity is limited to maintain quality support.</div>
              </div>

              <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm">★★★★★ “The support was real, the process was easy, and shipping was fast.”</div>
                <div className="mt-2 text-xs font-bold text-slate-500">— Mesa Medical Patient</div>
              </div>

              <div className="text-sm font-semibold uppercase text-[#d9861f]">Order Summary</div>
              <div className="mt-4 flex items-center gap-4">
                <img src={semaglutideImages[selectedDose]} alt={`Semaglutide ${selectedDose} vial`} className="h-24 w-auto rounded-xl bg-white object-contain" />
                <div>
                  <div className="text-2xl font-black">Semaglutide {selectedDose}</div>
                  <div className="mt-1 text-slate-600">Monthly Program</div>
                </div>
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between"><span>Base Program</span><span>${getBasePrice()}</span></div>
                <div className="flex items-center justify-between"><span>NAD+ Add-on</span><label className="flex items-center gap-2"><span>$110</span><input type="checkbox" checked={nadSelected} onChange={() => setNadSelected(!nadSelected)} /></label></div>
                {recoveryStackSelected && <><div className="flex justify-between font-semibold text-[#d9861f]"><span>Recovery Stack</span><span>$249</span></div><div className="flex justify-between text-green-600"><span>Bundle Savings</span><span>-$41</span></div></>}
                <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
              </div>
              <div className="mt-6 flex justify-between border-t pt-4 text-lg font-black"><span>Total</span><span>${total()}/mo</span></div>
              <button className="mt-6 w-full rounded-2xl bg-[#ef8d22] py-4 font-black text-white">Complete Order</button>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-bold text-slate-500"><div>Secure checkout</div><div>Discreet shipping</div><div>Provider guided</div></div>
            </div>

            <div className="rounded-2xl bg-white/5 p-8">
              <div className="text-xl font-black">Add-ons to increase results</div>
              <div className="mt-4 space-y-3">
                <div className={`rounded-xl border p-4 ${recoveryStackSelected ? 'border-[#ef8d22] bg-[#ef8d22]/20' : 'border-white/20 bg-white/10'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-black text-[#ef8d22]">🔥 RECOMMENDED BUNDLE</div>
                      <div className="mt-1 font-semibold">Recovery Stack (BPC-157 + TB-500 + Sermorelin)</div>
                      <div className="text-sm text-slate-300">$249 bundled price — Save $41</div>
                      <div className="mt-2 text-xs text-green-300">Auto-selected to improve recovery + sleep support</div>
                    </div>
                    <input type="checkbox" checked={recoveryStackSelected} onChange={() => setRecoveryStackSelected(!recoveryStackSelected)} className="mt-1 h-5 w-5 accent-[#ef8d22]" />
                  </div>
                  <button onClick={() => setRecoveryStackSelected(!recoveryStackSelected)} className="mt-3 w-full rounded-lg bg-[#ef8d22] py-2 font-black">{recoveryStackSelected ? '✓ Recovery Stack Added' : '+ Add Full Recovery Stack'}</button>
                </div>
                {[
                  { name: 'NAD+ Energy Support', price: '$110', image: vialImages.nad['500 MG'] },
                  { name: 'BPC-157 Recovery', price: '$95', image: vialImages.bpc157['5 MG'] },
                  { name: 'TB-500 Mobility Support', price: '$95', image: vialImages.tb500['5 MG'] },
                  { name: 'GHK-CU Glow', price: '$95', image: vialImages.ghkcu['100 MG'] },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between rounded-xl bg-white/10 p-4">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="h-14 w-auto rounded-lg bg-white object-contain" />
                      <span className="font-semibold">{item.name}</span>
                    </div>
                    <button className="rounded-lg bg-[#ef8d22] px-3 py-1 text-sm font-bold">+ Add {item.price}</button>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-sm font-black text-[#e7b84d]">Recent Patient Activity</div>
                <div className="mt-3 space-y-2 text-sm text-slate-300">
                  <div>• 3 patients started Semaglutide today</div>
                  <div>• 2 patients added the Recovery Stack this week</div>
                  <div>• Most selected: 10 MG Recommended Dose</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-4xl font-black md:text-5xl">More than peptides</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-5">{services.map((service) => <div key={service} className="rounded-[26px] border bg-slate-50 p-5 font-black shadow-sm">{service}</div>)}</div>
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t bg-white p-4 shadow-2xl">
        <div><div className="text-xs font-bold text-slate-500">Selected total</div><div className="font-black">${total()}/mo</div></div>
        <div className="hidden text-sm font-bold text-red-600 md:block">Only 7 patient spots left this week</div>
        <button className="rounded-xl bg-[#ef8d22] px-6 py-3 font-black text-white">Start Now</button>
      </div>

      <footer id="contact" className="bg-[#111827] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
          <img src="/images/mesa-logo.png" alt="Mesa Medical Logo" className="h-12 w-auto" />
          <div><div className="text-sm uppercase tracking-[0.2em] text-slate-400">Phone</div><div className="mt-3 text-lg font-bold">435-275-2949</div></div>
          <div><div className="text-sm uppercase tracking-[0.2em] text-slate-400">Email</div><div className="mt-3 text-lg font-bold">sales@mesamedclinic.com</div></div>
          <div><div className="text-sm uppercase tracking-[0.2em] text-slate-400">Location</div><div className="mt-3 text-lg font-bold">1086 S Main St, Suite 102B<br />St. George, UT 84770</div></div>
        </div>
      </footer>
    </div>
  );
}
