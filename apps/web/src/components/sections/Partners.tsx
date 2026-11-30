'use client';

import Image from 'next/image';
import { Handshake } from 'lucide-react';

type DbPartner = {
    id: string;
    logoUrl: string | null;
    order: number;
    width?: number;
    height?: number;
};

interface PartnersProps {
    initialPartners?: DbPartner[];
}

export default function Partners({ initialPartners = [] }: PartnersProps) {
    
    if (!initialPartners || initialPartners.length === 0) {
        return (
            <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
                <div className="container relative z-10 text-center px-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cream border border-lime/30 text-lime-dark mb-6 mx-auto">
                        <Handshake size={32} />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-dark mb-4">
                        Nos Partenaires
                    </h2>
                    <p className="text-text-light max-w-md mx-auto">
                        La liste de nos partenaires sera bientôt disponible. Revenez très vite !
                    </p>
                </div>
            </section>
        );
    }

    const partners = initialPartners.map((p) => ({
        id: p.id,
        name: 'Partenaire',
        logo: p.logoUrl || '/logos/placeholder.png',
        width: p.width || 160, 
        height: p.height || 58,  
    }));

    const duplicatedPartners = [...partners, ...partners];

    return (
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-lime/30" />

            <div className="container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-16 items-end mb-12 lg:mb-16">
                    <div>
                        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cream border border-lime/30 text-text text-sm font-medium mb-5">
                            <div className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse"></div>
                            Ils nous font confiance
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-dark leading-tight">
                            Nos <span className="text-lime-dark italic">partenaires</span>.
                        </h2>
                    </div>

                    <div className="lg:text-right">
                        <p className="text-base sm:text-lg text-text-light leading-relaxed max-w-lg lg:ml-auto">
                            {`Ensemble avec des organisations locales et internationales, nous amplifions notre impact pour transformer durablement les conditions de vie des communautés congolaises à travers la RDC.`}
                        </p>
                    </div>
                </div>

                <div className="relative overflow-hidden py-5">
                    <div className="absolute left-0 top-0 bottom-0 w-24 lg:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-24 lg:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                    <div className="flex gap-12 lg:gap-15 w-max animate-marquee hover:[animation-play-state:paused]">
                        {duplicatedPartners.map((partner, index) => (
                            <div
                                key={`${partner.id}-${index}`}
                                className="flex-shrink-0 flex items-center justify-center px-4"
                                style={{ width: `${partner.width}px`, height: `${partner.height}px` }}
                            >
                                <Image
                                    src={partner.logo}
                                    alt={`Logo Partenaire`}
                                    width={partner.width}
                                    height={partner.height}
                                    // ✅ Images en couleur naturelle par défaut, effet de mise en valeur au survol
                                    className="object-contain transition-all duration-300 hover:scale-110 hover:opacity-80 cursor-pointer"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}