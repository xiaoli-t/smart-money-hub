import { getAllPosts } from "@/lib/posts";
import Link from "next/link";

const CATEGORIES = [
  {
    slug: "budgeting",
    name: "Budgeting",
    description: "Learn to take control of your money with practical budgeting strategies.",
    icon: "📊",
  },
  {
    slug: "saving-money",
    name: "Saving Money",
    description: "Smart ways to cut expenses and grow your savings without giving up what you love.",
    icon: "💰",
  },
  {
    slug: "investing",
    name: "Investing",
    description: "Beginner-friendly investing guides to help you build long-term wealth.",
    icon: "📈",
  },
  {
    slug: "making-money",
    name: "Making Money",
    description: "Side hustles, passive income ideas, and proven ways to earn extra cash.",
    icon: "💡",
  },
  {
    slug: "credit-debt",
    name: "Credit & Debt",
    description: "Strategies to pay off debt, build credit, and use credit cards wisely.",
    icon: "💳",
  },
];

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="container-main py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Personal Finance{" "}
              <span className="text-accent-300">Made Simple</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-100 leading-relaxed max-w-2xl">
              No jargon. No gimmicks. Just practical money advice that actually
              works — whether you are paying off debt, building savings, or
              investing for the first time.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/blog" className="btn-primary bg-white !text-primary-700 hover:!bg-primary-50">
                Start Reading
              </Link>
              <Link
                href="/category/investing"
                className="btn-outline !border-white !text-white hover:!bg-white/10"
              >
                Investing Guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              What Do You Want to Learn?
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Pick a topic and start improving your financial life today
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all duration-200"
              >
                <span className="text-3xl">{cat.icon}</span>
                <h3 className="mt-4 text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Articles Section */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Latest Articles
              </h2>
              <p className="mt-2 text-lg text-gray-600">
                Fresh content to help you make smarter money moves
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
            >
              View All <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {recentPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">Articles coming soon!</p>
              <p className="text-sm mt-2">
                We are working on our first batch of content. Check back shortly.
              </p>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link href="/blog" className="btn-primary">
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container-main text-center max-w-2xl">
          <h2 className="text-3xl font-extrabold">
            Get Weekly Money Tips
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Join our newsletter for practical personal finance advice delivered
            straight to your inbox. No spam, unsubscribe anytime.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-400"
              required
            />
            <button type="submit" className="btn-primary bg-accent-500 hover:bg-accent-600 !text-white whitespace-nowrap">
              Subscribe Free
            </button>
          </form>
          <p className="mt-4 text-sm text-primary-200">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </>
  );
}

function BlogCard({ post }: { post: ReturnType<typeof getAllPosts>[number] }) {
  return (
    <Link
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
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors leading-snug">
          {post.title}
        </h3>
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
  );
}
