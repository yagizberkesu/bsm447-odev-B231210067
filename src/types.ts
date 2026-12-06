// Open Library "history" konusu (K05 - b varyantı) için veri tipleri.
// Kaynak: https://openlibrary.org/subjects/history.json?limit=30

export type Book = {
  key: string; // Open Library anahtarı (ör. "/works/OL...W") - benzersiz kimlik
  title: string;
  authorName: string;
  coverId: number | null;
  firstPublishYear: number | null;
  editionCount: number | null;
  subjects: string[]; // ilk 5 konu
};

export type RootStackParamList = {
  Ana: undefined;
  Detay: { book: Book };
};

// Ham JSON'dan uygulamanın kullandığı alanları çıkarır.
export function parseBooks(json: any): Book[] {
  const works: any[] = Array.isArray(json?.works) ? json.works : [];
  return works.map((w) => ({
    key: String(w.key),
    title: String(w.title ?? 'Adsız'),
    authorName: w.authors?.[0]?.name ?? 'Bilinmeyen yazar',
    coverId: typeof w.cover_id === 'number' ? w.cover_id : null,
    firstPublishYear: typeof w.first_publish_year === 'number' ? w.first_publish_year : null,
    editionCount: typeof w.edition_count === 'number' ? w.edition_count : null,
    subjects: Array.isArray(w.subject) ? w.subject.slice(0, 5).map(String) : [],
  }));
}

// Kapak adresi: cover_id yoksa null döner, ekranda yer tutucu gösterilir.
export function coverUrl(coverId: number | null): string | null {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : null;
}
