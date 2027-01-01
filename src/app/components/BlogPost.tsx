import { ArrowLeft, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { fetchArticleBySlug, fetchArticles, ArticleTeaser } from "../../lib/api";
import { Spinner } from "./Spinner";

interface Article {
  title: string;
  slug: string;
  legacy_slugs: string;
  excerpt: string;
  content: string;
  published_at: string;
  updated_at: string;
  author: string;
  hero_img_url: string;
  tags: string[];
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<ArticleTeaser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!article?.scripts?.length) return;

		// Cleanup previous scripts
		document.querySelectorAll('script[data-blog-script]').forEach(s => s.remove());

		
		const external = article.scripts.filter(s => s.src);
		const inline = article.scripts.filter(s => s.content);
	
		let chain = Promise.resolve();
	
		// Load external scripts in order
		external.forEach(script => {
			chain = chain.then(() => new Promise<void>((resolve, reject) => {
				const el = document.createElement('script');
				el.src = script.src!;
				el.onload = resolve;
				el.onerror = reject;
				document.body.appendChild(el);
			}));
		});
	
		// Execute inline scripts after all externals load
		chain.then(() => {
			inline.forEach(script => {
				const el = document.createElement('script');
				el.textContent = script.content;
				document.body.appendChild(el);
			});
		});
		return () => {
			document.querySelectorAll('script[data-blog-script]').forEach(s => s.remove());
		};
	}, [article?.scripts]);

  useEffect(() => {
    async function loadData() {
      if (!slug) return;
      try {
        setLoading(true);
        const [articleData, allArticles] = await Promise.all([
          fetchArticleBySlug(slug),
          fetchArticles(),
        ]);
        setArticle(articleData);
        
        // Find related articles: first 2 that share any tag with current article
        const related = allArticles.filter(
          (a) => a.slug !== slug && a.tags.some((tag) => articleData.tags.includes(tag))
        ).slice(0, 2);
        setRelatedArticles(related);
        
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load article");
        setArticle(null);
        setRelatedArticles([]);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-muted-foreground">Loading article...</p>
				<Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-destructive">{error}</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mt-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-muted-foreground">Article not found</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mt-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
      </div>
    );
  }



  return (
    <div>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <article>
          <header className="mb-12">
            <h1 className="mb-6 leading-tight">{article.title}</h1>

						<div className="flex flex-wrap gap-2">
						{article.tags.map((tag) => (
							<Link
								key={tag}
								to={`/blog#${encodeURIComponent(tag)}`}
								className="px-3 py-1 bg-primary/10 text-primary rounded text-sm hover:bg-primary/20 transition-colors"
							>
								{tag}
							</Link>
						))}
						</div>
          </header>

          {/* Hero Image */}
          {article.hero_img_url && (
            <div className="mb-16 -mx-6 md:-mx-12">
              <img
                src={article.hero_img_url}
                alt=""
                style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '0.5rem' }}
              />
            </div>
          )}

          {/* Article Content */}
          <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }} />
        </article>

        {relatedArticles.length > 0 && (
          <div className="mt-20 pt-12 border-t border-border">
            <h3 className="mb-8">Related Posts</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  to={`/blog/${related.slug}`}
                  className="group p-6 bg-card border border-border rounded-lg hover:shadow-lg transition-all"
                >
                  <div className="flex flex-wrap gap-2 mb-3">
										{related.tags.map((tag) => (
											<Link
												key={tag}
												to={`/blog#${encodeURIComponent(tag)}`}
												className="px-2 py-1 bg-primary/10 text-primary rounded text-xs hover:bg-primary/20 transition-colors"
											>
												{tag}
											</Link>
										))}
                  </div>
                  <h4 className="mb-3 group-hover:text-primary transition-colors">
                    {related.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
