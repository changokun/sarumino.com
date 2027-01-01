import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useState, FormEvent } from "react";
import { submitContactForm, ContactFormData } from "../../lib/api";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Read the honeypot straight from the form: some programs change the page's
    // fields without React noticing, so state could miss it.
    const honeypot = String(new FormData(e.currentTarget).get("hp_topic") ?? "");
    setStatus("submitting");
    setErrorMessage(null);

    try {
      await submitContactForm(formData, honeypot);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    }
  };

  return (
    <div className="contact-page max-w-4xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="mb-4">Get in Touch</h1>
        <p className="text-xl text-muted-foreground">
          Let’s get connected.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div>
          <h2 className="mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block mb-2 text-sm">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-sm">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-sm">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                placeholder="Tell me about your project..."
                required
              />
            </div>

            {/* Honeypot: a field for programs that fill in everything. It's moved
                off the screen, since some skip fields with display: none.
                aria-hidden and tabIndex keep it away from screen readers and the
                Tab key. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label htmlFor="topic">Leave this empty</label>
              <input type="text" id="topic" name="hp_topic" tabIndex={-1} autoComplete="off" />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? (
                <>
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </button>

            {/* Status Message */}
            {status === "success" && (
              <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-600 dark:text-green-400 text-sm">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <span>Message sent. Thanks!</span>
              </div>
            )}
            {status === "error" && errorMessage && (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 dark:text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </form>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="mb-6">Contact Information</h2>

          <div className="space-y-6 mb-8">
                <a
                  href="mailto:probablyspam03@sarumino.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-1">Email</h3>
                  probablyspam03@sarumino.com
              </div>
            </div>
                </a>

                <a
                  href="https://github.com/changokun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Github className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-1">GitHub</h3>
                  github.com/changokun
              </div>
            </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/elchangon/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Linkedin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-1">LinkedIn</h3>
                  linkedin.com/in/elchangon/
              </div>
            </div>
                </a>
          </div>

          <div className="p-6 bg-card border border-border rounded-lg">
            <h3 className="mb-3">Availability</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I’m currently available for freelance projects, consulting opportunities, and am looking for full-time work.
            </p>
            <p className="text-sm text-muted-foreground">
              Response time: Usually same week!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
