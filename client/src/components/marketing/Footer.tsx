import Link from "next/link";

const FOOTER_SOCIALS = [
  {
    name: "X",
    href: "https://x.com/Pharez_Oye",
    icon: (
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4 fill-current"
      >
        <title>X</title>
        <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/pharez-oyelade-b90263312",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-4 h-4 fill-current"
      >
        <path
          d="M26.111,3H5.889c-1.595,0-2.889,1.293-2.889,2.889V26.111c0,1.595,1.293,2.889,2.889,2.889H26.111c1.595,0,2.889-1.293,2.889-2.889V5.889c0-1.595-1.293-2.889-2.889-2.889ZM10.861,25.389h-3.877V12.87h3.877v12.519Zm-1.957-14.158c-1.267,0-2.293-1.034-2.293-2.31s1.026-2.31,2.293-2.31,2.292,1.034,2.292,2.31-1.026,2.31-2.292,2.31Zm16.485,14.158h-3.858v-6.571c0-1.802-.685-2.809-2.111-2.809-1.551,0-2.362,1.048-2.362,2.809v6.571h-3.718V12.87h3.718v1.686s1.118-2.069,3.775-2.069,4.556,1.621,4.556,4.975v7.926Z"
          fillRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/Pharez-Oyelade",
    icon: (
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4 fill-current"
      >
        <title>GitHub</title>
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#101412" }}
      className="text-[#f3efe7] border-t border-white/10 pt-20 md:pt-28 pb-10 md:pb-12"
    >
      <div className="container mx-auto px-6 md:px-10 lg:px-14">
        <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-center font-fraunces font-semibold tracking-tight leading-none pb-14 md:pb-20 break-words select-none">
          WHAT NXT<span className="text-[#4eb894]">.</span>
        </div>

        <div className="h-px w-full bg-white/12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 py-16 md:py-24">
          {/* Studio Info */}
          <div className="lg:col-span-5 space-y-5 max-w-sm">
            <h4 className="text-white/45 text-xs font-medium tracking-wider uppercase">
              A Brand &amp; Digital Product Studio
            </h4>
            <p className="text-base leading-relaxed text-white/85">
              Strategy, identity, design, and engineering under one roof —
              built for ambitious teams worldwide.
            </p>
            <div>
              <a
                href="mailto:pharezoyelade@gmail.com"
                className="text-sm sm:text-base font-medium text-[#4eb894] hover:text-white transition-colors"
              >
                pharezoyelade@gmail.com
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <h4 className="text-white/45 text-xs font-medium tracking-wider uppercase mb-1">
              Navigation
            </h4>
            <Link
              href="/"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              Home
            </Link>
            <Link
              href="/work"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              Work
            </Link>
            <Link
              href="/services"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              Services
            </Link>
            <Link
              href="/about"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              About
            </Link>
            <Link
              href="/blogs"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              Blog
            </Link>
          </div>

          {/* Legal & Portal */}
          <div className="lg:col-span-2 flex flex-col gap-3.5">
            <h4 className="text-white/45 text-xs font-medium tracking-wider uppercase mb-1">
              Legal &amp; More
            </h4>
            <Link
              href="/privacy"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              Privacy Policy
            </Link>
            <Link
              href="/faq"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              FAQs
            </Link>
            <Link
              href="/portal/login"
              className="text-sm text-white/80 hover:text-white transition-colors w-max"
            >
              Client Portal
            </Link>
          </div>

          {/* Socials (vertical stack on desktop) */}
          <div className="lg:col-span-2 flex flex-col gap-4 lg:items-end">
            <h4 className="text-white/45 text-xs font-medium tracking-wider uppercase">
              Connect
            </h4>
            <div className="flex flex-row lg:flex-col items-center gap-3">
              {FOOTER_SOCIALS.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`NXT Studio on ${social.name}`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-accent border border-white/15 hover:border-accent backdrop-blur-md text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-white/10" />

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>
            &copy; {new Date().getFullYear()} NXT Studio. All rights reserved.
          </span>
          <span>Based in Nigeria · Working globally</span>
        </div>
      </div>
    </footer>
  );
}
