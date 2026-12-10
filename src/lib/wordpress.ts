import {
  newsCategories,
  type NewsCategory,
  type Post,
} from "../data/news";

const WP_REST_URL =
  import.meta.env.WP_REST_URL || "https://cms.aldimaul.my.id/wp-json/wp/v2";

const FALLBACK_COVER = "berita-04";
const DEFAULT_AUTHOR = "Admin Panatagama";
const DEFAULT_CATEGORY: NewsCategory = "Kegiatan";

type WordPressTerm = {
  name?: string;
  taxonomy?: string;
};

type WordPressMedia = {
  source_url?: string;
  media_details?: {
    width?: number;
    height?: number;
  };
};

type WordPressPost = {
  slug?: string;
  date?: string;
  modified?: string;
  title?: { rendered?: string };
  content?: { rendered?: string };
  acf?: { ringkasan?: string };
  _embedded?: {
    "wp:featuredmedia"?: WordPressMedia[];
    "wp:term"?: WordPressTerm[][];
  };
};

let postsPromise: Promise<Post[]> | undefined;

/**
 * Mengambil berita WordPress satu kali untuk setiap proses build. Semua halaman
 * memakai promise yang sama agar beranda, indeks, dan rute detail tetap konsisten.
 */
export function getAllPosts(): Promise<Post[]> {
  postsPromise ??= fetchAllPosts();
  return postsPromise;
}

async function fetchAllPosts(): Promise<Post[]> {
  const url = `${WP_REST_URL}/berita?_embed=1&per_page=100&orderby=date&order=desc`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`WordPress REST request failed: ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error("WordPress REST request returned a non-array payload");
  }

  return payload
    .map((post) => mapBeritaToPost(post as WordPressPost))
    .filter((post): post is Post => post !== null);
}

function mapBeritaToPost(post: WordPressPost): Post | null {
  const slug = post.slug?.trim();
  if (!slug) return null;

  const content = post.content?.rendered || "";
  const plainText = stripHtml(content);
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];
  const categoryTerms = (post._embedded?.["wp:term"] || [])
    .flat()
    .filter((term) => term.taxonomy === "kategori-berita");

  const publishedDate = post.date || new Date(0).toISOString();

  return {
    title: post.title?.rendered || "Tanpa judul",
    slug,
    date: publishedDate,
    modified: post.modified || publishedDate,
    excerpt: post.acf?.ringkasan || plainText.slice(0, 150),
    cover: featuredMedia?.source_url || FALLBACK_COVER,
    coverWidth: featuredMedia?.media_details?.width || null,
    coverHeight: featuredMedia?.media_details?.height || null,
    category: resolveCategory(categoryTerms),
    readingTime,
    author: DEFAULT_AUTHOR,
    content,
  };
}

function resolveCategory(terms: WordPressTerm[]): NewsCategory {
  const name = terms[0]?.name;
  return newsCategories.includes(name as NewsCategory)
    ? (name as NewsCategory)
    : DEFAULT_CATEGORY;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").trim();
}
