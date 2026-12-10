import React from 'react';
import { EDITIONS_SECTIONS } from '../data/editionsData';

interface StickySectionRailProps {
  visible: boolean;
  activeSectionId: string;
  onNavigateToSection: (sectionId: string) => void;
}

export const StickySectionRail: React.FC<StickySectionRailProps> = ({
  visible,
  activeSectionId,
  onNavigateToSection,
}) => {
  return (
    <nav
      aria-label="فهرست بخش‌ها"
      className={`fixed top-24 right-4 z-30 hidden flex-col gap-1.5 text-xs transition-opacity duration-300 xl:flex ${
        visible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <ol className="flex flex-col gap-1.5">
        {EDITIONS_SECTIONS.map((sec) => {
          const isActive = activeSectionId === sec.id;
          return (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToSection(sec.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`group flex items-center justify-between gap-2.5 transition-opacity ${
                  isActive ? 'font-medium text-white opacity-100' : 'text-white/65 opacity-80 hover:opacity-100'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 shrink-0 rounded-full border transition-all ${
                    isActive
                      ? 'scale-125 border-white bg-white'
                      : 'border-white/50 bg-transparent group-hover:border-white'
                  }`}
                />
                <span className="w-[116px] text-right whitespace-nowrap group-hover:underline">
                  {sec.title}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
