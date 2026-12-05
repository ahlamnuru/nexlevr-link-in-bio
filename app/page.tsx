const links = [
  {
    label: "Website",
    sub: "nexlevr.app",
    href: "https://www.nexlevr.app",
  },
  {
    label: "WhatsApp",
    sub: "Chat with Nexlevr",
    href: "https://wa.me/917603914829?text=Hi%20NexLevr",
  },
  {
    label: "Instagram",
    sub: "@nexlevr",
    href: "https://www.instagram.com/nexlevr/",
  },
  {
    label: "LinkedIn",
    sub: "Nexlevr company page",
    href: "https://www.linkedin.com/company/103313540/",
  },
  {
    label: "GitHub",
    sub: "My code",
    href: "https://github.com/ahlamnuru4@gmail.com",
  },
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen justify-center overflow-hidden px-5 py-14">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-105 w-105 -translate-x-1/2 rounded-full bg-red-600/30 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-red-600/50 bg-neutral-900 text-3xl font-extrabold text-red-600">
            N
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Nexlevr<span className="text-red-600">.</span>
          </h1>
          <p className="mt-3 text-lg font-semibold text-neutral-200">
            We turn AI into business advantage.
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            Products · Brands · Learning
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 px-6 py-4 transition hover:border-red-600 hover:bg-neutral-800"
            >
              <div>
                <p className="text-lg font-bold">{link.label}</p>
                <p className="text-sm text-neutral-500">{link.sub}</p>
              </div>
              <span className="text-2xl text-red-600 transition group-hover:translate-x-1">
                →
              </span>
            </a>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-neutral-600">
          © 2026 Nexlevr · Remote-first · Worldwide
        </p>
      </div>
    </main>
  );
}
