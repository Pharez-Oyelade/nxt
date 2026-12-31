import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | NXT",
  description: "Learn how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background pt-32 md:pt-40 pb-24">
      <article className="w-full max-w-3xl mx-auto px-6">
        <header className="mb-14 md:mb-20 pb-10 border-b border-border">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-accent inline-block" />
            <span>Legal</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-fraunces font-semibold leading-[1.04] tracking-[-0.03em] mb-5 text-foreground">
            Privacy Policy.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Last updated: December 2026
          </p>
        </header>

        <div
          className="text-muted-foreground
          [&>h2]:text-2xl sm:[&>h2]:text-3xl [&>h2]:font-fraunces [&>h2]:font-semibold [&>h2]:tracking-[-0.02em] [&>h2]:text-foreground [&>h2]:mt-14 [&>h2]:mb-5
          [&>h3]:text-lg sm:[&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-foreground [&>h3]:mt-8 [&>h3]:mb-3
          [&>p]:text-base sm:[&>p]:text-lg [&>p]:mb-6 [&>p]:leading-[1.75]
          [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:text-base sm:[&>ul>li]:text-lg [&>ul>li]:mb-2.5 [&>ul>li]:leading-relaxed
        "
        >
          <p>
            At NXT Studio (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;), we are committed to protecting your privacy. This
            Privacy Policy explains how we collect, use, disclose, and safeguard
            your information when you visit our website or engage with our
            services. Please read this policy carefully. If you do not agree
            with its terms, please do not access the site.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            We may collect information about you in a variety of ways. The
            information we may collect on the Site includes:
          </p>
          <h3>Personal Data</h3>
          <p>
            Personally identifiable information, such as your name, email
            address, and company name, that you voluntarily give to us when you
            submit an inquiry through our contact form or engage with our
            studio.
          </p>
          <h3>Derivative Data</h3>
          <p>
            Information our servers automatically collect when you access the
            Site, such as your IP address, browser type, operating system,
            access times, and the pages viewed directly before and after
            accessing the Site.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>
            Having accurate information about you permits us to provide a
            smooth, efficient, and tailored experience. Specifically, we may use
            information collected via the Site to:
          </p>
          <ul>
            <li>
              Respond to your project inquiries and provide client support.
            </li>
            <li>
              Compile anonymous statistical data and analysis for internal use.
            </li>
            <li>
              Share requested updates or project communications regarding our
              services.
            </li>
            <li>Maintain and improve the performance and reliability of the Site.</li>
            <li>
              Monitor and analyze usage trends to improve your experience.
            </li>
          </ul>

          <h2>3. Disclosure of Your Information</h2>
          <p>
            We may share information we have collected about you in limited
            situations:
          </p>
          <h3>By Law or to Protect Rights</h3>
          <p>
            If we believe the release of information is necessary to respond to
            legal process, investigate or remedy potential policy violations, or
            protect the rights, property, and safety of others, we may share
            your information as permitted or required by applicable law.
          </p>
          <h3>Third-Party Service Providers</h3>
          <p>
            We may share your information with trusted third parties that
            perform services on our behalf, including payment processing, email
            delivery, hosting, and client support.
          </p>

          <h2>4. Security of Your Information</h2>
          <p>
            We use administrative, technical, and physical security measures to
            help protect your personal information. While we take reasonable
            steps to secure the data you provide, no transmission over the
            internet or storage system can be guaranteed completely immune from
            interception or misuse.
          </p>

          <h2>5. Contact Us</h2>
          <p>
            If you have questions or comments about this Privacy Policy, please
            contact us at:
          </p>
          <p className="font-medium text-foreground">
            NXT Studio
            <br />
            Email:{" "}
            <a
              href="mailto:pharezoyelade@gmail.com"
              className="text-accent hover:underline underline-offset-4 transition-colors"
            >
              pharezoyelade@gmail.com
            </a>
          </p>
        </div>
      </article>
    </div>
  );
}
