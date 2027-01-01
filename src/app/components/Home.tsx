import { Code2, Rocket, Sparkles, ChevronRight, ArrowRight, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router";
import { useRef, useState, useEffect } from "react";
import avatarImg from "../../imports/alex-avatar.jpg";
import { fetchArticles, ArticleTeaser } from "../../lib/api";
import portfolioLinks from "../../data/portfolioLinks.json";

export function Home() {
	const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
	const [alignRight, setAlignRight] = useState<Record<string, boolean>>({});
	const [typedText, setTypedText] = useState("");
	const [isTyping, setIsTyping] = useState(false);
	const typingTimeout = useRef<NodeJS.Timeout | null>(null);
	const avatarRef = useRef<HTMLDivElement | null>(null);
	const scrollRange = useRef<number>(0);
	const scrollStart = useRef<number>(0);
	const skills = [
		{ name: "PHP", level: 88, description: "I was very proficient back in v5, but it’s been a while." },
		{ name: "ColdFusion", level: 99, description: "I’ve been working in ColdFusion since MacroMedia days. Lucee, too." },
		{ name: "React", level: 45, description: "I built Common Era, Hair by Renee Klein, Xanguine and this site with React. See the portfolio links below." },
		{ name: "JavaScript", level: 80, description: "I can learn more. I know enough to accomplish what I need so far." },
		{ name: "Node.js", level: 65, description: "I’ve made several express sites, escape room controls, and basic utilities." },
		{ name: "Python", level: 25, description: "Whenever a friend wants to try programming, I help them learn some Python" },
		{ name: "CSS", level: 66, description: "Currently perfecting my css animations" },
		{ name: "Tailwind CSS", level: 40, description: "I am learning where it is not helpful." },
		{ name: "PostgreSQL", level: 80, description: "I prefer its strict nature …and its free." },
		{ name: "MicroSoft SQLServer", level: 70, description: "Views and Stored Procedures ftw." },
		{ name: "AWS", level: 35, description: "I assist in SysOps in the easy ways. Have also implemented s3 file management scripts." },
		{ name: "jQuery", level: 88, description: "I’ve made and maintained many front-end widgets." },
		{ name: "Docker", level: 35, description: "I love how fast and easy it is. I’ve worked with docker, but no recent projects have the scale to need containers…" },
		{ name: "Enchiridion", level: 72, description: "The Enchiridion is in this list to see who is paying attention" },
		{ name: "Git", level: 75, description: "Git is one of those things that if nothing goes wrong, it works well, and when it doesn’t go well, you’re only one google away from the fix." }
	];

	const startTyping = () => {
		if (isTyping) return;

		setIsTyping(true);
		setTypedText("");
		const command = "whoami";
		let index = 0;

		const typeNextChar = () => {
			if (index < command.length) {
				setTypedText(command.substring(0, index + 1));
				index++;
				typingTimeout.current = setTimeout(typeNextChar, 150 + Math.random() * 100);
			}
		};

		typeNextChar();
	};

	const clearTyping = () => {
		setTimeout(() => {
			setIsTyping(false);
			setTypedText("");
		}, 2000);
	};

	useEffect(() => {
		return () => {
			if (typingTimeout.current) {
				clearTimeout(typingTimeout.current);
			}
		};
	}, []);

	// Avatar scroll animation - only when in view
	useEffect(() => {
		const handleScroll = () => {
			if (!avatarRef.current) return;

			// Check if avatar is in viewport
			const rect = avatarRef.current.getBoundingClientRect();
			const isInView = rect.top < window.innerHeight && rect.top > 0;

			if (!isInView) {
				resetScrolls()
				return; // Don't update if not in view
			}

			// Calculate scroll progress within the viewport
			// When avatar bottom enters viewport (rect.bottom = windowHeight), progress = 0
			// When avatar top exits viewport (rect.top = 0), progress = 1
			// this assumes that there is no additional content (besides whitespace/footer) after the avatar, and that the avatar cannot be scrolled off the top of the viewport
			scrollRange.current = scrollRange.current || document.body.scrollHeight - rect.y - window.scrollY;
			scrollStart.current = scrollStart.current || rect.bottom;

			// how far have we scrolled into the scroll range?
			const delta = scrollStart.current - rect.bottom
			const scrollPercent = Math.max(0, Math.min(1, delta / scrollRange.current));

			// Calculate target frame (0-4 for 5 frames)
			const totalFrames = 5;
			const targetFrame = Math.min(Math.floor(scrollPercent * totalFrames), totalFrames - 1);

			// Calculate background position percentage
			// Frame 0 = 0%, Frame 1 = -25%, Frame 2 = -50%, Frame 3 = -75%, Frame 4 = -100%
			const bgPosition = (targetFrame / (totalFrames - 1)) * 100;

			// Update CSS variable for avatar position
			document.documentElement.style.setProperty('--avatar-bg-position', `${bgPosition}%`);
		};

		window.addEventListener('scroll', handleScroll);
		handleScroll(); // Initial call

		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	function resetScrolls() {
		scrollRange.current = 0;
		scrollStart.current = 0;
	}

	const [featuredPosts, setFeaturedPosts] = useState<ArticleTeaser[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function loadFeaturedPosts() {
			try {
				const articles = await fetchArticles();
				setFeaturedPosts(articles.slice(0, 4));
			} catch (err) {
				console.error("Failed to load featured posts:", err);
				setFeaturedPosts([]);
			} finally {
				setLoading(false);
			}
		}
		loadFeaturedPosts();
	}, []);

	return (
		<div className="max-w-6xl mx-auto px-6 py-12 overflow-x-hidden">
			{/* Hero Section */}
			<div className="flex flex-col items-center text-center py-20">
				<a
					href="#about"
					className={`h-32 rounded-full bg-gradient-to-br from-primary to-accent mb-6 flex items-center justify-center gap-2 px-8 cursor-pointer transition-all duration-500`}
					//  ${
					//   isTyping ? "min-w-[280px]" : "w-32"
					// }`}
					onMouseEnter={startTyping}
					onMouseLeave={clearTyping}
				>
					<ChevronRight className="w-16 h-16 text-white flex-shrink-0 chevron-right" />
					<div className="text-white font-mono flex items-center gap-1 relative right-5">
						{isTyping && (
							<span className="text-4xl">{typedText}</span>
						)}
						<span className="text-4xl animate-blink">_</span>
						{/* <span className="w-0.5 h-5 bg-white animate-blink"></span> */}
					</div>
				</a>
				<h1 className="mb-4">Alex Brown, Full-Stack Web Developer</h1>
				<p className="text-xl text-muted-foreground max-w-2xl mb-8">
					Creating and maintaining performant, compliant, and scalable web applications for over a decade.
				</p>
			</div>

			{/* Skills Section */}
			<div className="mb-20">
				<div className="flex items-center gap-2 mb-6">
					<Sparkles className="w-6 h-6 text-primary" />
					<h2>Skills & Technologies</h2>
				</div>
				<div className="flex flex-wrap gap-3 relative">
					{skills.map((skill) => {
						const shouldAlignRight = alignRight[skill.name];

						// multiply skill.level by 2.55 to get the range from 0 to 255, then to hexadecimal. then string it inbetween two more values to get the color
						const v = Math.round(skill.level * 2.55)
						let skillColor = {
							r: 128 + (255 - v),
							g: v + Math.sqrt((255 - v) / 255) * v,
							b: 0
						}

						return (
							<div
								key={skill.name}
								className="group relative"
								style={{ '--skill-level': `${skill.level}%` } as any}
								onMouseEnter={(e) => {
									const element = e.currentTarget;
									const rect = element.getBoundingClientRect();
									const distanceToLeft = rect.left;
									const distanceToRight = window.innerWidth - rect.right;

									setAlignRight(prev => ({
										...prev,
										[skill.name]: distanceToRight < distanceToLeft
									}));
									setHoveredSkill(skill.name);
								}}
								onMouseLeave={() => {
									setHoveredSkill(null);
								}}
							>
								{/* Tab/Pill */}
								<div className={`px-4 py-2 pb-3 bg-card border border-border rounded-t-lg rounded-b-lg group-hover:rounded-b-none group-hover:border-b-transparent group-hover:border-primary/50 group-hover:shadow-md text-card-foreground cursor-default font-medium whitespace-nowrap transition-all duration-200 relative z-10 overflow-hidden ${shouldAlignRight ? 'group-hover:rounded-tl-lg' : 'group-hover:rounded-tr-lg'}`}>
									{skill.name}

									{/* Progress bar at bottom of pill */}
									<div className="absolute bottom-0 left-0 right-0 h-1.5 bg-muted overflow-hidden group-hover:opacity-0 transition-opacity duration-200">
										<div
											className="h-full rounded-full transition-all duration-700 ease-out"
											style={{
												width: hoveredSkill === skill.name ? '0%' : `${skill.level}%`,
												backgroundColor: `rgb(${skillColor.r}, ${skillColor.g}, ${skillColor.b})`
											}}
										/>
									</div>
								</div>

								{/* Card that appears below the tab */}
								<div className={`absolute top-full opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200 z-50 pt-0 ${shouldAlignRight ? 'right-0' : 'left-0'}`}>
									<div className={`min-w-[280px] px-4 py-4 bg-card border border-primary/50 shadow-xl -mt-px ${shouldAlignRight ? 'rounded-b-lg rounded-tl-lg' : 'rounded-b-lg rounded-tr-lg'}`}>
										<p className="text-xs text-muted-foreground mb-3 leading-relaxed">
											{skill.description}
										</p>
										<div className="h-1.5 bg-muted rounded-full overflow-hidden">
											<div
												className="skill-progress-bar h-full rounded-full transition-all duration-700 ease-out"
												style={{
													width: hoveredSkill === skill.name ? `${skill.level}%` : '0%',
													backgroundColor: `rgb(${skillColor.r}, ${skillColor.g}, ${skillColor.b})`
												}}
											/>
										</div>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{/* Featured Posts Section */}
			<div className="mb-20">
				<div className="flex items-center gap-2 mb-6">
					<Rocket className="w-6 h-6 text-primary" />
					<h2>Featured Posts</h2>
				</div>
				{loading ? (
					<div className="text-center py-8">
						<p className="text-muted-foreground">Loading featured posts...</p>
					</div>
				) : (
					<div className="grid md:grid-cols-2 gap-8">
						{featuredPosts.map((post) => (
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
					</div>
				)}
			</div>

			{/* Portfolio Links Section */}
			<div className="mb-20">
				<div className="flex items-center gap-2 mb-6">
					<BriefcaseBusiness className="w-6 h-6 text-primary" />
					<h2>Portfolio Links</h2>
				</div>
				<div className="grid md:grid-cols-2 gap-8">
					{portfolioLinks.map((post) => (
						<div
							key={post.title}
							className={`p-6 group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all ${post.featured ? "md:col-span-2" : ""}`}
						>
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
								{post.description}
							</p>

							<div className="flex items-start gap-2 flex-col text-primary transition-all">
								{post.href && (
									<Link
										key={post.href}
										to={post.href}
										target="_blank"
									>
										Check out {post.title}
										<ArrowRight className="w-4 h-4 inline relative bottom-0.5" />
									</Link>
								)}
								{post.ctas && (
									<>
										{post.ctas.map(cta => (
											<Link
												key={cta.href}
												to={cta.href}
												target="_blank"
											>
												{cta.text}
												<ArrowRight className="w-4 h-4 inline relative bottom-0.5" />
											</Link>
										))}
									</>
								)}
							</div>
						</div>
					))}
				</div>
			</div>

			{/* About Section */}
			<div id="about" className="mb-20">
				<div className="flex items-center gap-2 mb-6">
					<Code2 className="w-6 h-6 text-primary" />
					<h2>About Me</h2>
				</div>
				<div className="bg-card border border-border rounded-lg p-8 flex flex-col md:flex-row gap-8 items-start">
					<div className="flex-shrink-0">
						<div
							ref={avatarRef}
							className="avatar-scroll w-32 h-32 rounded-full border-4 border-primary overflow-hidden"
							style={{
								'--avatar-frames': '5',
								'--avatar-height': '1000px',
								'--frame-height': '200px',
								'backgroundImage': `url(${avatarImg})`
							} as React.CSSProperties}
						/>
					</div>
					<div>
						<p className="text-muted-foreground leading-relaxed mb-4">
							I’m a web developer with 10+ years of experience building scalable and user-friendly applications. I love solving complex problems and creating concise solutions.
						</p>
						<p className="text-muted-foreground leading-relaxed">
							When I’m not coding, you’ll find me making puzzles, learning Portuguese, or experimenting in the kitchen.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
