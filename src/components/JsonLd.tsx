import { Product } from '@/lib/data';

interface JsonLdProps {
    products: Product[];
}

export default function JsonLd({ products, faqs }: { products: Product[], faqs?: { question: string, answer: string }[] }) {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": "https://tu-oficina-ideal.com/#organization",
                "name": "Tu Oficina Ideal",
                "url": "https://tu-oficina-ideal.com",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://tu-oficina-ideal.com/logo.png"
                },
                "sameAs": [
                    "https://twitter.com/tuoficinaideal",
                    "https://www.instagram.com/tuoficinaideal"
                ]
            },
            {
                "@type": "WebSite",
                "@id": "https://tu-oficina-ideal.com/#website",
                "name": "Tu Oficina Ideal",
                "url": "https://tu-oficina-ideal.com",
                "publisher": {
                    "@id": "https://tu-oficina-ideal.com/#organization"
                },
                "mainEntity": {
                    "@type": "ItemList",
                    "itemListElement": products.map((product, index) => ({
                        "@type": "ListItem",
                        "position": index + 1,
                        "item": {
                            "@type": "Product",
                            "name": product.title,
                            "description": product.description,
                            "image": product.image,
                            "offers": {
                                "@type": "Offer",
                                "price": product.price.replace(/[^0-9.]/g, ''),
                                "priceCurrency": "EUR",
                                "availability": "https://schema.org/InStock"
                            }
                        }
                    }))
                }
            },
            ...(faqs ? [{
                "@type": "FAQPage",
                "mainEntity": faqs.map(faq => ({
                    "@type": "Question",
                    "name": faq.question,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": faq.answer
                    }
                }))
            }] : [])
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
