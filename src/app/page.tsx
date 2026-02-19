'use client';

import Link from 'next/link';
import styles from './page.module.css';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';
import JsonLd from '@/components/JsonLd';
import { useState } from 'react';

type Category = 'Todos' | 'Escritorios' | 'Sillas' | 'Periféricos' | 'Accesorios';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(product => product.category === selectedCategory);

  const categories: { label: string; value: Category; icon: string }[] = [
    { label: 'Todos', value: 'Todos', icon: '🔍' },
    { label: 'Escritorios', value: 'Escritorios', icon: '🖥️' },
    { label: 'Sillas', value: 'Sillas', icon: '🪑' },
    { label: 'Periféricos', value: 'Periféricos', icon: '⌨️' },
    { label: 'Accesorios', value: 'Accesorios', icon: '💡' },
  ];

  const faqs = [
    {
      question: "¿Cuánto tiempo debo estar de pie al día?",
      answer: "No intentes estar de pie todo el día desde el principio. La regla general recomendada por expertos es comenzar con 10-15 minutos por cada hora de trabajo y aumentar gradualmente. Un objetivo saludable es una proporción de 2:1 o 3:1 (40-45 minutos sentado por cada 15-20 minutos de pie). Escucha a tu cuerpo; si sientes dolor en los pies o espalda baja, es hora de sentarse."
    },
    {
      question: "¿Vale la pena invertir en una silla cara?",
      answer: "Absolutamente. Considera el costo por uso: pasarás miles de horas en esa silla. Una silla barata de \"gaming\" o de oficina genérica a menudo carece del soporte estructural necesario, lo que lleva a fatiga prematura y posibles lesiones. Las sillas ergonómicas de gama alta (como Herman Miller o Steelcase, o alternativas de calidad media-alta) ofrecen garantías extensas y materiales duraderos que mantienen su soporte durante años."
    },
    {
      question: "¿Qué altura debe tener mi monitor?",
      answer: "El borde superior de la pantalla debe estar a nivel de tus ojos o ligeramente por debajo. Esto asegura que tus párpados estén ligeramente cerrados al mirar el centro de la pantalla, reduciendo la sequedad ocular, y mantiene tu cuello en una posición neutral, evitando la inclinación hacia adelante (text neck) que carga las cervicales."
    },
    {
      question: "¿Necesito un reposapiés?",
      answer: "Si al ajustar tu silla para que tus brazos estén en ángulo de 90 grados sobre el escritorio tus pies no tocan el suelo firmemente, sí, necesitas un reposapiés. Mantener los pies apoyados es crucial para reducir la presión en la parte posterior de los muslos y facilitar el retorno venoso, evitando hinchazón en las piernas."
    }
  ];

  return (
    <>
      <JsonLd products={products} faqs={faqs} />
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={styles.heroOrb}></div>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Guía Definitiva 2026</div>
          <h1 className={styles.heroTitle}>
            Crea tu <span className="gradient-text">Oficina en Casa</span> de Alto Rendimiento
          </h1>
          <p className={styles.heroText}>
            Especialistas en <strong>escritorios elevables</strong> y <strong>sillas ergonómicas</strong>.
            Transformamos tu espacio de trabajo para potenciar tu productividad y cuidar tu salud postural.
          </p>
          <div className={styles.heroActions}>
            <Link href="/products" className="btn-primary">
              Explorar Catálogo
            </Link>
            <Link href="/blog/guia-definitiva-setup-ergonomico" className={styles.secondaryBtn}>
              Guía de Ergonomía ✓
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.categoriesSection} container`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Explora por Categoría</h2>
          <p className={styles.sectionSubtitle}>Encuentra exactamente lo que necesitas para tu setup</p>
        </div>
        <div className={styles.categories}>
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`${styles.categoryCard} ${selectedCategory === cat.value ? styles.categoryActive : ''}`}
              onClick={() => setSelectedCategory(cat.value)}
            >
              <div className={styles.categoryIconWrapper}>{cat.icon}</div>
              <span className={styles.categoryName}>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className={`${styles.gridSection} container`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            {selectedCategory === 'Todos' ? 'Nuestra Selección 2026' : `${selectedCategory} Destacados`}
          </h2>
          <p className={styles.sectionSubtitle}>Productos premium validados por expertos para tu Home Office</p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className={styles.featuredGrid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.noResults}>
            <p>No hay productos en esta categoría por el momento.</p>
          </div>
        )}
      </section>

      {/* Nueva Sección: Por qué la Ergonomía Importa */}
      <section className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '2rem' }}>
          La Ciencia Detrás de una Oficina Saludable
        </h2>
        <div style={{ lineHeight: '1.8', fontSize: '1.1rem', color: 'var(--accents-5)' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            En la era moderna del teletrabajo, pasar largas horas sentado frente a una pantalla se ha convertido en la norma. Sin embargo, el cuerpo humano no está diseñado para el sedentarismo prolongado. Una <strong>oficina ergonómica</strong> no es un lujo, es una inversión crítica en tu salud a largo plazo y tu rendimiento profesional inmediato.
          </p>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--foreground)', marginTop: '2.5rem', marginBottom: '1rem' }}>
            El Impacto de una Mala Postura
          </h3>
          <p style={{ marginBottom: '1.5rem' }}>
            Ignorar la ergonomía puede llevar a trastornos musculoesqueléticos crónicos (TME), fatiga visual y disminución de la concentración. Estudios recientes demuestran que alternar entre estar sentado y de pie con un <strong>escritorio elevable</strong> puede reducir el dolor de espalda hasta en un 54% y mejorar los niveles de energía durante la jornada laboral. No se trata solo de comodidad; se trata de evitar lesiones que pueden afectarte por años.
          </p>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--foreground)', marginTop: '2.5rem', marginBottom: '1rem' }}>
            Beneficios de un Setup Optimizado
          </h3>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>Mejora la Circulación:</strong> El movimiento regular evita el entumecimiento y reduce el riesgo de enfermedades cardiovasculares.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Aumenta la Productividad:</strong> Un entorno cómodo elimina distracciones físicas, permitiéndote entrar en estados de flujo (flow) más fácilmente.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Claridad Mental:</strong> La variación postural estimula el flujo sanguíneo al cerebro, mejorando la función cognitiva y la creatividad.</li>
          </ul>
        </div>
      </section>

      {/* Nueva Sección: Guía de Compra */}
      <section className="container" style={{ padding: '4rem 1.5rem', backgroundColor: 'var(--accents-1)', borderRadius: 'var(--radius)', marginTop: '2rem' }}>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '2rem' }}>
          Cómo Elegir tu Equipamiento Ideal
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem' }}>Escritorios Elevables (Standing Desks)</h3>
            <p style={{ lineHeight: '1.6', color: 'var(--accents-5)', marginBottom: '1rem' }}>
              Al seleccionar un escritorio de pie, busca estabilidad en su altura máxima. Los modelos de <strong>motor dual</strong> ofrecen transiciones más suaves y soportan más peso que los de un solo motor. Considera también el rango de altura: si mides más de 1.80m, asegúrate de que el escritorio suba al menos a 125cm. La memoria programable es una característica esencial para guardar tus preferencias de sentado y de pie.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem' }}>Sillas Ergonómicas</h3>
            <p style={{ lineHeight: '1.6', color: 'var(--accents-5)', marginBottom: '1rem' }}>
              Una silla no es "talla única". Busca <strong>soporte lumbar ajustable</strong> que respete la curvatura natural de tu columna. Los reposabrazos 4D (ajustables en altura, anchura, profundidad y ángulo) son cruciales para evitar la tensión en hombros y cuello. El material del asiento importa: la malla es ideal para climas cálidos por su transpirabilidad, mientras que la espuma de alta densidad ofrece mejor soporte para largas sesiones.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem' }}>Iluminación y Monitor</h3>
            <p style={{ lineHeight: '1.6', color: 'var(--accents-5)', marginBottom: '1rem' }}>
              La ergonomía visual es a menudo olvidada. Tu monitor debe estar al nivel de los ojos o ligeramente por debajo para evitar tensión cervical. Una <strong>barra de luz para monitor</strong> (monitor light bar) puede reducir la fatiga ocular al iluminar tu espacio de trabajo sin causar reflejos en la pantalla. Complementa con luz ambiental cálida para reducir el contraste duro en habitaciones oscuras.
            </p>
          </div>
        </div>
      </section>

      {/* Nueva Sección: Preguntas Frecuentes (FAQ) */}
      <section className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '2rem' }}>
          Preguntas Frecuentes sobre Ergonomía
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {faqs.map((faq, index) => (
            <details key={index} style={{ padding: '1rem', border: '1px solid var(--accents-2)', borderRadius: 'var(--radius)', cursor: 'pointer' }}>
              <summary style={{ fontWeight: '600', fontSize: '1.1rem' }}>{faq.question}</summary>
              <p style={{ marginTop: '1rem', lineHeight: '1.6', color: 'var(--accents-5)' }}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center', backgroundColor: 'var(--accents-1)', borderRadius: 'var(--radius)', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>¿Listo para transformar tu espacio?</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--accents-5)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Descubre nuestra selección curada de los mejores productos de oficina del 2026. Prioriza tu bienestar hoy.
        </p>
        <Link href="/products" className="btn-primary" style={{ fontSize: '1.1rem', padding: '0 3rem', height: '56px' }}>
          Ver Catálogo Completo
        </Link>
      </section>
    </>
  );
}
