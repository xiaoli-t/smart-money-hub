import { getPostsByCategory, getAllCategories } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";

const CATEGORY_NAMES: Record<string, string> = {
  budgeting: "Budgeting",
  "saving-money": "Saving Money",
  investing: "Investing",
  "making-money": "Making Money",
  "credit-debt": "Credit & Debt",
};

export async function generateStaticParams() {
  return getAllCategories().map((cat) => ({ slug: cat.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = CATEGORY_NAMES[slug] || slug.replace("-", " ");
  return {
    title: `${name} Articles — Smart Money Hub`,
    description: `Practical ${name.toLowerCase()} guides, tips, and strategies to improve your financial life.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = getPostsByCategory(slug);
  const name = CATEGORY_NAMES[slug] || slug.replace("-", " ");

  if (posts.length === 0) {
    return (
      <div className="container-main py-20">
        <h1 className="text-4xl font-extrabold text-gray-900 capitalize">
          {name}
        </h1>
        <div className="mt-12 text-center py-16">
          <p className="text-xl text-gray-500">No articles in this category yet.</p>
          <p className="text-gray-400 mt-2">
            Check back soon or{" "}
            <Link href="/blog" className="text-primary-600 hover:underline">
              browse all articles
            </Link>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-main py-12 md:py-16">
      <h1 className="text-4xl font-extrabold text-gray-900 capitalize">
        {name}
      </h1>
      <p className="mt-3 text-lg text-gray-600">
        {posts.length} article{posts.length > 1 ? "s" : ""} about {name.toLowerCase()}
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all duration-200 flex flex-col"
          >
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-gray-400">{post.readingTime}</span>
              </div>
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                {post.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <time className="text-xs text-gray-400">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span className="text-sm font-medium text-primary-600 group-hover:translate-x-1 transition-transform">
                  Read &rarr;
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
