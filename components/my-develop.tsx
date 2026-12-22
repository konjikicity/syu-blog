import Image from "next/image";
import Window from "./window";
import RunteqLogo from "../public/dev/RUNTEQ-Q-A.png";
import BoitoreLogo from "../public/dev/boitore.png";

const projects = [
  {
    href: "https://runteq-qanda.fly.dev",
    image: RunteqLogo,
    alt: "RUNTEQ QandA",
    title: "RUNTEQ QandA",
    description: "エンジニアスクール在学中に作成したCRUDアプリです。",
  },
  {
    href: "https://boitore.fly.dev",
    image: BoitoreLogo,
    alt: "Boiトレ",
    title: "Boiトレ",
    description: "劇団四季も使用している「母音法」を使って発声練習ができる個人開発サービスです。",
  },
];

const MyDevelop = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map(({ href, image, alt, title, description }) => (
        <Window key={href} title={title}>
          <div className="relative aspect-[16/9] bg-bg-subtle border-b border-border">
            <Image src={image} alt={`${alt}の画面`} fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" />
          </div>
          <div className="p-5">
            <p className="leading-relaxed">{description}</p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 px-4 py-2.5 bg-brand text-fg-inverse text-sm font-bold hover:bg-brand-hover"
            >
              サイトを開く
            </a>
          </div>
        </Window>
      ))}
    </div>
  );
};

export default MyDevelop;
