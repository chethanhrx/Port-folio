import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  Globe,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Briefcase,
  ShieldCheck,
  Cpu,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { EditorialHeadline } from '../../components/EditorialHeadline/EditorialHeadline';

interface ClassifiedsProps {
  prefilledTopic?: string;
}

const COLLABORATION_NOTICES = [
  {
    title: 'Full-Stack Development',
    detail: 'React, TypeScript, Java Spring Boot & relational/document backend systems.',
    Icon: Briefcase,
  },
  {
    title: 'System Design & Architecture',
    detail: 'Scalable APIs, caching, proxies, database design & modular architecture.',
    Icon: Cpu,
  },
  {
    title: 'Security-Focused Engineering',
    detail: 'Authentication, RBAC, validation hardening, rate limiting & deployment hygiene.',
    Icon: ShieldCheck,
  },
  {
    title: 'AI-Powered Products',
    detail: 'Practical LLM integrations, intelligent search & workflow automation.',
    Icon: Sparkles,
  },
];

/**
 * Vintage newspaper classifieds & dispatch contact section with verified links,
 * copy-to-clipboard email convenience, and a functional mailto inquiry composer.
 */
export function Classifieds({ prefilledTopic = '' }: ClassifiedsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Full-Stack Development');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'primary' | 'secondary' | 'phone' | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    if (!prefilledTopic) return;
    setTopic(prefilledTopic);
    setMessage((prev) =>
      prev.trim().length > 0
        ? prev
        : `Hi Chethan, I would like to connect regarding ${prefilledTopic}.`
    );
  }, [prefilledTopic]);

  const handleCopyText = async (
    value: string,
    field: 'primary' | 'secondary' | 'phone'
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback ignored gracefully if clipboard unavailable
    }
  };

  const handleCopyBrief = async () => {
    const formatted = `To: ${PROFILE.email}\nSubject: [The Developer Times] ${topic}\n\nHello Chethan,\n\n${message || 'I would like to connect regarding collaboration opportunities.'}\n\n---\nFrom: ${name || 'Visitor'} (${email || 'reply email'})`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[The Developer Times] ${topic} — from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hello Chethan,\n\nTopic: ${topic}\n\n${message}\n\n---\nFrom: ${name}\nReply Email: ${email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4500);
  };

  return (
    <section
      id="classifieds"
      data-scroll-reveal
      aria-label="Contact and classifieds"
      className="px-4 sm:px-7 lg:px-9 py-8 sm:py-11 border-t-2 border-[#201F1B]"
    >
      <div className="pb-5 border-b border-[#201F1B]/35">
        <EditorialHeadline
          badge="CLASSIFIEDS & DISPATCH"
          title="HAVE AN IDEA? LET'S BUILD IT."
          subtitle="Open to engineering roles, product collaborations, system architecture discussions, and building meaningful software."
        />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Authentic Channels + Classified Collaboration Notices */}
        <div className="lg:col-span-6 space-y-5">
          {/* Direct Dispatch Box */}
          <div className="p-4 sm:p-5 bg-[#EAE1CE] border-2 border-[#201F1B] shadow-sm">
            <span className="editorial-kicker text-[#762F2C] block mb-3">
              Verified Direct Channels
            </span>

            <div className="space-y-2.5">
              {/* Primary Email Row */}
              <div className="flex items-center justify-between gap-2 p-2.5 bg-[#F1EBDD] border border-[#201F1B]/35">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#201F1B] hover:text-[#762F2C] min-w-0 truncate"
                >
                  <Mail className="w-4 h-4 text-[#762F2C] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyText(PROFILE.email, 'primary')}
                  aria-label="Copy primary email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#201F1B]/40 bg-[#EAE1CE] hover:bg-[#201F1B] hover:text-[#F1EBDD] text-[10.5px] font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'primary' ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  {copiedField === 'primary' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Secondary Email Row */}
              <div className="flex items-center justify-between gap-2 p-2.5 bg-[#F1EBDD] border border-[#201F1B]/35">
                <a
                  href={`mailto:${PROFILE.secondaryEmail}`}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#201F1B] hover:text-[#762F2C] min-w-0 truncate"
                >
                  <Mail className="w-4 h-4 text-[#434039] shrink-0" />
                  <span className="truncate">{PROFILE.secondaryEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyText(PROFILE.secondaryEmail, 'secondary')}
                  aria-label="Copy alternate email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#201F1B]/40 bg-[#EAE1CE] hover:bg-[#201F1B] hover:text-[#F1EBDD] text-[10.5px] font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'secondary' ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  {copiedField === 'secondary' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Phone Contact Row */}
              <div className="flex items-center justify-between gap-2 p-2.5 bg-[#F1EBDD] border border-[#201F1B]/35">
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#201F1B] hover:text-[#762F2C] min-w-0 truncate"
                >
                  <Phone className="w-4 h-4 text-[#762F2C] shrink-0" />
                  <span className="truncate">{PROFILE.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyText(PROFILE.phoneDisplay, 'phone')}
                  aria-label="Copy contact phone number"
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#201F1B]/40 bg-[#EAE1CE] hover:bg-[#201F1B] hover:text-[#F1EBDD] text-[10.5px] font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Company Domain Row (PactViz) */}
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-2.5 bg-[#F1EBDD] border border-[#201F1B]/35 hover:border-[#762F2C] transition-colors group"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#201F1B] group-hover:text-[#762F2C] truncate">
                  <Globe className="w-4 h-4 text-[#762F2C] shrink-0" />
                  <span className="truncate">
                    {PROFILE.companyName} — {PROFILE.companyDomain}
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#434039] group-hover:text-[#762F2C] shrink-0" />
              </a>

              {/* GitHub Row */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-2.5 bg-[#F1EBDD] border border-[#201F1B]/35 hover:border-[#762F2C] transition-colors group"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#201F1B] group-hover:text-[#762F2C] truncate">
                  <Github className="w-4 h-4 text-[#201F1B] shrink-0" />
                  <span className="truncate">{PROFILE.githubHandle}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#434039] group-hover:text-[#762F2C] shrink-0" />
              </a>

              {/* LinkedIn Row */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-2.5 bg-[#F1EBDD] border border-[#201F1B]/35 hover:border-[#762F2C] transition-colors group"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#201F1B] group-hover:text-[#762F2C] truncate">
                  <Linkedin className="w-4 h-4 text-[#201F1B] shrink-0" />
                  <span className="truncate">{PROFILE.linkedinLabel}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#434039] group-hover:text-[#762F2C] shrink-0" />
              </a>
            </div>
          </div>

          {/* Classified Notice Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COLLABORATION_NOTICES.map(({ title, detail, Icon }) => (
              <div
                key={title}
                className="p-3.5 bg-[#ECE3D0]/75 border border-dashed border-[#201F1B]/55"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#201F1B]">
                  <Icon className="w-4 h-4 text-[#762F2C] shrink-0" aria-hidden="true" />
                  <span>{title}</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-[#434039]">{detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Telegraph / Email Composer */}
        <div className="lg:col-span-6 p-5 sm:p-6 bg-[#FAF5EA] border-2 border-[#201F1B] shadow-md">
          <div className="pb-2.5 border-b border-[#201F1B]/30 flex items-center justify-between">
            <span className="editorial-kicker text-[#762F2C]">Send Editorial Inquiry</span>
            <span className="font-editorial-mono text-[10px] text-[#434039]">
              TO: {PROFILE.email}
            </span>
          </div>

          <form onSubmit={handleComposeSubmit} className="mt-4 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#201F1B] mb-1"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Chethan / Hiring Lead"
                  className="w-full px-3 py-2 bg-[#F1EBDD] border border-[#201F1B]/45 text-sm text-[#201F1B] placeholder:text-[#656055]/70 focus:border-[#762F2C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#201F1B] mb-1"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organization.com"
                  className="w-full px-3 py-2 bg-[#F1EBDD] border border-[#201F1B]/45 text-sm text-[#201F1B] placeholder:text-[#656055]/70 focus:border-[#762F2C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#201F1B] mb-1"
              >
                Collaboration Focus
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 bg-[#F1EBDD] border border-[#201F1B]/45 text-sm text-[#201F1B] focus:border-[#762F2C] focus:outline-none"
              >
                <option value="Full-Stack Development">Full-Stack Development</option>
                <option value="System Design & Architecture">System Design &amp; Architecture</option>
                <option value="Software Engineering & Security">Software Engineering &amp; Security</option>
                <option value="AI-Powered Products">AI-Powered Products</option>
                {prefilledTopic &&
                  ![
                    'Full-Stack Development',
                    'System Design & Architecture',
                    'Software Engineering & Security',
                    'AI-Powered Products',
                  ].includes(prefilledTopic) && (
                    <option value={prefilledTopic}>{prefilledTopic}</option>
                  )}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#201F1B] mb-1"
              >
                Project or Role Brief
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what you are building, the role scope, or architecture problem to explore..."
                className="w-full px-3 py-2 bg-[#F1EBDD] border border-[#201F1B]/45 text-sm text-[#201F1B] placeholder:text-[#656055]/70 focus:border-[#762F2C] focus:outline-none resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#762F2C] hover:bg-[#5B2220] text-[#F1EBDD] px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
                >
                  Dispatch Message
                  <Send className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 border border-[#201F1B] bg-[#F1EBDD] hover:bg-[#201F1B] hover:text-[#F1EBDD] text-[#201F1B] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {copiedBrief ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedBrief ? 'Brief Copied' : 'Copy Brief'}
                </button>
              </div>

              {sentNotice && (
                <span className="text-xs font-semibold text-[#3C6E47]">
                  Opening your mail client with prefilled brief…
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
