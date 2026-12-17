import { PrismaClient } from '@prisma/client';
import HeroCarouselManager from '@/components/admin/HeroCarouselManager';
import { parseHeroSlideContentMap } from '@/lib/heroContent';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export const dynamic = 'force-dynamic';

export default async function HeroCarouselAdminPage() {
  const [slides, heroConfig, contentResult] = await Promise.all([
    prisma.heroSlide.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
      select: { id: true, imageUrl: true, altText: true, status: true, order: true, duration: true },
    }),
    prisma.heroConfig.findUnique({ where: { id: 'homepage-hero' } }),
    (prisma as any).$runCommandRaw({
      find: 'hero_section_content',
      filter: { _id: 'homepage-hero-content' },
    }),
  ]);
  const contentDoc = contentResult?.cursor?.firstBatch?.[0];
  const slideContent = parseHeroSlideContentMap(contentDoc?.slideContent);

  return (
    <div className="p-8 font-[Poppins] space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#002147] mb-2">Hero Carousel</h1>
      </div>
      <HeroCarouselManager
        initialSlides={slides.map((slide) => ({
          ...slide,
          ...(slideContent[slide.id] ? { content: slideContent[slide.id] } : {}),
        }))}
        showHeroContent={heroConfig?.showContent ?? true}
        initialSlideChangeTime={heroConfig?.slideChangeTime && heroConfig.slideChangeTime > 0
          ? heroConfig.slideChangeTime
          : 5}
      />
    </div>
  );
}
