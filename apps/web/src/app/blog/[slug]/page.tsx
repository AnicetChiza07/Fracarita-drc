import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';
import ArticleClient from './ArticleClient';

const globalForPrisma = globalThis as unknown as {
    prisma?: PrismaClient;
};

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}

const formatDate = (date: Date | string | null) => {
    if (!date) {
        return 'Date non spécifiée';
    }

    return new Date(date).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

const getInitials = (name: string | null | undefined) => {
    if (!name) {
        return 'EF';
    }

    return name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
};

export default async function ArticlePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const article = await prisma.article.findFirst({
        where: {
            slug,
            isPublished: true,
        },
        include: {
            category: true,
            author: true,
        },
    });

    if (!article) {
        notFound();
    }

    const relatedArticles = await prisma.article.findMany({
        where: {
            categoryId: article.categoryId,
            id: {
                not: article.id,
            },
            isPublished: true,
        },
        take: 3,
        orderBy: {
            publishedAt: 'desc',
        },
        include: {
            category: true,
            author: true,
        },
    });

    const mappedArticle = {
        id: article.id,
        slug: article.slug,
        category: article.category?.name || 'Actualité',
        date: formatDate(article.publishedAt),
        readTime: '5 min de lecture',
        title: article.title,
        // Prisma renvoie le champ Json comme une valeur déjà décodée.
        content: article.content,
        coverImage: article.coverImage,
        authorName: article.author?.name || 'Équipe Fracarita',
        authorRole: 'Direction',
        authorInitials: getInitials(article.author?.name),
    };

    const mappedRelated = relatedArticles.map((related) => ({
        id: related.id,
        slug: related.slug,
        category: related.category?.name || 'Actualité',
        date: formatDate(related.publishedAt),
        title: related.title,
        excerpt: related.excerpt || 'Lire la suite...',
        authorName: related.author?.name || 'Équipe Fracarita',
        authorInitials: getInitials(related.author?.name),
        image: related.coverImage,
    }));

    return (
        <ArticleClient
            article={mappedArticle}
            relatedArticles={mappedRelated}
        />
    );
}