import '../../../styles/components/blog.css';
import { notFound } from 'next/navigation';

type Post = {
  title: string;
  author: string;
  date: string;
  content: string;
};

export const revalidate = 900; // ISR (15 minutes)

// 🔥 Fetch from your backend API
async function getPost(slug: string): Promise<Post | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/slug/${slug}`, {
      cache: "force-cache",
      next: { revalidate: 900 }, // ✅ ensure ISR works properly
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data.data;
  } catch (err) {
    console.error("Fetch error:", err);
    return null;
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {

  // ✅ Correct way to access slug
  const slug = params?.slug;

  if (!slug) return notFound();

  const post = await getPost(slug);

  if (!post) return notFound();

  return (
    <main className="tcb-blog-main">
      <h1 className="tcb-blog-title">{post.title}</h1>

      <div className="tcb-blog-post-meta">
        By {post.author} · {post.date}
      </div>

      <div className="tcb-blog-post-content">
        {post.content}
      </div>
    </main>
  );
}