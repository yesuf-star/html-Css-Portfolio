
import SectionHeading from '../components/common/SectionHeading';

const EMAIL = 'your-email@example.com';

const contactLinks = [
  {
    label: 'LinkedIn',
    detail: 'Connect professionally',
    icon: 'fa-brands fa-linkedin',
    href: 'https://www.linkedin.com/in/yesuf-esmael/',
  },
  {
    label: 'GitHub',
    detail: 'View my code and projects',
    icon: 'fa-brands fa-github',
    href: 'https://github.com/yesuf-star',
  },
  {
    label: 'Email',
    detail: 'Send me a message',
    icon: 'fa-solid fa-envelope',
    href: `mailto:${EMAIL}`,
  },
  {
    label: 'Facebook',
    detail: 'Connect with me',
    icon: 'fa-brands fa-facebook',
    href: 'https://www.facebook.com/',
  },
];

export default function Contact() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const subject = String(formData.get('subject') ?? '');
    const message = String(formData.get('message') ?? '');

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      message,
    ].join('\n');

    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <section className="min-h-screen px-5 py-16">
      <div className="mx-auto max-w-6xl">

        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Great"
          description="Have a project in mind, an opportunity to discuss, or want to collaborate? I'd be happy to hear from you."
          centered
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-gray-700 p-6 sm:p-8"
          >
            <div className="grid gap-5">

              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Your Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/10 bg-slate-600 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-600 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium">
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="What would you like to discuss?"
                  className="w-full rounded-xl border border-white/10 bg-slate-600 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-slate-600 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-6 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Send Message →
              </button>
            </div>
          </form>

          <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-gray-700 p-6 sm:p-8">
            <h3 className="text-2xl font-bold">
              Connect with me
            </h3>

            <p className="mt-4 leading-8 text-slate-400">
              You can also reach me through my social media
              profiles or email.
            </p>

            <div className="mt-8 grid gap-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-indigo-950 p-5 transition hover:-translate-y-1 hover:border-cyan-400"
                >
                  <span className="text-2xl">
                    <i className={link.icon} />
                  </span>

                  <span>
                    <span className="block font-semibold">
                      {link.label}
                    </span>

                    <span className="text-sm text-gray-300">
                      {link.detail}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}