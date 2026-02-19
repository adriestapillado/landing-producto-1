import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { products } from '@/lib/data';
import { ChevronLeft, ExternalLink, Star } from 'lucide-react';
import { getAffiliateLink } from '@/lib/affiliate';
import PriceMonitor from '@/components/PriceMonitor';
import { marked } from 'marked';

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div className="container">
            <Link href="/products" className="section-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '4rem' }}>
                <ChevronLeft size={14} />
                Volver a la selección
            </Link>

            <div className={styles.wrapper}>
                <div className={styles.imageCol}>
                    <div className={styles.imageWrapper}>
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className={styles.image}
                            priority
                        />
                    </div>

                    <div className={styles.specs}>
                        {Object.entries(product.specs).map(([label, value]) => (
                            <div key={label} className={styles.specItem}>
                                <span className={styles.specLabel}>{label}</span>
                                <span className={styles.specValue}>{value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.contentCol}>
                    <span className={styles.category}>{product.category}</span>
                    <h1 className={styles.title}>{product.title}</h1>
                    <div className={styles.rating}>
                        <Star size={16} fill="var(--cta)" color="var(--cta)" />
                        <span>{product.rating}</span>
                        <span className={styles.ratingNum}>/ 5.0 (Reseña certificada)</span>
                    </div>

                    <PriceMonitor
                        history={product.priceHistory}
                        currentPrice={product.price}
                        originalPrice={product.originalPrice}
                    />
                    <div className={styles.description}>
                        {product.description.split('\n\n').map((paragraph, index) => (
                            <div key={index}>
                                <div dangerouslySetInnerHTML={{ __html: marked.parse(paragraph) as string }} />
                                {index === 1 && (
                                    <div className={styles.middleCta}>
                                        <Link href={getAffiliateLink(product.affiliateLink)} className={`${styles.button} btn-primary`}>
                                            <span>Ver disponibilidad ahora</span>
                                            <ExternalLink size={16} />
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className={styles.actions}>
                        <Link href={getAffiliateLink(product.affiliateLink)} className={`${styles.button} btn-primary`}>
                            <span>Comprar en Amazon</span>
                            <ExternalLink size={16} />
                        </Link>
                    </div>

                    <div className={styles.features}>
                        <h3>Highlights técnicos</h3>
                        <ul>
                            {product.highlights.map((highlight, index) => (
                                <li key={index}>{highlight}</li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.bottomCta}>
                        <h3>¿Listo para transformar tu espacio?</h3>
                        <p>No esperes a que el dolor de espalda dicte tu productividad. Aprovecha la tecnología ergonómica de {product.title.split(' ')[0]}.</p>
                        <Link href={getAffiliateLink(product.affiliateLink)} className={`${styles.button} btn-primary`}>
                            <span>Obtener {product.title}</span>
                            <ExternalLink size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export async function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}
