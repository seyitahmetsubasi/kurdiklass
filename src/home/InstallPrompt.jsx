import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import {
  countVisit,
  dismissInstall,
  hasInstallPrompt,
  iosCanAddToHome,
  isSnoozed,
  isStandalone,
  runInstallPrompt,
  shouldShowInstallBanner,
  subscribeInstall,
  wasInstalled
} from '../pwa';

function isMobileDevice() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(max-width: 1024px)').matches;
}

function useInstallState() {
  const canPrompt = useSyncExternalStore(subscribeInstall, hasInstallPrompt, () => false);
  const installed = useSyncExternalStore(subscribeInstall, wasInstalled, () => false);
  const [env] = useState(() => {
    if (typeof window === 'undefined') return { standalone: false, iosAddable: false, mobile: false };
    const nav = window.navigator;
    return {
      standalone: isStandalone(window),
      iosAddable: iosCanAddToHome(nav.userAgent, nav.platform, nav.maxTouchPoints || 0),
      mobile: isMobileDevice()
    };
  });
  return { canPrompt, installed, ...env };
}

// Banner li jor, di bin sernavê de (wek "Smart App Banner"-a iPhone): ne li ser
// barika jêrîn û ne li ser bişkoka peyaman. Di dersê de veşartî ye (data-kk-chrome).
export function InstallBanner({ t, isAdmin = false, otherBanner = false }) {
  const { canPrompt, installed, standalone, iosAddable, mobile } = useInstallState();
  const [visits, setVisits] = useState(0);
  const [snoozed, setSnoozed] = useState(true);

  useEffect(() => {
    try {
      setVisits(countVisit(window.localStorage, window.sessionStorage));
      setSnoozed(isSnoozed(window.localStorage));
    } catch {
      // tiştek nake
    }
  }, []);

  const show =
    !installed &&
    shouldShowInstallBanner({
      standalone,
      admin: isAdmin,
      visits,
      snoozed,
      canPrompt,
      iosAddable,
      mobile,
      otherBanner
    });
  if (!show) return null;

  const close = () => {
    dismissInstall(window.localStorage);
    setSnoozed(true);
  };

  const install = async () => {
    const outcome = await runInstallPrompt();
    if (outcome !== 'accepted') close();
  };

  return (
    <section
      data-kk-chrome
      data-kk-install
      aria-label={t.install_title}
      className="bg-brand-50 border-b border-brand-100 text-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-start gap-3">
        <img src="/icon-96.png" alt="" width="48" height="48" className="w-12 h-12 shrink-0 rounded-full" />
        <div className="flex-1 min-w-0">
          <p className="font-display font-extrabold leading-snug">{t.install_title}</p>
          <p className="text-[14px] leading-snug mt-0.5">{canPrompt ? t.install_text : t.install_ios_text}</p>
          {canPrompt && (
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={install}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-[12px] bg-brand-700 hover:bg-brand-800 text-white font-display font-extrabold"
              >
                <Download aria-hidden="true" className="w-4 h-4" />
                {t.install_btn}
              </button>
              <button
                type="button"
                onClick={close}
                className="min-h-[40px] px-4 rounded-[12px] border border-sand bg-white font-bold"
              >
                {t.install_later}
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={close}
          aria-label={t.install_later}
          className="shrink-0 inline-flex items-center justify-center w-10 h-10 -m-1 rounded-full hover:bg-brand-100"
        >
          <X aria-hidden="true" className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}

// Di binê rûpelê de her tim heye (li telefonê, heke hîn nehatibe danîn),
// ji bo kesên ku banner girtine. Ji rêveberan re jî xuya dibe; tu tiştî asteng nake.
export function InstallFooterButton({ t }) {
  const { canPrompt, installed, standalone, iosAddable, mobile } = useInstallState();
  const [showSteps, setShowSteps] = useState(false);
  if (installed || standalone || !mobile || !(canPrompt || iosAddable)) return null;
  const onClick = () => {
    if (canPrompt) runInstallPrompt();
    else setShowSteps((v) => !v);
  };
  return (
    <div className="mt-4" data-kk-install-footer>
      <button
        type="button"
        onClick={onClick}
        aria-expanded={canPrompt ? undefined : showSteps}
        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[12px] bg-white/10 hover:bg-white/20 text-white font-bold"
      >
        {canPrompt ? (
          <Smartphone aria-hidden="true" className="w-5 h-5" />
        ) : (
          <Share aria-hidden="true" className="w-5 h-5" />
        )}
        {t.install_footer}
      </button>
      {showSteps && !canPrompt && <p className="mt-2 text-[14px] leading-snug max-w-sm">{t.install_ios_text}</p>}
    </div>
  );
}
