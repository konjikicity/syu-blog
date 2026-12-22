import Image from "next/image";
import Link from "next/link";
import noteIcon from "../public/icon/note-icon.png";
import qiitaIcon from "../public/icon/qiita-icon.png";

type TagProps = {
  tag: string;
  noLink?: boolean;
};

const CHIP =
  "inline-flex items-center gap-1.5 px-2 py-1 text-sm leading-none text-fg bg-bg-subtle border border-border-strong";

const TAG_ICONS: Record<string, React.ReactNode> = {
  laravel: <i className="devicon-laravel-plain colored" aria-hidden="true" />,
  ruby: <i className="devicon-ruby-plain colored" aria-hidden="true" />,
  php: <i className="devicon-php-plain colored" aria-hidden="true" />,
  vue: <i className="devicon-vuejs-plain colored" aria-hidden="true" />,
  react: <i className="devicon-react-original colored" aria-hidden="true" />,
  "next.js": <i className="devicon-nextjs-original" aria-hidden="true" />,
  docker: <i className="devicon-docker-plain colored" aria-hidden="true" />,
  rails: <i className="devicon-rails-plain-wordmark colored" aria-hidden="true" />,
  aws: <i className="devicon-amazonwebservices-plain-wordmark colored" aria-hidden="true" />,
  git: <i className="devicon-git-plain colored" aria-hidden="true" />,
  devTool: <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />,
  日記: <i className="fa-solid fa-book" aria-hidden="true" />,
  note記事: <Image src={noteIcon} alt="" width={14} height={14} className="rounded-full" />,
  Qiita記事: <Image src={qiitaIcon} alt="" width={14} height={14} className="rounded-full" />,
};

export const TagIcon = ({ tag }: { tag: string }) => <>{TAG_ICONS[tag] ?? null}</>;

const TagStyle = ({ tag, noLink }: TagProps) => {
  if (noLink) {
    return (
      <span className={CHIP}>
        <TagIcon tag={tag} />
        {tag}
      </span>
    );
  }

  return (
    <Link href={`/tags/${tag}`} className={`${CHIP} hover:bg-select`}>
      <TagIcon tag={tag} />
      {tag}
    </Link>
  );
};

export default TagStyle;
