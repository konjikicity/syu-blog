import Container from "../components/container";
import Layout from "../components/layout";
import PageHeading from "../components/page-heading";
import Profile from "../components/profile";

export default function Prof() {
  return (
    <Layout title="プロフィール">
      <Container>
        <PageHeading title="プロフィール" />
        <Profile />
      </Container>
    </Layout>
  );
}
