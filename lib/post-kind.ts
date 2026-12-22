export type PostKind = "tech" | "diary" | "external";

const EXTERNAL_TAGS = ["note記事", "Qiita記事"];
const DIARY_TAG = "日記";

export function getPostKind({ tags, url }: { tags: string[]; url?: string }): PostKind {
  if (url || tags.some((tag) => EXTERNAL_TAGS.includes(tag))) return "external";
  if (tags.includes(DIARY_TAG)) return "diary";
  return "tech";
}
