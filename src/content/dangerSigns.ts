export type DangerTier = 'emergency' | 'today' | 'info';

export interface DangerSign {
  id: string;
  title: string;
  guidance: string;
}

export interface DangerTierGroup {
  tier: DangerTier;
  label: string;
  description: string;
  action: string;
  signs: DangerSign[];
}

export const DANGER_GROUPS: DangerTierGroup[] = [
  {
    tier: 'emergency',
    label: 'Darurat — cari pertolongan segera',
    description:
      'Jika Anda mengalami salah satu tanda berikut, segera ke fasilitas kesehatan terdekat atau hubungi layanan gawat darurat 119.',
    action: 'Segera ke IGD/rumah sakit terdekat atau telepon 119. Jangan menunggu, jangan menyetir sendiri bila kondisi berat.',
    signs: [
      {
        id: 'dg-e1',
        title: 'Perdarahan dari jalan lahir',
        guidance: 'Perdarahan hebat, baik disertai nyeri atau tidak, adalah kegawatdaruratan. Segera ke rumah sakit.'
      },
      {
        id: 'dg-e2',
        title: 'Kejang',
        guidance: 'Kejang pada kehamilan dapat menjadi tanda pre-eklampsia berat. Ini kegawatdaruratan.'
      },
      {
        id: 'dg-e3',
        title: 'Sakit kepala hebat dengan penglihatan kabur',
        guidance: 'Nyeri kepala berat yang tidak hilang, terutama dengan penglihatan berkabut atau nyeri ulu hati, perlu penanganan segera.'
      },
      {
        id: 'dg-e4',
        title: 'Nyeri perut hebat yang menetap',
        guidance: 'Nyeri perut hebat dan terus-menerus, dengan atau tanpa perdarahan, memerlukan pemeriksaan darurat.'
      },
      {
        id: 'dg-e5',
        title: 'Keluar cairan dari jalan lahir (ketuban pecah)',
        guidance: 'Cairan yang keluar mendadak bisa berarti ketuban pecah. Segera ke fasilitas kesehatan, terutama sebelum 37 minggu.'
      },
      {
        id: 'dg-e6',
        title: 'Demam tinggi disertai lemas berat',
        guidance: 'Demam lebih dari 38,5°C dengan menggigil atau lemas berat dapat menandakan infeksi yang berbahaya.'
      },
      {
        id: 'dg-e7',
        title: 'Kehilangan kesadaran atau bingung mendadak',
        guidance: 'Pingsan, kebingungan, atau sulit bangun adalah kegawatdaruratan. Minta bantuan orang terdekat segera.'
      }
    ]
  },
  {
    tier: 'today',
    label: 'Hubungi tenaga kesehatan hari ini',
    description:
      'Tanda berikut bukan diagnosa, tetapi perlu diperiksa tenaga kesehatan pada hari yang sama. Jangan menunda sampai besok.',
    action: 'Telepon bidan/dokter Anda hari ini, atau datang ke puskesmas/klinik. Jelaskan gejala dan usia kehamilan Anda.',
    signs: [
      {
        id: 'dg-t1',
        title: 'Bengkak mendadak di wajah dan tangan',
        guidance: 'Pembengkakan yang muncul cepat di wajah/tangan (bukan hanya kaki) perlu diperiksa hari ini.'
      },
      {
        id: 'dg-t2',
        title: 'Muntah terus-menerus sehingga tidak bisa makan-minum',
        guidance: 'Muntah berat berhari-hari berisiko dehidrasi dan penurunan berat badan. Perlu penanganan.'
      },
      {
        id: 'dg-t3',
        title: 'Sakit saat berkemih atau keluar cairan abnormal',
        guidance: 'Bisa jadi tanda infeksi saluran kemih atau keputihan yang perlu diobati saat hamil.'
      },
      {
        id: 'dg-t4',
        title: 'Demam lebih dari 38°C tanpa gejala lain',
        guidance: 'Demam saat hamil perlu diperiksa, jangan sembarang minum obat tanpa anjuran.'
      },
      {
        id: 'dg-t5',
        title: 'Gerakan bayi terasa berkurang (setelah 28 minggu)',
        guidance: 'Jika pola gerakan biasa terasa melemah dalam sehari, hubungi tenaga kesehatan hari ini.'
      },
      {
        id: 'dg-t6',
        title: 'Pusing berat atau pingsan sebentar',
        guidance: 'Bisa terkait tekanan darah atau anemia. Perlu diperiksa, terutama jika berulang.'
      }
    ]
  },
  {
    tier: 'info',
    label: 'Informasi umum — pantau dan diskusikan',
    description:
      'Keluhan umum kehamilan berikut lazim terjadi. Pantau, catat, dan diskusikan pada kunjungan berikutnya jika mengganggu.',
    action: 'Catat keluhannya, lalu diskusikan di kunjungan ANC berikutnya. Segera naik ke kategori di atas bila memburuk.',
    signs: [
      {
        id: 'dg-i1',
        title: 'Mual ringan sampai sedang (morning sickness)',
        guidance: 'Umum pada trimester pertama. Porsi kecil tapi sering; hindari bau menyengat. Naik ke kategori atas bila tidak bisa makan-minum sama sekali.'
      },
      {
        id: 'dg-i2',
        title: 'Nyeri pinggang ringan',
        guidance: 'Sering muncul seiring bertambahnya usia kehamilan. Istirahat, ganti posisi, dan gunakan penyangga saat tidur.'
      },
      {
        id: 'dg-i3',
        title: 'Sembelit',
        guidance: 'Umum saat hamil. Perbanyak air, sayur, buah, dan aktivitas ringan. Diskusikan bila lebih dari 3 hari sulit buang air.'
      },
      {
        id: 'dg-i4',
        title: 'Kram kaki',
        guidance: 'Luruskan kaki dan tekuk telapak ke arah tubuh saat kram. Konsumsi kalsium dan magnesium dari makanan membantu.'
      },
      {
        id: 'dg-i5',
        title: 'Payudara terasa tegang dan pegal',
        guidance: 'Perubahan wajar karena hormon. Gunakan bra yang nyaman dan menopang.'
      },
      {
        id: 'dg-i6',
        title: 'Sering ingin berkemih',
        guidance: 'Wajar karena tekanan rahim. Jangan menahan, tetapi periksa bila disertai nyeri.'
      }
    ]
  }
];

export const DISCLAIMER_SHORT =
  'PREGO memberikan informasi umum, bukan diagnosis, resep, atau pengganti tenaga kesehatan.';

export const DISCLAIMER_LONG = `${DISCLAIMER_SHORT} Selalu konsultasikan keluhan dan keputusan kesehatan Anda dengan bidan atau dokter. Pada keadaan darurat, segera ke fasilitas kesehatan terdekat atau hubungi 119.`;
