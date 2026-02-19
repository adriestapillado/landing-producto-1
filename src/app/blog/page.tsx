import styles from './page.module.css';
import ArticleCard from '@/components/ArticleCard';
import { articles } from '@/lib/data';

export default function BlogPage() {
    const featuredArticle = articles.find(a => a.featured);
    const regularArticles = articles.filter(a => !a.featured);

    return (
        <div className="container">
            <header className={styles.header}>
                <span className="section-label">Journal & Insights</span>
                <h1 className={styles.title}>Ciencia de la Productividad</h1>
                <p className={styles.subtitle}>
                    Explora las últimas investigaciones sobre ergonomía, salud y diseño de espacios.
                </p>
            </header>

            {featuredArticle && (
                <section className={styles.featuredSection}>
                    <ArticleCard article={featuredArticle} />
                </section>
            )}

            <div className={styles.grid}>
                {regularArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                ))}
            </div>
        </div>
    );
}
