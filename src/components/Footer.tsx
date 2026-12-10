import React from 'react';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToSection }) => {
  return (
    <footer
      id="footer-disclaimer"
      className="mx-auto max-w-[1680px] border-t border-white/15 px-4 py-12 text-xs text-white/70 lg:px-8 xl:pr-44 xl:pl-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="m-0 max-w-xl leading-relaxed text-white/75">
          *بر اساس مدل‌سازی رفتار خریداران دیجیتال، پیج‌های فروشگاهی اینستاگرام و داده‌های بازار ایران تا پاییز ۱۴۰۵.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <p className="m-0 text-white/85">© بازارنما ایران — اطلس پژوهش بازار آنلاین پاییز ۱۴۰۵</p>
          <ul className="m-0 flex list-none items-center gap-5 p-0">
            <li>
              <button
                type="button"
                onClick={() => onNavigateToSection('operations')}
                className="cursor-pointer underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
              >
                شرایط استفاده
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateToSection('developer')}
                className="cursor-pointer underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
              >
                حریم خصوصی
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
