import { motion } from 'framer-motion';

export function HonestTable() {
  const comparisons = [
    {
      typical: '"Agile methodology" (but actually waterfall)',
      brax: 'Actual 2-week sprints with demos every Friday',
    },
    {
      typical: 'Project manager as a buffer between you and the team',
      brax: 'You talk directly to the people writing your code',
    },
    {
      typical: '"We\'ll get back to you in 24-48 hours"',
      brax: 'Slack channel with your team. Response time: minutes.',
    },
    {
      typical: 'Beautiful mockups that never get built right',
      brax: 'Designs come from the same people who build them',
    },
    {
      typical: '"Full-stack" means one person doing everything',
      brax: 'Dedicated specialists for frontend, backend, design, data',
    },
  ];

  return (
    <section className="py-24 border-b border-border">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">How we're different</h2>
        <p className="text-text-secondary text-lg">The honest truth about why most agency projects fail, and how we fix it.</p>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="pb-6 border-b border-border font-heading font-medium text-text-secondary w-1/2 px-4">Typical Agency</th>
              <th className="pb-6 border-b border-border font-heading font-medium text-accent w-1/2 px-4">braxSystems</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((row, i) => (
              <motion.tr 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group border-b border-border/50 hover:bg-bg-secondary/50 transition-colors"
              >
                <td className="py-6 px-4 text-text-secondary line-through decoration-border/50">{row.typical}</td>
                <td className="py-6 px-4 text-text-primary font-medium">{row.brax}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
