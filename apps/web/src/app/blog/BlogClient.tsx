'use client';

import { useState, useEffect, useRef } from 'react';
import {
    Star,
    Calendar,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    FileText,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/layout/PageHero';

const ARTICLES_PER_PAGE = 9;

type FeaturedArticle = {
    id: string;
    slug: string;
    category: string;
    date: string;
    title: string;
    excerpt: string;
    authorName: string;
    authorRole: string;
    authorInitials: string;
    image: string | null;
};

type GridArticle = {
    id: string;
    slug: string;
    number: string;
    category: string;
    categoryId: string;
    date: string;
    title: string;
    excerpt: string;
    authorName: string;
    authorInitials: string;
    image: string | null;
};

type Filter = {
    id: string;
    name: string;
    count: number;
};

interface BlogClientProps {
    initialFeatured: FeaturedArticle | null;
    initialGrid: GridArticle[];
    initialFilters: Filter[];
}

export default function BlogClient({
    initialFeatured,
    initialGrid,
    initialFilters,
}: BlogClientProps) {
    const [activeFilter, setActiveFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 },
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [activeFilter]);

    const filteredArticles =
        activeFilter === 'all'
            ? initialGrid
            : initialGrid.filter(
                  (article) =>
                      article.category === activeFilter ||
                      article.categoryId === activeFilter,
              );

    const totalPages = Math.ceil(
        filteredArticles.length / ARTICLES_PER_PAGE,
    );

    const displayedArticles = filteredArticles.slice(
        (currentPage - 1) * ARTICLES_PER_PAGE,
        currentPage * ARTICLES_PER_PAGE,
    );

    const goToPage = (page: number) => {
        setCurrentPage(page);
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    if (initialGrid.length === 0 && !initialFeatured) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-white">
                <div className="px-4 text-center">
                    <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-lime/30 bg-cream text-lime-dark">
                        <FileText size={32} />
                    </div>

                    <h2 className="mb-4 font-serif text-2xl font-semibold text-dark">
                        Aucune actualité pour le moment
                    </h2>

                    <p className="text-text-light">
                        Revenez très vite pour découvrir nos dernières actions
                        sur le terrain.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="bg-white">
            <PageHero
                titleBefore="Nos"
                highlight="actualités"
                titleAfter="récentes."
                description="Suivez nos dernières actions, témoignages et avancées sur le terrain. Chaque article raconte une histoire d'espoir et de transformation."
                breadcrumbCurrent="Actualités"
                bgImage="/images/blog.jpg"
            />

            {initialFeatured && (
                <section className="bg-white py-16 lg:py-24">
                    <div className="container">
                        <div className="mb-8 flex items-center gap-3">
                            <span className="h-0.5 w-6 bg-lime" />
                            <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lime-dark">
                                Article à la une
                            </span>
                        </div>

                        <Link
                            href={`/blog/${initialFeatured.slug}`}
                            className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-transparent bg-cream transition-all duration-500 hover:-translate-y-2 hover:border-lime/40 lg:grid-cols-[1.1fr_1fr]"
                        >
                            <div className="relative min-h-[360px] overflow-hidden lg:min-h-[480px]">
                                {initialFeatured.image ? (
                                    <Image
                                        src={initialFeatured.image}
                                        alt={initialFeatured.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        priority
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center bg-lime/10">
                                        <FileText
                                            size={64}
                                            className="text-lime-dark/50"
                                        />
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-cream/20 lg:to-cream" />

                                <div className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full bg-lime px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-dark">
                                    <Star size={12} />
                                    À la une
                                </div>
                            </div>

                            <div className="flex flex-col justify-center p-8 lg:p-12">
                                <div className="mb-5 flex flex-wrap items-center gap-4">
                                    <span className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-lime-dark">
                                        <span className="h-0.5 w-4 bg-lime" />
                                        {initialFeatured.category}
                                    </span>

                                    <span className="flex items-center gap-1.5 font-sans text-sm text-text-light">
                                        <Calendar size={14} />
                                        {initialFeatured.date}
                                    </span>
                                </div>

                                <h2 className="mb-4 font-serif text-2xl font-bold leading-tight text-dark transition-colors duration-300 group-hover:text-lime-dark lg:text-3xl">
                                    {initialFeatured.title}
                                </h2>

                                <p className="mb-8 line-clamp-3 font-sans text-sm leading-relaxed text-text-light">
                                    {initialFeatured.excerpt}
                                </p>

                                <div className="flex items-center justify-between border-t border-black/8 pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lime to-lime-dark font-serif text-sm font-bold text-dark">
                                            {initialFeatured.authorInitials}
                                        </div>

                                        <div>
                                            <div className="font-serif text-sm font-semibold text-dark">
                                                {initialFeatured.authorName}
                                            </div>
                                            <div className="font-sans text-xs text-text-light">
                                                {initialFeatured.authorRole}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2.5 font-sans text-sm font-semibold text-dark transition-colors duration-300 group-hover:text-lime-dark">
                                        Lire l’article
                                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dark transition-all duration-300 group-hover:translate-x-1 group-hover:bg-lime">
                                            <ArrowRight
                                                size={16}
                                                className="text-lime transition-colors duration-300 group-hover:text-dark"
                                            />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                </section>
            )}

            <section
                ref={sectionRef}
                className="relative scroll-mt-8 overflow-hidden bg-cream py-16 lg:py-24"
            >
                <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-lime/10 blur-[100px]" />

                <div className="container relative z-10">
                    <div className="mb-10 max-w-xl">
                        <h2 className="mb-6 font-serif text-3xl font-bold leading-tight text-dark lg:text-4xl">
                            Toutes les{' '}
                            <span className="italic text-lime-dark">
                                publications
                            </span>
                            .
                        </h2>

                        <div className="flex w-full flex-wrap gap-2">
                            {initialFilters.map((filter) => (
                                <button
                                    key={filter.id}
                                    type="button"
                                    onClick={() => setActiveFilter(filter.id)}
                                    aria-pressed={activeFilter === filter.id}
                                    className={`flex-shrink-0 rounded-full border px-5 py-2.5 font-sans text-sm font-medium transition-all duration-300 ${
                                        activeFilter === filter.id
                                            ? 'border-dark bg-dark text-white'
                                            : 'border-transparent bg-white text-dark hover:-translate-y-0.5 hover:border-lime/50'
                                    }`}
                                >
                                    {filter.name}{' '}
                                    <span
                                        className={`ml-1 text-xs ${
                                            activeFilter === filter.id
                                                ? 'text-lime'
                                                : 'opacity-50'
                                        }`}
                                    >
                                        ({filter.count})
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {displayedArticles.map((article, index) => (
                            <Link
                                key={article.id}
                                href={`/blog/${article.slug}`}
                                className={`group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-lime/40 ${
                                    isVisible
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-8 opacity-0'
                                }`}
                                style={{
                                    transitionDelay: `${index * 50}ms`,
                                }}
                            >
                                <div className="relative aspect-[16/10] overflow-hidden">
                                    {article.image ? (
                                        <Image
                                            src={article.image}
                                            alt={article.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center bg-cream">
                                            <FileText
                                                size={32}
                                                className="text-lime-dark/50"
                                            />
                                        </div>
                                    )}

                                    <div className="absolute left-4 top-4 z-10 rounded-full bg-lime px-3 py-1.5 font-sans text-xs font-bold tracking-wider text-dark shadow-sm">
                                        {article.number}
                                    </div>

                                    <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-sans text-[0.7rem] font-semibold text-dark transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-lime">
                                        <span className="h-1.5 w-1.5 rounded-full bg-lime group-hover:bg-dark" />
                                        {article.category}
                                    </div>
                                </div>

                                <div className="flex flex-grow flex-col p-6">
                                    <div className="mb-3 flex items-center gap-2 font-sans text-xs text-text-light">
                                        <span className="h-0.5 w-3.5 bg-lime" />
                                        {article.date}
                                    </div>

                                    <h3 className="mb-3 line-clamp-2 font-serif text-base font-semibold leading-snug text-dark transition-colors duration-300 group-hover:text-lime-dark lg:text-lg">
                                        {article.title}
                                    </h3>

                                    <p className="mb-6 line-clamp-2 flex-grow font-sans text-sm leading-relaxed text-text-light">
                                        {article.excerpt}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between border-t border-black/6 pt-4">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cream font-serif text-[0.7rem] font-bold text-dark transition-all duration-300 group-hover:bg-lime">
                                                {article.authorInitials}
                                            </div>

                                            <span className="font-serif text-xs font-semibold text-dark">
                                                {article.authorName}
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

                    {displayedArticles.length === 0 && (
                        <div className="py-12 text-center">
                            <p className="font-sans text-text-light">
                                Aucun article trouvé dans cette catégorie.
                            </p>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <nav
                            className="mt-16 flex items-center justify-center gap-2"
                            aria-label="Pagination des articles"
                        >
                            <button
                                type="button"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                aria-label="Page précédente"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/6 text-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-lime hover:bg-lime disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1,
                            ).map((page) => {
                                const isActive = page === currentPage;

                                return (
                                    <button
                                        key={page}
                                        type="button"
                                        onClick={() => goToPage(page)}
                                        aria-label={`Page ${page}`}
                                        aria-current={
                                            isActive ? 'page' : undefined
                                        }
                                        className={`flex h-11 w-11 items-center justify-center rounded-xl border font-sans text-sm font-semibold transition-all duration-300 ${
                                            isActive
                                                ? 'border-dark bg-dark text-white'
                                                : 'border-black/6 bg-white text-dark hover:-translate-y-0.5 hover:border-lime hover:bg-lime'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                );
                            })}

                            <button
                                type="button"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                aria-label="Page suivante"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/6 text-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-lime hover:bg-lime disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </nav>
                    )}
                </div>
            </section>
        </main>
    );
}