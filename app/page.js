import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ContactForm from '../components/sections/ContactForm';
import { services } from '../data/servicesData';
import { teamMembers } from '../data/teamData';

export default function Home() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6">
      
      {/* 1. Hero Section (STRICT GRID FIX) */}
      <section className="py-12 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Column */}
        <div className="space-y-6 w-full pr-0 lg:pr-8">
          <h1 className="font-display-lg text-primary tracking-tight">
            Desktop Publishing Made Simple for Coaching Institutes
          </h1>
          {/* FIX: Hardcoded to 500px so it ignores the 24px spacing variable! */}
          <p className="font-body-lg text-on-surface-variant max-w-[500px]">
           Focus on teaching. We'll handle the typing, designing, and publishing of your notes and books with neighborhood care and professional precision.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button variant="primary">View Our Services</Button>
            <Button variant="secondary">Inquire Now</Button>
          </div>
        </div>
        
        {/* Image Column */}
        <div className="relative w-full aspect-video lg:aspect-[4/3] rounded-xl overflow-hidden shadow-sm border border-outline-variant">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80" 
            alt="Clean, organized office desk" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Services Section */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="font-headline-md text-on-surface mb-2">Our Specialized Services</h2>
          <p className="text-on-surface-variant font-body-md">Helping you create high-quality educational materials.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="group">
              <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded-lg mb-4 group-hover:bg-primary-fixed transition-colors">
                <span className="material-symbols-outlined text-primary text-[24px]">
                  {service.icon}
                </span>
              </div>
              <h3 className="font-headline-sm mb-2">{service.title}</h3>
              <p className="text-on-surface-variant font-body-md">{service.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Operators Section */}
      <section className="py-16 bg-surface-container-low -mx-4 px-4 md:-mx-6 md:px-6 rounded-3xl my-16">
        <div className="text-center mb-12">
          <h2 className="font-headline-md text-on-surface mb-2">Meet Our Friendly Operators</h2>
          <p className="text-on-surface-variant font-body-md">Real people dedicated to your document's success.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="text-center p-6 bg-white rounded-xl shadow-sm border border-outline-variant">
              <div className="w-32 h-32 mx-auto rounded-full bg-surface-variant border-4 border-white mb-4 overflow-hidden shadow-sm">
                <img src={member.imagePlaceholder} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="font-headline-sm">{member.name}</h4>
              <p className="text-primary font-label-md mb-2">{member.role}</p>
              <p className="text-sm text-on-surface-variant leading-relaxed">{member.quote || member.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Work Showcase */}
      <section className="py-16 mb-12">
        <div className="text-center mb-12">
          <h2 className="font-headline-md text-on-surface mb-2">Work Showcase</h2>
          <p className="text-on-surface-variant font-body-md">Samples of our work for top coaching institutes.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          
          {/* Replaced broken image with a working Unsplash URL */}
          <div className="bg-white border border-outline-variant rounded-xl overflow-hidden h-56 group relative shadow-sm">
            <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80" alt="Maths Notes" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-white px-4 py-1 rounded-full text-sm font-label-md shadow">Maths Notes</span>
            </div>
          </div>

          <div className="bg-white border border-outline-variant rounded-xl overflow-hidden h-56 group relative shadow-sm">
            <img src="https://images.unsplash.com/photo-1584697964400-2af6a2f6204c?auto=format&fit=crop&w=800&q=80" alt="Mock Test" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-white px-4 py-1 rounded-full text-sm font-label-md shadow">Mock Test</span>
            </div>
          </div>

          <div className="bg-white border border-outline-variant rounded-xl overflow-hidden h-56 group relative shadow-sm">
            <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80" alt="Science Diagrams" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-white px-4 py-1 rounded-full text-sm font-label-md shadow">Science Diagrams</span>
            </div>
          </div>

          <div className="bg-white border border-outline-variant rounded-xl overflow-hidden h-56 group relative shadow-sm">
            <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80" alt="Exam Prep Books" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-white px-4 py-1 rounded-full text-sm font-label-md shadow">Exam Prep Books</span>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Get in Touch Form (Updated Details) */}
      <section className="py-16 grid md:grid-cols-2 gap-12 border-t border-outline-variant">
        <div>
          <h2 className="font-headline-md mb-4">Ready to start your project?</h2>
          <p className="font-body-md text-on-surface-variant mb-8">
            Send us a message with your requirements and we will get back to you within 2 hours. We pride ourselves on being fast and helpful.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-primary">call</span>
              <span className="font-label-md">+91 97857 23624</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-primary">mail</span>
              <span className="font-label-md">angeldtp@gmail.com</span>
            </div>
            <div className="flex items-center gap-4 items-start">
              <span className="material-symbols-outlined text-primary mt-1">location_on</span>
              <span className="font-label-md">Sikar, Rajasthan<br/>332001</span>
            </div>
          </div>
        </div>
        
        <ContactForm />
        
      </section>

    </div>
  );
}