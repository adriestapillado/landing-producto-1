'use client';

import { useState } from 'react';
import styles from './page.module.css';
import ProductCard from '@/components/ProductCard';
import CategoryFilter, { Category } from '@/components/CategoryFilter';
import { products } from '@/lib/data';

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState<Category>('Todo');

    const filteredProducts = activeCategory === 'Todo'
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="container">
            <header className={styles.header}>
                <span className="section-label">Selección 2026</span>
                <h1 className={styles.title}>Mobiliario de Alto Rendimiento</h1>
                <p className={styles.subtitle}>
                    Curaduría técnica para optimizar tu salud postural y enfoque cognitivo.
                </p>
            </header>

            <CategoryFilter
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            <div className={styles.grid}>
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
