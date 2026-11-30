'use client';

import { useState, useEffect, useRef } from 'react';
import { MapPin, Users } from 'lucide-react';

const regionsData = [
    { 
        city: 'Kinshasa', 
        province: 'Kinshasa', 
        effectif: 33,
        description: 'Siège principal et coordination nationale'
    },
    { 
        city: 'Goma', 
        province: 'Nord-Kivu', 
        effectif: 25,
        description: 'Interventions en contexte de crise humanitaire'
    },
    { 
        city: 'Bukavu', 
        province: 'Sud-Kivu', 
        effectif: 30,
        description: 'Santé mentale et protection des survivants VBG'
    },
    { 
        city: 'Uvira', 
        province: 'Sud-Kivu', 
        effectif: 30,
        description: 'Accompagnement communautaire et relèvement économique'
    },
    { 
        city: 'Lubumbashi', 
        province: 'Haut-Katanga', 
        effectif: 30,
        description: 'Inclusion des personnes handicapées et réinsertion'
    },
    { 
        city: 'Kisangani', 
        province: 'Province Orientale', 
        effectif: 25,
        description: 'Soutien psychosocial et assistance humanitaire'
    },
    { 
        city: 'Bandundu', 
        province: 'Bandundu', 
        effectif: 18,
        description: 'Sécurité alimentaire et développement communautaire'
    },
    { 
        city: 'Sankuru', 
        province: 'Kasaï', 
        effectif: 5,
        description: 'Présence locale et accompagnement de proximité'
    }
];

export default function AboutRegions() {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.1 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const totalEffectif = regionsData.reduce((sum, region) => sum + region.effectif, 0);

    return (
        <section ref={ref} className="py-20 lg:py-32 bg-cream relative overflow-hidden">
            {/* Effets décoratifs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lime/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-lime/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-lime/30 text-text text-sm font-medium mb-6">
                        <div className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse"></div>
                        Notre présence
                    </div>
                    <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-dark leading-tight mb-4">
                        <span className="text-lime-dark italic relative inline-block">8 bureaux
                            <span className="absolute bottom-1 left-0 w-full h-2 bg-lime/20 -z-10 rounded-sm" />
                        </span> à travers la RDC.
                    </h2>
                    <p className="font-sans text-base text-text-light leading-relaxed">
                        {`Présents là où la Congrégation des Frères de la Charité est implantée, nous intervenons au cœur des provinces les plus touchées par les crises humanitaires.`}
                    </p>

                    {/* Badge total */}
                    <div className="mt-8 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-lime/30">
                        <Users size={18} className="text-lime-dark" />
                        <span className="font-sans text-sm font-semibold text-dark">
                            {totalEffectif} experts sur le terrain
                        </span>
                    </div>
                </div>

                {/* Grille des bureaux */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {regionsData.map((region, index) => (
                        <div 
                            key={index} 
                            className={`relative bg-white p-6 rounded-2xl border border-black/5 transition-all duration-500 hover:border-lime hover:-translate-y-2 group overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Glow effect au hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-lime/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            
                            <div className="relative z-10">
                                {/* Icône et ville */}
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="w-11 h-11 rounded-full bg-lime/15 text-lime-dark flex items-center justify-center flex-shrink-0 group-hover:bg-lime group-hover:text-dark transition-all duration-300">
                                        <MapPin size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-serif text-lg font-bold text-dark leading-tight mb-1">
                                            {region.city}
                                        </h3>
                                        <div className="font-sans text-xs text-text-light font-medium">
                                            {region.province}
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="font-sans text-sm text-text-light leading-relaxed mb-4">
                                    {region.description}
                                </p>

                                {/* Badge effectif */}
                                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 bg-lime rounded-full" />
                                        <span className="font-sans text-xs font-semibold text-dark">
                                            {region.effectif}
                                        </span>
                                    </div>
                                    <span className="font-sans text-xs text-text-light">
                                        {region.effectif === 1 ? 'expert' : 'experts'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}