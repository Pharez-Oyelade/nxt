import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { notFound } from "next/navigation";

async function getBlog(slug: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/blogs/${slug}`,
      {
        next: { revalidate: 60 },
      },
    );

    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error("Failed to fetch blog");
    }

    const data = await res.json();
    return data.blogPost;
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    return {
      title: "Post Not Found | NXT Studio",
    };
  }

  return {
    title: `${blog.title} | NXT Studio`,
    description: blog.excerpt || `Read ${blog.title} on NXT Studio`,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: blog.coverImage?.url ? [blog.coverImage.url] : [],
    },
  };
}

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pt-32 md:pt-40 pb-24 relative">
      <article className="container mx-auto px-6">
        {/* Centered Header Column */}
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blogs"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Insights</span>
          </Link>

          <header className="mb-10 md:mb-14">
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              {blog.tags?.map((tag: string, index: number) => (
                <span
                  key={index}
                  className="px-3.5 py-1 rounded-full text-xs font-medium bg-muted border border-border text-foreground"
                >
                  {tag}
                </span>
              ))}
              {blog.publishedAt && (
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {format(new Date(blog.publishedAt), "MMMM d, yyyy")}
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-fraunces font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="mt-5 text-lg sm:text-xl text-muted-foreground leading-relaxed">
                {blog.excerpt}
              </p>
            )}
          </header>
        </div>

        {/* Wide Editorial Cover Image */}
        {blog.coverImage?.url && (
          <div className="max-w-5xl mx-auto w-full aspect-[16/10] md:aspect-[21/9] relative rounded-3xl overflow-hidden mb-14 md:mb-20 border border-border/70 bg-muted shadow-[0_24px_60px_-20px_rgba(11,11,12,0.16)] dark:shadow-[0_32px_70px_-16px_rgba(0,0,0,0.7)]">
            <Image
              src={blog.coverImage.url}
              alt={blog.title}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              quality={85}
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Comfortable Reading-Measure Body Content (max-w-3xl) */}
        <div
          className="
            w-full max-w-3xl mx-auto
            [&>p]:text-base sm:[&>p]:text-lg [&>p]:leading-[1.8] [&>p]:mb-7 [&>p]:text-muted-foreground
            [&>h2]:text-2xl sm:[&>h2]:text-3xl [&>h2]:font-fraunces [&>h2]:font-semibold [&>h2]:tracking-[-0.02em] [&>h2]:mt-14 [&>h2]:mb-5 [&>h2]:text-foreground
            [&>h3]:text-xl sm:[&>h3]:text-2xl [&>h3]:font-semibold [&>h3]:mt-10 [&>h3]:mb-4 [&>h3]:text-foreground
            [&>h4]:text-lg sm:[&>h4]:text-xl [&>h4]:font-semibold [&>h4]:mt-8 [&>h4]:mb-3 [&>h4]:text-foreground
            [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-7 [&>ul>li]:text-base sm:[&>ul>li]:text-lg [&>ul>li]:text-muted-foreground [&>ul>li]:mb-2.5 [&>ul>li]:leading-relaxed
            [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-7 [&>ol>li]:text-base sm:[&>ol>li]:text-lg [&>ol>li]:text-muted-foreground [&>ol>li]:mb-2.5 [&>ol>li]:leading-relaxed
            [&>blockquote]:border-l-2 [&>blockquote]:border-accent [&>blockquote]:bg-muted/60 [&>blockquote]:py-5 [&>blockquote]:px-6 sm:[&>blockquote]:px-8 [&>blockquote]:rounded-r-2xl [&>blockquote]:my-10 [&>blockquote]:text-xl sm:[&>blockquote]:text-2xl [&>blockquote]:font-fraunces [&>blockquote]:text-foreground
            [&>a]:text-accent [&>a]:underline-offset-4 [&>a]:hover:underline [&>a]:transition-colors
            [&>img]:w-full [&>img]:rounded-2xl [&>img]:my-10 [&>img]:border [&>img]:border-border/70
            [&>pre]:bg-[#101412] [&>pre]:text-[#f3efe7] [&>pre]:p-6 [&>pre]:rounded-2xl [&>pre]:overflow-x-auto [&>pre]:my-8 [&>pre]:border [&>pre]:border-border/70
            [&>code]:text-accent [&>code]:bg-accent/10 [&>code]:px-1.5 [&>code]:py-0.5 [&>code]:rounded-md [&>code]:text-sm
          "
          dangerouslySetInnerHTML={{
            __html: blog.body.replace(/&nbsp;/g, " "),
          }}
        />

        {/* End-of-Article Studio CTA */}
        <div className="max-w-3xl mx-auto mt-20 pt-10 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-fraunces text-2xl font-semibold text-foreground">
              Have a project in mind?
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Let&apos;s turn your strategy into a finished product.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent/90 px-6 py-3 text-sm font-medium text-accent-foreground transition-all active:scale-[0.98] shrink-0"
          >
            <span>Start a conversation</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </div>
  );
}
