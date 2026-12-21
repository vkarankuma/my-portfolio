import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = portfolioData.navItems.map((item) => item.id);

interface NavbarProps {
  currentRoute: 'home' | 'about';
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ currentRoute, onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollActiveId = useActiveSection(SECTION_IDS, currentRoute);
  const activeId = currentRoute === 'about' ? 'about' : scrollActiveId;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-[#080B12]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:h-[72px] sm:px-8 lg:px-10">
        {/* Left: Monogram + Name */}
        <a
          href={currentRoute === 'about' ? '/' : '#home'}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-none"
          aria-label="Karan Vishwakarma — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-[#0D1220] font-display text-xs font-semibold tracking-wider text-[#F5F7FA] transition-colors duration-200 group-hover:border-[#8B5CF6]/60 group-hover:text-white">
            {portfolioData.monogram}
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#F5F7FA]">
            {portfolioData.name}
          </span>
        </a>

        {/* Center/Right: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {portfolioData.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.id === 'about' && currentRoute === 'about' ? '/about' : `/${item.href}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#F5F7FA]' : 'text-[#9CA3AF] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Availability indicator (xl+) */}
        <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap xl:flex">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-availability-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400/75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[12px] font-medium text-[#9CA3AF]">
            {portfolioData.availability}
          </span>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/[0.08] bg-[#0D1220]/70 text-[#F5F7FA] transition-colors duration-200 hover:border-white/20 lg:hidden"
        >
          <span className="relative flex h-5 w-5 items-center justify-center">
            <Menu
              className={`absolute h-5 w-5 transition-all duration-200 ${
                mobileOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
            />
            <X
              className={`absolute h-5 w-5 transition-all duration-200 ${
                mobileOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-16 bottom-0 border-t border-white/[0.08] bg-[#080B12]/98 backdrop-blur-xl transition-all duration-300 ease-out sm:top-[72px] lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex h-full max-w-lg flex-col justify-between px-6 py-8"
        >
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {portfolioData.navItems.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.id === 'about' && currentRoute === 'about' ? '/about' : `/${item.href}`}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`flex min-h-[52px] items-center justify-between py-3 font-display text-xl font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#F5F7FA]' : 'text-[#9CA3AF] hover:text-[#F5F7FA]'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#8B5CF6]">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 border-t border-white/[0.08] pt-6">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-availability-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400/75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-sm text-[#9CA3AF]">{portfolioData.availability}</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
