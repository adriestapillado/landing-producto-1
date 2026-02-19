'use client';

import styles from './CategoryFilter.module.css';

export type Category = 'Todo' | 'Escritorios' | 'Sillas' | 'Accesorios';

interface CategoryFilterProps {
    activeCategory: Category;
    onCategoryChange: (category: Category) => void;
}

const categories: Category[] = ['Todo', 'Escritorios', 'Sillas', 'Accesorios'];

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
    return (
        <div className={styles.filterContainer}>
            {categories.map((category) => (
                <button
                    key={category}
                    className={`${styles.filterButton} ${activeCategory === category ? styles.active : ''}`}
                    onClick={() => onCategoryChange(category)}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}
