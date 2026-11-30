import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { BentoCard } from './BentoCard';

/* ─── helpers ─────────────────────────────────────────────────────── */
const getSocialIcon = (platform: string, cls = 'h-5 w-5') => {
  const p = platform.toLowerCase();
  if (p.startsWith('github')) return <Github className={cls} />;
  if (p === 'linkedin') return <Linkedin className={cls} />;
  if (p === 'email') return <Mail className={cls} />;
  return <ExternalLink className={cls} />;
};

const getSocialColor = (platform: string) => {
  const p = platform.toLowerCase();
  if (p.startsWith('github'))
    return {
      border: 'border-zinc-500/30',
      bg: 'bg-zinc-500/10',
      text: 'text-zinc-300',
      hover: 'hover:border-zinc-400/50 hover:bg-zinc-500/20',
      icon: 'text-zinc-400',
    };
  if (p === 'linkedin')
    return {
      border: 'border-blue-500/30',
      bg: 'bg-blue-500/10',
      text: 'text-blue-300',
      hover: 'hover:border-blue-400/50 hover:bg-blue-500/20',
      icon: 'text-blue-400',
    };
  return {
    border: 'border-sky-500/30',
    bg: 'bg-sky-500/10',
    text: 'text-sky-300',
    hover: 'hover:border-sky-400/50 hover:bg-sky-500/20',
    icon: 'text-sky-400',
  };
};

/* ─── component ───────────────────────────────────────────────────── */
export const ContactSection: React.FC = () => {
  const { personal, socials } = portfolioData;
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const emailSocial = socials.find((s) => s.platform.toLowerCase() === 'email');
  const emailAddress = emailSocial?.username || 'johnraysiglos@gmail.com';
  const otherSocials = socials.filter((s) => s.platform.toLowerCase() !== 'email');

  const copy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="contact" className="space-y-6 pt-6">
      {/* ── Section Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
            <MessageSquare className="h-4 w-4" />
            Open to Opportunities
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
            Get In Touch
          </h2>
          <p className="mt-1 text-xs text-zinc-400 max-w-2xl">
            Available for full-time remote / hybrid roles, freelance projects, and technical discussions.
            Fastest response via email or LinkedIn.
          </p>
        </div>

        {/* Availability badge */}
        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {personal.status.text}
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">

        {/* ── Card 1: Quick Contact (Email + Phone) ── */}
        <BentoCard className="justify-between" glowColor="rgba(56, 189, 248, 0.15)">
          <div>
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-400">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">Direct Contact</h3>
                <span className="text-[10px] font-mono text-zinc-500">Email & Phone</span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {/* Email copy row */}
              <div>
                <p className="mb-1 text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Email</p>
                <button
                  onClick={() => copy(emailAddress, 'email')}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-mono text-zinc-200 transition hover:border-sky-500/40 hover:bg-white/[0.07]"
                >
                  <span className="truncate">{emailAddress}</span>
                  <span className="ml-1 shrink-0 text-zinc-400">
                    {copiedField === 'email' ? (
                      <span className="flex items-center gap-1 text-emerald-400">
                        <Check className="h-3.5 w-3.5" />
                        <span className="text-[10px]">Copied!</span>
                      </span>
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
              </div>

              {/* Phone rows */}
              <div>
                <p className="mb-1 text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Phone</p>
                {['09694650784', '09665925995'].map((num) => (
                  <button
                    key={num}
                    onClick={() => copy(num, num)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-mono text-zinc-200 transition hover:border-sky-500/40 hover:bg-white/[0.07] mb-1.5"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-zinc-500" />
                      {num}
                    </span>
                    <span className="shrink-0 text-zinc-400">
                      {copiedField === num ? (
                        <span className="flex items-center gap-1 text-emerald-400">
                          <Check className="h-3.5 w-3.5" />
                          <span className="text-[10px]">Copied!</span>
                        </span>
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                ))}
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                <span>{personal.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>Click any field to copy</span>
            <span className="text-emerald-400">Fast Response</span>
          </div>
        </BentoCard>

        {/* ── Card 2: Social Profiles ── */}
        <BentoCard className="justify-between" glowColor="rgba(99, 102, 241, 0.15)">
          <div>
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">Social Profiles</h3>
                <span className="text-[10px] font-mono text-zinc-500">GitHub & LinkedIn</span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {otherSocials.map((social) => {
                const colors = getSocialColor(social.platform);
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-between rounded-xl border ${colors.border} ${colors.bg} px-3 py-3 transition ${colors.hover} group`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`${colors.icon}`}>
                        {getSocialIcon(social.platform, 'h-4 w-4')}
                      </span>
                      <div>
                        <p className={`text-xs font-semibold ${colors.text}`}>
                          {social.platform}
                        </p>
                        <p className="text-[11px] font-mono text-zinc-500">
                          @{social.username}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 group-hover:text-zinc-300 transition" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>Profiles</span>
            <span className="text-zinc-300">Opens in new tab</span>
          </div>
        </BentoCard>

        {/* ── Card 3: What I'm Looking For ── */}
        <BentoCard className="justify-between" glowColor="rgba(16, 185, 129, 0.12)">
          <div>
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">Open To</h3>
                <span className="text-[10px] font-mono text-zinc-500">Work Preferences</span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {[
                { label: 'Full-Time Remote', detail: 'Preferred work arrangement' },
                { label: 'Hybrid (Manila)', detail: 'On-site / mixed schedule' },
                { label: 'Freelance / Contract', detail: 'Project-based engagements' },
                { label: 'Technical Consulting', detail: 'Architecture & code reviews' },
                { label: 'Open Source Contributions', detail: 'Side projects & OSS collab' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 hover:border-white/10 hover:bg-white/[0.04] transition"
                >
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 mt-1.5" />
                  <div>
                    <p className="text-xs font-semibold text-white">{item.label}</p>
                    <p className="text-[11px] text-zinc-500">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>Availability</span>
            <span className="text-emerald-400">● Active Now</span>
          </div>
        </BentoCard>
      </div>

      {/* ── CTA Banner ── */}
      <div className="mt-2 rounded-2xl border border-white/10 bg-gradient-to-r from-surface-100 via-surface-50 to-surface-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-bold text-white">
            Ready to build something great together?
          </h3>
          <p className="text-xs text-zinc-400 max-w-xl">
            Whether it's a full-stack product, a 2D/3D customizer, or an AI-integrated workflow — let's connect and explore what's possible.
          </p>
        </div>

        <a
          href={`mailto:${emailAddress}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          <Mail className="h-4 w-4" />
          Send an Email
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};
