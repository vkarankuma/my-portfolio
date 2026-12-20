import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal } from './Reveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below for restricted iframe contexts
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function Contact() {
  const {
    heading,
    description,
    github,
    linkedin,
    email,
    emailPlaceholderLabel,
    emailPlaceholderHint,
  } = portfolioData.contact;

  const [copied, setCopied] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const hasEmail = email.trim().length > 0;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    const ok = await copyTextToClipboard(email);
    if (!ok) return;

    setCopied(true);
    setToastOpen(true);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setToastOpen(false);
    }, 2400);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1220]/90 p-8 sm:p-12 lg:p-16">
            {/* Subtle contained ambient gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 12% 15%, rgba(139, 92, 246, 0.14), transparent 46%), radial-gradient(circle at 88% 85%, rgba(34, 211, 238, 0.11), transparent 46%)',
              }}
            />

            <div className="relative grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left text */}
              <div className="lg:col-span-6">
                <p className="font-mono text-xs tabular-nums text-[#22D3EE]">07</p>
                <h2
                  id="contact-heading"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[42px]"
                >
                  {heading}
                </h2>
                <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.75] text-[#9CA3AF] sm:text-base">
                  {description}
                </p>
              </div>

              {/* Right links */}
              <div className="flex flex-col gap-3.5 lg:col-span-6">
                {/* GitHub */}
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[72px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111827]/80 px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/45"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080B12] text-[#F5F7FA] transition-colors group-hover:text-[#8B5CF6]">
                      <GitHubIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#F5F7FA]">
                        {github.label}
                      </p>
                      <p className="truncate text-sm text-[#9CA3AF]">{github.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F7FA]" />
                </a>

                {/* LinkedIn */}
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[72px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111827]/80 px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/45"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080B12] text-[#F5F7FA] transition-colors group-hover:text-[#22D3EE]">
                      <LinkedInIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#F5F7FA]">
                        {linkedin.label}
                      </p>
                      <p className="truncate text-sm text-[#9CA3AF]">{linkedin.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F7FA]" />
                </a>

                {/* Configurable Email Card — One-Click Copy + Toast */}
                {hasEmail ? (
                  <div className="group flex min-h-[72px] items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111827]/80 px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/45">
                    <a
                      href={`mailto:${email}`}
                      aria-label={`Send an email to ${email}`}
                      className="flex min-w-0 flex-1 items-center gap-4 text-left focus-visible:outline-none"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-[#080B12] transition-colors ${
                          copied
                            ? 'border-emerald-400/50 text-emerald-400'
                            : 'border-white/[0.08] text-[#F5F7FA] group-hover:text-[#22D3EE]'
                        }`}
                      >
                        {copied ? (
                          <Check className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[#F5F7FA]">
                          {copied ? 'Email copied!' : 'Email'}
                        </p>
                        <p className="truncate text-sm text-[#9CA3AF] transition-colors group-hover:text-[#22D3EE]">
                          {email}
                        </p>
                      </div>
                    </a>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={copied ? 'Email copied' : 'Copy email address'}
                        className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 text-xs font-medium transition-colors ${
                          copied
                            ? 'border-emerald-400/45 bg-emerald-400/10 text-emerald-300'
                            : 'border-white/[0.1] bg-[#080B12]/70 text-[#D1D5DB] hover:border-[#22D3EE]/45 hover:text-white'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${email}`}
                        aria-label={`Open email client for ${email}`}
                        title="Open in email client"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/[0.1] bg-[#080B12]/70 text-[#9CA3AF] transition-colors hover:border-white/25 hover:text-[#F5F7FA]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div
                    className="flex min-h-[72px] items-center justify-between gap-4 rounded-xl border border-dashed border-white/[0.14] bg-[#080B12]/55 px-6 py-4"
                    aria-label="Configurable email placeholder"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1220] text-[#9CA3AF]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[#D1D5DB]">
                          Email — {emailPlaceholderLabel}
                        </p>
                        <p className="text-xs text-[#9CA3AF]">{emailPlaceholderHint}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Smooth Toast Notification */}
      <AnimatePresence>
        {toastOpen && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-5 bottom-6 z-[80] flex items-center gap-2.5 rounded-full border border-[#22D3EE]/40 bg-[#0D1220]/95 px-4 py-2.5 text-sm font-medium text-[#F5F7FA] shadow-[0_14px_38px_-10px_rgba(0,0,0,0.9),0_0_24px_-8px_rgba(34,211,238,0.45)] backdrop-blur-md"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Email copied!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
