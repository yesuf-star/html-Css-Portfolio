
const socialLinks = [
  {
    label: 'LinkedIn',
    icon: 'fa-brands fa-linkedin',
    href: 'https://www.linkedin.com/in/yesuf-esmael/',
  },
  {
    label: 'GitHub',
    icon: 'fa-brands fa-github',
    href: 'https://github.com/yesuf-star',
  },
  {
    label: 'Facebook',
    icon: 'fa-brands fa-facebook',
    href: 'https://facebook.com/',
  },
  {
    label: 'Email',
    icon: 'fa-solid fa-envelope',
    href: 'mailto:your-email@example.com',
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-bold">Yesuf Esmael</p>
          <p className="mt-1 text-sm text-slate-400">
            Frontend Developer
          </p>
        </div>

        <div className="flex gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={link.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-lg transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
            >
              <i className={link.icon} />
            </a>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400">
          © 2026 Yesuf Esmael. All rights reserved.
        </p>
      </div>
    </footer>
  );
}