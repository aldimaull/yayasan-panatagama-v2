/** Model berita tunggal yang dipakai oleh WordPress, kartu, dan halaman artikel. */
export const newsCategories = [
  "Prestasi",
  "Kegiatan",
  "Pengumuman",
  "Parenting",
] as const;

export type NewsCategory = (typeof newsCategories)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  date: string;
  modified: string;
  author: string;
  readingTime: number;
  cover: string;
  coverWidth: number | null;
  coverHeight: number | null;
  content: string;
};

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
