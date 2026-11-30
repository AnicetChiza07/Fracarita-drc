'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqData = [
    {
        question: "Qu'est-ce que FRACARITA RDC ?",
        answer: "FRACARITA RDC est une organisation non gouvernementale de droit congolais, officiellement créée en 2015. Elle est membre de la Congrégation des Frères de la Charité et se consacre à la promotion de la dignité humaine et de l'inclusion sociale des personnes les plus vulnérables."
    },
    {
        question: "Quels sont vos domaines d'intervention principaux ?",
        answer: "Nous intervenons dans 4 domaines d'expertise : la santé (notamment la santé mentale et le soutien psychosocial), la protection des personnes vulnérables, le relèvement économique et la sécurité alimentaire en contexte d'urgence humanitaire."
    },
    {
        question: "Dans quelles provinces de la RDC êtes-vous présents ?",
        answer: "Nous disposons de 8 bureaux à travers le pays : Kinshasa, Goma et Bukavu/Uvira (Kivu), Lubumbashi (Haut-Katanga), Kisangani (Province Orientale), Bandundu et Sankuru (Kasaï). Nous intervenons là où la Congrégation des Frères de la Charité est implantée."
    },
    {
        question: "Qui sont vos bénéficiaires prioritaires ?",
        answer: "Nous ciblons principalement les personnes vivant avec des troubles mentaux, les personnes en situation de handicap, les survivants de violences basées sur le genre (VBG), les personnes déplacées internes, ainsi que les communautés affectées par les crises humanitaires."
    },
    {
        question: "Qui sont vos principaux bailleurs de fonds et partenaires ?",
        answer: "Nos activités sont soutenues par des partenaires institutionnels tels que le BMZ et le GFFO à travers CBM International et CBM Global, ainsi que par Fracarita International et des réseaux de la société civile comme FONADH et CONAFODH."
    },
    {
        question: "Comment pouvons-nous vous contacter ou soutenir votre mission ?",
        answer: "Vous pouvez nous écrire à contact@fracarita-rdc.org ou nous rendre visite dans l'un de nos 8 bureaux. Nous sommes également ouverts aux collaborations, aux stages et aux engagements de volontariat via notre page de contact."
    }
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0); // La première question est ouverte par défaut

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        // ✅ CHANGEMENT 1 : Fond bg-cream pour bien séparer des sections blanche et sombre
        <section className="py-16 lg:py-24 bg-cream relative overflow-hidden">
            {/* Effets décoratifs d'arrière-plan subtils */}
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-lime/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-lime/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container relative z-10">
                {/* Header de la section */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-lime/30 text-text text-sm font-medium mb-6">
                        <HelpCircle size={14} className="text-lime-dark" />
                        Questions Fréquentes
                    </div>
                    <h2 className="font-serif text-3xl lg:text-4xl font-bold text-dark leading-tight mb-4">
                        Vous avez des <span className="text-lime-dark italic relative inline-block">questions
                            <span className="absolute bottom-1 left-0 w-full h-2 bg-lime/20 -z-10 rounded-sm" />
                        </span> ?
                    </h2>
                    <p className="font-sans text-base text-text-light leading-relaxed max-w-xl mx-auto">
                        {`Retrouvez ici les réponses aux interrogations les plus courantes sur notre mission et notre fonctionnement en RDC.`}
                    </p>
                </div>

                {/* Liste des questions (Accordéon) */}
                {/* ✅ CHANGEMENT 2 : space-y-3 au lieu de space-y-4 pour un regroupement plus compact */}
                <div className="max-w-3xl mx-auto space-y-3">
                    {faqData.map((item, index) => {
                        const isOpen = openIndex === index;
                        
                        return (
                            <div 
                                key={index} 
                                // ✅ Cartes blanches sur fond cream pour un bel effet de contraste
                                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                                    isOpen 
                                        ? 'bg-white border-lime/40' 
                                        : 'bg-white border-black/5 hover:border-lime/30'
                                }`}
                            >
                                {/* ✅ CHANGEMENT 3 : Padding réduit de p-6 à p-4 lg:p-5 */}
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-full flex items-center justify-between p-4 lg:p-5 text-left focus:outline-none"
                                    aria-expanded={isOpen}
                                >
                                    <span className={`font-serif text-base lg:text-lg font-semibold pr-4 transition-colors duration-300 ${isOpen ? 'text-dark' : 'text-dark/80'}`}>
                                        {item.question}
                                    </span>
                                    <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                                        isOpen ? 'bg-lime text-dark rotate-180' : 'bg-lime/15 text-lime-dark'
                                    }`}>
                                        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                    </div>
                                </button>
                                
                                {/* Contenu de la réponse avec animation de hauteur */}
                                <div 
                                    className={`transition-all duration-300 ease-in-out ${
                                        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                                >
                                    {/* ✅ CHANGEMENT 4 : Padding du contenu réduit */}
                                    <div className="px-4 lg:px-5 pb-4 lg:pb-5">
                                        <div className="w-8 h-0.5 bg-lime/40 mb-3" />
                                        <p className="font-sans text-sm text-text-light leading-relaxed">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Appel à l'action en bas de la FAQ */}
                <div className="mt-10 text-center">
                    <p className="font-sans text-sm text-text-light mb-3">
                        {`Vous ne trouvez pas la réponse à votre question ?`}
                    </p>
                    <a 
                        href="/contact" 
                        className="inline-flex items-center gap-2 text-sm font-semibold text-lime-dark hover:text-dark transition-colors duration-300 underline decoration-lime/40 hover:decoration-dark underline-offset-4"
                    >
                        Contactez notre équipe directement
                    </a>
                </div>
            </div>
        </section>
    );
}