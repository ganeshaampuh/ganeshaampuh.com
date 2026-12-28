import Page from '@/components/page'
import { Link } from 'next-view-transitions'
import BLOG_POSTS from '@/data/blog'

export default function BlogPage() {
  return (
    <Page>
      <h1 className="display text-[clamp(2.5rem,8vw,5.5rem)]">Blog</h1>
      <p className="mt-6 text-lg">
        Thoughts on frontend development, performance, and engineering best
        practices.
      </p>

      <div className="mt-10 space-y-8">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="press block bg-surface p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl">{post.title}</h2>
            </div>
            <p className="mt-1 font-mono text-sm font-normal">{post.date}</p>
            <p className="mt-3 font-sans font-normal">{post.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="tag font-normal">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </Page>
  )
}
