import { Outlet, Link, useLocation } from "react-router";
import { Code2, FileText } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const is404 = !['/', '/blog', '/contact'].some(path =>
    location.pathname === path || location.pathname.startsWith('/blog/')
  );

  return (
    <div className="min-h-screen bg-background relative">
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-primary">
              <Code2 className="w-8 h-8" />
              <span className="font-semibold" style={{ fontFamily: "'Bungee', system-ui, sans-serif" }}>Sarumino</span>
            </Link>

            <div className="flex gap-8">
              <Link
                to="/blog"
                className={`flex items-center gap-2 transition-colors ${
                  isActive("/blog") ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FileText className="w-5 h-5" />
                Blog
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className={is404 ? "absolute bottom-0 left-0 right-0 z-50" : "mt-20"}>
        <div className="max-w-6xl mx-auto px-6 py-8">
					<div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6">
            <Link to="/contact" className={`${is404 ? 'text-white' : 'text-muted-foreground'} hover:text-primary transition-colors`}>
              Contact Form
            </Link>
            <a href="https://github.com/changokun" className={`${is404 ? 'text-white' : 'text-muted-foreground'} hover:text-primary transition-colors`} target="_blank" rel="noopener noreferrer">
							github.com/changokun
            </a>
            <a href="https://www.linkedin.com/in/elchangon/" className={`${is404 ? 'text-white' : 'text-muted-foreground'} hover:text-primary transition-colors`} target="_blank" rel="noopener noreferrer">
							linkedin.com/in/elchangon/
            </a>
            <a href="mailto:probablyspam03@sarumino.com" className={`${is404 ? 'text-white' : 'text-muted-foreground'} hover:text-primary transition-colors`}>
						probablyspam03@sarumino.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
