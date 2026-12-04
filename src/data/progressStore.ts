// Progress & Gamification Store: LocalStorage Persistence + Event Subscriber Pattern

export interface BadgeInfo {
  id: string;
  title: string;
  subtitle: string;
  topic: string;
  icon: string;
  unlocked: boolean;
  unlockedAt: string | null;
  xpReward: number;
}

export interface StudentProfile {
  name: string;
  school: string;
  className: string;
}

export interface ModuleRequirement {
  id: 'struktur' | 'lempeng' | 'vulkanisme' | 'endogen';
  num: string;
  title: string;
  path: string;
}

export const REQUIRED_MODULES: readonly ModuleRequirement[] = [
  { id: 'struktur', num: '01', title: 'Struktur Bumi', path: '/modul/struktur' },
  { id: 'lempeng', num: '02', title: 'Lempeng Tektonik', path: '/modul/lempeng' },
  { id: 'vulkanisme', num: '03', title: 'Vulkanisme Semeru', path: '/modul/vulkanisme' },
  { id: 'endogen', num: '04', title: 'Tenaga Endogen', path: '/modul/endogen' }
];

export interface ProgressData {
  profile: StudentProfile;
  xp: number;
  bestQuizScore: number;
  completedModules: string[];
  completedChallenges: string[];
  badges: Record<string, BadgeInfo>;
  quizResult: {
    score: number;
    total: number;
    percentage: number;
    completedAt: string | null;
  } | null;
}

const STORAGE_KEY = 'dinamika_litosfer_student_progress_v1';

export const INITIAL_BADGES: Record<string, BadgeInfo> = {
  seismologist: {
    id: 'seismologist',
    title: 'Seismologist Muda',
    subtitle: 'Analisis Interior Bumi & Gelombang Seismik P & S',
    topic: 'Struktur Lapisan Bumi',
    icon: '◐',
    unlocked: false,
    unlockedAt: null,
    xpReward: 150
  },
  tectonic: {
    id: 'tectonic',
    title: 'Kartografer Lempeng',
    subtitle: 'Rekonstruksi Superbenua Pangea & Batas Tektonik',
    topic: 'Lempeng Tektonik',
    icon: '◫',
    unlocked: false,
    unlockedAt: null,
    xpReward: 150
  },
  volcano: {
    id: 'volcano',
    title: 'Vulkanolog Semeru',
    subtitle: 'Eksplorasi Dapur Magma & Mitigasi Awan Panas',
    topic: 'Vulkanisme Semeru',
    icon: '△',
    unlocked: false,
    unlockedAt: null,
    xpReward: 150
  },
  endogen: {
    id: 'endogen',
    title: 'Spesialis Geomorfologi',
    subtitle: 'Identifikasi Deformasi Sesar & Siklus Batuan',
    topic: 'Tenaga Endogen',
    icon: '◬',
    unlocked: false,
    unlockedAt: null,
    xpReward: 150
  },
  master: {
    id: 'master',
    title: 'Grand Master Litosfer',
    subtitle: 'Lulus Kuis Evaluasi Formatif dengan Nilai ≥ 80%',
    topic: 'Evaluasi Kebumian',
    icon: '★',
    unlocked: false,
    unlockedAt: null,
    xpReward: 250
  }
};

function createInitialBadges(): Record<string, BadgeInfo> {
  const clone: Record<string, BadgeInfo> = {};
  Object.keys(INITIAL_BADGES).forEach((k) => {
    clone[k] = { ...INITIAL_BADGES[k] };
  });
  return clone;
}

export function getRankTitle(xp: number): { title: string; level: number; nextXp: number; icon: string } {
  if (xp >= 800) {
    return { title: 'Master Geologist Nusantara', level: 5, nextXp: 1000, icon: '★' };
  }
  if (xp >= 600) {
    return { title: 'Volcanology Specialist', level: 4, nextXp: 800, icon: '△' };
  }
  if (xp >= 400) {
    return { title: 'Tectonic Surveyor', level: 3, nextXp: 600, icon: '◈' };
  }
  if (xp >= 200) {
    return { title: 'Junior Seismologist', level: 2, nextXp: 400, icon: '◐' };
  }
  return { title: 'Novice Explorer', level: 1, nextXp: 200, icon: '◇' };
}

class ProgressStore {
  private data: ProgressData;
  private listeners: Set<() => void> = new Set();
  private toastListener: ((badge: BadgeInfo) => void) | null = null;

  constructor() {
    this.data = this.loadFromStorage();
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
          this.data = this.loadFromStorage();
          this.notify();
        }
      });
    }
  }

  private loadFromStorage(): ProgressData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Deep clone badges agar INITIAL_BADGES tidak pernah termutasi
        const mergedBadges = createInitialBadges();
        if (parsed.badges) {
          Object.keys(parsed.badges).forEach((k) => {
            if (mergedBadges[k]) {
              mergedBadges[k] = { ...mergedBadges[k], ...parsed.badges[k] };
            }
          });
        }
        const savedBest = typeof parsed.bestQuizScore === 'number'
          ? parsed.bestQuizScore
          : (typeof parsed.quizResult?.score === 'number' ? parsed.quizResult.score : 0);
        return {
          profile: parsed.profile || { name: '', school: '', className: '' },
          xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
          bestQuizScore: savedBest,
          completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
          completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
          badges: mergedBadges,
          quizResult: parsed.quizResult || null
        };
      }
    } catch {}

    return {
      profile: { name: '', school: '', className: '' },
      xp: 0,
      bestQuizScore: 0,
      completedModules: [],
      completedChallenges: [],
      badges: createInitialBadges(),
      quizResult: null
    };
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {}
    this.notify();
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public setToastListener(listener: ((badge: BadgeInfo) => void) | null): void {
    this.toastListener = listener;
  }

  public getData(): ProgressData {
    return this.data;
  }

  public getProfile(): StudentProfile {
    return this.data.profile;
  }

  public setProfile(profile: Partial<StudentProfile>): void {
    const nextProfile: StudentProfile = { ...this.data.profile, ...profile };
    if (
      nextProfile.name === this.data.profile.name &&
      nextProfile.school === this.data.profile.school &&
      nextProfile.className === this.data.profile.className
    ) {
      return;
    }
    this.data.profile = nextProfile;
    this.save();
  }

  public addXP(amount: number): void {
    this.data.xp += amount;
    this.save();
  }

  public completeChallenge(challengeId: string, xpReward = 75): boolean {
    if (!this.data.completedChallenges) {
      this.data.completedChallenges = [];
    }
    if (!this.data.completedChallenges.includes(challengeId)) {
      this.data.completedChallenges.push(challengeId);
      this.addXP(xpReward);
      return true;
    }
    return false;
  }

  public isChallengeCompleted(challengeId: string): boolean {
    return Array.isArray(this.data.completedChallenges) && this.data.completedChallenges.includes(challengeId);
  }

  public isModuleCompleted(moduleId: string): boolean {
    return this.data.completedModules.includes(moduleId);
  }

  public getQuizUnlockStatus(): {
    unlocked: boolean;
    completedCount: number;
    totalRequired: number;
    remainingModules: ModuleRequirement[];
  } {
    const remainingModules = REQUIRED_MODULES.filter(
      (mod) => !this.data.completedModules.includes(mod.id)
    );
    const totalRequired = REQUIRED_MODULES.length;
    const completedCount = totalRequired - remainingModules.length;
    return {
      unlocked: remainingModules.length === 0,
      completedCount,
      totalRequired,
      remainingModules
    };
  }

  public completeModule(moduleId: string): void {
    if (!this.data.completedModules.includes(moduleId)) {
      this.data.completedModules.push(moduleId);
      this.data.xp += 150;

      // Map module to corresponding badge
      const badgeMap: Record<string, string> = {
        struktur: 'seismologist',
        lempeng: 'tectonic',
        vulkanisme: 'volcano',
        endogen: 'endogen'
      };

      const badgeId = badgeMap[moduleId];
      if (badgeId && this.data.badges[badgeId] && !this.data.badges[badgeId].unlocked) {
        this.unlockBadge(badgeId);
      } else {
        this.save();
      }
    }
  }

  public unlockBadge(badgeId: string): void {
    const badge = this.data.badges[badgeId];
    if (badge && !badge.unlocked) {
      badge.unlocked = true;
      badge.unlockedAt = new Date().toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      this.data.xp += badge.xpReward;
      this.save();

      // Trigger toast notification
      if (this.toastListener) {
        this.toastListener(badge);
      }
    }
  }

  public saveQuizScore(score: number, total: number): void {
    if (total <= 0) return;
    const safeScore = Math.max(0, Math.min(total, score));
    const percentage = Math.round((safeScore / total) * 100);
    const prevBest = this.data.bestQuizScore || 0;
    const scoreGain = Math.max(0, safeScore - prevBest);
    if (safeScore > prevBest) {
      this.data.bestQuizScore = safeScore;
    }

    this.data.quizResult = {
      score: safeScore,
      total,
      percentage,
      completedAt: new Date().toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Beri +20 XP hanya untuk peningkatan skor terbaik (cegah duplikasi XP saat mengulang kuis)
    if (scoreGain > 0) {
      this.data.xp += scoreGain * 20;
    }

    // Buka badge Master jika skor >= 80%
    if (percentage >= 80 && !this.data.badges.master?.unlocked) {
      this.unlockBadge('master');
    } else {
      this.save();
    }
  }

  public resetProgress(): void {
    this.data = {
      profile: { name: '', school: '', className: '' },
      xp: 0,
      bestQuizScore: 0,
      completedModules: [],
      completedChallenges: [],
      badges: createInitialBadges(),
      quizResult: null
    };
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    this.notify();
  }
}

export const progressStore = new ProgressStore();
