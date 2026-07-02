import { PageWrapper } from '../components/layout/PageWrapper';

const teamMembers = [
  {
    name: "Muhammad Waqas",
    role: "CEO & PHP Laravel Developer",
    desc: "5 years of experience in full stack development. Leads the architectural vision and drives product strategy."
  },
  {
    name: "Muhammad Sudais",
    role: "Full Stack AI Engineer",
    desc: "Bridges the gap between traditional engineering and artificial intelligence. Integrates smart solutions into scalable apps."
  },
  {
    name: "Abdul Haseeb",
    role: "Full Stack Developer",
    desc: "Builds robust, high-performance backends and seamless frontends. Ensures every product is secure and scalable."
  },
  {
    name: "Mian Sohaib",
    role: "Flutter Developer",
    desc: "Crafts native-feeling cross-platform mobile experiences that users love. Focuses on performance and smooth animations."
  },
  {
    name: "Muhammad Haroon",
    role: "Digital Marketer",
    desc: "Drives growth and ROI through data-engineered marketing strategies. Connects the right products with the right audience."
  },
  {
    name: "Ayesha Khan",
    role: "UI/UX Lead",
    desc: "Translates complex user journeys into intuitive, invisible interfaces. Obsesses over user psychology and micro-interactions."
  },
  {
    name: "Usman Ali",
    role: "DevOps Engineer",
    desc: "Automates deployments and maintains cloud infrastructure. Ensures our applications stay online, fast, and resilient under load."
  },
  {
    name: "Fatima Noor",
    role: "Quality Assurance Engineer",
    desc: "Rigorously tests every feature before it hits production. If there's a bug, she finds it before the users do."
  },
  {
    name: "Bilal Ahmed",
    role: "Data Analyst",
    desc: "Turns raw data into actionable business intelligence. Helps clients understand their metrics and make informed decisions."
  },
];

export function About() {
  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
        {/* Company Story */}
        <section className="max-w-3xl mb-32">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-8">
            We started braxSystems because we were tired of terrible software.
          </h1>
          <div className="space-y-6 text-lg text-text-secondary">
            <p>
              Most agencies operate like a factory line: sell a template, copy-paste the code, hand it over, and disappear. We saw companies bleeding money on products that broke under pressure, looked identical to their competitors, and never actually solved the underlying business problem.
            </p>
            <p>
              So we built the agency we wished we could hire. A team of engineers and designers who care about the details, who communicate directly, and who measure success by shipped products, not billable hours.
            </p>
          </div>
        </section>

        {/* Numbers That Matter */}
        <section className="mb-32">
          <h2 className="text-2xl font-heading font-bold mb-12 border-b border-border pb-4">Numbers That Matter</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl md:text-5xl font-mono text-accent mb-2">97%</div>
              <div className="text-text-secondary">Client retention rate</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-mono text-accent mb-2">12+</div>
              <div className="text-text-secondary">Years combined experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-mono text-accent mb-2">2 wks</div>
              <div className="text-text-secondary">Average sprint cycle</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-mono text-accent mb-2">0</div>
              <div className="text-text-secondary">Templates used</div>
            </div>
          </div>
        </section>

        {/* The Team */}
        <section className="mb-32">
          <h2 className="text-2xl font-heading font-bold mb-12 border-b border-border pb-4">The Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="group">
                <div className="w-full aspect-square bg-bg-secondary border border-border mb-6 overflow-hidden">
                  <div className="w-full h-full bg-bg-tertiary flex items-center justify-center text-text-muted">
                    Photo Placeholder
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl">{member.name}</h3>
                <div className="text-accent text-sm mb-4">{member.role}</div>
                <p className="text-text-secondary text-sm">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section>
          <h2 className="text-2xl font-heading font-bold mb-12 border-b border-border pb-4">Values</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading font-bold text-xl mb-3 text-text-primary">Precise</h3>
              <p className="text-text-secondary">We don't guess. We engineer. Every technical and design decision is backed by data, logic, and experience. No fluff.</p>
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-3 text-text-primary">Unconventional</h3>
              <p className="text-text-secondary">We reject the template approach. If it looks like everyone else's, it's not good enough. We build to stand out.</p>
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-3 text-text-primary">Systematic</h3>
              <p className="text-text-secondary">Everything we do has a method behind it. We show you the frameworks, the code, and the process. No black boxes.</p>
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-3 text-text-primary">Human</h3>
              <p className="text-text-secondary">Real people, real conversations, no corporate mask. You talk directly to the people writing your code.</p>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
