"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGetPublishedBlogs } from "@/hooks/useBlogs";

export default function BlogsClient() {
  const { data: blogs, isLoading } = useGetPublishedBlogs();

  const sortedBlogs = blogs
    ? [...blogs].sort((a: any, b: any) => {
        const dateA = new Date(a.publishedAt || a.createdAt).getTime();
        const dateB = new Date(b.publishedAt || b.createdAt).getTime();
        return dateB - dateA;
      })
    : [];

  const featuredBlog = sortedBlogs.length > 0 ? sortedBlogs[0] : null;
  const standardBlogs = sortedBlogs.length > 1 ? sortedBlogs.slice(1) : [];

  const extractExcerpt = (body: string, length = 150) => {
    if (!body) return "";
    let plainText = body.replace(/<[^>]+>/g, "");
    plainText = plainText
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
    return plainText.length > length
      ? plainText.substring(0, length) + "..."
      : plainText;
  };

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-16 md:mb-24">
        <div className="max-w-4xl">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-accent inline-block" />
            <span>Studio Journal</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.03] mb-6 text-foreground">
            Thinking.
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
            Perspectives on design, engineering, and building digital products
            that actually work.
          </p>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="container mx-auto px-6">
        {isLoading ? (
          <div className="flex flex-col gap-14">
            <div className="animate-pulse w-full aspect-[21/9] bg-muted rounded-3xl border border-border/60" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[1, 2].map((i) => (
                <div key={i} className="animate-pulse flex flex-col gap-5">
                  <div className="w-full aspect-[16/10] bg-muted rounded-3xl border border-border/60" />
                  <div className="h-6 bg-muted rounded-lg w-2/3" />
                  <div className="h-4 bg-muted rounded-lg w-full" />
                </div>
              ))}
            </div>
          </div>
        ) : sortedBlogs.length > 0 ? (
          <div className="flex flex-col gap-16 md:gap-24">
            {/* Featured Post */}
            {featuredBlog && (
              <Link
                href={`/blogs/${featuredBlog.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div className="lg:col-span-7 aspect-[16/10] relative rounded-3xl overflow-hidden border border-border/70 bg-muted shadow-[0_20px_50px_-20px_rgba(11,11,12,0.16)] dark:shadow-[0_28px_60px_-18px_rgba(0,0,0,0.7)]">
                  {featuredBlog.coverImage?.url ? (
                    <Image
                      src={featuredBlog.coverImage.url}
                      alt={featuredBlog.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      quality={84}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground font-fraunces text-2xl">
                      NXT.
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 flex flex-col items-start">
                  {featuredBlog.tags && featuredBlog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {featuredBlog.tags.slice(0, 2).map((tag: string) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1 rounded-full bg-muted text-foreground text-xs font-medium border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-fraunces font-semibold tracking-[-0.025em] mb-5 text-foreground group-hover:text-accent transition-colors leading-[1.1]">
                    {featuredBlog.title}
                  </h2>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7 break-words line-clamp-4">
                    {featuredBlog.excerpt ||
                      extractExcerpt(featuredBlog.body, 220)}
                  </p>

                  <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-muted-foreground">
                    <span>
                      {new Date(
                        featuredBlog.publishedAt || featuredBlog.createdAt,
                      ).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="inline-flex items-center gap-1.5 text-foreground group-hover:text-accent transition-colors">
                      Read article
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Standard Grid */}
            {standardBlogs.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 pt-12 border-t border-border">
                {standardBlogs.map((blog: any) => (
                  <Link
                    href={`/blogs/${blog.slug}`}
                    key={blog._id}
                    className="group flex flex-col gap-5"
                  >
                    <div className="w-full aspect-[16/10] relative rounded-3xl overflow-hidden border border-border/70 bg-muted shadow-[0_18px_42px_-18px_rgba(11,11,12,0.14)] dark:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.65)]">
                      {blog.coverImage?.url ? (
                        <Image
                          src={blog.coverImage.url}
                          alt={blog.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          quality={82}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground font-fraunces text-2xl">
                          NXT.
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 px-1">
                      {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {blog.tags.slice(0, 2).map((tag: string) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full bg-muted text-foreground text-xs font-medium border border-border"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <h3 className="text-2xl lg:text-3xl font-fraunces font-semibold tracking-[-0.02em] text-foreground group-hover:text-accent transition-colors leading-snug">
                        {blog.title}
                      </h3>
                      <p className="text-base text-muted-foreground line-clamp-2 break-words leading-relaxed">
                        {blog.excerpt || extractExcerpt(blog.body)}
                      </p>

                      <div className="text-xs font-medium text-muted-foreground mt-1">
                        {new Date(
                          blog.publishedAt || blog.createdAt,
                        ).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-28 bg-muted/40 rounded-3xl border border-border">
            <h2 className="text-3xl font-fraunces font-semibold mb-3">
              No insights yet
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg mb-8 max-w-md mx-auto">
              We&apos;re currently writing new essays on product design and
              engineering. Check back soon.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors"
            >
              Return Home
            </Link>
          </div>
        )}
      </section>

      {/* Bottom Obsidian-Forest CTA */}
      <section className="container mx-auto px-6 mt-28 md:mt-36">
        <div
          style={{ backgroundColor: "#101412" }}
          className="rounded-3xl border border-border/70 p-6 sm:p-12 lg:p-16 text-[#f3efe7] flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4eb894]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4eb894]" />
              <span>Start a Project</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-fraunces font-semibold tracking-[-0.025em] leading-[1.08] text-white">
              Want to work with us?
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Let&apos;s turn your strategy into a refined brand and dependable
              product.
            </p>
          </div>

          <Link
            href="/contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-sm sm:text-base text-center transition-all active:scale-[0.98] shrink-0"
          >
            <span>Get in touch</span>
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
