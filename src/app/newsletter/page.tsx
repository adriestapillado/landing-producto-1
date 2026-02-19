import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: 'Suscríbete al Newsletter | Tu Oficina Ideal',
    description: 'Recibe consejos sobre ergonomía, productividad y las últimas novedades en equipamiento de oficina.',
};

export default function NewsletterPage() {
    return (
        <div className="container">
            <div className={styles.wrapper}>
                <div className={styles.content}>
                    <div className={styles.badge}>Newsletter</div>
                    <h1 className={styles.title}>Optimiza tu <span className="gradient-text">Flujo de Trabajo</span></h1>
                    <p className={styles.description}>
                        Únete a más de 5,000 profesionales. Recibe guías de ergonomía, análisis de setups y ofertas exclusivas directamente en tu bandeja de entrada.
                    </p>

                    <form className={styles.form} action="#">
                        <input
                            type="email"
                            placeholder="tu@email.com"
                            className={styles.input}
                            required
                        />
                        <button type="submit" className="btn-primary">
                            Suscribirse
                        </button>
                    </form>

                    <p className={styles.disclaimer}>
                        Sin spam. Date de baja cuando quieras.
                    </p>

                    <div style={{ marginTop: '2rem' }}>
                        <Link href="/" className={styles.backLink}>← Volver al inicio</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
