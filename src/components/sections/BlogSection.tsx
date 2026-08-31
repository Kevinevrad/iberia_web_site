import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";

import { LATEST_POSTS } from "@/data/home";
import { ROUTES } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Section 8 — Les trois derniers articles du blog.
 * TODO(client): les articles doivent être rédigés et publiés (plan éditorial).
 */
function BlogSection() {
  return (
    <Section id="blog" background="muted">
      <Reveal>
        <SectionHeading
          title="Comprendre avant de partir"
          subtitle="Analyses factuelles sur les visas, la fiscalité et la vie quotidienne en Espagne."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {LATEST_POSTS.map((post, index) => (
          <Reveal key={post.title} delay={index * 0.05}>
            <Link
              to={post.href}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/25"
            >
              {post.image && (
                <img
                  src={post.image}
                  alt={post.imageAlt ?? ""}
                  loading="lazy"
                  decoding="async"
                  className="mb-5 aspect-[16/10] w-full rounded-md border border-border object-cover"
                />
              )}
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-md border border-border px-2 py-0.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>
              <h3 className="mt-4 text-lg">{post.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                Lire l'article
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <Link
          to={ROUTES.blog}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
        >
          Voir tous les articles
          <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </Reveal>
    </Section>
  );
}

export default BlogSection;