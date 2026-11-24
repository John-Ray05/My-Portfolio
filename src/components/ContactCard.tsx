import React, { useState } from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Mail, Check, Copy, Github, Linkedin, ExternalLink } from 'lucide-react';

export const ContactCard: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const emailSocial = portfolioData.socials.find((s) => s.platform.toLowerCase() === 'email');
  const emailAddress = emailSocial?.username || 'john@example.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      default:
        return <ExternalLink className="h-4 w-4" />;
    }
  };

  return (
    <BentoCard id="contact" className="md:col-span-1 justify-between" glowColor="rgba(56, 189, 248, 0.15)">
      <div>
        <div className="flex items-center justify-between">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-500/20 bg-sky-500/10 text-sky-400">
            <Mail className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-mono text-zinc-500">Fast Response</span>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-bold text-white">Let's Connect</h3>
          <p className="mt-1 text-xs text-zinc-400">
            Open to technical discussions, freelance inquiries, and full-time opportunities.
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {/* 1-Click Copy Email Button */}
        <button
          onClick={copyEmail}
          className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-mono text-zinc-200 transition hover:border-sky-500/40 hover:bg-white/[0.08]"
        >
          <span className="truncate">{emailAddress}</span>
          <span className="ml-2 flex items-center text-zinc-400">
            {copied ? (
              <span className="flex items-center gap-1 text-emerald-400">
                <Check className="h-3.5 w-3.5" />
                <span className="text-[10px]">Copied</span>
              </span>
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </span>
        </button>

        {/* Social Links Row */}
        <div className="flex gap-2">
          {portfolioData.socials
            .filter((s) => s.platform.toLowerCase() !== 'email')
            .map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.platform}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.03] py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                {getSocialIcon(social.platform)}
                <span className="text-[11px]">{social.platform}</span>
              </a>
            ))}
        </div>
      </div>
    </BentoCard>
  );
};
