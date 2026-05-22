import Button from '@/components/ui/Button';

export default function Portfolio() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-20">
      
      {/* Hero Section (Bug Fixed) */}
      <header className="mb-16 text-center">
        <h1 className="font-display-lg text-on-background mb-4">Our Work Portfolio</h1>
        <p className="font-body-lg text-on-surface-variant max-w-[650px] mx-auto">
          Reliable desktop publishing for local educators. We turn your hand-written notes into professional study materials.
        </p>
      </header>

      {/* Categories Filter */}
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        <button className="px-6 py-2 bg-primary text-on-primary rounded-full font-label-md transition-all shadow-sm">All Work</button>
        <button className="px-6 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-full font-label-md hover:bg-surface-container transition-all">School Books</button>
        <button className="px-6 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-full font-label-md hover:bg-surface-container transition-all">Question Papers</button>
        <button className="px-6 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-full font-label-md hover:bg-surface-container transition-all">Simple Posters</button>
        <button className="px-6 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-full font-label-md hover:bg-surface-container transition-all">Hand-written Notes</button>
      </div>

      {/* Portfolio Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
        {/* Featured Work */}
        <div className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-xl border border-outline-variant bg-white shadow-sm transition-all hover:shadow-md">
          <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80" alt="School Book Layout" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
            <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded text-label-sm mb-2 inline-block">School Books</span>
            <h3 className="font-headline-sm text-white">Mathematics Practice Workbook</h3>
          </div>
        </div>

        {/* Hand-written Conversion */}
        <div className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-xl border border-outline-variant bg-white shadow-sm hover:shadow-md transition-all">
          <div className="h-full p-8 flex flex-col justify-between">
            <div>
              <div className="text-primary mb-4">
                <span className="material-symbols-outlined text-[40px]">edit_note</span>
              </div>
              <h3 className="font-headline-sm text-on-surface mb-2">Notes to Digital</h3>
              <p className="font-body-md text-on-surface-variant">Converting complex handwritten physics notes into clean, printable PDFs.</p>
            </div>
            <div className="flex items-center gap-2 text-primary font-label-md">
              View Project <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </div>
        </div>

        {/* Question Paper */}
        <div className="md:col-span-4 md:row-span-2 group relative overflow-hidden rounded-xl border border-outline-variant bg-white shadow-sm hover:shadow-md transition-all">
          <div className="h-full flex flex-col">
            <div className="h-2/3 bg-surface-container-low flex items-center justify-center p-8">
              <div className="bg-white p-6 shadow-sm border border-outline-variant w-full h-full rotate-2 flex flex-col gap-2">
                <div className="h-4 w-3/4 bg-slate-200 mb-2"></div>
                <div className="h-2 w-full bg-slate-100"></div>
                <div className="h-2 w-full bg-slate-100"></div>
                <div className="h-2 w-5/6 bg-slate-100"></div>
              </div>
            </div>
            <div className="p-8">
              <span className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Question Papers</span>
              <h3 className="font-headline-sm text-on-surface mt-2">Board Exam Mock Tests</h3>
            </div>
          </div>
        </div>

        {/* Simple Poster */}
        <div className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-xl border border-outline-variant bg-primary-container text-white shadow-sm hover:shadow-md transition-all">
          <div className="h-full p-8 flex flex-col justify-end">
            <span className="material-symbols-outlined text-[40px] mb-4">campaign</span>
            <h3 className="font-headline-sm">Admission Notice Posters</h3>
            <p className="font-label-md opacity-90">Bright, clear, and effective.</p>
          </div>
        </div>

        {/* Small Item */}
        <div className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-xl border border-outline-variant bg-white shadow-sm hover:shadow-md transition-all">
          <div className="h-full p-8 flex flex-col items-center justify-center text-center">
            <div className="bg-surface-container p-4 rounded-full mb-4">
              <span className="material-symbols-outlined text-primary text-[32px]">auto_stories</span>
            </div>
            <h3 className="font-label-md font-bold">Study Modules</h3>
            <p className="text-label-sm text-on-surface-variant">Spiral bound 50-page books.</p>
          </div>
        </div>
      </div>

      {/* NEW: Coaching Help Section (From Design) */}
      <section className="mt-20 py-16 px-8 bg-surface-container-low rounded-xl border border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display-lg text-on-background mb-4">Empowering Coaching Institutes</h2>
            <p className="font-body-lg text-on-surface-variant mb-8 max-w-[500px]">
              We understand the pressure of the exam season. Our team acts as your extended office, handling all the "behind-the-scenes" document work so you can focus on teaching.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <strong className="font-headline-sm block">Rapid Turnaround</strong>
                  <p className="text-on-surface-variant">Question papers delivered within 24 hours for urgent mock tests.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <strong className="font-headline-sm block">Subject Expertise</strong>
                  <p className="text-on-surface-variant">Specialized typing for Math equations, Science diagrams, and Sanskrit text.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <strong className="font-headline-sm block">Bulk Savings</strong>
                  <p className="text-on-surface-variant">Reduced pricing structures for seasonal book printing and large-scale posters.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square bg-white rounded-xl border border-outline-variant p-8 shadow-sm flex flex-col justify-center items-center text-center">
              <div className="w-24 h-24 bg-secondary-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-on-secondary-container text-[48px]">school</span>
              </div>
              <h3 className="font-headline-md mb-4">Trusted by 50+ Local Institutes</h3>
              <p className="text-on-surface-variant mb-8 max-w-[300px]">From small neighborhood tuition centers to large coaching academies.</p>
<button className="bg-secondary-container text-on-secondary-container px-6 py-3 rounded-lg font-label-md hover:brightness-95 transition-all shadow-sm active:scale-95">
  Request a Quote for your Institute
</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-20 text-center py-16 bg-primary-container rounded-xl text-on-primary-container">
        <h2 className="font-display-lg mb-4">Ready to start your project?</h2>
        <p className="font-body-lg mb-8 max-w-[600px] mx-auto opacity-90">Send us your notes on WhatsApp or drop by our office for a physical sample of our work.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/919785723624" target="_blank" rel="noopener noreferrer" className="bg-white text-primary px-8 py-3 rounded-lg font-bold shadow-md hover:bg-surface transition-all active:scale-95">Message on WhatsApp</a>
          <button className="border border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-all active:scale-95">View Pricing</button>
        </div>
      </section>

    </div>
  );
}