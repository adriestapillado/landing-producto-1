export const metadata = {
    title: 'Aviso Legal | Tu Oficina Ideal',
};

export default function DisclaimerPage() {
    return (
        <div className="container" style={{ padding: '80px 0', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 700 }}>Aviso Legal</h1>
            <div style={{ color: 'var(--accents-5)', lineHeight: '1.6' }}>
                <p className="mb-4">Última actualización: 2026</p>
                <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--foreground)' }}>Afiliados de Amazon</h2>
                <p>
                    Tu Oficina Ideal participa en el Programa de Afiliados de Amazon EU, un programa de publicidad para afiliados diseñado
                    para ofrecer a sitios web un modo de obtener comisiones por publicidad, publicitando e incluyendo enlaces a Amazon.es.
                </p>
                <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--foreground)' }}>Exactitud de la Información</h2>
                <p>
                    Los materiales en el sitio web de Tu Oficina Ideal se proporcionan "tal cual". Tu Oficina Ideal no ofrece garantías,
                    expresas o implícitas, y por la presente renuncia y niega todas las demás garantías.
                </p>
            </div>
        </div>
    );
}
