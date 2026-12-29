"use client";

import { Link } from "vessel-react";
import { NoteCategory } from "@/types/note";
import Image from "@/components/SiteImage";
import NoteShareBar from "./NoteShareBar";

interface NoteTemplateProps {
  title: string;
  category: NoteCategory;
  datePublished: string;
  content: string;
  featuredImage: string;
  author?: string;
  readTimeMinutes?: number;
  shareUrl: string;
  shareSummary: string;
}

export default function NoteTemplate({
  title,
  category,
  datePublished,
  content,
  featuredImage,
  readTimeMinutes,
  shareUrl,
  shareSummary,
}: NoteTemplateProps) {
  return (
    <article>
      <p className="mb-6">
        <Link
          href="/notes"
          className="font-mono text-[11px] uppercase tracking-[0.04em] text-subtle no-underline hover:text-foreground"
        >
          ← Notes
        </Link>
      </p>

      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.04em] text-subtle">
        {category}
      </p>

      <h1 className="mb-4 text-[1.375rem] font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
        {title}
      </h1>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted">
        <p className="font-mono text-xs text-subtle">
          {datePublished}
          {readTimeMinutes != null && (
            <>
              <span aria-hidden className="mx-1.5">
                ·
              </span>
              {readTimeMinutes} min read
            </>
          )}
        </p>
        <NoteShareBar
          url={shareUrl}
          title={title}
          summary={shareSummary}
        />
      </div>

      {featuredImage && (
        <div className="relative mb-10 aspect-video w-full overflow-hidden bg-hover">
          <Image
            src={featuredImage}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      <div
        className="note-content prose prose-lg max-w-none
          prose-headings:text-foreground prose-headings:font-semibold prose-headings:scroll-mt-24
          prose-h2:mt-0 prose-h2:mb-4 prose-h2:text-[1.25rem] prose-h2:leading-snug
          prose-h3:mt-0 prose-h3:mb-4 prose-h3:text-[1.125rem] prose-h3:leading-snug
          prose-p:text-foreground prose-p:mt-0 prose-p:mb-0 prose-p:leading-[1.75]
          prose-p:text-[1.0625rem]
          prose-a:text-foreground prose-a:underline hover:prose-a:opacity-80
          prose-strong:text-foreground prose-strong:font-semibold
          prose-code:text-foreground prose-code:bg-hover prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[0.9em]
          prose-pre:bg-hover prose-pre:text-foreground prose-pre:my-8
          prose-blockquote:text-muted prose-blockquote:border-line prose-blockquote:my-8 prose-blockquote:pl-6
          prose-ul:text-foreground prose-ol:text-foreground prose-li:text-foreground prose-li:my-2
          prose-ul:my-6 prose-ol:my-6
          prose-figure:my-10
          prose-img:rounded-none
          [&_.note-extra-images]:mt-12 [&_.note-extra-images]:space-y-10"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </article>
  );
}
