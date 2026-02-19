import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { articles, products } from '@/lib/data';
import { ChevronLeft, Clock } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { marked } from 'marked';

interface BlogPostPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const article = articles.find((p) => p.slug === slug);

    if (!article) {
        notFound();
    }

    const contentHtml = await marked.parse(article.content);

    // Simple logic for related products
    const relatedProducts = products.slice(0, 2);

    return (
        <div className="container">
            <Link href="/blog" className="section-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '4rem' }}>
                <ChevronLeft size={14} />
                Volver al journal
            </Link>

            <article>
                <header className={styles.header}>
                    <div className={styles.meta}>
                        <span className={styles.tag}>{article.tags[0]}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <Clock size={14} />
                            <span>{article.readingTime} de lectura</span>
                        </div>
                    </div>
                    <h1 className={styles.title}>{article.title}</h1>
                    <div className={styles.author}>
                        Por <span>{article.author}</span> — {article.date}
                    </div>
                </header>

                <div className={styles.imageWrapper}>
                    <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className={styles.image}
                        priority
                    />
                </div>

                <div className={styles.content}>
                    <div
                        className={styles.body}
                        dangerouslySetInnerHTML={{ __html: contentHtml }}
                    />

                    <section style={{ marginTop: '8rem' }}>
                        <span className="section-label">Equipamiento Relacionado</span>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', fontFamily: 'var(--font-serif)' }}>Optimiza tu espacio</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                            {relatedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                </div>
            </article>
        </div>
    );
}

export async function generateStaticParams() {
    return articles.map((post) => ({
        slug: post.slug,
    }));
}
