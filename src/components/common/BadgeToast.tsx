import React, { useEffect, useRef, useState } from 'react';
import { BadgeInfo, progressStore } from '../../data/progressStore';
import { sound } from '../../utils/soundEffects';

export const BadgeToast: React.FC = () => {
  const [toastBadge, setToastBadge] = useState<BadgeInfo | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissToast = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setToastBadge(null);
  };

  useEffect(() => {
    progressStore.setToastListener((badge: BadgeInfo) => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
      sound.quizFinish();
      setToastBadge(badge);

      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        setToastBadge(null);
      }, 4800);
    });

    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      progressStore.setToastListener(null);
    };
  }, []);

  if (!toastBadge) return null;

  return (
    <div className="badge-toast-container" role="status" aria-live="polite">
      <div className="badge-toast" onClick={dismissToast}>
        <div className="badge-toast-icon">{toastBadge.icon}</div>
        <div className="badge-toast-body">
          <div className="badge-toast-headline">
            <span>LENCANA PRESTASI TERBUKA!</span>
            <span className="badge-toast-xp">+{toastBadge.xpReward} XP</span>
          </div>
          <div className="badge-toast-title">{toastBadge.title}</div>
          <div className="badge-toast-sub">{toastBadge.subtitle}</div>
        </div>
        <button
          type="button"
          className="badge-toast-close"
          onClick={(e) => {
            e.stopPropagation();
            dismissToast();
          }}
          aria-label="Tutup notifikasi"
        >
          ✕
        </button>
      </div>
    </div>
  );
};
