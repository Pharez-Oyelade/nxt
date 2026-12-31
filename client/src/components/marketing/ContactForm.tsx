"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { useCreateLead } from "@/hooks/useLeads";

const SCOPE_OPTIONS = ["Strategy", "Identity", "Design", "Engineering"];

export default function ContactForm() {
  const { mutateAsync, isPending } = useCreateLead();
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope],
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const rawMessage = (formData.get("project") as string) || "";
    const messageWithScope =
      selectedScopes.length > 0
        ? `[Interested in: ${selectedScopes.join(", ")}]\n\n${rawMessage}`
        : rawMessage;

    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      message: messageWithScope,
    };

    try {
      await mutateAsync(data);
      setIsSuccess(true);
    } catch {
      // Error toast is handled in the hook
    }
  };

  return (
    <section
      id="contact"
      className="w-full py-24 md:py-32 px-4 flex justify-center bg-sidebar border-t border-border/60 relative overflow-hidden"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ── Left Column: Centered Editorial Prompt & Direct Contact ── */}
        <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-8">
          <div className="flex flex-col items-center lg:items-start">
            {/* <div className="flex items-center gap-2.5 text-sm md:text-base font-semibold text-foreground mb-4">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" />
              <span>Start a Project</span>
            </div> */}

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.06] text-foreground mb-5">
              Ready to build <br className="hidden sm:block" /> the next thing?
            </h2>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-[38ch]">
              Tell us what you&apos;re working on. We respond within 24 hours to
              talk through scope, timeline, and fit.
            </p>
          </div>

          <div className="pt-6 border-t border-border w-full max-w-xs lg:max-w-none flex flex-col items-center lg:items-start gap-4">
            <a
              href="mailto:pharezoyelade@gmail.com"
              className="group inline-flex items-center gap-3.5 text-foreground hover:text-accent transition-colors text-left"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-background border border-border group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <span className="block text-xs text-muted-foreground">
                  Prefer email?
                </span>
                <span className="text-sm sm:text-base font-medium">
                  pharezoyelade@gmail.com
                </span>
              </div>
            </a>

            <p className="text-xs text-muted-foreground">
              Based in Nigeria · Working globally
            </p>
          </div>
        </div>

        {/* ── Right Column: Clean Studio Form Card ── */}
        <div className="lg:col-span-7 bg-background p-7 sm:p-9 md:p-11 rounded-3xl border border-border shadow-[0_20px_50px_-24px_rgba(11,11,12,0.14)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center text-center py-14 animate-in fade-in zoom-in-95 duration-500">
              <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-fraunces font-semibold text-foreground mb-2">
                Message Received
              </h3>
              <p className="text-muted-foreground max-w-sm mb-8">
                Thanks for reaching out. We&apos;ll review your brief and get
                back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setSelectedScopes([]);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Optional Scope Selector */}
              <div className="space-y-2.5">
                <span className="block text-sm font-medium text-foreground/85">
                  What can we help with?{" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional)
                  </span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {SCOPE_OPTIONS.map((scope) => {
                    const active = selectedScopes.includes(scope);
                    return (
                      <button
                        key={scope}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleScope(scope)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          active
                            ? "bg-accent border-accent text-accent-foreground"
                            : "bg-muted/50 border-border text-foreground/80 hover:border-foreground/40 hover:text-foreground"
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-foreground/85 pl-0.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full bg-muted/40 focus:bg-background border border-border rounded-2xl px-4 py-3.5 text-sm sm:text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-muted-foreground/60"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-foreground/85 pl-0.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full bg-muted/40 focus:bg-background border border-border rounded-2xl px-4 py-3.5 text-sm sm:text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-muted-foreground/60"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-company"
                  className="text-sm font-medium text-foreground/85 pl-0.5"
                >
                  Company{" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional)
                  </span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  placeholder="Company or studio name"
                  className="w-full bg-muted/40 focus:bg-background border border-border rounded-2xl px-4 py-3.5 text-sm sm:text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-muted-foreground/60"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-project"
                  className="text-sm font-medium text-foreground/85 pl-0.5"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-project"
                  name="project"
                  required
                  rows={4}
                  placeholder="Tell us about what you're building, goals, and rough timeline..."
                  className="w-full bg-muted/40 focus:bg-background border border-border rounded-2xl px-4 py-3.5 text-sm sm:text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none placeholder:text-muted-foreground/60"
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="group w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-base rounded-full px-7 py-4 mt-1 transition-all duration-200 active:scale-[0.99] flex items-center justify-center gap-2.5 disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background shadow-sm"
              >
                {isPending ? (
                  <span className="animate-pulse">Sending...</span>
                ) : (
                  <>
                    <span>Let&apos;s Build</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
