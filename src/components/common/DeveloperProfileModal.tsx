import React, { useEffect, useRef } from 'react';
import { GraduationCap, Award, Building2, IdCard } from 'lucide-react';
import { sound } from '../../utils/soundEffects';

interface DeveloperProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeveloperProfileModal: React.FC<DeveloperProfileModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    sound.snap();
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="developer-profile-dialog"
      className="dev-profile-dialog"
      aria-labelledby="dev-profile-title"
      onClick={handleBackdropClick}
      onClose={onClose}
    >
      <div className="refs-head">
        <div>
          <span className="dev-profile-eyebrow">LITOVERSE · Universitas Negeri Malang</span>
          <h3 id="dev-profile-title">Profil Pengembang &amp; Dosen Pembimbing</h3>
        </div>
        <button
          type="button"
          className="refs-close"
          aria-label="Tutup profil pengembang"
          onClick={handleClose}
        >
          ✕
        </button>
      </div>

      <div className="dev-profile-body">
        <div className="dev-profile-footer">
          <div className="dev-partner-pill">
            <img
              src="/assets/images/Picture1.webp"
              alt="Logo Universitas Negeri Malang, FIS, dan Departemen Geografi"
              className="dev-partner-img"
            />
          </div>
          <p className="dev-footer-note">
            Media Pembelajaran Interaktif Dinamika Litosfer · Departemen Geografi, Fakultas Ilmu Sosial, Universitas Negeri Malang
          </p>
        </div>

        <div className="dev-profile-grid">
          {/* Kartu Pengembang */}
          <article className="dev-person-card">
            <div className="dev-person-photo-wrap">
              <img
                src="/assets/images/profil-intan-pratiwi.png"
                alt="Foto Intan Pratiwi — Pengembang Media Pembelajaran"
                className="dev-person-photo"
              />
            </div>
            <div className="dev-person-info">
              <span className="dev-role-chip primary">Pengembang Media</span>
              <h4 className="dev-person-name">Intan Pratiwi</h4>
              <ul className="dev-person-meta">
                <li>
                  <IdCard size={14} strokeWidth={2} aria-hidden="true" />
                  <span>NIM: 230721603733</span>
                </li>
                <li>
                  <GraduationCap size={14} strokeWidth={2} aria-hidden="true" />
                  <span>S1 Pendidikan Geografi</span>
                </li>
                <li>
                  <Building2 size={14} strokeWidth={2} aria-hidden="true" />
                  <span>FIS/Universitas Negeri Malang</span>
                </li>
              </ul>
            </div>
          </article>

          {/* Kartu Dosen Pembimbing */}
          <article className="dev-person-card">
            <div className="dev-person-photo-wrap">
              <img
                src="/assets/images/profil-budi-handoyo.png"
                alt="Foto Prof. Dr. Budi Handoyo, M.Si — Dosen Pembimbing"
                className="dev-person-photo"
              />
            </div>
            <div className="dev-person-info">
              <span className="dev-role-chip">Dosen Pembimbing</span>
              <h4 className="dev-person-name">Prof. Dr. Budi Handoyo, M.Si</h4>
              <ul className="dev-person-meta">
                <li>
                  <IdCard size={14} strokeWidth={2} aria-hidden="true" />
                  <span>NIP: 196109071987011001</span>
                </li>
                <li>
                  <GraduationCap size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Dosen Departemen Geografi</span>
                </li>
                <li>
                  <Award size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Bidang Pembelajaran Spasial Kebencanaan</span>
                </li>
                <li>
                  <Building2 size={14} strokeWidth={2} aria-hidden="true" />
                  <span>FIS/Universitas Negeri Malang</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </dialog>
  );
};
