const socialLinks = [
  { href: "https://twitter.com/konjikicity", label: "Twitter" },
  { href: "https://github.com/konjikicity", label: "GitHub" },
];

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border-strong">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm">
        <p className="text-fg-muted" suppressHydrationWarning>
          © {new Date().getFullYear()} SYU BLOG
        </p>
        <ul className="flex gap-6">
          {socialLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline underline-offset-4 hover:text-brand-hover"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
