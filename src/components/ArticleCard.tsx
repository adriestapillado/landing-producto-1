import Link from 'next/link';
import Image from 'next/image';
import styles from './ArticleCard.module.css';
import { Article } from '@/lib/data';
import { Clock } from 'lucide-react';

interface ArticleCardProps {
    article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
    return (
        <article className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className={styles.image}
                />
            </div>
            <div className={styles.content}>
                <div className={styles.meta}>
                    <span className={styles.tag}>{article.tags[0]}</span>
                    <div className={styles.readingTime}>
                        <Clock size={12} />
                        <span>{article.readingTime}</span>
                    </div>
                </div>
                <h2 className={styles.title}>{article.title}</h2>
                <p className={styles.excerpt}>{article.excerpt}</p>
                <Link href={`/blog/${article.slug}`} className={styles.link}>
                    Explorar Guía
                </Link>
            </div>
        </article>
    );
}
