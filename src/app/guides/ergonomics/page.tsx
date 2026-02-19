import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Guía de Ergonomía | Configura tu Espacio de Trabajo Ideal",
    description: "Aprende a configurar tu silla, escritorio y monitor para evitar dolores de espalda y mejorar tu productividad con nuestra guía completa de ergonomía.",
};

export default function ErgonomicsGuidePage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Guía Completa de Ergonomía para tu Oficina en Casa</h1>
            <p className="text-xl text-gray-700 mb-12 leading-relaxed">
                Trabajar desde casa tiene muchas ventajas, pero sin la configuración adecuada, puede pasar factura a tu cuerpo.
                Sigue esta guía para optimizar tu espacio de trabajo y cuidar tu salud a largo plazo.
            </p>

            <div className="space-y-16">
                {/* Section 1: La Silla */}
                <section>
                    <h2 className="text-3xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
                        <span className="bg-blue-100 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-xl">1</span>
                        La Silla: Tu Base de Operaciones
                    </h2>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <ul className="space-y-4 text-gray-700">
                            <li className="flex gap-3">
                                <span className="font-bold text-blue-600">Altura:</span>
                                Tus pies deben descansar planos sobre el suelo. Tus muslos deben estar paralelos al suelo y tus rodillas en un ángulo de 90 grados.
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-blue-600">Soporte Lumbar:</span>
                                Asegúrate de que la curva de la silla soporte la curva natural de tu espalda baja.
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-blue-600">Reposabrazos:</span>
                                Ajústalos para que tus hombros estén relajados y tus codos cerca del cuerpo, formando un ángulo de 90-100 grados.
                            </li>
                        </ul>
                    </div>
                </section>

                {/* Section 2: El Escritorio */}
                <section>
                    <h2 className="text-3xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
                        <span className="bg-blue-100 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-xl">2</span>
                        El Escritorio: Altura y Espacio
                    </h2>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <p className="mb-4 text-gray-700">
                            Si usas un escritorio fijo, asegúrate de que tenga la altura correcta (generalmente 70-75 cm). Si es elevable (standing desk), alterna entre estar sentado y de pie.
                        </p>
                        <div className="grid md:grid-cols-2 gap-6 mt-6">
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <h3 className="font-semibold text-gray-900 mb-2">Espacio para las piernas</h3>
                                <p className="text-sm text-gray-600">Mantén el área debajo del escritorio libre de obstáculos para poder moverte y estirar las piernas.</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <h3 className="font-semibold text-gray-900 mb-2">Organización</h3>
                                <p className="text-sm text-gray-600">Mantén los objetos de uso frecuente (teclado, ratón, teléfono) al alcance de la mano para evitar estiramientos innecesarios.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 3: El Monitor */}
                <section>
                    <h2 className="text-3xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
                        <span className="bg-blue-100 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-xl">3</span>
                        El Monitor: Cuida tu Vista y Cuello
                    </h2>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <ul className="space-y-4 text-gray-700">
                            <li className="flex gap-3">
                                <span className="font-bold text-blue-600">Distancia:</span>
                                Coloca el monitor a una distancia de un brazo (aprox. 50-70 cm) de tus ojos.
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-blue-600">Altura:</span>
                                El borde superior de la pantalla debe estar a la altura de tus ojos o ligeramente por debajo.
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-blue-600">Brillo:</span>
                                Ajusta el brillo y contraste para que coincida con la iluminación de tu habitación. Evita reflejos en la pantalla.
                            </li>
                        </ul>
                    </div>
                </section>

                {/* Section 4: Postura */}
                <section>
                    <h2 className="text-3xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
                        <span className="bg-blue-100 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-xl">4</span>
                        Hábitos Saludables
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                            <h3 className="font-bold text-blue-800 mb-3 text-lg">Regla 20-20-20</h3>
                            <p className="text-blue-700">Cada 20 minutos, mira algo a 20 pies (6 metros) de distancia durante 20 segundos para descansar la vista.</p>
                        </div>
                        <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                            <h3 className="font-bold text-green-800 mb-3 text-lg">Muévete</h3>
                            <p className="text-green-700">Levántate y camina al menos una vez cada hora. El cuerpo humano está diseñado para moverse.</p>
                        </div>
                        <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                            <h3 className="font-bold text-purple-800 mb-3 text-lg">Hidratación</h3>
                            <p className="text-purple-700">Mantén agua cerca. Estar hidratado mejora la concentración y reduce la fatiga.</p>
                        </div>
                    </div>
                </section>
            </div>

            <div className="mt-16 bg-gray-900 text-white p-8 rounded-3xl text-center">
                <h2 className="text-2xl font-bold mb-4">¿Listo para mejorar tu setup?</h2>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                    Echa un vistazo a nuestra selección de productos ergonómicos recomendados para empezar a cuidar tu salud hoy mismo.
                </p>
                <Link
                    href="/products"
                    className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                    Ver Productos Recomendados
                </Link>
            </div>
        </div>
    );
}
