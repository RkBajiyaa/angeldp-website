import Card from '@/components/ui/Card';

export default function About() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-20">
      
      {/* Hero Section (Bug Fixed & Image Added) */}
      <section className="mb-20">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1">
            <span className="inline-block px-3 py-1 mb-4 rounded-full bg-surface-container text-primary font-label-sm uppercase tracking-wider">
              Our Journey
            </span>
            <h1 className="font-display-lg text-on-background mb-6">
              Simple Accuracy for Local Educators.
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-[550px] mb-8">
              Angeldp Desktop Publishing started with a simple belief: coaching institutes in our neighborhood deserve clear, professional, and accurate document services without the big-agency price tag.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md shadow-sm active:scale-95 transition-all">Work With Us</button>
              <button className="bg-secondary-container text-on-secondary-container px-8 py-3 rounded-lg font-label-md shadow-sm active:scale-95 transition-all">View Pricing</button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="relative rounded-xl overflow-hidden shadow-sm border border-outline-variant aspect-[4/3]">
               <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80" alt="Organized workspace" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="flex flex-col justify-between h-48">
            <span className="material-symbols-outlined text-primary text-[40px] mb-4">task_alt</span>
            <div>
              <h3 className="font-display-lg text-primary">10+</h3>
              <p className="font-label-md text-on-surface-variant">Successful Projects Delivered</p>
            </div>
          </Card>
          
          <Card className="flex flex-col justify-between h-48">
            <span className="material-symbols-outlined text-primary text-[40px] mb-4">groups</span>
            <div>
              <h3 className="font-display-lg text-primary">4</h3>
              <p className="font-label-md text-on-surface-variant">Active Coaching Partners</p>
            </div>
          </Card>
          
          <div className="p-8 bg-primary text-on-primary rounded-xl flex flex-col justify-between h-48 shadow-sm">
            <span className="material-symbols-outlined text-on-primary text-[40px] mb-4">history_edu</span>
            <div>
              <p className="font-headline-sm mb-1">Quality First</p>
              <p className="font-label-md opacity-90">Every word typed with precision and care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Grid */}
      <section className="mb-20 py-16 bg-surface-container-low rounded-xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-headline-md mb-6">A Mission Rooted in Reliability</h2>
            <p className="font-body-md text-on-surface-variant mb-4 max-w-[450px]">
              We noticed that local coaching centers often struggle with messy handouts and unformatted test papers. Our mission is to bridge that gap by providing simple, accurate typing and design services.
            </p>
            <p className="font-body-md text-on-surface-variant max-w-[450px]">
              We aren't a massive corporation. We are a small team that treats your coaching materials as if they were our own. Honest communication and professional results are the foundation of every client we serve.
            </p>
          </div>
          
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card hover={false}>
                <h4 className="font-headline-sm text-primary mb-2">Accuracy</h4>
                <p className="font-body-md text-on-surface-variant">Zero-tolerance for typos. We proofread every page to ensure your students get the best content.</p>
              </Card>
              <Card hover={false}>
                <h4 className="font-headline-sm text-primary mb-2">Simplicity</h4>
                <p className="font-body-md text-on-surface-variant">No complex jargon. We provide clean layouts that make your educational content easy to read.</p>
              </Card>
              <Card hover={false}>
                <h4 className="font-headline-sm text-primary mb-2">Honesty</h4>
                <p className="font-body-md text-on-surface-variant">Upfront pricing and realistic timelines. If we can't do it by your deadline, we'll tell you.</p>
              </Card>
              <Card hover={false}>
                <h4 className="font-headline-sm text-primary mb-2">Dedication</h4>
                <p className="font-body-md text-on-surface-variant">Small but mighty. Our current clients know they can depend on us for urgent exam paper typing.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center mb-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-headline-md mb-4">Ready to organize your study material?</h2>
          <p className="font-body-md text-on-surface-variant mb-8 max-w-[500px] mx-auto">Join our growing list of local coaching centers who have found a trustworthy partner in Angeldp.</p>
          <a href="https://wa.me/919785723624" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-headline-sm hover:shadow-lg transition-shadow active:scale-95">
            Get a Quote Today
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
      </section>

    </div>
  );
}