'use client';

import { useEffect, useMemo, useState } from 'react';
import {
    ArrowRight,
    Calendar,
    ChevronRight,
    Clock,
    FileText,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExtension from '@tiptap/extension-image';

type TiptapNode = {
    type?: string;
    text?: string;
    content?: TiptapNode[];
    attrs?: Record<string, unknown>;
    [key: string]: unknown;
};

type ArticleData = {
    id: string;
    slug: string;
    category: string;
    date: string;
    readTime: string;
    title: string;
    content: unknown;
    coverImage: string | null;
    authorName: string;
    authorRole: string;
    authorInitials: string;
};

type RelatedArticle = {
    id: string;
    slug: string;
    category: string;
    date: string;
    title: string;
    excerpt: string;
    authorName: string;
    authorInitials: string;
    image: string | null;
};

interface ArticleClientProps {
    article: ArticleData;
    relatedArticles: RelatedArticle[];
}

const socialIcons = {
    facebook: (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    ),
    x: (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    ),
    linkedin: (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    ),
    link: (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
    ),
};

function getTiptapDocument(value: unknown): TiptapNode | null {
    let content = value;

    if (typeof content === 'string') {
        try {
            content = JSON.parse(content);
        } catch {
            return null;
        }
    }

    if (
        !content ||
        typeof content !== 'object' ||
        !('type' in content) ||
        content.type !== 'doc'
    ) {
        return null;
    }

    return content as TiptapNode;
}

export default function ArticleClient({
    article,
    relatedArticles,
}: ArticleClientProps) {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [copied, setCopied] = useState(false);

    const parsedContent = useMemo(
        () => getTiptapDocument(article.content),
        [article.content],
    );

    const editor = useEditor({
        extensions: [
            StarterKit,
            ImageExtension.configure({
                inline: false,
                allowBase64: true,
            }),
        ],
        content: parsedContent ?? {
            type: 'doc',
            content: [
                {
                    type: 'paragraph',
                },
            ],
        },
        editable: false,
        immediatelyRender: false,
    });

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const scrollableHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            const progress =
                scrollableHeight > 0 ? totalScroll / scrollableHeight : 0;

            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const copyArticleLink = async () => {
        const articleUrl = window.location.href;

        try {
            await navigator.clipboard.writeText(articleUrl);
        } catch {
            // Solution de secours si l'accès au presse-papiers est bloqué.
            const textarea = document.createElement('textarea');
            textarea.value = articleUrl;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';

            document.body.appendChild(textarea);
            textarea.select();

            const copySucceeded = document.execCommand('copy');
            document.body.removeChild(textarea);

            if (!copySucceeded) {
                return;
            }
        }

        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
    };

    const shareArticle = (platform: 'facebook' | 'x' | 'linkedin') => {
        const articleUrl = encodeURIComponent(window.location.href);
        const articleTitle = encodeURIComponent(article.title);

        const shareUrls = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${articleUrl}`,
            x: `https://twitter.com/intent/tweet?url=${articleUrl}&text=${articleTitle}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${articleUrl}`,
        };

        window.open(
            shareUrls[platform],
            '_blank',
            'noopener,noreferrer',
        );
    };

    return (
        <main className="bg-white">
            <div
                className="fixed left-0 top-0 z-[999] h-1 bg-gradient-to-r from-lime to-lime-dark shadow-[0_0_10px_rgba(200,224,71,0.5)] transition-all duration-100 ease-out"
                style={{ width: `${scrollProgress * 100}%` }}
            />

            <section className="relative flex min-h-[65vh] items-end overflow-hidden pb-16 lg:min-h-[75vh] lg:pb-24">
                <div className="absolute inset-0 z-10">
                    {article.coverImage ? (
                        <Image
                            src={article.coverImage}
                            alt={article.title}
                            fill
                            className="object-cover"
                            priority
                            sizes="100vw"
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-dark">
                            <FileText size={64} className="text-lime/50" />
                        </div>
                    )}

                    <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/40 via-black/60 to-black/95" />
                    <div className="absolute inset-0 z-30 bg-[radial-gradient(circle_at_70%_30%,rgba(200,224,71,0.15)_0%,transparent_50%)]" />
                </div>

                <div className="container relative z-40">
                    <div className="max-w-4xl text-white">
                        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/8 px-5 py-2 text-sm text-white/80 backdrop-blur-xl">
                            <Link
                                href="/"
                                className="transition-colors hover:text-lime"
                            >
                                Accueil
                            </Link>

                            <ChevronRight size={14} className="opacity-50" />

                            <Link
                                href="/blog"
                                className="transition-colors hover:text-lime"
                            >
                                Actualités
                            </Link>

                            <ChevronRight size={14} className="opacity-50" />

                            <span className="line-clamp-1 font-semibold text-lime">
                                {article.category}
                            </span>
                        </div>

                        <div className="mb-6 flex flex-wrap items-center gap-4">
                            <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-dark">
                                <span className="h-1.5 w-1.5 rounded-full bg-dark" />
                                {article.category}
                            </span>

                            <span className="flex items-center gap-2 font-sans text-sm text-white/70">
                                <Calendar size={16} className="text-lime" />
                                {article.date}
                            </span>

                            <span className="flex items-center gap-2 font-sans text-sm text-white/70">
                                <Clock size={16} className="text-lime" />
                                {article.readTime}
                            </span>
                        </div>

                        <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            {article.title}
                        </h1>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 lg:py-24">
                <div className="container">
                    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
                        <article
                            className="
                                max-w-3xl font-sans text-base leading-relaxed text-text
                                prose prose-lg prose-dark max-w-none
                                prose-headings:mb-6 prose-headings:mt-12 prose-headings:font-serif prose-headings:font-bold prose-headings:text-dark
                                prose-p:mb-6
                                prose-strong:font-semibold prose-strong:text-dark
                                prose-blockquote:relative prose-blockquote:my-10 prose-blockquote:rounded-r-2xl prose-blockquote:border-l-4 prose-blockquote:border-lime prose-blockquote:bg-lime/5 prose-blockquote:p-8 prose-blockquote:font-serif prose-blockquote:text-xl prose-blockquote:italic prose-blockquote:text-dark
                                prose-ul:mb-8 prose-ul:list-none prose-ul:space-y-3
                                prose-li:flex prose-li:items-start prose-li:gap-3
                                lg:text-lg lg:prose-blockquote:p-10 lg:prose-blockquote:text-2xl
                            "
                        >
                            {editor ? (
                                <EditorContent editor={editor} />
                            ) : (
                                <div className="rounded-2xl border border-lime/20 bg-cream/50 p-8 text-center">
                                    <FileText
                                        size={48}
                                        className="mx-auto mb-4 text-lime-dark/30"
                                    />
                                    <p className="text-text-light italic">
                                        Chargement du contenu…
                                    </p>
                                </div>
                            )}

                            {!parsedContent && editor && (
                                <div className="mt-6 rounded-2xl border border-lime/20 bg-cream/50 p-8 text-center">
                                    <FileText
                                        size={40}
                                        className="mx-auto mb-4 text-lime-dark/30"
                                    />
                                    <p className="text-text-light italic">
                                        Le contenu enregistré n’est pas un document Tiptap valide.
                                    </p>
                                </div>
                            )}
                        </article>

                        <aside className="sticky top-24 hidden flex-col gap-10 lg:flex">
                            <div>
                                <h4 className="mb-4 flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lime-dark">
                                    <span className="h-0.5 w-4 bg-lime" />
                                    Partager
                                </h4>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        aria-label="Partager sur Facebook"
                                        onClick={() => shareArticle('facebook')}
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-dark transition-all duration-300 hover:-translate-y-1 hover:bg-lime"
                                    >
                                        {socialIcons.facebook}
                                    </button>

                                    <button
                                        type="button"
                                        aria-label="Partager sur X"
                                        onClick={() => shareArticle('x')}
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-dark transition-all duration-300 hover:-translate-y-1 hover:bg-lime"
                                    >
                                        {socialIcons.x}
                                    </button>

                                    <button
                                        type="button"
                                        aria-label="Partager sur LinkedIn"
                                        onClick={() => shareArticle('linkedin')}
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-dark transition-all duration-300 hover:-translate-y-1 hover:bg-lime"
                                    >
                                        {socialIcons.linkedin}
                                    </button>

                                    <button
                                        type="button"
                                        aria-label={
                                            copied
                                                ? 'Lien copié'
                                                : 'Copier le lien de l’article'
                                        }
                                        onClick={copyArticleLink}
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-dark transition-all duration-300 hover:-translate-y-1 hover:bg-lime"
                                    >
                                        {socialIcons.link}
                                    </button>
                                </div>

                                <p
                                    className="mt-2 min-h-5 text-xs text-text-light"
                                    aria-live="polite"
                                >
                                    {copied ? 'Lien copié !' : ''}
                                </p>
                            </div>

                            <div>
                                <h4 className="mb-4 flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lime-dark">
                                    <span className="h-0.5 w-4 bg-lime" />
                                    Auteur
                                </h4>

                                <div className="flex items-center gap-3 rounded-xl bg-cream p-4">
                                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lime to-lime-dark font-serif text-sm font-bold text-dark">
                                        {article.authorInitials}
                                    </div>

                                    <div>
                                        <div className="font-serif text-sm font-semibold text-dark">
                                            {article.authorName}
                                        </div>
                                        <div className="font-sans text-xs text-text-light">
                                            {article.authorRole}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {relatedArticles.length > 0 && (
                <section className="relative overflow-hidden bg-cream py-16 lg:py-24">
                    <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-lime/10 blur-[100px]" />

                    <div className="container relative z-10">
                        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                            <div>
                                <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-lime/30 bg-white px-4 py-2 text-sm font-medium text-text">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
                                    À lire aussi
                                </div>

                                <h2 className="font-serif text-3xl font-bold leading-tight text-dark lg:text-4xl">
                                    Articles{' '}
                                    <span className="italic text-lime-dark">
                                        similaires
                                    </span>
                                    .
                                </h2>
                            </div>

                            <Link
                                href="/blog"
                                className="group inline-flex items-center gap-3 font-sans text-sm font-semibold text-dark transition-all duration-300 hover:text-lime-dark"
                            >
                                Tous les articles
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dark transition-all duration-300 group-hover:translate-x-1 group-hover:bg-lime">
                                    <ArrowRight
                                        size={16}
                                        className="text-lime transition-colors duration-300 group-hover:text-dark"
                                    />
                                </span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {relatedArticles.map((related) => (
                                <Link
                                    key={related.id}
                                    href={`/blog/${related.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-lime/40"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden">
                                        {related.image ? (
                                            <Image
                                                src={related.image}
                                                alt={related.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center bg-cream">
                                                <FileText
                                                    size={32}
                                                    className="text-lime-dark/50"
                                                />
                                            </div>
                                        )}

                                        <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-sans text-[0.7rem] font-semibold text-dark transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-lime">
                                            <span className="h-1.5 w-1.5 rounded-full bg-lime group-hover:bg-dark" />
                                            {related.category}
                                        </div>
                                    </div>

                                    <div className="flex flex-grow flex-col p-6">
                                        <div className="mb-3 flex items-center gap-2 font-sans text-xs text-text-light">
                                            <span className="h-0.5 w-3.5 bg-lime" />
                                            {related.date}
                                        </div>

                                        <h3 className="mb-3 line-clamp-2 font-serif text-base font-semibold leading-snug text-dark transition-colors duration-300 group-hover:text-lime-dark lg:text-lg">
                                            {related.title}
                                        </h3>

                                        <p className="mb-6 line-clamp-2 flex-grow font-sans text-sm leading-relaxed text-text-light">
                                            {related.excerpt}
                                        </p>

                                        <div className="mt-auto flex items-center justify-between border-t border-black/6 pt-4">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cream font-serif text-[0.7rem] font-bold text-dark transition-all duration-300 group-hover:bg-lime">
                                                    {related.authorInitials}
                                                </div>

                                                <span className="font-serif text-xs font-semibold text-dark">
                                                    {related.authorName}
                                                </span>
                                            </div>

                                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream transition-all duration-300 group-hover:translate-x-1 group-hover:bg-lime">
                                                <ArrowRight
                                                    size={14}
                                                    className="text-dark"
                                                />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}