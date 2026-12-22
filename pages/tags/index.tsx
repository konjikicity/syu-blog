import Layout from "../../components/layout";
import PageHeading from "../../components/page-heading";
import Container from "../../components/container";
import Window from "../../components/window";
import { TagIcon } from "../../components/tag-style";
import Link from "next/link";
import { getTagsWithCount } from "../../lib/microcms";

type Props = {
  tagsWithCount: { tag: string; count: number }[];
};

export default function TagsIndex({ tagsWithCount }: Props) {
  return (
    <Layout title="カテゴリ一覧">
      <Container>
        <PageHeading title="カテゴリ" description="気になる分野から記事を探せます。" />
        <Window title="カテゴリ" aside={`全${tagsWithCount.length}種`}>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {tagsWithCount.map(({ tag, count }) => (
              <li key={tag} className="bg-white">
                <Link
                  href={`/tags/${tag}`}
                  className="flex items-center gap-3 h-16 px-4 hover:bg-select focus-visible:-outline-offset-2"
                >
                  <span className="inline-flex justify-center w-6 text-xl">
                    <TagIcon tag={tag} />
                  </span>
                  <span className="font-bold truncate">{tag}</span>
                  <span className="ml-auto text-sm text-fg-muted tabular-nums">{count}件</span>
                </Link>
              </li>
            ))}
          </ul>
        </Window>
      </Container>
    </Layout>
  );
}

export async function getStaticProps() {
  const tagsWithCount = await getTagsWithCount();
  return {
    props: { tagsWithCount },
    revalidate: 60,
  };
}
