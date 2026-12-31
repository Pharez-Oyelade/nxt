"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { useGetPublishedBlogs } from "@/hooks/useBlogs";

export default function BlogSection() {
  const { data: blogs = [], isLoading, isError } = useGetPublishedBlogs();
  const scrollRef = useRef<HTMLDivElement>(null);

  const publishedBlogs = Array.isArray(blogs) ? blogs : [];

  // Auto-hide cleanly on the homepage until at least one post is published
  if (isLoading || isError || publishedBlogs.length === 0) {
    return null;
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="blog"
      className="w-full py-24 md:py-32 bg-sidebar relative overflow-hidden border-t border-border/50"
    >
      <div className="container mx-auto px-6 flex flex-col xl:flex-row gap-12 xl:gap-16">
        {/* Left Column */}
        <div className="flex flex-col justify-between shrink-0 xl:w-[380px]">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-sm font-medium tracking-wide text-foreground">
                Blog
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-fraunces font-medium leading-tight tracking-[-0.02em] mb-8">
              The latest
              <br />
              from our
              <br />
              design studio
            </h2>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-medium hover:bg-accent/90 transition-colors w-max cursor-pointer"
            >
              View the blog
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Desktop Navigation Arrows */}
          <div className="hidden xl:flex gap-3 mt-16">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full bg-background border border-border hover:border-accent hover:text-accent transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Scroll articles left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full bg-background border border-border hover:border-accent hover:text-accent transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Scroll articles right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Column: Carousel */}
        <div className="w-full min-w-0 overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {publishedBlogs.map((blog: any) => (
              <Link
                href={`/blogs/${blog.slug || blog._id}`}
                key={blog._id}
                className="min-w-[290px] sm:min-w-[340px] md:min-w-[380px] max-w-[380px] shrink-0 snap-start group"
              >
                <div className="w-full aspect-[16/10] relative rounded-2xl overflow-hidden mb-5 border border-border bg-background/60">
                  {blog.coverImage?.url &&
                  typeof blog.coverImage.url === "string" &&
                  blog.coverImage.url.trim() !== "" ? (
                    <Image
                      src={blog.coverImage.url.trim()}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 320px, 380px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground font-fraunces text-xl">
                      NXT.
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>{blog.readTime || "5"} min read</span>
                </div>
                <h3 className="text-xl md:text-2xl font-fraunces font-semibold mb-2.5 group-hover:text-accent transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground line-clamp-2 leading-relaxed">
                  {blog.excerpt || "Read more about this topic on our blog."}
                </p>
              </Link>
            ))}
          </div>

          {/* Mobile Navigation Arrows */}
          <div className="flex xl:hidden gap-3 mt-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll articles left"
              className="w-11 h-11 rounded-full bg-background border border-border hover:border-accent hover:text-accent transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll articles right"
              className="w-11 h-11 rounded-full bg-background border border-border hover:border-accent hover:text-accent transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
