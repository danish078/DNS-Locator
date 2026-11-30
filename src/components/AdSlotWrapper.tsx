import { useEffect } from 'react';
import { getAdSenseClientId } from '../lib/tracking';

interface AdSlotWrapperProps {
  placement: 'top' | 'bottom' | 'sidebar';
  className?: string;
}

const SLOT_CONFIG: Record<
  AdSlotWrapperProps['placement'],
  {
    outerClass: string;
    innerClass: string;
    ariaLabel: string;
  }
> = {
  top: {
    outerClass: 'w-full mb-6 sm:mb-8 py-2 contain-layout',
    innerClass:
      'w-full max-w-[970px] mx-auto h-[90px] sm:h-[100px] p-3 sm:p-4 flex items-center justify-center rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-50/40 dark:bg-slate-900/40',
    ariaLabel: 'Top banner advertisement container',
  },
  sidebar: {
    outerClass: 'w-full xl:w-[300px] py-2 contain-layout',
    innerClass:
      'w-full h-[250px] xl:h-[600px] p-3 sm:p-4 flex items-center justify-center rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-50/40 dark:bg-slate-900/40',
    ariaLabel: 'Sidebar advertisement container',
  },
  bottom: {
    outerClass: 'w-full mt-8 sm:mt-10 mb-2 py-2 contain-layout',
    innerClass:
      'w-full max-w-[970px] mx-auto h-[90px] sm:h-[100px] p-3 sm:p-4 flex items-center justify-center rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-50/40 dark:bg-slate-900/40',
    ariaLabel: 'Bottom banner advertisement container',
  },
};

const SLOT_IDS: Record<AdSlotWrapperProps['placement'], string | undefined> = {
  top: import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined,
  sidebar: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR as string | undefined,
  bottom: import.meta.env.VITE_ADSENSE_SLOT_BOTTOM as string | undefined,
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * AdSense display unit.
 * Renders nothing unless both the publisher ID and a numeric ad unit ID for this
 * placement are configured. Without unit IDs, the site relies on AdSense Auto ads
 * (enabled by the <head> snippet), so no empty reserved boxes are shown to visitors
 * or to AdSense reviewers.
 */
export default function AdSlotWrapper({ placement, className = '' }: AdSlotWrapperProps) {
  const adsenseClient = getAdSenseClientId();
  const slotId = SLOT_IDS[placement]?.trim();
  const hasUnit = Boolean(adsenseClient && slotId && /^\d{6,}$/.test(slotId));

  useEffect(() => {
    if (!hasUnit) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a not-yet-loaded script; AdSense retries on its own.
    }
  }, [hasUnit]);

  if (!hasUnit) {
    return null;
  }

  const cfg = SLOT_CONFIG[placement];

  return (
    <aside
      aria-label={cfg.ariaLabel}
      data-ad-placement={placement}
      className={`${cfg.outerClass} ${className}`.trim()}
    >
      <div className={cfg.innerClass}>
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', height: '100%' }}
          data-ad-client={adsenseClient ?? undefined}
          data-ad-slot={slotId}
          data-ad-format={placement === 'sidebar' ? 'auto' : 'horizontal'}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
