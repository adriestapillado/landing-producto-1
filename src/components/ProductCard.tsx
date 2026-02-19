import Link from 'next/link';
import Image from 'next/image';
import styles from './ProductCard.module.css';
import { Product } from '@/lib/data';
import { ExternalLink, Star } from 'lucide-react';
import { getAffiliateLink } from '@/lib/affiliate';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const mainReview = product.reviews?.[0];

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className={styles.image}
                />
                <div className={styles.overlay}>
                    <Link href={`/products/${product.id}`} className={styles.viewDetail}>
                        Ver Detalles
                    </Link>
                </div>
            </div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <span className={styles.category}>{product.category}</span>
                    <div className={styles.rating}>
                        <Star size={12} fill="var(--cta)" color="var(--cta)" />
                        <span>{product.rating}</span>
                    </div>
                </div>
                <h3 className={styles.title}>{product.title}</h3>
                <p className={styles.description}>{product.description}</p>

                {mainReview && (
                    <div className={styles.reviewsSection}>
                        <span className={styles.reviewTitle}>Reseña destacada</span>
                        <div className={styles.review}>
                            <div className={styles.reviewHeader}>
                                <span className={styles.reviewAuthor}>{mainReview.author}</span>
                                <div className={styles.reviewRating}>
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={10}
                                            fill={i < mainReview.rating ? "var(--cta)" : "none"}
                                            color="var(--cta)"
                                        />
                                    ))}
                                </div>
                            </div>
                            <p className={styles.reviewComment}>&quot;{mainReview.comment}&quot;</p>
                        </div>
                    </div>
                )}

                <div className={styles.footer}>
                    <div className={styles.priceContainer}>
                        <span className={styles.priceLabel}>Precio sugerido</span>
                        <span className={styles.price}>{product.price}</span>
                    </div>
                    <Link href={getAffiliateLink(product.affiliateLink)} className="btn-primary" target="_blank">
                        <span>Comprar</span>
                        <ExternalLink size={14} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
