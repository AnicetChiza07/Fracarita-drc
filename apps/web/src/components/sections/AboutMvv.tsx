'use client';

import { useState, useEffect, useRef } from 'react';
import { Target, Eye, Heart } from 'lucide-react';

const mvvData = [
    { 
        type: 'light', 
        number: '01', 
        icon: Target, 
        label: 'Notre mandat', 
        title: `Accompagnement, protection et autonomisation`, 
        text: `Assurer l'accompagnement des personnes vulnérables — troubles mentaux, handicap, VBG, déplacés — à travers une approche holistique fondée sur les droits humains.` 
    },
    { 
        type: 'dark', 
        number: '02', 
        icon: Eye, 
        label: 'Notre vision', 
        title: 'Une société inclusive et équitable', 
        text: `Aspirer à un Congo où chaque personne, indépendamment de sa condition physique, mentale ou sociale, jouit pleinement de ses droits et participe au développement communautaire.` 
    },
    { 
        type: 'light', 
        number: '03', 
        icon: Heart, 
        label: 'Nos principes', 
        title: 'Humanité, neutralité, impartialité', 
        text: `Guidés par les principes humanitaires fondamentaux et le "Ne pas nuire", nous agissons avec indépendance pour garantir la dignité et la justice sociale.` 
    },
];

export default function AboutMvv() {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={ref} className="py-20 lg:py-32 bg-white relative overflow-hidden">
            {/* Effets décoratifs d'arrière-plan */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lime/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-lime/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cream border border-lime/30 text-text text-sm font-medium mb-6">
                        <div className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse"></div>
                        Ce qui nous guide
                    </div>
                    <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-dark leading-tight mb-4">
                        Notre <span className="text-lime-dark italic relative inline-block">boussole
                            <span className="absolute bottom-1 left-0 w-full h-2 bg-lime/20 -z-10 rounded-sm" />
                        </span> au quotidien.
                    </h2>
                    <p className="font-sans text-base text-text-light leading-relaxed max-w-xl mx-auto">
                        {`Trois piliers fondamentaux qui orientent chacune de nos actions et guident notre engagement auprès des communautés vulnérables.`}
                    </p>
                </div>

                {/* Grille : sur mobile toutes les cartes sont au même niveau, sur desktop la carte centrale est surélevée */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
                    {mvvData.map((item, index) => {
                        const Icon = item.icon;
                        const isDark = item.type === 'dark';
                        const isCenter = index === 1;
                        
                        return (
                            <div 
                                key={index}
                                className={`relative rounded-3xl border border-transparent transition-all duration-500 group overflow-hidden flex flex-col
                                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                                    ${isDark 
                                        ? 'bg-dark text-white hover:border-lime' 
                                        : 'bg-cream hover:bg-white hover:border-lime hover:-translate-y-2'
                                    }
                                    ${isCenter ? 'md:-translate-y-4' : ''}
                                `}
                                style={{ transitionDelay: `${index * 150}ms` }}
                            >
                                {/* Glow effect au hover */}
                                <div className={`absolute inset-0 bg-gradient-to-b ${isDark ? 'from-lime/10' : 'from-lime/15'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
                                
                                {/* Numéro décoratif */}
                                <div className={`absolute top-6 right-8 font-serif text-6xl font-bold leading-none select-none ${isDark ? 'text-white/5' : 'text-dark/5'}`}>
                                    {item.number}
                                </div>

                                {/* Contenu avec padding réduit */}
                                <div className="relative z-10 px-6 py-8 flex-1 flex flex-col">
                                    {/* Icône ronde */}
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 transition-all duration-500 group-hover:rotate-[-6deg] group-hover:scale-110
                                        ${isDark 
                                            ? 'bg-lime/15 text-lime group-hover:bg-lime group-hover:text-dark' 
                                            : 'bg-lime text-dark'
                                        }
                                        ${isCenter ? 'ring-4 ring-lime/20' : ''}
                                    `}>
                                        <Icon size={24} strokeWidth={2} />
                                    </div>

                                    {/* Label */}
                                    <div className={`font-sans text-xs font-semibold uppercase tracking-[0.15em] mb-3 ${isDark ? 'text-lime' : 'text-lime-dark'}`}>
                                        {item.label}
                                    </div>

                                    {/* Titre */}
                                    <h3 className={`font-serif text-xl lg:text-2xl font-bold mb-4 leading-tight ${isDark ? 'text-white' : 'text-dark'}`}>
                                        {item.title}
                                    </h3>

                                    {/* Texte */}
                                    <p className={`font-sans text-sm leading-relaxed ${isDark ? 'text-white/70' : 'text-text-light'}`}>
                                        {item.text}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}