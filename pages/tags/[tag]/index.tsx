import Layout from "../../../components/layout";
import PageHeading from "../../../components/page-heading";
import Container from "../../../components/container";
import MoreStories from "../../../components/more-stories";
import Pagination from "../../../components/pagination";
import { getPostsByTag, getAllTags } from "../../../lib/microcms";

type Props = {
  posts: Awaited<ReturnType<typeof getPostsByTag>>["posts"];
  tag: string;
  totalCount: number;
};

export default function TagIndex({ posts, tag, totalCount }: Props) {
  return (
    <Layout title={`${tag}の記事`}>
      <Container>
        <PageHeading title={`${tag}の記事`} />
        <MoreStories posts={posts} totalCount={totalCount} />
        <Pagination totalCount={totalCount} currentPage={1} tag={tag} />
      </Container>
    </Layout>
  );
}

type Params = { params: { tag: string } };

export async function getStaticProps({ params }: Params) {
  const { posts, totalCount } = await getPostsByTag(params.tag, 1);
  return {
    props: { posts, tag: params.tag, totalCount },
    revalidate: 60,
  };
}

export async function getStaticPaths() {
  const tags = await getAllTags();
  return {
    paths: tags.map((tag) => ({ params: { tag } })),
    fallback: "blocking",
  };
}
