import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';

const servicesList = [
  {
    id: 'software-development',
    name: 'Software Development',
    desc: 'Custom backends, APIs, and systems that handle real scale — not tutorials.',
    who: ['Scaling startups hitting limits with their MVP', 'Enterprises replacing legacy systems', 'Companies needing custom integrations'],
    what: ['Scalable architecture design', 'REST & GraphQL API development', 'Database optimization & migration', 'Cloud infrastructure setup'],
    tech: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'AWS'],
  },
  {
    id: 'web-development',
    name: 'Web Development',
    desc: 'High-performance web applications built for conversion and speed.',
    who: ['B2B companies needing a powerful marketing site', 'E-commerce brands focused on performance', 'Media companies with high traffic'],
    what: ['Responsive frontend development', 'Headless CMS integration', 'Performance optimization', 'SEO implementation'],
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 'app-development',
    name: 'App Development',
    desc: 'Native-feeling mobile experiences that users actually keep installed.',
    who: ['Consumer startups launching on iOS/Android', 'B2B companies extending to mobile', 'Brands needing internal mobile tools'],
    what: ['Cross-platform mobile apps', 'Native module integration', 'App Store deployment', 'Offline-first architecture'],
    tech: ['React Native', 'Expo', 'Swift', 'Kotlin'],
  },
];

export function Services() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24 flex flex-col md:flex-row gap-12 lg:gap-24 relative">
        
        {/* Sticky Side Navigation */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="md:sticky md:top-32 space-y-2">
            <h3 className="font-heading font-bold text-lg mb-6 border-b border-border pb-4 text-text-primary">Our Services</h3>
            <ul className="space-y-4">
              {servicesList.map(s => (
                <li key={s.id}>
                  <button 
                    onClick={() => scrollTo(s.id)}
                    className="text-text-secondary hover:text-accent transition-colors text-left"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Services Content */}
        <div className="flex-1 space-y-32">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Capabilities</h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              We specialize in deep, technical execution across the modern software stack. We don't just build; we engineer for scale.
            </p>
          </div>

          {servicesList.map((svc) => (
            <section key={svc.id} id={svc.id} className="scroll-mt-32 border-t border-border pt-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-text-primary">{svc.name}</h2>
              <p className="text-xl text-text-secondary mb-12 max-w-3xl">{svc.desc}</p>
              
              <div className="grid md:grid-cols-2 gap-12 mb-12">
                <div>
                  <h3 className="font-heading font-bold text-lg mb-4 text-text-primary flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                    Who this is for
                  </h3>
                  <ul className="space-y-3">
                    {svc.who.map((item, i) => (
                      <li key={i} className="text-text-secondary flex items-start gap-2">
                        <span className="text-text-muted mt-1">→</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-4 text-text-primary flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                    What you get
                  </h3>
                  <ul className="space-y-3">
                    {svc.what.map((item, i) => (
                      <li key={i} className="text-text-secondary flex items-start gap-2">
                        <span className="text-border mt-1">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-bg-secondary p-8 border border-border flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <div className="text-sm text-text-muted mb-2 font-mono uppercase">Tech Stack</div>
                  <div className="flex gap-4 font-heading font-medium text-text-primary">
                    {svc.tech.join(' · ')}
                  </div>
                </div>
                <Button variant="secondary">Discuss {svc.name}</Button>
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
