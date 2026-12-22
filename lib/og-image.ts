import { DEFAULT_COVER } from "./constants";

type Params = {
  baseUrl?: string;
  title?: string;
  isPost?: boolean;
  coverImage?: string;
};

export function resolveOgImage({ baseUrl, title, isPost, coverImage }: Params): string {
  if (isPost && coverImage && coverImage !== DEFAULT_COVER) {
    return /^https?:\/\//.test(coverImage) ? coverImage : `${baseUrl}${coverImage}`;
  }
  return title
    ? `${baseUrl}/api/og?title=${encodeURIComponent(title)}`
    : `${baseUrl}/api/og`;
}
