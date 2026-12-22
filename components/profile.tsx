import Window from "./window";

const LINK = "text-brand underline underline-offset-4 hover:text-brand-hover";
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const accounts = [
  { href: "https://twitter.com/konjikicity", label: "Twitter" },
  { href: "https://github.com/konjikicity", label: "GitHub" },
];

const jobs = ["ネトゲ廃人", "飲食店勤務", "Web Engineer"];

const skills = [
  {
    group: "言語",
    items: [
      { name: "PHP", icon: `${DEVICON}/php/php-original.svg` },
      { name: "Ruby", icon: `${DEVICON}/ruby/ruby-original.svg` },
    ],
  },
  {
    group: "バックエンド",
    items: [
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
      { name: "Rails", icon: `${DEVICON}/rails/rails-plain.svg` },
    ],
  },
  {
    group: "フロントエンド",
    items: [
      { name: "Next.js", icon: `${DEVICON}/nextjs/nextjs-original.svg` },
      { name: "React", icon: `${DEVICON}/react/react-original.svg` },
      { name: "Vue.js", icon: `${DEVICON}/vuejs/vuejs-original.svg` },
    ],
  },
  {
    group: "開発ツール",
    items: [
      { name: "Git", icon: `${DEVICON}/git/git-original.svg` },
      { name: "Docker", icon: `${DEVICON}/docker/docker-original.svg` },
      { name: "PostgreSQL", icon: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
    ],
  },
];

const articles = [
  {
    href: "https://note.com/konjikicity/n/n64442baaa971",
    title: "ネトゲ廃人で引きこもりだった僕がエンジニアになるまで",
  },
  {
    href: "https://qiita.com/konjikicity/items/005cda4b9248803efa7e",
    title:
      "【個人開発】母音法を広めたい！劇団四季も使っている『母音法』で発声練習ができるサービス『BOIトレ ~ 母音法で発声練習 ~』をリリースしました！",
  },
];

const Profile = () => {
  return (
    <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
      <div className="grid gap-6">
        <Window title="ステータス">
          <div className="flex items-center gap-4 p-5 border-b border-border">
            <img
              className="h-20 w-20 rounded-full object-cover"
              src="https://res.cloudinary.com/dzlhvpfmo/image/upload/v1695559567/syu-blog/syu_dyduwv.png"
              alt="Syu Onoda のアイコン"
            />
            <div>
              <p className="text-lg font-bold">Syu Onoda</p>
              <p className="text-sm text-fg-muted">@konjikicity</p>
            </div>
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3 p-5">
            <dt className="text-fg-muted">職業</dt>
            <dd>Web Engineer</dd>
            <dt className="text-fg-muted">勤務</dt>
            <dd>リモート</dd>
            <dt className="text-fg-muted">連絡先</dt>
            <dd className="flex flex-wrap gap-x-4">
              {accounts.map(({ href, label }) => (
                <a key={href} href={href} className={LINK} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              ))}
            </dd>
          </dl>
        </Window>

        <Window title="転職履歴">
          <ol className="divide-y divide-border">
            {jobs.map((job, index) => {
              const isCurrent = index === jobs.length - 1;
              return (
                <li
                  key={job}
                  className={`flex items-center justify-between px-5 py-3 ${isCurrent ? "bg-select font-bold" : ""}`}
                >
                  {job}
                  {isCurrent && <span className="text-sm">現在</span>}
                </li>
              );
            })}
          </ol>
        </Window>
      </div>

      <div className="grid gap-6">
        <Window title="目標">
          <p className="p-5 leading-loose">
            ポジション・技術にとらわれないフルスタックなエンジニアを目指しています。
          </p>
        </Window>

        <Window title="スキル">
          <div className="divide-y divide-border">
            {skills.map(({ group, items }) => (
              <div key={group} className="p-5 sm:grid sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-center">
                <h3 className="mb-3 sm:mb-0 text-fg-muted">{group}</h3>
                <ul className="flex flex-wrap gap-x-7 gap-y-3">
                  {items.map(({ name, icon }) => (
                    <li key={name} className="flex items-center gap-2">
                      <img className="h-7 w-7" src={icon} alt="" />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Window>

        <Window title="外部で書いた記事">
          <ul className="divide-y divide-border">
            {articles.map(({ href, title }) => (
              <li key={href} className="p-5 leading-relaxed">
                <a href={href} className={LINK} target="_blank" rel="noopener noreferrer">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </Window>
      </div>
    </div>
  );
};

export default Profile;
