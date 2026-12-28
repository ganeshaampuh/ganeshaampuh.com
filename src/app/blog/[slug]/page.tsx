import Page from '@/components/page'
import { notFound } from 'next/navigation'
import { Link } from 'next-view-transitions'
import BLOG_POSTS from '@/data/blog'

type Props = {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = BLOG_POSTS.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <Page>
      <Link
        href="/blog"
        className="press press-sm mb-8 inline-block bg-surface px-3 py-1.5"
      >
        ← Back to Blog
      </Link>

      <article>
        <h1 className="text-4xl sm:text-5xl">{post.title}</h1>
        <p className="mt-3 font-mono text-sm">{post.date}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="prose dark:prose-invert mt-8 max-w-none">
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{
              __html: post.content
                .split('\n')
                .map((line) => {
                  // Headers
                  if (line.startsWith('# ')) {
                    return `<h1 class="text-2xl font-bold mt-8 mb-4">${line.slice(2)}</h1>`
                  }
                  if (line.startsWith('## ')) {
                    return `<h2 class="text-xl font-bold mt-6 mb-3">${line.slice(3)}</h2>`
                  }
                  if (line.startsWith('### ')) {
                    return `<h3 class="text-lg font-bold mt-5 mb-2">${line.slice(4)}</h3>`
                  }

                  // Code blocks
                  if (line.startsWith('```')) {
                    const lang = line.slice(3)
                    return lang
                      ? `<pre class="bg-surface border-3 border-ink p-4 overflow-x-auto mt-4 mb-4"><code class="text-sm">`
                      : '</code></pre>'
                  }

                  // Inline code
                  const codeReplaced = line.replace(
                    /`([^`]+)`/g,
                    '<code class="bg-surface border border-ink px-1.5 py-0.5 font-mono text-sm">$1</code>',
                  )

                  // Lists
                  if (line.startsWith('- ')) {
                    return `<li class="ml-5 mb-1">${codeReplaced.slice(2)}</li>`
                  }
                  if (line.match(/^\d+\. /)) {
                    return `<li class="ml-5 mb-1">${codeReplaced.replace(/^\d+\. /, '')}</li>`
                  }

                  // Empty lines
                  if (line.trim() === '') {
                    return '<br/>'
                  }

                  // Regular paragraphs
                  return `<p class="mb-4">${codeReplaced}</p>`
                })
                .join('\n'),
            }}
          />
        </div>
      </article>
    </Page>
  )
}
