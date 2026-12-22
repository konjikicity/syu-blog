import Container from "../components/container";
import Layout from "../components/layout";
import PageHeading from "../components/page-heading";
import MyDevelop from "../components/my-develop";

export default function Dev() {
  return (
    <Layout title="つくったもの">
      <Container>
        <PageHeading title="つくったもの" description="個人開発で公開したサービスです。" />
        <MyDevelop />
      </Container>
    </Layout>
  );
}
