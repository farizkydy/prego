import type { ActionItem } from '../lib/checklist';
import { CONTENT_REVIEW } from './sources';

export interface WeekNutrition {
  focus: string;
  foods: string[];
  vegetarian: string;
  vegan: string;
  safety: string;
}

export interface WeekContent {
  week: number;
  trimester: 1 | 2 | 3;
  focus: string;
  mother: string;
  baby: string;
  nutrition: WeekNutrition;
  supplement: string;
  prenatal: string;
  actions: ActionItem[];
  sources: string[];
  review: typeof CONTENT_REVIEW;
}

const T1_SAFETY = 'Hindari daging/ikan mentah atau setengah matang, telur mentah, susu tidak dipasteurisasi, dan cuci sayur-buah sampai bersih.';
const T3_SAFETY = 'Tetap hindari makanan mentah; pastikan makanan matang sempurna dan bersih.';

function w(week: number, data: Omit<WeekContent, 'week' | 'trimester' | 'review'>): WeekContent {
  return { ...data, week, trimester: week <= 13 ? 1 : week <= 27 ? 2 : 3, review: CONTENT_REVIEW };
}

export const WEEKS: WeekContent[] = [
  w(1, {
    focus: 'Persiapan awal dan folat',
    mother: 'Belum ada tanda fisik yang terasa; siklus hari terakhir Anda menjadi patokan perhitungan usia kehamilan.',
    baby: 'Sel telur sedang matang dan bersiap dibuahi; kehamilan secara klinis dihitung sejak hari pertama haid terakhir.',
    nutrition: {
      focus: 'Mulai kebiasaan makan yang menjadi fondasi 40 minggu ke depan.',
      foods: ['Sayuran hijau (bayam, kangkung)', 'Buah sitrus', 'Telur matang sempurna', 'Beras/karbohidrat utuh'],
      vegetarian: 'Kombinasi tempe/tahu + sayuran hijau sudah mencukupi folat alami.',
      vegan: 'Tambahkan kacang-kacangan dan biji-bijian sebagai sumber zat besi dan folat.',
      safety: T1_SAFETY
    },
    supplement: 'Asam folat 400 mikrogram per hari dianjurkan sejak awal kehamilan; diskusikan merek dan dosis dengan tenaga kesehatan.',
    prenatal: 'Rencanakan kunjungan antenatal (ANC) pertama Anda; idealnya dilakukan seawal mungkin.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w1-a1', category: 'supplement', title: 'Mulai/minum asam folat hari ini', detail: 'Asam folat menurunkan risiko cacat tabung saraf pada bayi. Ikuti anjuran tenaga kesehatan Anda.' },
      { id: 'w1-a2', category: 'nutrition', title: 'Isi piring dengan sayur hijau satu kali hari ini', detail: 'Bayam dan kangkung adalah sumber folat alami yang murah dan mudah didapat.' },
      { id: 'w1-a3', category: 'prenatal', title: 'Cari tahu puskesmas/klinik terdekat untuk ANC', detail: 'Catat nama, alamat, dan jam layanan tempat yang paling mudah Anda jangkau.' },
      { id: 'w1-a4', category: 'safety', title: 'Hindari rokok dan alkohol sepenuhnya', detail: 'Keduanya berbahaya bagi perkembangan bayi sejak minggu-minggu pertama.' }
    ]
  }),
  w(2, {
    focus: 'Masa subur dan nutrisi dasar',
    mother: 'Beberapa wanita merasakan lembutnya payudara dan perubahan suasana hati karena lonjakan hormon.',
    baby: 'Dinding rahim menebal mempersiapkan tempat menempelnya sel telur yang telah dibuahi.',
    nutrition: {
      focus: 'Jaga pola makan teratur dengan gizi seimbang; tubuh sedang menyiapkan "rumah" bagi bayi.',
      foods: ['Ikan matang sempurna', 'Daging tanpa lemak', 'Sayuran beragam warna', 'Pisang'],
      vegetarian: 'Tahu, tempe, dan kacang merah menggantikan protein hewani.',
      vegan: 'Kacang-kacangan + biji bunga matahari memberi protein dan zat besi; kombinasikan dengan vitamin C.',
      safety: T1_SAFETY
    },
    supplement: 'Lanjutkan asam folat harian. Jangan menambah suplemen lain tanpa anjuran tenaga kesehatan.',
    prenatal: 'Jika belum, daftarkan diri untuk ANC di fasilitas kesehatan pilihan Anda.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w2-a1', category: 'supplement', title: 'Pastikan asam folat diminum hari ini', detail: 'Konsistensi harian lebih penting daripada dosis besar sesekali.' },
      { id: 'w2-a2', category: 'nutrition', title: 'Makan protein di setiap waktu makan', detail: 'Protein adalah bahan bangunan pertumbuhan jaringan bayi.' },
      { id: 'w2-a3', category: 'prenatal', title: 'Siapkan buku/catatan kehamilan', detail: 'Buku KIA atau catatan pribadi akan dipakai sepanjang kehamilan Anda.' }
    ]
  }),
  w(3, {
    focus: 'Pembuahan dan implantasi awal',
    mother: 'Mungkin muncul bercak sangat ringan saat sel telur menempel; ini berbeda dengan haid.',
    baby: 'Sel yang telah dibuahi membelah cepat dan mulai berjalan menuju rahim.',
    nutrition: {
      focus: 'Cukupi cairan dan makanan berserat untuk menghadapi perubahan hormon awal.',
      foods: ['Air putih 8 gelas', 'Oat/gandum', 'Pepaya matang', 'Yogurt pasteurisasi'],
      vegetarian: 'Yogurt dan telur memperkaya protein; sayur bayam untuk folat.',
      vegan: 'Susu kedelai/fermentasi kedelai menggantikan yogurt; tambahkan kacang tanah.',
      safety: T1_SAFETY
    },
    supplement: 'Asam folat tetap menjadi prioritas; konsumsi di jam yang sama tiap hari agar terbiasa.',
    prenatal: 'Bila bercak berubah menjadi perdarahan, hubungi tenaga kesehatan, jangan menunggu.',
    sources: ['who-anc', 'kemkes-ponek'],
    actions: [
      { id: 'w3-a1', category: 'nutrition', title: 'Minum 8 gelas air hari ini', detail: 'Cairan cukup membantu kerja hormon dan mencegah sembelit dini.' },
      { id: 'w3-a2', category: 'supplement', title: 'Minum folat di jam tetap', detail: 'Kaitkan dengan kebiasaan, misalnya setelah sarapan.' },
      { id: 'w3-a3', category: 'safety', title: 'Kenali beda bercak dan perdarahan', detail: 'Bercak ringan umum; perdarahan banyak (seperti haid) wajib diperiksa hari itu juga.' }
    ]
  }),
  w(4, {
    focus: 'Tes kehamilan positif',
    mother: 'Tes kehamilan umumnya sudah menunjukkan hasil positif; payudara makin tegang dan rasa lelah meningkat.',
    baby: 'Embrio seukuran titik mulai tertanam di dinding rahim; lapisan plasenta awal terbentuk.',
    nutrition: {
      focus: 'Tidak perlu "makan berdua"; cukup tambah kualitas, bukan porsi berlipat.',
      foods: ['Sayuran hijau', 'Ikan air tawar matang', 'Alpukat', 'Kacang-kacangan'],
      vegetarian: 'Tempe goreng/ kukus + sayur = kombinasi protein dan folat lengkap.',
      vegan: 'Alpukat dan kacang-kacangan memberi lemak sehat dan kalori padat gizi.',
      safety: T1_SAFETY
    },
    supplement: 'Asam folat 400 mcg/hari. Periksa kandungan zat besi hanya bila dianjurkan tenaga kesehatan.',
    prenatal: 'Buat jadwal kunjungan ANC pertama Anda minggu ini atau minggu depan.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w4-a1', category: 'prenatal', title: 'Buat janji ANC pertama', detail: 'Kunjungan pertama yang dini membantu skrining dini tekanan darah, berat, dan gizi.' },
      { id: 'w4-a2', category: 'supplement', title: 'Set pengingat folat harian', detail: 'Gunakan pengingat PREGO atau alarm ponsel agar tidak terlewat.' },
      { id: 'w4-a3', category: 'nutrition', title: 'Ganti camilan manis dengan buah', detail: 'Gula berlebih di awal kehamilan tidak dibutuhkan dan menaikkan berat cepat.' },
      { id: 'w4-a4', category: 'preparation', title: 'Ceritakan kehamilan ke pasangan/orang terpercaya', detail: 'Dukungan sejak dini membuat perjalanan kehamilan lebih ringan.' }
    ]
  }),
  w(5, {
    focus: 'Hormon meningkat',
    mother: 'Kelelahan dan kantuk luar biasa umum terjadi; kebutuhan istirahat naik signifikan.',
    baby: 'Jantung kecil mulai berdetak dan tabung saraf (calon otak dan sumsum) sedang menutup.',
    nutrition: {
      focus: 'Energi dan folat menjadi kunci; makan sedikit tapi sering membantu mengatasi lelah.',
      foods: ['Hati ayam matang (sesekali)', 'Brokoli', 'Jeruk', 'Kentang rebus'],
      vegetarian: 'Sumber folat nabati terbaik: brokoli, asparagus, kacang hijau.',
      vegan: 'Tambahkan tauge dan kacang hijau; vitamin C dari jeruk menyerap zat besi nabati.',
      safety: T1_SAFETY
    },
    supplement: 'Folat sangat penting minggu ini karena tabung saraf sedang menutup. Jangan lewatkan.',
    prenatal: 'Bawa catatan haid Anda saat ANC pertama agar usia kehamilan dihitung akurat.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w5-a1', category: 'supplement', title: 'Minum folat tanpa terlewat', detail: 'Pekan ini adalah jendela penutupan tabung saraf — folat berperan besar.' },
      { id: 'w5-a2', category: 'nutrition', title: 'Makan kecil 5-6 kali sehari', detail: 'Porsi kecil rutin menjaga energi dan mengurangi mual.' },
      { id: 'w5-a3', category: 'safety', title: 'Tidur lebih awal minimal 30 menit', detail: 'Istirahat adalah "pekerjaan" Anda saat ini; tubuh sedang membangun plasenta.' }
    ]
  }),
  w(6, {
    focus: 'Mual pagi mulai terasa',
    mother: 'Mual dan tidak tahan bau tertentu biasanya memuncak sekitar minggu ini hingga ke-10.',
    baby: 'Kepala, mata, dan rahang mulai terbentuk; kaki dan tangan berbentuk paddle kecil.',
    nutrition: {
      focus: 'Makan apa yang bisa Anda makan; menang di "sedikit tapi masuk" lebih baik daripada sempurna tapi muntah.',
      foods: ['Roti kering/biskuit asin', 'Pisang', 'Nasi hangat polos', 'Jahe (teh/permen)'],
      vegetarian: 'Menu hambar nabati (nasi + tahu kukus) biasanya lebih tertoleransi saat mual.',
      vegan: 'Smoothie pisang + oat bisa jadi penyelamat nutrisi saat mual berat.',
      safety: T1_SAFETY
    },
    supplement: 'Jika folat memicu mual, coba minum di malam hari atau minta bentuk lain dari tenaga kesehatan — jangan berhenti sendiri.',
    prenatal: 'Mual berat disertai muntah terus-menerus bukan hal biasa; hubungi tenaga kesehatan hari itu.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w6-a1', category: 'nutrition', title: 'Siapkan biskuit di samping tempat tidur', detail: 'Makan sepotong sebelum bangun mengurangi mual pagi.' },
      { id: 'w6-a2', category: 'nutrition', title: 'Coba minuman jahe hangat', detail: 'Jahe terbukti membantu meredakan mual kehamilan.' },
      { id: 'w6-a3', category: 'supplement', title: 'Cara jitu minum folat saat mual', detail: 'Malam hari sebelum tidur atau setelah makan hambar; konsultasi bila tetap muntah.' },
      { id: 'w6-a4', category: 'safety', title: 'Catat frekuensi muntah Anda', detail: 'Lebih dari 3 kali sehari atau tidak bisa makan-minum = hubungi tenaga kesehatan.' }
    ]
  }),
  w(7, {
    focus: 'Payudara membesar, perasaan naik-turun',
    mother: 'Bra terasa sempit dan suasana hati berubah-ubah cepat — keduanya normal karena hormon.',
    baby: 'Otak tumbuh pesat; lengan dan kaki mulai tampak terpisah. Ukuran sekitar 1 cm.',
    nutrition: {
      focus: 'Fokus pada protein dan zat besi untuk produksi darah tambahan.',
      foods: ['Daging/ayam tanpa lemak', 'Ikan kembung/matang', 'Bayam', 'Kacang merah'],
      vegetarian: 'Tahu + bayam + jeruk: zat besi nabati terserap lebih baik bersama vitamin C.',
      vegan: 'Tahu, tempe, lentil (bila ada), serta kurma sebagai sumber zat besi.',
      safety: T1_SAFETY
    },
    supplement: 'Diskusikan kebutuhan zat besi pada ANC; jangan mulai tablet besi sendiri tanpa pemeriksaan.',
    prenatal: 'Saat ANC pertama, biasanya diperiksa: berat badan, tekanan darah, laboratorium darah/urine, dan USG bila tersedia.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w7-a1', category: 'prenatal', title: 'Datang ke ANC pertama bila belum', detail: 'Skrining dini melindungi Anda dan bayi dari risiko yang bisa dicegah.' },
      { id: 'w7-a2', category: 'nutrition', title: 'Satu menu zat besi hari ini', detail: 'Daging/ayam atau bayam + sumber vitamin C membantu produksi darah.' },
      { id: 'w7-a3', category: 'preparation', title: 'Gunakan bra yang menopang', detail: 'Payudara yang tertopang nyaman mengurangi nyeri punggung belakangan.' },
      { id: 'w7-a4', category: 'safety', title: 'Bagikan perasaan Anda ke orang terpercaya', detail: 'Perubahan emosi awal kehamilan nyata dan layak dibicarakan.' }
    ]
  }),
  w(8, {
    focus: 'Pemeriksaan awal lengkap',
    mother: 'Rahim seukuran jeruk nipis; mungkin mulai terasa kencengan ringan di perut bagian bawah.',
    baby: 'Semua organ utama telah terbentuk; jari tangan mulai muncul. Kini resmi disebut "fetus".',
    nutrition: {
      focus: 'Variasi warna di piring = variasi zat gizi. Incar 5 kelompok makanan tiap hari.',
      foods: ['Ikan salmon/tuna matang (bila ada)', 'Telur', 'Wortel', 'Ubi jalar'],
      vegetarian: 'Kombinasi biji-bijian + kacang memberi protein lengkap pengganti ikan.',
      vegan: 'Pastikan sumber omega-3: kenari, biji chia, atau minyak kanola.',
      safety: T1_SAFETY
    },
    supplement: 'Sampaikan semua suplemen/herbal yang Anda konsumsi ke tenaga kesehatan — termasuk jamu.',
    prenatal: 'Pastikan hasil lab darah (Hb, golongan darah, HIV/sifilis screening bila ditawarkan) dibahas dengan Anda.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w8-a1', category: 'prenatal', title: 'Tuntaskan pemeriksaan lab awal', detail: 'Skrining infeksi dan anemia penting untuk keselamatan kehamilan.' },
      { id: 'w8-a2', category: 'nutrition', title: 'Isi setengah piring dengan sayur/wortel-wortelan', detail: 'Vitamin A dari sayur oranye aman dan mendukung perkembangan mata bayi.' },
      { id: 'w8-a3', category: 'safety', title: 'Periksa obat yang Anda konsumsi', detail: 'Bawa semua kemasan obat/suplemen ke konsultasi; beberapa obat tidak aman saat hamil.' }
    ]
  }),
  w(9, {
    focus: 'Sirkulasi meningkat',
    mother: 'Jantung memompa lebih keras; pusing saat berdiri cepat bisa terjadi. Perut mungkin terasa kembung.',
    baby: 'Fitur wajah mulai jelas: kelopak mata, hidung, dan bibir. Ekor embionik menghilang.',
    nutrition: {
      focus: 'Naikkan kualitas sarapan; pola gula darah stabil mengurangi pusing.',
      foods: ['Telur rebus', 'Oat + pisang', 'Susu low-fat pasteurisasi', 'Sayur bening'],
      vegetarian: 'Sarapan oat + susu kedelai + pisang memberi energi tahan lama.',
      vegan: 'Oat + tahu sumedang/bubuk kacang + pisang; hindari sarapan manis saja.',
      safety: T1_SAFETY
    },
    supplement: 'Folat lanjut. Bila lab menunjukkan anemia, tablet besi akan diberikan tenaga kesehatan.',
    prenatal: 'Bangun perlahan dari posisi duduk/berbaring untuk mencegah pusing jatuh.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w9-a1', category: 'nutrition', title: 'Sarapan dengan protein hari ini', detail: 'Telur atau kacang menjaga gula darah stabil sampai siang.' },
      { id: 'w9-a2', category: 'safety', title: 'Bergerak pelan saat bangkit', detail: 'Duduk dulu 10 detik sebelum berdiri mengurangi risiko jatuh.' },
      { id: 'w9-a3', category: 'supplement', title: 'Evaluasi minum folat minggu ini', detail: 'Hitung berapa kali terlewat; kaitkan pengingat bila sering lupa.' }
    ]
  }),
  w(10, {
    focus: 'USG pertama dan usia kehamilan pasti',
    mother: 'Mual mulai mereda bagi sebagian ibu; venus/urat di perut dan dada lebih terlihat.',
    baby: 'Gigi gigi susu dan kuku mulai terbentuk; bayi aktif bergerak meski belum Anda rasakan.',
    nutrition: {
      focus: 'Kalsium untuk pembentukan tulang bayi mulai meningkat.',
      foods: ['Susu/yogurt pasteurisasi', 'Tahu (dengan kalsium)', 'Sarden kaleng (dengan tulang)', 'Sawi hijau'],
      vegetarian: 'Tahu + sayuran hijau + susu menutup kebutuhan kalsium.',
      vegan: 'Tahu, tempe, sawi, dan susu nabati terkalsium; diskusikan sumber kalsium susu nabati.',
      safety: T1_SAFETY
    },
    supplement: 'Tanyakan apakah USG memunculkan perbedaan usia kehamilan dengan hitungan HPHT; itu normal terjadi.',
    prenatal: 'USG trimester pertama (bila tersedia) paling akurat menentukan usia kehamilan dan perkiraan lahir.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w10-a1', category: 'prenatal', title: 'Jadwalkan/lakukan USG trimester pertama', detail: 'Jendela ideal 8-13 minggu untuk mengukur usia kehamilan secara akurat.' },
      { id: 'w10-a2', category: 'nutrition', title: 'Satu sumber kalsium di setiap makan', detail: 'Tulang bayi mulai mengeras dan menyerap kalsium dari Anda.' },
      { id: 'w10-a3', category: 'preparation', title: 'Simpan foto/hasil USG di catatan kehamilan', detail: 'Rekam hasil pemeriksaan untuk dibawa di kunjungan berikutnya.' }
    ]
  }),
  w(11, {
    focus: 'Nafsu makan kembali',
    mother: 'Mual mereda; rasa lapar mulai kembali normal. Perut bawah mungkin terasa agak membesar.',
    baby: 'Kepala masih dominan besar; bayi mulai menendang walau terlalu kecil untuk dirasakan.',
    nutrition: {
      focus: 'Kembali ke pola seimbang setelah masa mual: protein, sayur, buah, karbohidrat utuh.',
      foods: ['Ayam/daging tanpa lemak', 'Tempe/tahu', 'Buah potong beragam', 'Nasi merah'],
      vegetarian: 'Gado-gado (tanpa telur bila vegan) adalah menu lengkap khas Indonesia.',
      vegan: 'Sayur lodeh + tempe + nasi merah: kombinasi padat gizi murah.',
      safety: T1_SAFETY
    },
    supplement: 'Bila nafsu makan membaik, pastikan folat dan besi (bila diresepkan) tetap diminum rutin.',
    prenatal: 'Diskusikan skrining kombinasi trimester pertama (USG + darah) bila tersedia dan diinginkan.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w11-a1', category: 'nutrition', title: 'Rencanakan 3 menu seimbang minggu ini', detail: 'Dengan mual mereda, ini saat tepat membangun kembali cadangan gizi.' },
      { id: 'w11-a2', category: 'supplement', title: 'Rutinkan kembali jadwal suplemen', detail: 'Mual yang reda membuat rutinitas suplemen lebih mudah.' },
      { id: 'w11-a3', category: 'prenatal', title: 'Tanyakan opsi skrining ke tenaga kesehatan', detail: 'Skrining kombinasi 11-13 minggu membantu mengenali beberapa risiko lebih awal.' }
    ]
  }),
  w(12, {
    focus: 'Akhir trimester pertama',
    mother: 'Rahim naik keluar panggul; tekanan pada kandung kemih berkurat sedikit. Energi mulai pulih.',
    baby: 'Refleks mengepal dan menendang berkembang; organ reproduksi mulai berdiferensiasi.',
    nutrition: {
      focus: 'Trimester berikutnya butuh zat besi dan protein lebih tinggi — mulai biasakan dari sekarang.',
      foods: ['Daging sapi/ayam', 'Ikan kembung', 'Kacang-kacangan', 'Jus jeruk segar'],
      vegetarian: 'Padukan biji-bijian + kacang + vitamin C agar zat besi terserap optimal.',
      vegan: 'Tahu, tempe, dan kacang merah; minum bersama jeruk/jambu biji.',
      safety: T1_SAFETY
    },
    supplement: 'Cek ulang ketersediaan tablet besi di fasilitas kesehatan Anda; biasanya diberikan gratis di ANC pemerintah.',
    prenatal: 'Kunjungan ANC kedua biasanya dijadwalkan sekitar minggu 20; catat tanggalnya.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w12-a1', category: 'prenatal', title: 'Catat jadwal ANC berikutnya', detail: 'Kehamilan sehat minimal 6 kali kunjungan; jangan menunggu keluhan.' },
      { id: 'w12-a2', category: 'nutrition', title: 'Kenalkan satu sumber zat besi tiap hari', detail: 'Persiapan trimester dua ketika volume darah meningkat tajam.' },
      { id: 'w12-a3', category: 'safety', title: 'Review daftar tanda bahaya', detail: 'Buka menu Tanda Bahaya PREGO dan pastikan Anda hafal tiga yang paling darurat.' },
      { id: 'w12-a4', category: 'preparation', title: 'Rayakan: trimester pertama hampir selesai', detail: 'Risiko keguguran menurun signifikan setelah minggu ini. Beri diri Anda apresiasi.' }
    ]
  }),
  w(13, {
    focus: 'Gerbang trimester kedua',
    mother: 'Terasa lebih segar berminggu-minggu; risiko keguguran turun drastis.',
    baby: 'Pita suara dan usus mulai bekerja; bayi bisa menghisap jempolnya.',
    nutrition: {
      focus: 'Mulai pola makan untuk "trimester emas": gizi lengkap, porsi terkontrol.',
      foods: ['Ikan (2-3x/minggu)', 'Telur', 'Buah pepaya', 'Sayur asem (rendah gula)'],
      vegetarian: 'Tempe bacem + sayur bening + buah: menu harian lengkap.',
      vegan: 'Pastikan asupan protein minimal 3 kelompok nabati berbeda tiap hari.',
      safety: T1_SAFETY
    },
    supplement: 'Tanyakan tentang tablet besi + asam folat kombinasi yang lazim diberikan di ANC.',
    prenatal: 'Bila belum melakukan skrining trimester pertama, jendelanya menutup minggu ini — segera konsultasi.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w13-a1', category: 'nutrition', title: 'Rancang menu ikan mingguan', detail: 'Ikan 2-3 kali per minggu memberi protein dan omega-3 untuk otak bayi.' },
      { id: 'w13-a2', category: 'supplement', title: 'Tanyakan tablet besi di ANC', detail: 'Volume darah akan naik; suplemen besi mencegah anemia kehamilan.' },
      { id: 'w13-a3', category: 'preparation', title: 'Mulai catatan gerakan & keluhan', detail: 'Catatan harian membantu tenaga kesehatan memahami pola kehamilan Anda.' }
    ]
  }),
  w(14, {
    focus: 'Energi kembali penuh',
    mother: 'Rasa "sehat" khas trimester dua: mual hilang, energi naik, suasana hati stabil.',
    baby: 'Bayi bisa mengernyit dan menembakkan air seni; rambut halus (lanugo) tumbuh.',
    nutrition: {
      focus: 'Energi naik = godaan naik. Kunci: kualitas naik, porsi hanya sedikit bertambah.',
      foods: ['Ayam panggang', 'Sayur tumis', 'Buah segar', 'Ubi rebus'],
      vegetarian: 'Tumis tempe + sayur + nasi merah adalah kombinasi memadai.',
      vegan: 'Pastikan lemak sehat: alpukat, kenari, atau minyak kelapa secukupnya.',
      safety: T1_SAFETY
    },
    supplement: 'Lanjutkan folat + besi sesuai anjuran; jangan dobel dosis bila terlewat satu hari.',
    prenatal: 'Manfaatkan energi untuk menyiapkan hal kehamilan lanjutan: kelas ibu hamil, tabungan persalinan.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w14-a1', category: 'prenatal', title: 'Cari info kelas ibu hamil terdekat', detail: 'Kelas persiapan persalinan biasanya dimulai trimester tiga; daftar dari sekarang.' },
      { id: 'w14-a2', category: 'nutrition', title: 'Pilih camilan sehat untuk stok', detail: 'Kacang rebus, buah potong, atau yoghurt menggantikan gorengan.' },
      { id: 'w14-a3', category: 'supplement', title: 'Jangan dobel dosis bila kemarin terlewat', detail: 'Lanjutkan jadwal normal; konsultasi bila sering terlewat.' }
    ]
  }),
  w(15, {
    focus: 'Jendela skrining trimester dua',
    mother: 'Perut makin terlihat; sakit hidung (rhinitis kehamilan) dan gusi berdarah ringan mungkin muncul.',
    baby: 'Bayi mendengar suara Anda untuk pertama kalinya; tulang telinga mengeras.',
    nutrition: {
      focus: 'Vitamin C dan protein jaringan ikat untuk gusi dan kulit yang menyesuaikan diri.',
      foods: ['Jambu biji', 'Jeruk', 'Brokoli', 'Ikan/ayam'],
      vegetarian: 'Jambu biji + sayuran segar mencukupi vitamin C harian.',
      vegan: 'Buah segar tiap makan; protein dari kacang dan tahu-tempe.',
      safety: T1_SAFETY
    },
    supplement: 'Perawatan gigi penting saat hamil; infeksi gigi berhubungan dengan risiko persalinan prematur.',
    prenatal: 'Skrining serum/triple test bila direkomendasikan umumnya dilakukan 15-20 minggu.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w15-a1', category: 'prenatal', title: 'Jadwalkan pemeriksaan gigi', detail: 'Nyatakan sedang hamil ke dokter gigi; perawatan gigi aman dilakukan.' },
      { id: 'w15-a2', category: 'nutrition', title: 'Sumber vitamin C hari ini', detail: 'Gusi sehat menopang kesehatan kehamilan keseluruhan.' },
      { id: 'w15-a3', category: 'preparation', title: 'Ajak bayi "mendengar" suara Anda', detail: 'Bercerita atau bernyanyi; pendengaran bayi mulai berfungsi.' }
    ]
  }),
  w(16, {
    focus: 'Rahim naik, punggung mulai bekerja',
    mother: 'Perut jelas menonjol; nyeri punggung ringan karena titik tengah tubuh bergeser.',
    baby: 'Otot dan tulang mengeras; bayi mulai berlatih gerakan wajah ekspresif.',
    nutrition: {
      focus: 'Kalsium dan magnesium membantu kram dan pertumbuhan tulang bayi.',
      foods: ['Susu/yogurt', 'Tahu', 'Kacang almond/mede', 'Pisang'],
      vegetarian: 'Menu tinggi kalsium nabati: tahu + sayuran hijau + susu.',
      vegan: 'Tahu, sayur hijau, dan pisang; diskusikan suplementasi bila kram sering.',
      safety: T1_SAFETY
    },
    supplement: 'Lanjutkan rutinitas; bila kram kaki sering, laporkan pada kunjungan berikutnya.',
    prenatal: 'Kunjungan ANC minggu 20 sebaiknya sudah punya tanggal. Imunisasi TT dijadwalkan sesuai anjuran.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w16-a1', category: 'prenatal', title: 'Pastikan jadwal ANC ke-2 (sekitar minggu 20)', detail: 'Termasuk USG lengkap bila direncanakan.' },
      { id: 'w16-a2', category: 'nutrition', title: 'Tambah sumber kalsium harian', detail: 'Tulang bayi mengeras cepat beberapa minggu ke depan.' },
      { id: 'w16-a3', category: 'safety', title: 'Latihan postur: tegak saat duduk-berdiri', detail: 'Postur baik mengurangi nyeri punggung yang akan meningkat.' }
    ]
  }),
  w(17, {
    focus: 'Mulai tidur menyamping',
    mother: 'Tidur telentang mulai tidak nyaman; rasa gatal ringan di perut karena kulit meregang.',
    baby: 'Lapisan lemak mulai terbentuk; jantung memompa sekitar 25 liter per hari.',
    nutrition: {
      focus: 'Lemak sehat untuk perkembangan otak yang pesat.',
      foods: ['Alpukat', 'Ikan berlemak matang', 'Kenari', 'Minyak zaitun/kanola'],
      vegetarian: 'Alpukat + kenari + biji chia memenuhi lemak omega nabati.',
      vegan: 'Biji chia dan kenari adalah sumber omega-3 terbaik nabati.',
      safety: T1_SAFETY
    },
    supplement: 'Kenali tidur menyamping kiri sebagai posisi terbaik untuk aliran darah ke bayi.',
    prenatal: 'Siapkan bantal kehamilan atau bantal biasa untuk menopang perut saat tidur.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w17-a1', category: 'safety', title: 'Biasakan tidur menyamping kiri', detail: 'Posisi ini memaksimalkan aliran nutrisi dan oksigen ke bayi.' },
      { id: 'w17-a2', category: 'nutrition', title: 'Tambah lemak sehat satu porsi', detail: 'Otak bayi sedang berkembang sangat pesat.' },
      { id: 'w17-a3', category: 'preparation', title: 'Siapkan bantal penopang tidur', detail: 'Kenyamanan tidur Anda = kesegaran siang hari.' }
    ]
  }),
  w(18, {
    focus: 'Jendela USG morfologi (18-22 minggu)',
    mother: 'Beberapa ibu mulai merasakan gerakan pertama seperti gelembung ("quickening").',
    baby: 'Bayi menguap dan meregangkan anggota badan; telinga berada di posisi final.',
    nutrition: {
      focus: 'Zat besi dan protein untuk lonjakan volume darah trimester dua.',
      foods: ['Daging/ayam', 'Ikan', 'Bayam', 'Kacang merah'],
      vegetarian: 'Kacang merah + nasi merah + sayur hijau: kombinasi serat + besi.',
      vegan: 'Tambahkan sumber vitamin C pada tiap makan agar besi nabati terserap.',
      safety: T1_SAFETY
    },
    supplement: 'Tablet besi bila sudah diberikan — minum dengan air, bukan teh/kopi, agar penyerapan optimal.',
    prenatal: 'Jadwalkan USG morfologi/anomaly scan minggu ini-jika belum; jendela idealnya 18-22 minggu.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w18-a1', category: 'prenatal', title: 'Jadwalkan USG morfologi', detail: 'Pemeriksaan struktur organ bayi yang penting di jendela 18-22 minggu.' },
      { id: 'w18-a2', category: 'nutrition', title: 'Minum tablet besi dengan air putih', detail: 'Teh dan kopi menghambat penyerapan zat besi hingga 50%.' },
      { id: 'w18-a3', category: 'safety', title: 'Hafalkan gerakan bayi harian', detail: 'Mulai kenali pola gerakan — akan jadi alat pantau penting trimester tiga.' }
    ]
  }),
  w(19, {
    focus: 'Kulit, rambut, dan kuku berubah',
    mother: 'Garis gelap (linea nigra) mungkin muncul di perut; rambut terasa lebih tebal.',
    baby: 'Lapisan vernix (pelindung kulit berwarna putih) melapisi bayi di dalam air ketuban.',
    nutrition: {
      focus: 'Cairan dan serat untuk mencegah sembelit yang sering muncul minggu ini.',
      foods: ['Air putih', 'Pepaya', 'Sayuran hijau', 'Yogurt'],
      vegetarian: 'Pepaya matang dan sayur memberi serat lembut untuk pencernaan.',
      vegan: 'Buah + biji chia direndam membantu melancarkan pencernaan.',
      safety: T1_SAFETY
    },
    supplement: 'Bila sembelit menghantu, perbanyak air dan serat sebelum meminta obat — konsultasi bila parah.',
    prenatal: 'Catat pertanyaan untuk kunjungan ANC; buku kehamilan penuh catatan membantu dokter.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w19-a1', category: 'nutrition', title: 'Penuhi target air 8-10 gelas', detail: 'Sembelit trimester dua lebih mudah dicegah daripada diatasi.' },
      { id: 'w19-a2', category: 'prenatal', title: 'Tulis 3 pertanyaan untuk ANC berikutnya', detail: 'Kunjungan lebih bermanfaat saat Anda datang dengan daftar siap.' },
      { id: 'w19-a3', category: 'safety', title: 'Gunakan pelembab perut', detail: 'Meredakan guri peregangan kulit; garis gelap akan memudar pasca melahirkan.' }
    ]
  }),
  w(20, {
    focus: 'Setengah perjalanan',
    mother: 'Rahim setinggi pusar; nyeri ringan di sisi perut (ligamen meregang) normal bila sebentar.',
    baby: 'Bayi menelan air ketuban dan menghasilkan mekonium (kotoran pertama).',
    nutrition: {
      focus: 'Tengah kehamilan: pastikan berat badan naik sesuai kurva, bukan melompat.',
      foods: ['Protein tiap makan', 'Sayur 2 porsi', 'Buah 2 porsi', 'Karbohidrat utuh'],
      vegetarian: 'Kombinasi tahu-tempe-telur memenuhi kebutuhan protein harian.',
      vegan: 'Variasi kacang-kacangan dan serealia utuh setiap hari.',
      safety: T1_SAFETY
    },
    supplement: 'Evaluasi asupan besi di kunjungan ini; anemia trimester dua meningkatkan risiko persalinan prematur.',
    prenatal: 'Kunjungan ANC ke-2 biasanya minggu ini: cek tekanan darah, berat, tinggi rahim, dan detak jantung bayi.',
    sources: ['who-anc', 'kemenkes-anc', 'ski-2023'],
    actions: [
      { id: 'w20-a1', category: 'prenatal', title: 'Datang ke ANC ke-2', detail: 'Pemeriksaan rutin paruh pertama; bawa catatan dan daftar pertanyaan.' },
      { id: 'w20-a2', category: 'nutrition', title: 'Nilai pola makan 5 hari terakhir', detail: 'Setengah perjalanan — saatnya koreksi kebiasaan sebelum trimester tiga.' },
      { id: 'w20-a3', category: 'safety', title: 'Kenali nyeri ligamen vs nyeri bahaya', detail: 'Tajam sebentar di sisi perut = normal. Nyeri hebat menetap = periksa hari itu.' },
      { id: 'w20-a4', category: 'preparation', title: 'Riset tempat persalinan', detail: 'Bandingkan puskesmas, bidan, atau RS; pertimbangkan jarak dan kesiapan darurat.' }
    ]
  }),
  w(21, {
    focus: 'Gerakan bayi makin jelas',
    mother: 'Gerakan bayi mulai terasa jelas seperti tendangan kecil; rasa lapar meningkat.',
    baby: 'Alis dan kelopak mata lengkap; bayi berlatih gerakan menelan dan mengisap.',
    nutrition: {
      focus: 'Naikkan protein seiring lonjakan pertumbuhan jaringan bayi.',
      foods: ['Ikan', 'Ayam', 'Tempe', 'Susu/yogurt'],
      vegetarian: 'Tahu/tempe + susu memberi protein lengkap murah meriah.',
      vegan: 'Perbanyak tempe, tahu, dan kacang-kacangan; pantau berat badan naik baik.',
      safety: T1_SAFETY
    },
    supplement: 'Imunisasi TT (bila dijadwalkan) biasanya diberikan mulai minggu ini; aman dan melindungi bayi dari tetanus.',
    prenatal: 'Kenali pola gerakan bayi: jam berapa paling aktif? Pola ini jadi baseline Anda.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w21-a1', category: 'safety', title: 'Mulai catat jam aktif bayi', detail: 'Mengetahui pola normal bayi membantu Anda sadar lebih cepat bila ada perubahan.' },
      { id: 'w21-a2', category: 'nutrition', title: 'Protein di setiap makan hari ini', detail: 'Pertumbuhan jaringan bayi memuncak beberapa minggu ke depan.' },
      { id: 'w21-a3', category: 'prenatal', title: 'Pastikan imunisasi TT terjadwal', detail: 'Proteksi tetanus ditularkan ke bayi pada masa bayi baru lahir.' }
    ]
  }),
  w(22, {
    focus: 'Stabil dan kuat',
    mother: 'Perut makin besar; mungkin muncil wasir ringan dan sekresi vaginal bertambah (normal bila tak berbau).',
    baby: 'Panjang sekitar 28 cm; alis dan rambut kepala mulai terlihat jelas.',
    nutrition: {
      focus: 'Serat + air untuk melawan wasir dan sembelit; hindari mengejan berlebih.',
      foods: ['Serat: sayur, buah, biji utuh', 'Air putih', 'Yogurt', 'Kacang-kacangan'],
      vegetarian: 'Sayur + buah + kacang memberi serat dan gizi lengkap.',
      vegan: 'Biji chia/psyllium (bila ada) membantu BAB lancar tanpa mengejan.',
      safety: T1_SAFETY
    },
    supplement: 'Lanjutkan rutinitas. Bila wasir mengganggu, kompres hangat dan diskusikan di ANC.',
    prenatal: 'ANC lanjutan (minggu 26) akan memeriksa berat, tekanan darah, dan tinggi rahim.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w22-a1', category: 'nutrition', title: 'Menu serat tinggi hari ini', detail: 'Mencegah wasir memburuk menjelang trimester tiga.' },
      { id: 'w22-a2', category: 'safety', title: 'Kenali keputihan normal vs abnormal', detail: 'Bening/tak berbau = normal. Gatal, berbau, kehijauan = periksa hari itu.' },
      { id: 'w22-a3', category: 'prenatal', title: 'Simpan kontak bidan/dokter di ponsel', detail: 'Akses cepat pada tenaga kesehatan menyelamatkan waktu saat khawatir.' }
    ]
  }),
  w(23, {
    focus: 'Persiapan skrining gula darah',
    mother: 'Payudara mulai menghasilkan kolostrum; pembengkakan kaki ringan mungkin mulai terasa sore hari.',
    baby: 'Bayi mulai mendengar suara dari luar tubuh Anda; indeks massa organ nyaris lengkap.',
    nutrition: {
      focus: 'Kurangi gula sederhana menjelang tes toleransi glukosa minggu 24-28.',
      foods: ['Karbohidrat kompleks', 'Kurangi manis-manis', 'Protein', 'Sayuran'],
      vegetarian: 'Nasi merah + tempe + sayur: rendah gula, tinggi gizi.',
      vegan: 'Perhatikan label; beberapa produk nabati kini banyak gula tersembunyi.',
      safety: T1_SAFETY
    },
    supplement: 'Bengkak kaki ringan sore hari normal; angkat kaki saat duduk dan gerakkan pergelangan rutin.',
    prenatal: 'Tanyakan jadwal tes gula darah (skrining diabetes kehamilan) 24-28 minggu.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w23-a1', category: 'prenatal', title: 'Jadwalkan tes gula darah (24-28 mg)', detail: 'Skrining diabetes kehamilan penting dan biasanya murah/di ANC gratis.' },
      { id: 'w23-a2', category: 'nutrition', title: 'Kurangi minuman manis 1 minggu', detail: 'Persiapan sekaligus kebiasaan baik mencegah gula darah kehamilan tinggi.' },
      { id: 'w23-a3', category: 'safety', title: 'Angkat kaki 15 menit tiap sore', detail: 'Meredakan bengkak ringan; bengkak wajah/tangan mendadak = lapor hari itu.' }
    ]
  }),
  w(24, {
    focus: 'Skrining diabetes kehamilan',
    mother: 'Rahim di atas pusar; uji jantung bayi terdengar jelas dengan doppler.',
    baby: 'Paru-paru menghasilkan surfaktan (zat pernapasan); bayi bereaksi terhadap suara.',
    nutrition: {
      focus: 'Pola makan rendah gula sederhana + protein cukup sekitar minggu tes.',
      foods: ['Karbohidrat kompleks', 'Sayuran', 'Protein', 'Kacang-kacangan'],
      vegetarian: 'Menu tinggi serat membantu gula darah stabil.',
      vegan: 'Biji-bijian utuh + kacang menjaga gula darah rata.',
      safety: T1_SAFETY
    },
    supplement: 'Minum obat/larutan tes glukosa sesuai instruksi petugas; biasanya puasa atau pantang makan tertentu.',
    prenatal: 'Lakukan tes toleransi glukosa minggu ini bila dijadwalkan — jangan ditunda ke minggu 29.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w24-a1', category: 'prenatal', title: 'Lakukan tes gula darah', detail: 'Deteksi dini diabetes kehamilan melindungi Anda dan bayi.' },
      { id: 'w24-a2', category: 'nutrition', title: 'Menu seimbang penuh hari ini', detail: 'Gizi Anda memengaruhi hasil tes dan kesehatan kehamilan.' },
      { id: 'w24-a3', category: 'safety', title: 'Sempatkan jalan kaki 15-20 menit', detail: 'Aktivitas ringan aman bagi kebanyakan ibu hamil dan menstabilkan gula darah.' }
    ]
  }),
  w(25, {
    focus: 'Pertumbuhan pesat',
    mother: 'Rasa sesak ringan mungkin muncul karena rahim menekan diafragma; punggung makin terbebani.',
    baby: 'Bayi menambah lemak dengan cepat; tubuh mulai terisi dan membulat.',
    nutrition: {
      focus: 'Protein dan zat besi untuk pembentukan darah dan otot bayi.',
      foods: ['Daging', 'Ikan', 'Bayam', 'Kacang merah'],
      vegetarian: 'Perbanyak tempe-tahu; diskusikan status zat besi di ANC.',
      vegan: 'Pantau berat naik; tambah porsi kacang-kacangan bila naiknya lambat.',
      safety: T1_SAFETY
    },
    supplement: 'Tablet besi rutin; laporan bila BAB hitam (efek samping normal besi) agar tidak salah duga.',
    prenatal: 'ANC minggu 26: pastikan hasil tes gula sudah dibahas bila minggu lalu dites.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w25-a1', category: 'nutrition', title: 'Zat besi + vitamin C di makan yang sama', detail: 'Kombinasi ini meningkatkan penyerapan zat besi secara signifikan.' },
      { id: 'w25-a2', category: 'prenatal', title: 'Bahaskan hasil tes gula', detail: 'Bila hasil abnormal, penanganan dini mencegah komplikasi.' },
      { id: 'w25-a3', category: 'safety', title: 'Postur dan peregangan punggung', detail: 'Punggung sehat sekarang = trimester tiga lebih nyaman.' }
    ]
  }),
  w(26, {
    focus: 'Mengenal tanda persalinan prematur',
    mother: 'Kontraksi Braxton Hicks (latihan, tak teratur) mungkin mulai terasa sebagai perut mengeras sesaat.',
    baby: 'Mata mulai membuka; bayi menendang dan mengubah posisi aktif.',
    nutrition: {
      focus: 'Kalsium, protein, dan lemak sehat untuk percepatan pertumbuhan.',
      foods: ['Susu', 'Ikan', 'Alpukat', 'Sayur hijau'],
      vegetarian: 'Susu + tahu + sayuran = kombinasi kalsium-protein padat.',
      vegan: 'Perhatikan asupan lemak sehat; tambah alpukat dan kenari.',
      safety: T1_SAFETY
    },
    supplement: 'Bedakan Braxton Hicks (tak beraturan, hilang saat istirahat) dengan kontraksi prematur (teratur, makin kuat).',
    prenatal: 'ANC ke-3/4 biasanya sekitar minggu 26-30; cek tekanan darah dan berat badan bayi.',
    sources: ['who-anc', 'kemkes-ponek'],
    actions: [
      { id: 'w26-a1', category: 'safety', title: 'Hafalkan tanda persalinan prematur', detail: 'Kontraksi teratur sebelum 37 minggu, perdarahan, atau keluar cairan = segera ke fasilitas kesehatan.' },
      { id: 'w26-a2', category: 'prenatal', title: 'ANC rutin minggu ini', detail: 'Pemantauan tekanan darah penting mencegah pre-eklampsia.' },
      { id: 'w26-a3', category: 'nutrition', title: 'Tiga gizi kunci hari ini: kalsium, protein, lemak sehat', detail: 'Pertumbuhan bayi memasuki fase percepatan.' }
    ]
  }),
  w(27, {
    focus: 'Gerbang trimester ketiga',
    mother: 'Trimester dua selesai; mungkin mulai sering kram kaki dan susah tidur nyaman.',
    baby: 'Otak berkembang sangat aktif; bayi mulai bermimpi (pola REM terdeteksi).',
    nutrition: {
      focus: 'DHA (omega-3) untuk perkembangan otak yang memuncak trimester tiga.',
      foods: ['Ikan berlemak', 'Telur omega-3', 'Kenari', 'Biji chia'],
      vegetarian: 'Telur + kenari memberi sebagian DHA; diskusikan suplemen bila perlu.',
      vegan: 'Sumber omega-3 nabati: kenari, biji chia; konsultasi suplemen algi bila ingin.',
      safety: T1_SAFETY
    },
    supplement: 'Trimester tiga butuh zat besi lebih; pastikan stok tablet besi mencukupi.',
    prenatal: 'Mulai merencanakan cuti kerja dan pendampingan persalinan.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w27-a1', category: 'nutrition', title: 'Menu omega-3 hari ini', detail: 'Otak bayi memasuki periode pertumbuhan tercepat.' },
      { id: 'w27-a2', category: 'preparation', title: 'Rencanakan cuti dan pendamping persalinan', detail: 'Keputusan awal trimester tiga mengurangi stres bulan terakhir.' },
      { id: 'w27-a3', category: 'safety', title: 'Atasi kram kaki: regangkan sebelum tidur', detail: 'Luruskan kaki dan tarik jari ke arah tubuh saat kram datang.' }
    ]
  }),
  w(28, {
    focus: 'Mulai hitung gerakan janin harian',
    mother: 'Perut besar jelas; sesak dan mulas meningkat. Waktunya ANC lebih sering (setiap 2 minggu).',
    baby: 'Bayi bisa berkedip; lemak terus menumpuk menghangatkan tubuhnya pasca lahir.',
    nutrition: {
      focus: 'Energi + zat besi; kebutuhan kalori naik sekitar 300-400 dari trimester dua.',
      foods: ['Sarapan protein', 'Ikan/daging', 'Sayuran', 'Buah'],
      vegetarian: 'Porsi tahu/tempe naik; susu membantu menutup kebutuhan tambahan.',
      vegan: 'Sering makan; camilan kacang dan buah menutup kalori ekstra.',
      safety: T3_SAFETY
    },
    supplement: 'Hitung gerakan janin: 10 gerakan dalam 2 jam setelah makan adalah patokan umum. Kurang dari itu = lapor.',
    prenatal: 'Mulai kunjungan tiap 2 minggu. Tanyakan posisi bayi di setiap kunjungan mulai sekarang.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w28-a1', category: 'safety', title: 'Mulai hitung gerakan janin tiap hari', detail: 'Metode: pilih jam aktif bayi; hitung hingga 10 gerakan. Lebih dari 2 jam = hubungi tenaga kesehatan.' },
      { id: 'w28-a2', category: 'prenatal', title: 'Jadwal ANC 2-mingguan', detail: 'Frekuensi naik karena pemantauan bayi makin ketat.' },
      { id: 'w28-a3', category: 'nutrition', title: 'Tambah 1 camilan bergizi hari ini', detail: 'Kebutuhan energi naik — pilih camilan bergizi, bukan gorengan.' }
    ]
  }),
  w(29, {
    focus: 'Tumbuh pesat: lemak dan paru-paru',
    mother: 'Sakit ulu hati (refluks) umum karena rahim menekan lambung; makan kecil sering membantu.',
    baby: 'Kepala menyesuaikan untuk menemui jalan lahir; otot dan paru-paru matang pesat.',
    nutrition: {
      focus: 'Porsi kecil sering; kurangi makanan pedas/berlemak untuk meredakan refluks.',
      foods: ['Porsi kecil protein', 'Sayuran rebus', 'Pisang', 'Oat'],
      vegetarian: 'Bubur tahu/makanan lembut hambar membantu saat ulu hati terbakar.',
      vegan: 'Oat + pisang menenangkan lambung sambil memberi gizi.',
      safety: T3_SAFETY
    },
    supplement: 'Jangan tidur telentang lagi; aliran balik darah bisa menurun dan membuat pusing.',
    prenatal: 'Diskusikan rencana persalinan: normal atau sesar bila ada indikasi medis.',
    sources: ['who-anc', 'acog-nutrition'],
    actions: [
      { id: 'w29-a1', category: 'nutrition', title: 'Makan kecil 6 kali, bukan besar 3 kali', detail: 'Strategi utama melawan refluks trimester tiga.' },
      { id: 'w29-a2', category: 'prenatal', title: 'Mulai bahas rencana persalinan', detail: 'Tempat, pendamping, dan opsi transportasi sebaiknya mulai dikunci.' },
      { id: 'w29-a3', category: 'safety', title: 'Tidur miring dengan bantal penopang', detail: 'Keselamatan dan kenyamanan tidur trimester akhir.' }
    ]
  }),
  w(30, {
    focus: 'Kaki dan punggung bekerja ekstra',
    mother: 'Bengkak kaki meningkat; varises mungkin muncul. Punggung menanggung beban paling berat.',
    baby: 'Bayi bisa mengatur suhu tubuhnya sendiri secara primitif; rambut kepala makin lebat.',
    nutrition: {
      focus: 'Garam secukupnya (jangan kurangi ekstrem), air cukup, dan kalium.',
      foods: ['Pisang', 'Kelapa muda', 'Ikan', 'Sayuran'],
      vegetarian: 'Pisang + kelapa muda membantu kram dan dehidrasi sore hari.',
      vegan: 'Sama: pisang dan air kelapa adalah sahabat trimester tiga.',
      safety: T3_SAFETY
    },
    supplement: 'Bengkak kaki = angkat & gerakkan. Bengkak wajah/tangan mendadak = tanda bahaya hari itu.',
    prenatal: 'ANC 2 mingguan; cek tekanan darah karena risiko pre-eklampsia mulai meningkat.',
    sources: ['who-anc', 'kemkes-ponek'],
    actions: [
      { id: 'w30-a1', category: 'safety', title: 'Bedakan bengkak kaki vs pre-eklampsia', detail: 'Kaki sore hari wajar; wajah/tangan mendadak dengan sakit kepala = segera periksa.' },
      { id: 'w30-a2', category: 'prenatal', title: 'ANC 2 mingguan tepat waktu', detail: 'Tekanan darah dan protein urin dipantau ketat trimester akhir.' },
      { id: 'w30-a3', category: 'nutrition', title: 'Kelapa muda / pisang sore ini', detail: 'Kalium dan cairan membantu kram dan bengkak kaki.' }
    ]
  }),
  w(31, {
    focus: 'Persiapan menyusui',
    mother: 'Payudara penuh; kolostrum mungkin menetes. Sesak napas masih ada karena rahim besar.',
    baby: 'Semua organ utama telah berfungsi; tinggal matang (terutama paru-paru).',
    nutrition: {
      focus: 'Gizi ibu memengaruhi kualitas kolostrum dan ASI awal — protein dan lemak sehat.',
      foods: ['Ikan', 'Kacang-kacangan', 'Susu', 'Buah segar'],
      vegetarian: 'Susu + kacang memberi protein untuk persiapan laktasi.',
      vegan: 'Diskusikan rencana gizi menyusui dengan tenaga kesehatan lebih awal.',
      safety: T3_SAFETY
    },
    supplement: 'Tidak perlu "pengencer ASI" atau suplemen khusus tanpa anjuran — ASI diproduksi sesuai kebutuhan bayi.',
    prenatal: 'Ikut kelas menyusui / konseling laktasi bila tersedia di puskesmas.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w31-a1', category: 'preparation', title: 'Pelajari posisi & pelekatan menyusui', detail: 'Masalah menyusui paling sering berawal dari pelekatan salah — pelajari dari sekarang.' },
      { id: 'w31-a2', category: 'nutrition', title: 'Protein untuk persiapan ASI', detail: 'Fondasi gizi menyusui dibangun sebelum bayi lahir.' },
      { id: 'w31-a3', category: 'prenatal', title: 'Ikut kelas ibu hamil', detail: 'Sesi trimester akhir biasanya membahas persalinan dan menyusui.' }
    ]
  }),
  w(32, {
    focus: 'Kelas persalinan dan pernapasan',
    mother: 'Kontraksi Braxton Hicks makin sering; nyeri panggul karena bayi mulai turun nanti.',
    baby: 'Bayi berlatih menelan dan mengisap; tidur 90-95% waktu.',
    nutrition: {
      focus: 'Energi mudah dicerna; perut sudah sempit oleh rahim.',
      foods: ['Sup/sayur bening', 'Smoothie buah', 'Telur', 'Nasi tim'],
      vegetarian: 'Bubur tahu + sayuran lunak mudah dicerna saat perut penuh.',
      vegan: 'Smoothie pisang + oat + biji chia: padat gizi, hemat ruang lambung.',
      safety: T3_SAFETY
    },
    supplement: 'Pelajari teknik napas persalinan; praktikkan 5 menit sehari mulai sekarang.',
    prenatal: 'ANC 2 mingguan; minta tenaga kesehatan memeriksa posisi bayi.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w32-a1', category: 'preparation', title: 'Praktik teknik napas persalinan', detail: 'Pernapasan terlatih mengurangi rasa panik saat persalinan nanti.' },
      { id: 'w32-a2', category: 'prenatal', title: 'ANC 2-mingguan + tanya posisi bayi', detail: 'Posisi kepala bawah ideal untuk persalinan normal.' },
      { id: 'w32-a3', category: 'nutrition', title: 'Pilih makanan lunak mudah cerna', detail: 'Lambung tertekan; makanan padat gizi namun lembut.' }
    ]
  }),
  w(33, {
    focus: 'Persiapan persalinan dimulai serius',
    mother: 'Sering buang air kecil karena kepala bayi menekan kandung kemih (bila sudah turun).',
    baby: 'Tulang tengkorak belum menyatu (untuk melalui jalan lahir); bayi mengenali suara Anda.',
    nutrition: {
      focus: 'Karbohidrat kompleks memberi energi persalinan; tetap kontrol gula sederhana.',
      foods: ['Nasi merah', 'Ubi', 'Pisang', 'Telur'],
      vegetarian: 'Menu energi nabati: nasi merah + tempe + sayur.',
      vegan: 'Sama; pastikan total kalori cukup di akhir kehamilan.',
      safety: T3_SAFETY
    },
    supplement: 'Bila rencana persalinan di fasilitas tertentu, pastikan surat rujukan/pendaftaran sudah diurus.',
    prenatal: 'ANC 2-mingguan; mulai tanyakan tanda-tanda persalinan akan dimulai.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w33-a1', category: 'preparation', title: 'Daftarkan/mintai rujukan tempat persalinan', detail: 'Administrasi siap menghemat waktu kritis saat persalinan dimulai.' },
      { id: 'w33-a2', category: 'prenatal', title: 'Pelajari tanda persalinan akan mulai', detail: 'Keluar lender bercampur darah, kontraksi teratur, ketuban pecah.' },
      { id: 'w33-a3', category: 'nutrition', title: 'Energi kompleks untuk "maraton" persalinan', detail: 'Persalinan adalah kerja fisik berat; cadangan energi penting.' }
    ]
  }),
  w(34, {
    focus: 'Siapkan tas persalinan',
    mother: 'Mungkin merasa "turun" — pernapasan lebih lega namun tekanan panggul meningkat.',
    baby: 'Lemak menumpuk untuk menghangatkan; sistem saraf dan paru hampir sempurna.',
    nutrition: {
      focus: 'Gizi seimbang; mulai siapkan stok makanan mudah untuk masa nifas.',
      foods: ['Menu beku sehat', 'Bahan sup', 'Protein kalengan/tempe kering', 'Buah tahan lama'],
      vegetarian: 'Stok tempe/tahu beku + sayuran untuk masak cepat masa nifas.',
      vegan: 'Bekukan lauk nabati matang; masa nifas tidak sempat masak rumit.',
      safety: T3_SAFETY
    },
    supplement: 'Pantau terus gerakan janin harian — tidak berkurang meski ruang gerak makin sempit.',
    prenatal: 'ANC 2 mingguan. Minggu depan masuk kunjungan mingguan (36+).',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w34-a1', category: 'preparation', title: 'Kemas tas persalinan', detail: 'Dokumen, pakaian ibu-bayi, pembalut nifas, kebutuhan pendamping. Simpan dekat pintu.' },
      { id: 'w34-a2', category: 'prenatal', title: 'ANC 2-mingguan minggu ini', detail: 'Pemeriksaan posisi dan pertumbuhan bayi makin penting.' },
      { id: 'w34-a3', category: 'nutrition', title: 'Stok 3 menu beku masa nifas', detail: 'Investasi kecil yang sangat membantu pekan pertama setelah lahir.' }
    ]
  }),
  w(35, {
    focus: 'Rencana persalinan final',
    mother: 'Kontraksi latihan makin sering; tidur nyaman makin sulit. Jaga energi dengan tidur siang.',
    baby: 'Bayi mendapat antibodi dari Anda melalui plasenta — perlindungan awal pasca lahir.',
    nutrition: {
      focus: 'Energi stabil; makan kecil sebelum tidur membantu menghindari lapar tengah malam.',
      foods: ['Susu hangat sebelum tidur', 'Camilan protein', 'Sayuran', 'Buah'],
      vegetarian: 'Susu hangat + roti gandum: camilan tidur yang menenangkan.',
      vegan: 'Susu kedelai hangat + pisang memberi efek serupa.',
      safety: T3_SAFETY
    },
    supplement: 'Diskusikan preferensi pendamping persalinan dan penanganan bayi (inisisASI dini, kontak kulit) dengan fasilitas.',
    prenatal: 'ANC: bayi idealnya sudah mulai menuju posisi kepala bawah. Tanyakan hari ini.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w35-a1', category: 'preparation', title: 'Finalisasi rencana persalinan tertulis', detail: 'Siapa mendampingi, rute ke fasilitas, kontak darurat, preferensi perawatan bayi.' },
      { id: 'w35-a2', category: 'prenatal', title: 'Tanyakan posisi bayi di ANC', detail: 'Kepala bawah = posisi ideal; bila sungsang masih ada waktu diskusi opsi.' },
      { id: 'w35-a3', category: 'safety', title: 'Uji rute ke tempat bersalin siang-malam', detail: 'Perkirakan waktu tempuh di berbagai jam untuk menghindari kepanikan.' }
    ]
  }),
  w(36, {
    focus: 'Kunjungan mingguan dimulai',
    mother: 'Bayi "turun" ke panggul — napas lebih lega, tapi jalan makin berat dan sering BAB/BAK.',
    baby: 'Mengisap jari dan menelan lanugo; siap untuk dunia luar dalam hitungan minggu.',
    nutrition: {
      focus: 'Energi kecil sering; jaga tekanan gula stabil untuk energi persalinan.',
      foods: ['Kurma/pisang', 'Madu (bila tidak diabetes)', 'Sup', 'Telur'],
      vegetarian: 'Kurma + susu memberi energi cepat dan tahan lama.',
      vegan: 'Kurma dan pisang adalah sumber energi alami ideal menjelang persalinan.',
      safety: T3_SAFETY
    },
    supplement: 'Kunjungan kini MINGGUAN hingga persalinan; pastikan setiap jadwal tercatat.',
    prenatal: 'ANC mingguan: periksa tekanan darah, posisi, berat, dan detak jantung bayi tiap minggu.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w36-a1', category: 'prenatal', title: 'Mulai ANC mingguan', detail: 'Pemantauan ketat mendeteksi pre-eklampsia dan masalah posisi lebih awal.' },
      { id: 'w36-a2', category: 'safety', title: 'Hafalkan kapan harus berangkat', detail: 'Kontraksi 5 menit sekali selama 1 jam, ketuban pecah, atau perdarahan = berangkat.' },
      { id: 'w36-a3', category: 'preparation', title: 'Siapkan rencana transportasi 24 jam', detail: 'Nomor ojek/taksi/ambulans dan tetangga yang bisa diajak tengah malam.' }
    ]
  }),
  w(37, {
    focus: 'Bayi dinyatakan cukup bulan (aterm)',
    mother: 'Setiap saat dari minggu ini persalinan sudah aman secara medis — bayi "cukup bulan".',
    baby: 'Berat sekitar 2,9-3,2 kg; mengoordinasi isap-menelan-napas untuk menyusui nanti.',
    nutrition: {
      focus: 'Karbohidrat kompleks tetap penting sebagai bahan bakar persalinan.',
      foods: ['Nasi/roti gandum', 'Pisang', 'Kurma', 'Sayur lunak'],
      vegetarian: 'Menu energi nabati menjaga stamina minggu-minggu akhir.',
      vegan: 'Pastikan kalori cukup; stamina dibutuhkan untuk persalinan.',
      safety: T3_SAFETY
    },
    supplement: 'Jangan lupa tablet besi — persalinan akan menguras cadangan darah.',
    prenatal: 'ANC mingguan + pemeriksaan dalam (bila perlu) untuk menilai kesiapan leher rahim.',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w37-a1', category: 'prenatal', title: 'ANC mingguan + evaluasi kesiapan', detail: 'Tenaga kesehatan menilai kesiapan jalan lahir Anda.' },
      { id: 'w37-a2', category: 'safety', title: 'Simulasi "hari-H" dengan pendamping', detail: 'Latihan skenario: kontraksi teratur → siapkan tas → telepon pendamping → berangkat.' },
      { id: 'w37-a3', category: 'nutrition', title: 'Bahan bakar persalinan tersedia', detail: 'Isi stok kurma/pisang untuk bekal energi di ruang bersalin.' }
    ]
  }),
  w(38, {
    focus: 'Tanda persalinan sebenarnya',
    mother: 'Kontraksi latihan vs kontraksi persalinan mulai bisa dibedakan: teratur, makin kuat, makin sering.',
    baby: 'Otak dan paru-paru matang; bayi terus menambah berat meski lambat.',
    nutrition: {
      focus: 'Makan ringan mudah cerna saat kontraksi awal (bila tenaga kesehatan mengizinkan).',
      foods: ['Roti/biskuit', 'Sup bening', 'Madu air', 'Pisang'],
      vegetarian: 'Camilan hambar mudah cerna ideal saat kontraksi mulai.',
      vegan: 'Sama — hindari makanan berat/berlemak saat persalinan dimulai.',
      safety: T3_SAFETY
    },
    supplement: 'Bawa semua catatan ANC, hasil lab, dan USG ke fasilitas saat berangkat.',
    prenatal: 'ANC mingguan; laporkan setiap perubahan: keluar lender, kontraksi teratur, gerakan bayi berkurang.',
    sources: ['who-anc', 'kemenkes-anc', 'kemkes-ponek'],
    actions: [
      { id: 'w38-a1', category: 'safety', title: 'Bedakan kontraksi latihan vs persalinan', detail: 'Persalinan: interval teratur memendek, intensitas menguat, tidak hilang saat istirahat.' },
      { id: 'w38-a2', category: 'preparation', title: 'Siapkan dokumen di tas', detail: 'KTP, BPJS/asuransi, buku KIA, hasil lab — pasang di kantong paling luar tas.' },
      { id: 'w38-a3', category: 'prenatal', title: 'ANC mingguan tepat waktu', detail: 'Kesiapan tubuh dinilai setiap minggu hingga persalinan.' }
    ]
  }),
  w(39, {
    focus: 'Hari H semakin dekat',
    mother: 'Tubuh mungkin memberi tanda: keluar lendir bercampur darah ("bloody show"), diare ringan, nesting instinct.',
    baby: 'Semua organ siap; paru-paru terakhir matang sempurna pada minggu-minggu terakhir ini.',
    nutrition: {
      focus: 'Hidrasi dan energi ringan; persalinan bisa dimulai kapan saja.',
      foods: ['Air putih rutin', 'Isotonik alami (air kelapa)', 'Camilan ringan', 'Buah'],
      vegetarian: 'Air kelapa + buah menjaga hidrasi dan energi.',
      vegan: 'Sama; hindari dehidrasi yang memicu kontraksi palsu/kelelahan.',
      safety: T3_SAFETY
    },
    supplement: 'Gerakan janin tetap dipantau sampai detik terakhir sebelum melahirkan.',
    prenatal: 'ANC mingguan; tanyakan opsi pemantauan bila melewati HPL (post-date).',
    sources: ['who-anc', 'kemenkes-anc'],
    actions: [
      { id: 'w39-a1', category: 'safety', title: 'Pantau gerakan janin hingga hari terakhir', detail: 'Bayi tidak berhenti bergerak menjelang lahir — itu mitos. Kurang gerak = lapor.' },
      { id: 'w39-a2', category: 'preparation', title: 'Cek ulang tas & rencana transportasi', detail: 'Semua harus siap diambil dalam 10 menit.' },
      { id: 'w39-a3', category: 'prenatal', title: 'ANC mingguan + bahas skenario lewat HPL', detail: 'Tenaga kesehatan akan menjelaskan pemantauan bila lahir melewati tanggal perkiraan.' }
    ]
  }),
  w(40, {
    focus: 'Perkiraan lahir (HPL)',
    mother: 'Hanya 4-5% bayi lahir tepat di HPL — wajar lebih cepat atau lebih lambat 1-2 minggu (pemantauan ketat).',
    baby: 'Siap lahir; antibodi akhir tertransfer dari Anda untuk perlindungan bulan-bulan pertama.',
    nutrition: {
      focus: 'Energi dan cairan siap sedia; jaga tubuh kuat untuk persalinan kapan pun dimulai.',
      foods: ['Kurma', 'Air kelapa', 'Sup', 'Buah segar'],
      vegetarian: 'Menu ringat berenergi; makan sesuai selera namun rutin.',
      vegan: 'Sama; fokus hidrasi dan kalori cukup.',
      safety: T3_SAFETY
    },
    supplement: 'Lewat HPL bukan berarti bahaya otomatis, tetapi wajib pemantauan tenaga kesehatan — jangan lewatkan ANC mingguan.',
    prenatal: 'ANC mingguan; lapor segera bila: gerakan bayi berkurang, ketuban pecah, perdarahan, atau demam.',
    sources: ['who-anc', 'kemenkes-anc', 'kemkes-ponek'],
    actions: [
      { id: 'w40-a1', category: 'safety', title: 'Tetap pantau gerakan bayi setiap hari', detail: 'Melewati HPL aman selama gerakan bayi aktif dan ANC terpantau.' },
      { id: 'w40-a2', category: 'prenatal', title: 'ANC mingguan tanpa terlewat', detail: 'Dokter/bidan akan memantau kesehatan Anda dan bayi secara ketat.' },
      { id: 'w40-a3', category: 'preparation', title: 'Relaksasi dan tidur sebanyak mungkin', detail: 'Persalinan membutuhkan energi penuh; istirahat adalah persiapan terakhir.' },
      { id: 'w40-a4', category: 'preparation', title: 'Selamat — Anda telah menempuh 40 minggu', detail: 'Berapa pun persalinan dimulai, Anda siap. Percayalah pada tubuh dan tim kesehatan Anda.' }
    ]
  })
];

export function getWeekContent(week: number): WeekContent {
  const clamped = Math.min(Math.max(Math.round(week), 1), 40);
  return WEEKS[clamped - 1];
}

export interface CatalogIssue {
  week?: number;
  issue: string;
}

export function validateCatalog(): CatalogIssue[] {
  const issues: CatalogIssue[] = [];
  WEEKS.forEach((entry, index) => {
    const expected = index + 1;
    if (entry.week !== expected) {
      issues.push({ week: entry.week, issue: `Urutan salah: posisi ${expected} memuat minggu ${entry.week}` });
    }
    if (entry.actions.length < 3 || entry.actions.length > 5) {
      issues.push({ week: entry.week, issue: `Jumlah aksi ${entry.actions.length}, harus 3-5` });
    }
    const ids = new Set(entry.actions.map((a) => a.id));
    if (ids.size !== entry.actions.length) {
      issues.push({ week: entry.week, issue: 'ID aksi duplikat' });
    }
    if (!entry.sources.length) {
      issues.push({ week: entry.week, issue: 'Sumber referensi kosong' });
    }
    if (!entry.review.status || !entry.review.reviewDate) {
      issues.push({ week: entry.week, issue: 'Metadata reviu tidak lengkap' });
    }
    if (!entry.nutrition.vegetarian || !entry.nutrition.vegan) {
      issues.push({ week: entry.week, issue: 'Alternatif diet vegetarian/vegan kosong' });
    }
  });
  if (WEEKS.length !== 40) {
    issues.push({ issue: `Jumlah minggu ${WEEKS.length}, harus 40` });
  }
  return issues;
}
