import { getAllPostsMeta } from "@/lib/posts";
import BlogIndexContent from "./BlogIndexContent";
import { buildMetadata, breadcrumbLd, itemListLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";

export const metadata = buildMetadata({
  title: "Articles: NEET PG, CBME and AI in Medicine",
  description:
    "Articles for medical students and faculty: NEET PG and exam preparation, competency-based medical education (CBME) explained, and how AI is changing medicine.",
  path: "/blog",
  image: "/og/blog.png",
});

export default async function BlogPage() {
  const posts = await getAllPostsMeta();
  const editorsChoice = posts.filter((post) => post.isEditorsChoice).slice(0, 2);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Articles", path: "/blog" },
  ];
  const list = itemListLd(
    "GalenAI Articles",
    posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` }))
  );
  return (
    <>
      <JsonLd data={[breadcrumbLd(trail), list]} />
      <BlogIndexContent posts={posts} editorsChoice={editorsChoice} trail={trail} />
    </>
  );
}
