import type { PostKind } from "../lib/post-kind";

export const KIND_NAMES: Record<PostKind, string> = {
  tech: "技術",
  diary: "日記",
  external: "外部",
};

const KIND_COLORS: Record<PostKind, string> = {
  tech: "text-kind-tech",
  diary: "text-kind-diary",
  external: "text-kind-external",
};

const KindLabel = ({ kind }: { kind: PostKind }) => {
  return (
    <span className={`text-sm font-bold whitespace-nowrap ${KIND_COLORS[kind]}`}>
      {KIND_NAMES[kind]}
    </span>
  );
};

export default KindLabel;
