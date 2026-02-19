import styles from './AboutUs.module.css';
import { Shield, Zap, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className={styles.aboutContainer}>
            <div className="grid-bg"></div>
            <div className={styles.backgroundGlow}></div>
            <div className={styles.backgroundGlowAlt}></div>

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <div className={styles.badge}>Nuestra Historia</div>
                        <h1 className={styles.title}>
                            Diseñando el Futuro del <span className="text-gradient">Bienestar Laboral</span>
                        </h1>
                        <p className={styles.subtitle}>
                            En Tu Oficina Ideal, no solo vendemos muebles. Creamos ecosistemas donde la productividad y la salud convergen para potenciar el talento humano en la era digital.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className={styles.statsSection}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>5+</span>
                            <span className={styles.statLabel}>Años de Innovación</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>10k+</span>
                            <span className={styles.statLabel}>Clientes Felices</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>24/7</span>
                            <span className={styles.statLabel}>Soporte Experto</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>100%</span>
                            <span className={styles.statLabel}>Ergonomía Certificada</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Nuestros Valores Core</h2>
                        <p className={styles.cardText}>Los pilares que guían cada una de nuestras recomendaciones y diseños.</p>
                    </div>

                    <div className={styles.valuesGrid}>
                        <div className={styles.valueCard}>
                            <div className={styles.iconWrapper}>
                                <Shield size={24} />
                            </div>
                            <h3 className={styles.cardTitle}>Salud Postural</h3>
                            <p className={styles.cardText}>
                                Cada centímetro de ajuste cuenta. Priorizamos la ergonomía para eliminar el dolor y prevenir lesiones a largo plazo.
                            </p>
                        </div>

                        <div className={styles.valueCard}>
                            <div className={styles.iconWrapper}>
                                <Zap size={24} />
                            </div>
                            <h3 className={styles.cardTitle}>Productividad</h3>
                            <p className={styles.cardText}>
                                Un espacio optimizado reduce las distracciones y fatiga, permitiéndote entrar en estado de &quot;flow&quot; más rápido.
                            </p>
                        </div>

                        <div className={styles.valueCard}>
                            <div className={styles.iconWrapper}>
                                <Sparkles size={24} />
                            </div>
                            <h3 className={styles.cardTitle}>Diseño de Vanguardia</h3>
                            <p className={styles.cardText}>
                                Creemos que la estética importa. Un entorno visualmente estimulante inspira creatividad y excelencia.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline / Our Story */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Nuestra Trayectoria</h2>
                    </div>
                    <div className={styles.timelineGrid}>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2021</div>
                            <div className={styles.timelineContent}>
                                <h3 className={styles.timelineTitle}>El Comienzo</h3>
                                <p className={styles.timelineText}>Nacemos con una misión simple: democratizar el acceso a mobiliario ergonómico de alta gama durante el auge del trabajo remoto.</p>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2023</div>
                            <div className={styles.timelineContent}>
                                <h3 className={styles.timelineTitle}>Expasión Tecnológica</h3>
                                <p className={styles.timelineText}>Incorporamos tecnología en la selección de productos y lanzamos nuestras guías expertas de ergonomía.</p>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2025</div>
                            <div className={styles.timelineContent}>
                                <h3 className={styles.timelineTitle}>Líderes del Mercado</h3>
                                <p className={styles.timelineText}>Nos consolidamos como la referencia en mobiliario ergonómico curado, ayudando a miles de profesionales.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className={`${styles.section} vision-wrapper`}>
                <div className="container">
                    <div className={styles.visionContent}>
                        <p className={styles.visionText}>
                            &quot;Nuestra meta es que para el 2030, el dolor de espalda sea una anécdota del pasado gracias a la integración inteligente de mobiliario ergonómico.&quot;
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.ctaWrapper}>
                        <h2 className={styles.sectionTitle}>Únete a la Revolución del Bienestar</h2>
                        <p className={styles.cardText}>
                            Estamos transformando la forma en que el mundo trabaja. Tu espalda te lo agradecerá.
                        </p>
                        <Link href="/products" className="btn-primary" style={{ height: '56px', padding: '0 3rem' }}>
                            <span>Explorar Catálogo</span>
                            <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
