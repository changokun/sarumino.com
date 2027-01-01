import { ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { fetchArticles, ArticleTeaser } from "../../lib/api";
import { Spinner } from "./Spinner";












export function Blog() {
	const [selectedTags, setSelectedTags] = useState<string[]>([]);
	const [posts, setPosts] = useState<ArticleTeaser[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const location = useLocation();
	const navigate = useNavigate();

	useEffect(() => {
		async function loadArticles() {
			try {
				setLoading(true);
				const articles = await fetchArticles();
				setPosts(articles);
				setError(null);
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to load articles");
				setPosts([]);
			} finally {
				setLoading(false);
			}
		}
		loadArticles();
	}, []);

	const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));
	const categories = ["All", ...allTags];

	// Sync hash to filter on load/change
	useEffect(() => {
		const hash = decodeURIComponent(location.hash.slice(1));
		setSelectedTags(hash ? hash.split(',') : []);
	}, [location.hash]);

	// Update toggleTag to also set the hash:
	const toggleTag = (tag: string) => {
		let newTags: string[];
		if (tag === "All") {
			newTags = [];
		} else {
			newTags = selectedTags.includes(tag)
				? selectedTags.filter(t => t !== tag)
				: [...selectedTags, tag];
		}
		setSelectedTags(newTags);
		navigate({ hash: encodeURIComponent(newTags.join(',')) });
	};

	const filteredPosts = selectedTags.length === 0
		? posts
		: posts.filter(post =>
			selectedTags.every(tag => post.tags.includes(tag))
		);

	return (
		<div className="max-w-6xl mx-auto px-6 py-12">
			<div className="mb-12">
				<h1 className="mb-4">Alex Brown’s Blog</h1>
				<p className="text-xl text-muted-foreground">
					Thoughts, puzzles, solutions, complaints, etc
				</p>
			</div>

			{/* Category Filter */}
			<div className="flex flex-wrap gap-2 md:gap-3 mb-10">
				{categories.map((category) => {
					const isSelected = category === "All"
						? selectedTags.length === 0
						: selectedTags.includes(category);

					return (
						<button
							key={category}
							onClick={() => toggleTag(category)}
							className={`px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base rounded-lg transition-colors ${isSelected
									? "bg-primary text-primary-foreground"
									: "bg-card border border-border text-card-foreground hover:bg-muted"
								}`}
						>
							{category}
						</button>
					);
				})}
			</div>

			{/* Loading State */}
			{loading && (
				<div className="text-center py-12">
					<Spinner />
				</div>
			)}

			{/* Error State */}
			{error && (
				<div className="text-center py-12">
					<p className="text-destructive">{error}</p>
				</div>
			)}

			{/* Blog Posts Grid */}
			<div className="grid md:grid-cols-2 gap-8">
				{filteredPosts.map((post) => (
					<Link
						key={post.slug}
						to={`/blog/${post.slug}`}
						className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all block"
					>
						<article className="p-6">
							<h3 className="mb-3 group-hover:text-primary transition-colors">
								{post.title}
							</h3>

							<div className="flex flex-wrap gap-2 mb-4">
								{post.tags.map((tag) => (
									<span
										key={tag}
										className="px-3 py-1 bg-primary/10 text-primary rounded text-sm"
									>
										{tag}
									</span>
								))}
							</div>

							<p className="text-muted-foreground mb-4 leading-relaxed">
								{post.excerpt}
							</p>

							<div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
								Read more
								<ArrowRight className="w-4 h-4" />
							</div>
						</article>
					</Link>
				))}
				{selectedTags.length > 0 && (
					<button
						onClick={() => setSelectedTags([])}
						className="group bg-card border-2 border-dashed border-border rounded-lg overflow-hidden hover:border-primary hover:shadow-lg transition-all p-6 flex flex-col items-center justify-center min-h-[200px]"
					>
						<X className="w-12 h-12 text-muted-foreground group-hover:text-primary transition-colors mb-3" />
						<span className="text-lg font-medium text-muted-foreground group-hover:text-primary transition-colors">
							Clear Filters
						</span>
					</button>
				)}
			</div>

		</div>
	);
}
