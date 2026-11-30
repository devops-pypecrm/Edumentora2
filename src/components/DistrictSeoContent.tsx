// Extra location SEO content shown on the B.Tech credit transfer district
// pages (src/app/b-tech-credit-transfer-<district>/). Built only from facts
// already published on the site (process steps, courses, documents, partner
// universities, offices). No links to the other district pages here: the full
// location list is shown on the About page (LocationsSection).
type Office = 'calicut' | 'kochi' | 'both';

const DISTRICTS: Record<string, { name: string; about: string; office: Office }> = {
  alappuzha: {
    name: 'Alappuzha',
    about: 'Alappuzha, known for its backwaters and coastal towns, has many engineering students who had to pause their studies midway.',
    office: 'kochi',
  },
  ernakulam: {
    name: 'Ernakulam',
    about: 'Ernakulam is one of the busiest education and career hubs in Kerala, and many students here look for a practical way to finish an interrupted B.Tech.',
    office: 'kochi',
  },
  idukki: {
    name: 'Idukki',
    about: 'Idukki is a high-range hill district, and students here often travel long distances for higher studies, which makes continuing an interrupted degree harder.',
    office: 'kochi',
  },
  kochi: {
    name: 'Kochi',
    about: 'Kochi is the commercial capital of Kerala, with a fast-growing job market where a completed engineering degree opens many more doors.',
    office: 'kochi',
  },
  kannur: {
    name: 'Kannur',
    about: 'Kannur in north Kerala has a large number of engineering students, and many of them discontinue their B.Tech because of backlogs, relocation or personal reasons.',
    office: 'calicut',
  },
  kasaragod: {
    name: 'Kasaragod',
    about: 'Kasaragod, the northernmost district of Kerala, has students who often move to other cities for studies or work and need a flexible way to complete their degree.',
    office: 'calicut',
  },
  kollam: {
    name: 'Kollam',
    about: 'Kollam in south Kerala has many students who left their engineering course midway and want to complete it without starting again from the first semester.',
    office: 'kochi',
  },
  kottayam: {
    name: 'Kottayam',
    about: 'Kottayam is known for its strong focus on education, and students here value a recognised degree that is accepted for jobs and higher studies.',
    office: 'kochi',
  },
  kozhikode: {
    name: 'Kozhikode',
    about: 'Kozhikode (Calicut) is home to our main office, so students here can meet our counsellors in person and get their academic records checked directly.',
    office: 'calicut',
  },
  malappuram: {
    name: 'Malappuram',
    about: 'Malappuram has one of the largest student populations in Kerala, and many engineering students here look for a way to resume a discontinued B.Tech.',
    office: 'calicut',
  },
  palakkad: {
    name: 'Palakkad',
    about: 'Palakkad, the gateway district between Kerala and Tamil Nadu, has many students who studied engineering in other states and now want to continue closer to home.',
    office: 'both',
  },
  pathanamthitta: {
    name: 'Pathanamthitta',
    about: 'Pathanamthitta is a largely rural district, and students here often need clear guidance to continue an interrupted engineering degree.',
    office: 'kochi',
  },
  thiruvananthapuram: {
    name: 'Thiruvananthapuram',
    about: 'Thiruvananthapuram, the capital of Kerala, has a growing IT and technical job market where a completed B.Tech makes a real difference.',
    office: 'kochi',
  },
  thrissur: {
    name: 'Thrissur',
    about: 'Thrissur, the cultural capital of Kerala, has many engineering students who had to stop their course and now want to complete it on time.',
    office: 'kochi',
  },
  wayanad: {
    name: 'Wayanad',
    about: 'Wayanad is a hill district where many students move out for higher studies, and some have to discontinue their B.Tech along the way.',
    office: 'calicut',
  },
};

const OFFICE_TEXT: Record<Office, string> = {
  calicut: 'our Calicut office at 1st Floor, Pearl Bay Arcade, YMCA Cross Rd, Kozhikode',
  kochi: 'our Kochi office at 6th Floor, National Pearl Star Building, near Changampuzha Park Metro Station, Edappally',
  both: 'our offices in Calicut (YMCA Cross Rd, Kozhikode) and Kochi (Edappally)',
};

const STEPS = [
  { title: 'Start Application', text: 'Share your course details and the semesters you have completed.' },
  { title: 'Document Verification', text: 'Submit your mark sheets, syllabus and academic records.' },
  { title: 'Review & Evaluation', text: 'Your earned credits are assessed against the new university syllabus.' },
  { title: 'Seat Reservation', text: 'Join the right semester at a suitable UGC-approved university.' },
];

const COURSES = [
  { title: 'B.Tech', text: 'Continue your engineering degree from an advanced semester.' },
  { title: 'UG Courses', text: 'Complete an interrupted undergraduate degree.' },
  { title: 'PG Courses', text: 'Resume your postgraduate studies with your earned credits.' },
  { title: 'Diploma', text: 'Finish your diploma without starting again.' },
];

const DOCUMENTS = [
  'Mark sheets or transcripts for completed semesters',
  'Syllabus copies for the subjects already completed',
  'Transfer or migration certificate from the previous institution',
  'Proof of your original admission',
  'Details of any pending backlogs, if applicable',
];

const UNIVERSITIES = [
  'Glocal University',
  'Arni University',
  'Maya Devi University',
  'Manipur International University',
  'Adamas University',
  'Sage University',
];

const h2 = 'text-2xl md:text-3xl font-bold text-[#002147]';
const p = 'text-base leading-relaxed text-justify';

export default function DistrictSeoContent({
  district,
  extrasOnly = false,
}: {
  district: string;
  /** For pages that already explain the process, eligibility and documents: show only the extra sections. */
  extrasOnly?: boolean;
}) {
  const current = DISTRICTS[district];
  if (!current) return null;
  const { name, about, office } = current;

  const reasons = [
    `Backlogs that made it hard to continue at your college in ${name}`,
    'Discontinuing after 2 or 3 years because of financial or family reasons',
    'Relocating to another city or state for work or family',
    'Wanting to finish the degree on time instead of restarting from the first semester',
  ];

  const faqs = [
    {
      q: `Can students from ${name} continue a discontinued B.Tech?`,
      a: `Yes. Students from ${name} who completed part of their B.Tech at a UGC-approved university can transfer their eligible credits and continue from an advanced semester.`,
    },
    {
      q: 'Is an entrance exam required?',
      a: 'No. Credit transfer admissions do not need an entrance exam. Only your academic records are evaluated.',
    },
    {
      q: 'Is the degree valid?',
      a: 'Yes. You receive your degree from a UGC-approved university, which is valid for jobs, government exams and higher studies.',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12 space-y-12 text-[#3b3226]">
      {!extrasOnly && (
        <>
          <div className="space-y-4">
            <h2 className={h2}>B.Tech Credit Transfer in {name}: An Overview</h2>
            <p className={p}>{about}</p>
            <p className={p}>
              Through academic credit transfer, the credits you have already earned are moved to a UGC-approved
              university, so you can join an advanced semester and complete your engineering degree without losing
              the years you have already studied. Edumentora guides students from {name} through every step, from
              checking eligibility to securing a seat.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className={h2}>Why Students in {name} Choose Credit Transfer</h2>
            <ul className="list-disc list-outside pl-5 space-y-2 text-base leading-relaxed">
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className={h2}>How B.Tech Credit Transfer Works in {name}</h2>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                  <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#F9010D] text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mb-1 font-bold text-[#002147]">{step.title}</h3>
                  <p className="text-sm leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-4">
            <h2 className={h2}>Documents You Will Need</h2>
            <ul className="list-disc list-outside pl-5 space-y-2 text-base leading-relaxed">
              {DOCUMENTS.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </div>
        </>
      )}

      <div className="space-y-4">
        <h2 className={h2}>Courses We Support in {name}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COURSES.map((course) => (
            <div key={course.title} className="rounded-2xl border border-gray-200 p-5">
              <h3 className="mb-1 font-bold text-[#002147]">{course.title}</h3>
              <p className="text-sm leading-relaxed">{course.text}</p>
            </div>
          ))}
        </div>
        <p className={p}>We also offer Apprenticeship, Work Integrated Learning (WILP) and RPL programs.</p>
      </div>

      <div className="space-y-4">
        <h2 className={h2}>Our Partner Universities</h2>
        <p className={p}>
          Students from {name} can continue their studies at one of our UGC-approved partner universities. We help
          you choose the university that best matches your earned credits.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {UNIVERSITIES.map((uni) => (
            <li key={uni} className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-semibold text-[#002147]">
              {uni}
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className={h2}>Why Choose Edumentora in {name}</h2>
        <ul className="list-disc list-outside pl-5 space-y-2 text-base leading-relaxed">
          <li>Free consultation and a clear check of your academic records</li>
          <li>Guidance to UGC-approved universities only</li>
          <li>No entrance exam for credit transfer admission</li>
          <li>Support at every step, from document verification to seat reservation</li>
        </ul>
        <p className={p}>
          Students from {name} can visit {OFFICE_TEXT[office]}, call +91 974458 7777 or email info@edumentora.com to
          book a free consultation.
        </p>
      </div>

      {!extrasOnly && (
        <div className="space-y-4">
          <h2 className={h2}>Common Questions from {name} Students</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-gray-200 p-5">
                <h3 className="mb-2 font-bold text-[#002147]">{faq.q}</h3>
                <p className="text-base leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
