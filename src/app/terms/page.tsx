export const metadata = {
    title: 'Términos de Servicio | Tu Oficina Ideal',
};

export default function TermsPage() {
    return (
        <div className="container" style={{ padding: '80px 0', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 700 }}>Términos de Servicio</h1>
            <div style={{ color: 'var(--accents-5)', lineHeight: '1.6' }}>
                <p className="mb-4">Última actualización: 2026</p>
                <p>
                    Bienvenido a Tu Oficina Ideal. Al acceder a nuestro sitio web, acepta cumplir con estos términos de servicio,
                    todas las leyes y regulaciones aplicables, y acepta que es responsable del cumplimiento de las leyes locales aplicables.
                </p>
                <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--foreground)' }}>Uso de Licencia</h2>
                <p>
                    Se concede permiso para descargar temporalmente una copia de los materiales (información o software) en el sitio web de Tu Oficina Ideal
                    solo para visualización transitoria personal y no comercial.
                </p>
            </div>
        </div>
    );
}
