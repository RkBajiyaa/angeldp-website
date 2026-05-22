import { teamMembers } from '@/data/teamData';

export default function Team() {
  const rajesh = teamMembers[0];
  const sunita = teamMembers[1];
  const amit = teamMembers[2];

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-20">
      
      {/* Hero Section (Bug Fixed) */}
      <section className="mb-16 text-center">
        <h1 className="font-display-lg text-on-surface mb-4">Meet the People Behind the Prints</h1>
        <p className="font-body-lg text-on-surface-variant max-w-[700px] mx-auto">
          Our small but dedicated team at Angeldp works hard to ensure your coaching materials, books, and documents look professional and sharp.
        </p>
      </section>

      {/* Team Bento Grid */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Operator 1: Big Lead Card (HEIGHT BUG FIXED) */}
          <div className="md:col-span-8 bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col md:flex-row hover:shadow-md transition-shadow">
            {/* We explicitly lock the height here so the high-res image can't stretch the row */}
            <div className="md:w-1/2 h-80 md:h-[400px] lg:h-[450px] bg-surface-variant relative overflow-hidden shrink-0">
              <img 
                src={rajesh.imagePlaceholder} 
                alt={rajesh.name} 
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.2]" 
              />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <span className="inline-block bg-surface-container-high text-primary font-label-sm px-3 py-1 rounded-full mb-4 self-start">
                Team Leader
              </span>
              <h2 className="font-headline-md mb-2">{rajesh.name}</h2>
              <p className="font-body-md text-on-surface-variant mb-6 italic">"{rajesh.quote}"</p>
              <div className="flex items-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined text-primary">verified</span>
                <span className="font-label-md">{rajesh.experience}</span>
              </div>
            </div>
          </div>

          {/* Operator 2: Design Expert */}
          <div className="md:col-span-4 bg-white border border-outline-variant rounded-xl p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-surface-container shadow-sm shrink-0">
              <img src={sunita.imagePlaceholder} alt={sunita.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-headline-sm">{sunita.name}</h3>
            <p className="text-primary font-label-md mb-4">{sunita.role}</p>
            <p className="font-body-md text-on-surface-variant mb-6">{sunita.description}</p>
            <div className="mt-auto pt-4 border-t border-outline-variant w-full">
              <div className="flex justify-center gap-4">
                {sunita.icons.map((icon, idx) => (
                   <span key={idx} className="material-symbols-outlined text-secondary">{icon}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Operator 3: Typing Specialist */}
          <div className="md:col-span-5 bg-white border border-outline-variant rounded-xl p-8 flex items-center gap-6 hover:shadow-md transition-shadow">
            <div className="shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-surface-variant shadow-sm">
              <img src={amit.imagePlaceholder} alt={amit.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-headline-sm">{amit.name}</h3>
              <p className="text-primary font-label-md mb-2">{amit.role}</p>
              <div className="flex items-center gap-1 text-on-surface-variant font-label-sm">
                <span className="material-symbols-outlined text-[18px]">{amit.icons[0]}</span>
                <span>{amit.description}</span>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="md:col-span-7 bg-primary-container rounded-xl p-8 flex flex-col md:flex-row items-center justify-between text-on-primary-container shadow-sm">
            <div className="mb-4 md:mb-0">
              <h3 className="font-headline-sm mb-1">Ready to start your work?</h3>
              <p className="font-body-md opacity-90">Send us your files and we'll handle the rest.</p>
            </div>
            <button className="bg-secondary-container text-on-secondary-container px-6 py-3 rounded-lg font-headline-sm flex items-center gap-2 active:scale-95 transition-transform shadow-sm hover:brightness-95">
              Start a Project
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

        </div>
      </section>

      {/* Values Section */}
      <section>
        <div className="bg-surface-container-low rounded-xl p-8 md:p-12 border border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[48px] text-primary mb-4">handshake</span>
              <h4 className="font-headline-sm mb-2">Reliable Partnership</h4>
              <p className="text-on-surface-variant max-w-[250px]">We treat every coaching institute's project as our own priority.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[48px] text-primary mb-4">verified_user</span>
              <h4 className="font-headline-sm mb-2">Confidentiality</h4>
              <p className="text-on-surface-variant max-w-[250px]">Your content and proprietary materials are safe with our secure workflow.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[48px] text-primary mb-4">timer</span>
              <h4 className="font-headline-sm mb-2">Always On Time</h4>
              <p className="text-on-surface-variant max-w-[250px]">Deadlines are sacred. We ensure your materials reach you before class starts.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}