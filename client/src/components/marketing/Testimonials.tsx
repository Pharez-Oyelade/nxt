import { Star } from "lucide-react";

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
}

interface TestimonialsProps {
  items?: TestimonialItem[];
}

export default function Testimonials({ items = [] }: TestimonialsProps) {
  // Stay hidden until verified client testimonials are supplied
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="w-full py-24 md:py-32 px-6 flex justify-center bg-background relative overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto w-full">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-fraunces font-semibold tracking-[-0.03em] mb-5">
            Don&apos;t just take our word for it.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            We let our work and our partners speak for us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((testimonial, i) => (
            <div
              key={`${testimonial.name}-${i}`}
              className="bg-sidebar p-8 md:p-10 rounded-2xl border border-border flex flex-col justify-between group hover:border-accent/50 transition-colors duration-500"
            >
              <div>
                <div className="flex gap-1 mb-8 text-accent">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star key={starIdx} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-lg leading-relaxed mb-8 text-foreground/90 font-medium">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </div>
              <div className="border-t border-border pt-6 mt-auto">
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
