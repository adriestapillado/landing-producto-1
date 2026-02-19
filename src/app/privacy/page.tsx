export const metadata = {
    title: 'Política de Privacidad | Tu Oficina Ideal',
};

export default function PrivacyPage() {
    return (
        <div className="container" style={{ padding: '80px 0', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 700 }}>Política de Privacidad</h1>
            <div style={{ color: 'var(--accents-5)', lineHeight: '1.6' }}>
                <p className="mb-4">Última actualización: 2026</p>
                <p>
                    En Tu Oficina Ideal, respetamos su privacidad y estamos comprometidos con la protección de sus datos personales.
                    Esta política describe cómo recopilamos, usamos y protegemos su información.
                </p>
                <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--foreground)' }}>Recopilación de Datos</h2>
                <p>
                    Actualmente, este sitio web es una demostración técnica y no recopila datos personales de usuarios de forma persistente.
                    El formulario de newsletter es una simulación de interfaz de usuario.
                </p>
            </div>
        </div>
    );
}
