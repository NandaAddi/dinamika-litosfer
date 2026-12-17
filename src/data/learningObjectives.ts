export interface LearningObjectiveItem {
  num: string;
  topic: string;
  modulePath: string;
  moduleLabel: string;
  text: string;
}

export const LEARNING_OBJECTIVES_INTRO =
  'Setelah mempelajari materi Dinamika Litosfer melalui media pembelajaran interaktif berbasis Augmented Reality, peserta didik diharapkan mampu:';

export const LEARNING_OBJECTIVES: LearningObjectiveItem[] = [
  {
    num: '01',
    topic: 'Struktur Lapisan Bumi',
    modulePath: '/modul/struktur',
    moduleLabel: 'Modul 01',
    text: 'Menjelaskan struktur lapisan Bumi (kerak, mantel, inti luar, dan inti dalam) beserta karakteristik masing-masing lapisan melalui visualisasi objek 3D.'
  },
  {
    num: '02',
    topic: 'Batas Lempeng Tektonik',
    modulePath: '/modul/lempeng',
    moduleLabel: 'Modul 02',
    text: 'Mengklasifikasikan jenis batas lempeng tektonik (divergen, konvergen, dan transform) berdasarkan arah pergerakannya serta mengaitkannya dengan letak Indonesia di pertemuan lempeng.'
  },
  {
    num: '03',
    topic: 'Vulkanisme & Tipe Erupsi',
    modulePath: '/modul/vulkanisme',
    moduleLabel: 'Modul 03',
    text: 'Menganalisis proses terjadinya vulkanisme beserta bagian-bagian gunung api dan perbedaan tipe erupsinya pada fenomena gunung api di dunia.'
  },
  {
    num: '04',
    topic: 'Lipatan, Patahan & Kebencanaan',
    modulePath: '/modul/endogen',
    moduleLabel: 'Modul 04',
    text: 'Menganalisis proses terbentuknya lipatan dan patahan sebagai bentuk tenaga endogen beserta dampaknya terhadap bentukan muka bumi dan kebencanaan di Indonesia.'
  }
];
