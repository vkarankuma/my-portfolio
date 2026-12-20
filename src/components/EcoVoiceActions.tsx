import { ArrowUpRight, Play } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { GitHubIcon } from './SocialIcons';

interface EcoVoiceActionsProps {
  className?: string;
  onOpenOverview?: () => void;
  showOverviewButton?: boolean;
}

export function EcoVoiceActions({
  className = '',
  onOpenOverview,
  showOverviewButton = true,
}: EcoVoiceActionsProps) {
  const { githubUrl, demoUrl } = portfolioData.ecoVoiceDetails;

  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${className}`}>
      {/* Button 1: Primary Purple Gradient — Opens EcoVoice Slide-Over Modal */}
      {showOverviewButton && (
        <button
          type="button"
          onClick={onOpenOverview}
          className="group/btn inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:from-[#9D75FA] hover:to-[#7C3AED] hover:shadow-[0_10px_28px_-10px_rgba(139,92,246,0.65)] active:scale-[0.98] sm:w-auto"
        >
          <span>Project Overview</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      )}

      {/* Button 2: Secondary Outlined with GitHub Icon */}
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open EcoVoice GitHub repository (opens in a new tab)"
        className="group/btn inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.16] bg-[#0D1220]/85 px-5 py-2.5 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#161F33] active:scale-[0.98] sm:w-auto"
      >
        <GitHubIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:scale-110" />
        <span>GitHub Repository</span>
      </a>

      {/* Button 3: Secondary Subtle Red / Play Accent */}
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Watch EcoVoice demonstration video on YouTube (opens in a new tab)"
        className="group/btn inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-red-500/30 bg-red-500/[0.08] px-5 py-2.5 text-sm font-medium text-red-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-red-400/55 hover:bg-red-500/[0.15] hover:text-red-100 active:scale-[0.98] sm:w-auto"
      >
        <Play
          className="h-4 w-4 fill-red-400/80 text-red-400 transition-transform duration-200 group-hover/btn:scale-110"
          aria-hidden="true"
        />
        <span>Watch Demo</span>
      </a>
    </div>
  );
}
