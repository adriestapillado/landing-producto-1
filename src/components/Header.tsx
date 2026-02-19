import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <Link href="/" className={styles.logo}>
                    Tu Oficina<span>Ideal</span>
                </Link>
                <ul className={styles.links}>
                    <li>
                        <Link href="/blog" className={styles.link}>
                            Blog
                        </Link>
                    </li>
                    <li>
                        <Link href="/products" className={styles.link}>
                            Productos
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" className={styles.link}>
                            Sobre Nosotros
                        </Link>
                    </li>
                </ul>
                <Link href="/newsletter" className={styles.cta}>
                    Suscríbete
                </Link>
            </nav>
        </header>
    );
}
