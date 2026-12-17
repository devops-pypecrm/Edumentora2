import { Suspense } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import StatsSection from '@/components/StatsSection';
import ContactSection from '@/components/ContactSection';
import MissionVisionSection from '@/components/MissionVisionSection';
import AchievementsSection from '@/components/AchievementsSection';
import ProcessSection from '@/components/ProcessSection';
import ProgramsSection from '@/components/ProgramsSection';
import AboutInstituteSection from '@/components/AboutInstituteSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import SeoContentSection from '@/components/SeoContentSection';
import TestimonialSection from '@/components/TestimonialSection';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { PrismaClient } from '@prisma/client';
import { aggregateRatingJsonLd, faqPageJsonLd, pageMetadata } from '@/lib/seo';
import HomeFaqSection from '@/components/HomeFaqSection';
import { toImageRoute } from '@/lib/dataUrlImage';
import { parseHeroSlideContentMap, type HeroSlideContent } from '@/lib/heroContent';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export const revalidate = 3600;

export const metadata = {
  ...pageMetadata({
    title: 'Credit Transfer Institute in Kerala',
    description: 'Academic credit transfer guidance in Kerala — resume your B.Tech, UG, PG, or Diploma at a UGC-recognized university without starting over.',
    path: '/',
  }),
  // The root layout's title template doesn't apply to the index route the
  // same way it does for every other page (verified directly in the built
  // HTML) — set the final title explicitly here rather than touch the
  // shared template in layout.tsx.
  title: { absolute: 'Credit Transfer Institute in Kerala | Edumentora' },
};

// The boundary lets the layout reach the browser straight away, instead of
// waiting on the database queries in HomeContent.
export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  let heroSlides: { id: string; imageUrl: string; altText: string; duration: number | null; content?: HeroSlideContent }[] = [];
  let showHeroContent = true;
  let slideChangeTime = 5;
  try {
    const [slides, heroConfig] = await Promise.all([
      prisma.heroSlide.findMany({
        where: { status: 'SHOW' },
        orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
        select: { id: true, imageUrl: true, altText: true, duration: true },
      }),
      prisma.heroConfig.findUnique({ where: { id: 'homepage-hero' } }),
    ]);
    heroSlides = slides.map((s) => ({ ...s, imageUrl: toImageRoute(`/api/images/hero-slides/${s.id}`, s.imageUrl) }));
    showHeroContent = heroConfig?.showContent ?? true;
    slideChangeTime = heroConfig?.slideChangeTime && heroConfig.slideChangeTime > 0
      ? heroConfig.slideChangeTime
      : 5;
  } catch (error) {
    console.error('Failed to fetch hero slides:', error);
  }

  let heroContent = {
    mainHeading: 'Without Starting\nOver, Continue\nYour',
    mainHeadingColor: '#002147',
    rotatingWords: 'B.Tech, UG, PG, Diploma',
    rotatingWordsColor: '#F9010D',
    subHeading: 'Academic Credit Transfer Guidance in Kerala',
    subHeadingColor: '#002147',
    paragraph:
      'Transfer your eligible credits to UGC-approved, AICTE-recognized universities and resume your studies from an advanced semester — saving valuable time and effort.',
    paragraphColor: '#4b5563',
    showEligibilityForm: true,
    showHeroButtons: true,
    hideMobileContent: false,
  };
  try {
    const db = prisma as any;
    const contentRes: any = await db.$runCommandRaw({
      find: 'hero_section_content',
      filter: { _id: 'homepage-hero-content' },
    });
    const doc = contentRes?.cursor?.firstBatch?.[0];
    const slideContent = parseHeroSlideContentMap(doc?.slideContent);
    heroSlides = heroSlides.map((slide) => ({
      ...slide,
      content: slideContent[slide.id] ?? {},
    }));
    if (doc) {
      heroContent = {
        mainHeading: typeof doc.mainHeading === 'string' && doc.mainHeading ? doc.mainHeading : 'Without Starting\nOver, Continue\nYour',
        mainHeadingColor: doc.mainHeadingColor || '#002147',
        rotatingWords: doc.rotatingWords || 'B.Tech, UG, PG, Diploma',
        rotatingWordsColor: doc.rotatingWordsColor || '#F9010D',
        subHeading: doc.subHeading || 'Academic Credit Transfer Guidance in Kerala',
        subHeadingColor: doc.subHeadingColor || '#002147',
        paragraph:
          doc.paragraph ||
          'Transfer your eligible credits to UGC-approved, AICTE-recognized universities and resume your studies from an advanced semester — saving valuable time and effort.',
        paragraphColor: doc.paragraphColor || '#4b5563',
        showEligibilityForm: doc.showEligibilityForm !== false,
        showHeroButtons: doc.showHeroButtons !== false,
        hideMobileContent: doc.hideMobileContent === true,
      };
    }
  } catch (error) {
    console.error('Failed to fetch hero content:', error);
  }

  const desktopSlides = heroSlides.filter((s) => !s.altText?.startsWith('[MOBILE]'));
  const mobileSlides = heroSlides.filter((s) => s.altText?.startsWith('[MOBILE]'));

  let reviews: any[] = [];
  try {
    const db = prisma as any;
    const rawData = await db.$runCommandRaw({
      find: "reviews",
      sort: { postedDate: -1 }
    });
    
    if (rawData?.cursor?.firstBatch) {
      reviews = rawData.cursor.firstBatch.map((r: any) => ({
        id: r._id.$oid,
        username: r.username,
        postedDate: r.postedDate.$date,
        rating: r.rating,
        comment: r.comment,
        image: r.image || null,
        createdAt: r.createdAt.$date,
        updatedAt: r.updatedAt.$date
      }));
    }
  } catch (error) {
    console.error("Failed to fetch reviews:", error);
  }

  let galleryImages: string[] = [];
  try {
    const galleries = await prisma.gallery.findMany({
      orderBy: { createdAt: 'desc' },
    });
    galleryImages = galleries
      .flatMap(g => g.images.map((image, index) => ({ galleryId: g.id, image, index })))
      .slice(0, 8)
      .map(({ galleryId, image, index }) => toImageRoute(`/api/images/gallery/${galleryId}/${index}`, image));
  } catch (error) {
    console.error("Failed to fetch galleries:", error);
  }

  let promoVideos: string[] = [];
  let successVideos: string[] = [];
  try {
    const reels = await prisma.reel.findMany({ orderBy: { createdAt: 'asc' } });
    promoVideos = reels.filter(r => r.category === 'PROMO').map(r => r.videoUrl);
    successVideos = reels.filter(r => r.category === 'SUCCESS').map(r => r.videoUrl);
  } catch (error) {
    console.error("Failed to fetch reels:", error);
  }

  let statUniversities: { id: string; name: string; logo: string }[] = [];
  try {
    const unis = await prisma.university.findMany({
      where: { logo: { not: null } },
      orderBy: { createdAt: 'asc' },
      select: { id: true, name: true, logo: true },
    });
    statUniversities = (unis.filter(u => !!u.logo) as { id: string; name: string; logo: string }[])
      .map(u => ({ ...u, logo: toImageRoute(`/api/images/university-logos/${u.id}`, u.logo) }));
  } catch (error) {
    console.error("Failed to fetch universities:", error);
  }

  let notifications: string[] = [];
  try {
    const activeNotifications = await prisma.notification.findMany({
      where: { status: 'SHOW' },
      orderBy: { createdAt: 'asc' },
    });
    notifications = activeNotifications.map(n => n.text);
  } catch (error) {
    console.error("Failed to fetch notifications:", error);
  }

  // Home FAQ (Admin → FAQ → Home FAQ), shown below "Ready To Grow with Edumentora".
  let homeFaqs: { id: string; q: string; a: string }[] = [];
  try {
    const faqs = await prisma.faq.findMany({ where: { type: 'HOME' }, orderBy: { createdAt: 'asc' } });
    homeFaqs = faqs.map((f) => ({ id: f.id, q: f.question, a: f.answer }));
  } catch (error) {
    console.error("Failed to fetch home FAQs:", error);
  }
  const faqJsonLd = faqPageJsonLd(homeFaqs);

  const ratingJsonLd = aggregateRatingJsonLd(reviews);

  return (
    <main className="home-section-alternation min-h-screen bg-white font-[Poppins]">
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {ratingJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ratingJsonLd) }}
        />
      )}
      <Header />
      <Hero
        notifications={notifications}
        desktopSlides={desktopSlides}
        mobileSlides={mobileSlides}
        slides={heroSlides}
        showContent={showHeroContent}
        slideChangeTime={slideChangeTime}
        heroContent={heroContent}
      />
      <AboutInstituteSection />
      <ProgramsSection />
      <ProcessSection />
      <StatsSection universities={statUniversities} />
      <WhyChooseUsSection />
      <AchievementsSection />
      <MissionVisionSection />
      <TestimonialSection reviews={reviews} galleryImages={galleryImages} promoVideos={promoVideos} successVideos={successVideos} />
      <SeoContentSection />
      <ContactSection />
      <HomeFaqSection faqs={homeFaqs} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
