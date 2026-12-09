import { SITE_INFO } from '../data/site';

export function StatusBadge() {
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1.5 bg-primary-tint text-primary px-3 sm:px-4 py-1.5 rounded-full border border-outline-subtle text-[12px] sm:text-[13px] leading-[18px] font-semibold whitespace-nowrap"
    >
      <span
        className="material-symbols-outlined text-[15px] sm:text-[16px] shrink-0"
        aria-hidden="true"
      >
        verified_user
      </span>
      <span>{SITE_INFO.statusBadge}</span>
    </span>
  );
}
