const email = "khairou.cher@gmail.com";
const phone = "05 53 40 35 59";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Get in touch
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-2 block text-2xl font-semibold tracking-tight hover:text-accent"
            >
              {email}
            </a>
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="mt-1 block text-2xl font-semibold tracking-tight hover:text-accent"
            >
              {phone}
            </a>
            <p className="mt-2 text-sm text-muted">
              Sales and support for Rylai POS &middot; Algeria
            </p>
          </div>
          <div className="flex gap-6 text-sm text-muted">
            <a
              href="https://github.com/KhairouCher"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
        <p className="mt-10 text-xs text-muted">
          &copy; {new Date().getFullYear()} Rylai Technologies. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
