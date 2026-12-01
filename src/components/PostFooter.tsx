import type {Post} from '@/sanity/types'
import {CitationBlock} from '@/components/CitationBlock'
import {CtaLink} from '@/components/CtaLink'

// The quote form is a drawer on the main site with no deep link; /pricing hosts its trigger.
const QUOTE_URL = 'https://www.doubleword.ai/pricing'

/**
 * End-of-post block: Doubleword branding / CTA + a copyable BibTeX citation.
 * Rendered inside the article column so it inherits the post width.
 */

function buildBibtex(post: Post, url: string): string {
  const date = post.publishedAt ? new Date(post.publishedAt) : null
  const year = date ? date.getUTCFullYear() : new Date().getUTCFullYear()
  const authors =
    post.authors && post.authors.length > 0
      ? post.authors.map((a) => a.name).join(' and ')
      : 'Doubleword'
  const key = `doubleword-${post.slug.current}`

  return [
    `@misc{${key},`,
    `  title        = {${post.title}},`,
    `  author       = {${authors}},`,
    `  year         = {${year}},`,
    `  howpublished = {Doubleword Blog},`,
    `  url          = {${url}},`,
    `}`,
  ].join('\n')
}

export function PostFooter({post, siteUrl}: {post: Post; siteUrl: string}) {
  // Always cite the canonical blog.doubleword.ai URL, even for cross-posts
  // whose canonicalUrl points elsewhere.
  const url = `${siteUrl}/${post.slug.current}`
  const bibtex = buildBibtex(post, url)

  return (
    <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-[--rule-light]">
      <aside className="post-cta">
        <div className="post-cta-head">
          <img src="/doubleword-icon.png" alt="" className="post-cta-logo" />
          <span>About Doubleword</span>
        </div>
        <p>
          Doubleword is an inference provider built for the most token-hungry workloads. We
          optimise the full stack, from hardware to inference engine, to get the most tokens out
          of every GPU second, so you get abundant, affordable tokens for long-running agentic
          workloads.
        </p>
        <div className="post-cta-actions">
          <CtaLink
            destination={post.ctaUrl}
            postSlug={post.slug.current}
            postTitle={post.title ?? ''}
            ctaLocation="post_footer"
            className="post-cta-button"
          >
            Get API key
            <span aria-hidden="true">&rarr;</span>
          </CtaLink>
          <CtaLink
            destination={QUOTE_URL}
            postSlug={post.slug.current}
            postTitle={post.title ?? ''}
            ctaLocation="post_footer_quote"
            className="post-cta-button post-cta-button-secondary"
          >
            Request a quote
          </CtaLink>
        </div>
        <p className="post-cta-hiring">
          Want to help push the frontier of inference engineering? We&rsquo;re hiring:{' '}
          <a href="mailto:careers@doubleword.ai">careers@doubleword.ai</a>.
        </p>
      </aside>

      <div className="post-citation">
        <div className="post-citation-label small-caps">Cite this post</div>
        <CitationBlock bibtex={bibtex} />
      </div>
    </div>
  )
}
