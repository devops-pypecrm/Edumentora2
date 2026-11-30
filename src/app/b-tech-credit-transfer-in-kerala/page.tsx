import { getPublicFaqs } from '@/app/admin/faq/actions';
import { pageMetadata, faqPageJsonLd } from '@/lib/seo';
import BTechCreditTransferClient from './BTechCreditTransferClient';

export const metadata = pageMetadata({
  title: 'B.Tech Credit Transfer in Kerala',
  description: 'Complete your degree with Edumentora’s b tech credit transfer in kerala and b tech university transfer program. Resume studies and achieve your dreams!',
  path: '/b-tech-credit-transfer-in-kerala',
});

export default async function BTechCreditTransferPage() {
  const faqs = await getPublicFaqs('BTECH');
  const jsonLd = faqPageJsonLd(faqs);

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <BTechCreditTransferClient faqs={faqs} />
    </>
  );
}
