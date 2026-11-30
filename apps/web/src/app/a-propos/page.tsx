import { PrismaClient } from '@prisma/client';
import PageHero from '@/components/layout/PageHero';
import AboutIntro from '@/components/sections/AboutIntro';
import AboutTimeline from '@/components/sections/AboutTimeline';
import AboutMvv from '@/components/sections/AboutMvv';
import AboutRegions from '@/components/sections/AboutRegions';
import AboutVolunteer from '@/components/sections/AboutVolunteer';
import Faq from '@/components/sections/Faq';
import Partners from '@/components/sections/Partners';

// ✅ Rendu dynamique pour que les partenaires se mettent à jour
export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function AboutPage() {
    // Récupération sécurisée des partenaires
    const partnersData = await prisma.partner.findMany({
        orderBy: { order: 'asc' },
    }).catch(() => []);

    return (
        <main className="bg-white">
            {/* 1. Hero de la page À Propos */}
            <PageHero
                titleBefore="Une histoire de"
                highlight="solidarité"
                titleAfter="au service des plus vulnérables."
                description="ONG de droit congolais créée en 2015, FRACARITA RDC accompagne les personnes vivant avec des troubles mentaux, les personnes en situation de handicap, les survivants de violences et les déplacés — vers une vie plus digne."
                breadcrumbCurrent="À Propos"
                bgImage="/images/volontaire.jpg"
            />

            {/* 2. Sections modulaires */}
            <AboutIntro />
            <AboutTimeline />
            <AboutMvv />
            <AboutRegions />
            <AboutVolunteer />
            <Faq />

            {/* 3. Partenaires */}
            <Partners initialPartners={partnersData || []} />
        </main>
    );
}