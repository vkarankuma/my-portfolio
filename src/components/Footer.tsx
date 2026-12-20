import { portfolioData } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const handleScroll = (href: string) => {
    const id = href.replace('#', '');
    onNavigateSection(id);
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#080B12] px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-semibold tracking-tight text-[#F5F7FA]">
              {portfolioData.name}
            </p>
            <p className="mt-1 text-sm text-[#9CA3AF]">{portfolioData.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {portfolioData.footerNavItems.map((item) => (
              <a
                key={item.id}
                href={`/${item.href}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll(item.href);
                }}
                className="link-underline whitespace-nowrap py-1 text-sm text-[#9CA3AF] transition-colors duration-200 hover:text-[#F5F7FA]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={portfolioData.contact.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.08] bg-[#0D1220] text-[#9CA3AF] transition-colors duration-200 hover:border-white/20 hover:text-[#F5F7FA]"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={portfolioData.contact.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.08] bg-[#0D1220] text-[#9CA3AF] transition-colors duration-200 hover:border-white/20 hover:text-[#F5F7FA]"
            >
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 text-xs text-[#9CA3AF]">
          <p>{portfolioData.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
