import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Image as ImageIcon,
  MapPin,
  BookOpen,
  Maximize2,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { PhenomenonItem } from '../../types';
import { sound } from '../../utils/soundEffects';

interface PhenomenonViewportProps {
  phenomena: PhenomenonItem[];
  mode: '3d' | 'fenomena';
  onModeChange: (mode: '3d' | 'fenomena') => void;
  isPipDismissed: boolean;
  onDismissPip: () => void;
}

export const PhenomenonViewport: React.FC<PhenomenonViewportProps> = ({
  phenomena,
  mode,
  onModeChange,
  isPipDismissed,
  onDismissPip
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const safeIndex = Math.max(0, Math.min(phenomena.length - 1, activeIndex));
  const item = phenomena[safeIndex];

  useEffect(() => {
    setActiveIndex(0);
    setIsZoomOpen(false);
  }, [phenomena]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isZoomOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isZoomOpen]);

  if (!item) return null;

  const switchMode = (nextMode: '3d' | 'fenomena') => {
    if (nextMode === mode) return;
    sound.snap();
    onModeChange(nextMode);
  };

  const handleOpenZoom = () => {
    sound.snap();
    setIsZoomOpen(true);
  };

  const handleCloseZoom = () => {
    sound.snap();
    setIsZoomOpen(false);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      handleCloseZoom();
    }
  };

  return (
    <>
      {/* Switcher Mode di Pojok Kanan Atas Area Objek 3D */}
      <div className="viewport-mode-switch" role="tablist" aria-label="Tampilan Visual Submateri">
        <button
          type="button"
          role="tab"
          aria-selected={mode === '3d'}
          className={`viewport-mode-btn ${mode === '3d' ? 'active' : ''}`}
          onClick={() => switchMode('3d')}
        >
          <Box size={13} strokeWidth={2.1} aria-hidden="true" />
          <span>Objek 3D</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'fenomena'}
          className={`viewport-mode-btn ${mode === 'fenomena' ? 'active' : ''}`}
          onClick={() => switchMode('fenomena')}
        >
          <ImageIcon size={13} strokeWidth={2.1} aria-hidden="true" />
          <span>Contoh Fenomena</span>
        </button>
      </div>

      {/* Kartu Pratinjau Mini di Atas Objek 3D (mudah terlihat setelah objek 3D tampil) */}
      {mode === '3d' && !isPipDismissed && (
        <div className="phenomenon-pip-card" role="region" aria-label="Pratinjau contoh fenomena">
          <button
            type="button"
            className="phenomenon-pip-trigger"
            onClick={() => switchMode('fenomena')}
            title={`Lihat contoh fenomena: ${item.location}`}
          >
            <img
              src={item.image}
              alt={item.location}
              className="phenomenon-pip-thumb"
              loading="lazy"
            />
            <div className="phenomenon-pip-info">
              <span className="phenomenon-pip-tag">Contoh Fenomena</span>
              <strong className="phenomenon-pip-title">{item.location}</strong>
              <span className="phenomenon-pip-cta">Lihat gambar →</span>
            </div>
          </button>
          <button
            type="button"
            className="phenomenon-pip-close"
            aria-label="Sembunyikan kartu pratinjau fenomena"
            title="Sembunyikan pratinjau"
            onClick={() => {
              sound.snap();
              onDismissPip();
            }}
          >
            <X size={12} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Tampilan Penuh Contoh Fenomena di Tempat Objek 3D */}
      {mode === 'fenomena' && (
        <div
          className="phenomenon-panel"
          role="tabpanel"
          aria-label={`Contoh Fenomena Submateri ${item.submateri}`}
        >
          <div className="phenomenon-panel-badge">
            Contoh Fenomena · Submateri {item.submateri}
          </div>

          <div className="phenomenon-figure-stage">
            <button
              type="button"
              className="phenomenon-figure-btn"
              onClick={handleOpenZoom}
              aria-label={`Perbesar gambar ${item.location}`}
              title="Klik untuk memperbesar gambar"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="phenomenon-figure-img"
              />
              <span className="phenomenon-zoom-pill" aria-hidden="true">
                <Maximize2 size={13} strokeWidth={2.1} />
                <span>Perbesar</span>
              </span>
            </button>
          </div>

          <div className="phenomenon-meta-card">
            <div className="phenomenon-meta-main">
              <div className="phenomenon-meta-head">
                <span className="phenomenon-submateri-chip">Submateri {item.submateri}</span>
                {phenomena.length > 1 && (
                  <div className="phenomenon-pager">
                    <button
                      type="button"
                      className="phenomenon-pager-btn"
                      aria-label="Fenomena sebelumnya"
                      onClick={() => {
                        sound.snap();
                        setActiveIndex((prev) => (prev - 1 + phenomena.length) % phenomena.length);
                      }}
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <span>
                      {safeIndex + 1} / {phenomena.length}
                    </span>
                    <button
                      type="button"
                      className="phenomenon-pager-btn"
                      aria-label="Fenomena berikutnya"
                      onClick={() => {
                        sound.snap();
                        setActiveIndex((prev) => (prev + 1) % phenomena.length);
                      }}
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                )}
              </div>

              <h3 className="phenomenon-meta-title">{item.title}</h3>
              {item.description && <p className="phenomenon-meta-desc">{item.description}</p>}

              <div className="phenomenon-meta-details">
                <div className="phenomenon-meta-item">
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  <span>
                    <strong>Lokasi:</strong> {item.location}
                  </span>
                </div>
                <div className="phenomenon-meta-item">
                  <BookOpen size={14} strokeWidth={2} aria-hidden="true" />
                  <span>
                    <strong>Sumber:</strong> {item.source}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-outline phenomenon-back-btn"
              onClick={() => switchMode('3d')}
            >
              <ArrowLeft size={14} strokeWidth={2.1} aria-hidden="true" />
              <span>Kembali ke Objek 3D</span>
            </button>
          </div>
        </div>
      )}

      {/* Dialog Lightbox Perbesar Gambar Fenomena */}
      <dialog
        ref={dialogRef}
        className="phenomenon-lightbox-dialog"
        aria-labelledby="phenomenon-lightbox-title"
        onClick={handleBackdropClick}
        onClose={() => setIsZoomOpen(false)}
      >
        <div className="phenomenon-lightbox-head">
          <div>
            <span className="phenomenon-submateri-chip">Submateri {item.submateri}</span>
            <h3 id="phenomenon-lightbox-title">{item.title}</h3>
          </div>
          <button
            type="button"
            className="refs-close"
            aria-label="Tutup pratinjau gambar"
            onClick={handleCloseZoom}
          >
            ✕
          </button>
        </div>
        <div className="phenomenon-lightbox-body">
          <img src={item.image} alt={item.alt} className="phenomenon-lightbox-img" />
        </div>
        <div className="phenomenon-lightbox-foot">
          <div className="phenomenon-meta-item">
            <MapPin size={14} strokeWidth={2} aria-hidden="true" />
            <span>
              <strong>Lokasi:</strong> {item.location}
            </span>
          </div>
          <div className="phenomenon-meta-item">
            <BookOpen size={14} strokeWidth={2} aria-hidden="true" />
            <span>
              <strong>Sumber:</strong> {item.source}
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
};
