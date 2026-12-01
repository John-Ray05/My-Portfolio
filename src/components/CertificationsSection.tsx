import { Award } from 'lucide-react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';

export function CertificationsSection() {
  const { certifications } = portfolioData;
  if (!certifications.length) return null;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="scroll-mt-24 space-y-6 pt-6">
      <div className="border-b border-white/[0.08] pb-4">
        <h2 id="certifications-title" className="flex items-center gap-2 text-xl font-extrabold text-white sm:text-2xl">
          <Award aria-hidden="true" className="h-5 w-5 text-amber-400" />
          Courses &amp; Certificates
        </h2>
        <p className="mt-2 text-sm text-zinc-400">Course certificates in Laravel, PHP, and Angular.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {certifications.map((certificate) => (
          <BentoCard key={certificate.credentialUrl}>
            <p className="text-sm font-medium text-amber-300">{certificate.platform}</p>
            <h3 className="mt-2 text-base font-bold leading-relaxed text-white">{certificate.title}</h3>
            <div className="mt-auto flex flex-wrap gap-4 pt-5">
              <a href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer"
                aria-label={`View certificate: ${certificate.title} (opens in new tab)`}
                className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400">
                View Certificate
              </a>
              {certificate.courseUrl && (
                <a href={certificate.courseUrl} target="_blank" rel="noopener noreferrer"
                  className="rounded-lg px-3 py-2 text-sm text-zinc-300 underline underline-offset-4 hover:text-white">
                  Course Details
                </a>
              )}
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}
