import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/products", label: "Products" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <Link
          href="/"
          aria-label="Rylai Technologies"
          className="flex shrink-0 items-center gap-2.5 font-mono text-sm font-semibold tracking-tight uppercase"
        >
          <Image
            src="/images/brand/rylai-mark.png"
            alt=""
            width={56}
            height={56}
            className="h-7 w-7"
            priority
          />
          <span className="hidden sm:inline">
            Rylai<span className="text-accent">.</span>Technologies
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
