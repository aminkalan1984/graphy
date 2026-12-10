import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Search,
  ArrowUpLeft,
  Sparkles,
  UserCheck,
  Compass,
  FileDown,
} from 'lucide-react';
import { EDITIONS_LIST } from '../data/editionsData';
import { USER_ROLES, UserRole } from '../utils/urlState';

interface HeaderProps {
  activeColor: string;
  growthMode: boolean;
  activeRole: UserRole;
  bookmarkCount: number;
  tourActive: boolean;
  onToggleGrowthMode: () => void;
  onChangeRole: (role: UserRole) => void;
  onStartTour: () => void;
  onOpenExport: () => void;
  onOpenCommandMenu: () => void;
  onNavigateToSection: (sectionId: string, articleId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeColor,
  growthMode,
  activeRole,
  bookmarkCount,
  tourActive,
  onToggleGrowthMode,
  onChangeRole,
  onStartTour,
  onOpenExport,
  onOpenCommandMenu,
  onNavigateToSection,
}) => {
  const [editionsOpen, setEditionsOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [editionNotice, setEditionNotice] = useState<string | null>(null);
  const editionsRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (editionsRef.current && !editionsRef.current.contains(e.target as Node)) {
        setEditionsOpen(false);
      }
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) {
        setRoleMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEditionsOpen(false);
        setRoleMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const currentRoleObj = USER_ROLES.find((r) => r.id === activeRole) ?? USER_ROLES[0];

  return (
    <header
      className="fixed top-0 right-0 left-0 z-40 h-14 border-b border-white/15 backdrop-blur-md transition-colors duration-300"
      style={{ backgroundColor: `${activeColor}e8` }}
    >
      <nav
        aria-label="ناوبری اصلی"
        className="mx-auto flex h-full max-w-[1680px] items-center justify-between gap-2 px-3 lg:gap-4 lg:px-6"
      >
        <a
          href="#agentic"
          onClick={(e) => {
            e.preventDefault();
            onNavigateToSection('agentic');
          }}
          className="sr-only focus:not-sr-only focus:ml-4 focus:bg-white focus:px-3 focus:py-1 focus:text-black"
        >
          پرش به محتوای اصلی
        </a>

        {/* Zone 1: Clean single-line Brand Lockup */}
        <div className="flex shrink-0 items-center gap-3 lg:gap-5">
          <h1 className="m-0 shrink-0 text-sm font-normal tracking-tight">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 whitespace-nowrap text-white hover:opacity-90"
            >
              <svg
                width="20"
                height="22"
                viewBox="0 0 24 27"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M20.2 5.4c-.04-.26-.27-.4-.47-.42-.2-.02-3.95-.07-3.95-.07s-3.15-3.04-3.48-3.36c-.33-.32-.98-.22-1.23-.15-.04.01-.66.2-1.72.53C8.76.84 7.72 0 6.22 0 4.02 0 2.52 2.2 2.02 4.18c-1.1.34-1.87.58-1.97.61C-.56 5-.58 5.02-.64 5.66c-.04.44-2.1 16.22-2.1 16.22L14.95 25l8.45-2.06S20.24 5.66 20.2 5.4z"
                  transform="translate(2 1)"
                  fill="white"
                />
                <path
                  d="M12.6 11.4c-.35-.19-.95-.36-1.66-.34-1.34.04-1.36.88-1.35 1.1.07 1.16 3.13 1.4 3.31 4.08.14 2.1-.98 3.55-2.85 3.67-2.25.14-3.48-1.15-3.48-1.15l.47-2.04s1.23.92 2.22.86c.64-.04.88-.56.86-.93-.1-1.48-2.61-1.38-2.77-3.83-.13-2.06 1.22-4.15 4.2-4.34 1.15-.07 1.74.22 1.74.22l-.69 2.71z"
                  fill={activeColor}
                />
              </svg>
              <span className="font-semibold text-white">بازارنما ایران</span>
              <span className="hidden font-light text-white/75 xl:inline">پاییز ۱۴۰۵</span>
            </a>
          </h1>
        </div>

        {/* Zone 2: Single-line Controls (Editions, Role Filter, Cmd+K, Tour, Growth, Export) */}
        <div className="flex min-w-0 items-center gap-2 lg:gap-3">
          <div ref={editionsRef} className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setEditionsOpen((v) => !v)}
              aria-expanded={editionsOpen}
              className="flex shrink-0 cursor-pointer items-center gap-1 py-1 text-xs whitespace-nowrap text-white/90 transition hover:text-white lg:text-sm"
            >
              <span>گزارش‌ها</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  editionsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {editionsOpen && (
              <div
                role="menu"
                className="absolute top-full right-0 mt-2 w-64 border border-white/25 bg-[#070b22]/95 p-1.5 shadow-2xl backdrop-blur-xl"
              >
                {EDITIONS_LIST.map((ed) => (
                  <button
                    key={ed.label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setEditionsOpen(false);
                      if (ed.current) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        setEditionNotice(`پیش‌نمایش آرشیو ${ed.label}`);
                        window.setTimeout(() => setEditionNotice(null), 2600);
                      }
                    }}
                    className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-right text-sm transition hover:bg-white/10"
                  >
                    <div>
                      <div className="font-medium text-white">{ed.label}</div>
                      <div className="text-xs text-white/60">{ed.subtitle}</div>
                    </div>
                    {ed.current && (
                      <span className="text-[11px] font-medium text-cyan-300">فعلی</span>
                    )}
                  </button>
                ))}
                <div className="mt-1 border-t border-white/15 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditionsOpen(false);
                      onNavigateToSection('agentic');
                    }}
                    className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-xs text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <span>مشاهده همه بخش‌ها</span>
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Role Filter Dropdown */}
          <div ref={roleRef} className="relative">
            <button
              type="button"
              onClick={() => setRoleMenuOpen((v) => !v)}
              aria-expanded={roleMenuOpen}
              aria-label="فیلتر بر اساس نقش کاربر"
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 border px-2 py-1 text-xs whitespace-nowrap transition ${
                activeRole !== 'all'
                  ? 'border-cyan-300 bg-cyan-400/20 text-cyan-100'
                  : 'border-white/20 bg-white/5 text-white/85 hover:border-white/45 hover:text-white'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{currentRoleObj.label}</span>
              <ChevronDown className="h-3 w-3 opacity-75" />
            </button>

            {roleMenuOpen && (
              <div
                role="menu"
                aria-label="انتخاب نقش کاربر"
                className="absolute top-full right-0 mt-2 w-64 border border-white/25 bg-[#070b22]/95 p-1.5 shadow-2xl backdrop-blur-xl"
              >
                {USER_ROLES.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={activeRole === role.id}
                    onClick={() => {
                      onChangeRole(role.id);
                      setRoleMenuOpen(false);
                    }}
                    className={`flex w-full cursor-pointer flex-col items-start px-3 py-2 text-right transition ${
                      activeRole === role.id
                        ? 'bg-cyan-400/20 text-white'
                        : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-xs font-medium">{role.label}</span>
                    <span className="mt-0.5 text-[11px] text-white/60">{role.description}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="جستجو"
            onClick={onOpenCommandMenu}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 border border-white/25 bg-white/10 px-2.5 py-1 text-xs whitespace-nowrap text-white/95 transition hover:border-white hover:bg-white/15"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">جستجو</span>
            <kbd
              dir="ltr"
              className="hidden border border-white/25 bg-black/25 px-1 py-0.5 font-mono text-[10px] text-white/80 lg:inline"
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onStartTour}
            className={`hidden shrink-0 cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs whitespace-nowrap transition sm:flex ${
              tourActive
                ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200'
                : 'border-white/20 text-white/85 hover:border-white/50 hover:text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">تور راهنما</span>
          </button>

          <button
            type="button"
            onClick={onToggleGrowthMode}
            title="تغییر حالت رشد (Shift + ~)"
            className={`hidden shrink-0 cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs whitespace-nowrap transition xl:flex ${
              growthMode
                ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200'
                : 'border-white/20 text-white/80 hover:border-white/50 hover:text-white'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>{growthMode ? 'رشد: فعال' : 'حالت رشد'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenExport}
            aria-label="خروجی گزارش"
            className="flex shrink-0 cursor-pointer items-center gap-1.5 border border-white/20 bg-white/5 px-2.5 py-1 text-xs whitespace-nowrap text-white/90 transition hover:border-white/50 hover:text-white"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span className="hidden md:inline">خروجی</span>
            {bookmarkCount > 0 && (
              <span className="bg-cyan-400 px-1 font-mono text-[10px] font-semibold text-[#051daa] tabular-nums">
                {bookmarkCount}
              </span>
            )}
          </button>

          {editionNotice && (
            <span className="hidden text-xs whitespace-nowrap text-cyan-200 2xl:inline">
              {editionNotice}
            </span>
          )}
        </div>

        {/* Zone 3: Primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#developer"
            onClick={(e) => {
              e.preventDefault();
              onNavigateToSection('developer');
            }}
            className="shrink-0 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#051daa] transition hover:bg-white/90 sm:px-4"
          >
            شروع تحلیل بازار
          </a>
        </div>
      </nav>
    </header>
  );
};
