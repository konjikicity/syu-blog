import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import LogoImage from "../public/logo/logo.png";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "記事", matches: ["/", "/page/[index]", "/posts/[slug]"] },
  { href: "/tags", label: "カテゴリ", matches: ["/tags", "/tags/[tag]", "/tags/[tag]/[index]"] },
  { href: "/prof", label: "プロフィール", matches: ["/prof"] },
  { href: "/dev", label: "つくったもの", matches: ["/dev"] },
];

const Header = () => {
  const { pathname } = useRouter();
  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpenNav(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-border-strong">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link href="/">
          <Image src={LogoImage} alt="SYU BLOG" width={130} height={36} />
        </Link>

        <nav className="hidden md:flex h-full gap-8">
          {navLinks.map(({ href, label, matches }) => {
            const isCurrent = matches.includes(pathname);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex items-center border-y-4 border-t-transparent ${
                  isCurrent
                    ? "border-b-brand font-bold"
                    : "border-b-transparent text-fg-muted hover:text-fg hover:border-b-border-strong"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="md:hidden h-11 px-3 border border-border-strong text-sm font-bold active:bg-select"
          onClick={() => setOpenNav(!openNav)}
          aria-expanded={openNav}
          aria-controls="mobile-nav"
        >
          {openNav ? "閉じる" : "メニュー"}
        </button>
      </div>

      {openNav && (
        <nav id="mobile-nav" className="md:hidden border-t border-border-strong divide-y divide-border">
          {navLinks.map(({ href, label, matches }) => {
            const isCurrent = matches.includes(pathname);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={`block px-4 py-3 ${isCurrent ? "bg-select font-bold" : ""}`}
                onClick={() => setOpenNav(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Header;
