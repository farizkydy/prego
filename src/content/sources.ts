export interface SourceRef {
  id: string;
  label: string;
  url: string;
}

export const SOURCES: Record<string, SourceRef> = {
  'who-anc': {
    id: 'who-anc',
    label: 'WHO — Rekomendasi perawatan antenatal (ANC)',
    url: 'https://www.who.int/publications/i/item/9789241549919'
  },
  'who-maternal': {
    id: 'who-maternal',
    label: 'WHO — Maternal health fact sheet',
    url: 'https://www.who.int/news-room/fact-sheets/detail/maternal-mortality'
  },
  'kemenkes-anc': {
    id: 'kemenkes-anc',
    label: 'Kementerian Kesehatan RI — Layanan antenatal',
    url: 'https://www.kemkes.go.id'
  },
  'kemkes-ponek': {
    id: 'kemkes-ponek',
    label: 'Kemenkes RI — PONEK dan rujukan emergensi',
    url: 'https://keslan.kemkes.go.id/read/2950/penguatan-teknis-dalam-implementasi-ponek-dan-sc-emergensi-kategori-1-di-rs'
  },
  'acog-nutrition': {
    id: 'acog-nutrition',
    label: 'ACOG — Nutrition During Pregnancy',
    url: 'https://www.acog.org/womens-health/faqs/nutrition-during-pregnancy'
  },
  'southampton-nutrients': {
    id: 'southampton-nutrients',
    label: 'University of Southampton — Nutrisi ibu hamil',
    url: 'https://www.southampton.ac.uk/news/2023/12/pregnant-women-missing-vital-nutrients-needed-for-them-and-their-babies.page'
  },
  'ski-2023': {
    id: 'ski-2023',
    label: 'Kemenkes RI — Survei Kesehatan Indonesia (SKI) 2023',
    url: 'https://www.badankebijakan.kemkes.go.id/hasil-ski-2023/'
  }
};

export const CONTENT_REVIEW = {
  status: 'pending-clinical-review' as const,
  reviewer: null as string | null,
  reviewDate: '2026-08-22',
  note: 'Seluruh konten menunggu reviu dan persetujuan bidan/dokter berlisensi sebelum publikasi resmi.'
};

export function sourceIds(ids: string[]): SourceRef[] {
  return ids.map((id) => SOURCES[id]).filter(Boolean);
}
