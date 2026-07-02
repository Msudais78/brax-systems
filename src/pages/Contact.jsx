import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional(),
  projectType: z.enum(['Web App', 'Mobile App', 'SaaS Product', 'UI/UX Design', 'Data/Analytics', 'Digital Marketing', 'Other']),
  budget: z.enum(['$5K-$15K', '$15K-$50K', '$50K-$100K', '$100K+']),
  description: z.string().min(50, 'Please provide at least 50 characters describing your project'),
  howDidYouHear: z.string().optional(),
});

export function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Form submission data:', data);
        resolve();
      }, 1000); // Simulate API call
    });
  };

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-24">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Start a Project</h1>
          <p className="text-text-secondary text-lg max-w-2xl">
            Fill out the brief below. We'll review your requirements and respond within 4 business hours to schedule a discovery call.
          </p>
        </div>

        {isSubmitSuccessful ? (
          <div className="bg-bg-secondary border border-accent/50 p-8 rounded-sm">
            <h2 className="text-2xl font-heading font-bold mb-4 text-accent">Your project brief is in.</h2>
            <p className="text-text-secondary mb-6">
              Our team will review it and reach out shortly. In the meantime, check out some of our recent work.
            </p>
            <Button variant="secondary" onClick={() => window.location.href = '/'}>Back to Home</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Name *</label>
                <input 
                  {...register('name')} 
                  className="w-full bg-bg-secondary border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="Jane Doe"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Email *</label>
                <input 
                  {...register('email')} 
                  type="email"
                  className="w-full bg-bg-secondary border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="jane@company.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Company (Optional)</label>
              <input 
                {...register('company')} 
                className="w-full bg-bg-secondary border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                placeholder="Acme Corp"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Project Type */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Project Type *</label>
                <select 
                  {...register('projectType')}
                  className="w-full bg-bg-secondary border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors appearance-none"
                >
                  <option value="">Select a service</option>
                  <option value="Web App">Web App</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="SaaS Product">SaaS Product</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Data/Analytics">Data/Analytics</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Other">Other</option>
                </select>
                {errors.projectType && <p className="text-red-500 text-sm mt-1">{errors.projectType.message}</p>}
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Budget Range *</label>
                <select 
                  {...register('budget')}
                  className="w-full bg-bg-secondary border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors appearance-none"
                >
                  <option value="">Select a range</option>
                  <option value="$5K-$15K">$5K - $15K</option>
                  <option value="$15K-$50K">$15K - $50K</option>
                  <option value="$50K-$100K">$50K - $100K</option>
                  <option value="$100K+">$100K+</option>
                </select>
                {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget.message}</p>}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Project Description *</label>
              <textarea 
                {...register('description')}
                rows="5"
                className="w-full bg-bg-secondary border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                placeholder="Tell us what you're trying to build and the business problem it solves..."
              />
              {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
            </div>

            {/* Submit */}
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? 'Sending...' : 'Submit Brief'}
            </Button>
          </form>
        )}
      </div>
    </PageWrapper>
  );
}
