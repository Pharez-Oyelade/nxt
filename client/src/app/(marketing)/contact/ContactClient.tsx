"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateLead } from "@/hooks/useLeads";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin } from "lucide-react";
import Link from "next/link";

const SCOPE_OPTIONS = ["Strategy", "Identity", "Design", "Engineering"];

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactClient() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const { mutate: createLead, isPending } = useCreateLead();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope],
    );
  };

  const onSubmit = (data: FormValues) => {
    const formattedMessage =
      selectedScopes.length > 0
        ? `[Interested in: ${selectedScopes.join(", ")}]\n\n${data.message}`
        : data.message;

    createLead(
      { ...data, message: formattedMessage },
      {
        onSuccess: () => {
          setIsSubmitted(true);
        },
      },
    );
  };

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 bg-background flex flex-col">
      <div className="container mx-auto px-6 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-6xl mx-auto w-full">
          {/* ── Left Column: Centered Editorial Context & Direct Info ── */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.03] text-foreground mb-6">
              Let&apos;s talk.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-[38ch]">
              Whether you have a detailed product spec or an early idea, we help
              turn ambition into clear identities and dependable software.
            </p>

            <div className="pt-8 border-t border-border w-full max-w-xs lg:max-w-none space-y-5 text-left">
              <a
                href="mailto:pharezoyelade@gmail.com"
                className="group inline-flex items-center gap-4 text-foreground hover:text-accent transition-colors max-w-full"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-muted border border-border group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs text-muted-foreground">
                    Email us directly
                  </span>
                  <span className="text-sm sm:text-base font-medium break-all">
                    pharezoyelade@gmail.com
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-muted border border-border text-muted-foreground shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-xs text-muted-foreground">
                    Response time
                  </span>
                  <span className="text-sm sm:text-base font-medium text-foreground">
                    Within 24 hours
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-muted border border-border text-muted-foreground shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-xs text-muted-foreground">
                    Studio
                  </span>
                  <span className="text-sm sm:text-base font-medium text-foreground">
                    Based in Nigeria · Working globally
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Clean Studio Intake Card ── */}
          <div className="lg:col-span-7 bg-sidebar/60 border border-border rounded-3xl p-7 sm:p-10 md:p-12 shadow-[0_20px_50px_-24px_rgba(11,11,12,0.12)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center py-16 animate-in fade-in zoom-in-95 duration-500">
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-fraunces font-semibold text-foreground mb-3">
                  Request Received
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg mb-10 max-w-md leading-relaxed">
                  Thank you for reaching out. We&apos;ll review your brief and
                  get back to you within 24 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/"
                    className="px-7 py-3.5 rounded-full bg-accent text-accent-foreground font-medium text-sm sm:text-base hover:bg-accent/90 transition-colors"
                  >
                    Return Home
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      reset();
                      setSelectedScopes([]);
                      setIsSubmitted(false);
                    }}
                    className="px-7 py-3.5 rounded-full border border-border text-foreground font-medium text-sm sm:text-base hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                {/* Scope Pills */}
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
                              : "bg-background border-border text-foreground/80 hover:border-foreground/40 hover:text-foreground"
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-foreground/85 pl-0.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      {...register("name")}
                      placeholder="Your name"
                      className="w-full px-4 py-3.5 rounded-2xl bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm sm:text-base placeholder:text-muted-foreground/60"
                    />
                    {errors.name && (
                      <p className="text-destructive text-xs pl-0.5">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground/85 pl-0.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3.5 rounded-2xl bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm sm:text-base placeholder:text-muted-foreground/60"
                    />
                    {errors.email && (
                      <p className="text-destructive text-xs pl-0.5">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="company"
                    className="text-sm font-medium text-foreground/85 pl-0.5"
                  >
                    Company{" "}
                    <span className="text-muted-foreground font-normal">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="company"
                    {...register("company")}
                    placeholder="Your company or brand"
                    className="w-full px-4 py-3.5 rounded-2xl bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm sm:text-base placeholder:text-muted-foreground/60"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-foreground/85 pl-0.5"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    {...register("message")}
                    placeholder="Tell us about what you're building, goals, and timeline..."
                    rows={5}
                    className="w-full px-4 py-3.5 rounded-2xl bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none text-sm sm:text-base placeholder:text-muted-foreground/60"
                  />
                  {errors.message && (
                    <p className="text-destructive text-xs pl-0.5">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="mt-2 group w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-base transition-all active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {isPending ? (
                    "Sending..."
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
