import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <h3>Tu Oficina<span className="gradient-text">Ideal</span></h3>
                        <p>Mejora tu productividad con el equipamiento adecuado.</p>
                    </div>
                    <div className={styles.column}>
                        <h4>Explorar</h4>
                        <ul>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><Link href="/products">Productos</Link></li>
                            <li><Link href="/about">Sobre Nosotros</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h4>Legal</h4>
                        <ul>
                            <li><Link href="/privacy">Privacidad</Link></li>
                            <li><Link href="/terms">Términos</Link></li>
                            <li><Link href="/disclaimer">Aviso Legal</Link></li>
                        </ul>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} Tu Oficina Ideal. Todos los derechos reservados.</p>
                    <p className={styles.disclaimer}>
                        Tu Oficina Ideal participa en el Programa de Afiliados de Amazon EU, un programa de publicidad para afiliados diseñado para ofrecer a sitios web un modo de obtener comisiones por publicidad, publicitando e incluyendo enlaces a Amazon.es.
                    </p>
                </div>
            </div>
        </footer>
    );
}
