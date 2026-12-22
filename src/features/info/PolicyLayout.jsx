import LandingPage from '@/features/home/LandingPage';
import PageSeo from '@/Components/layout/PageSeo';
import Footer from '@/Components/layout/Footer';

export default function PolicyLayout({ title, intro, sections }) {
  return (
    <LandingPage headerOnly>
      <PageSeo
        title={`${title} | RUBABA`}
        description={intro}
      />
      <main className="w-full flex-1 bg-[#F5F8F5] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <article className="mx-auto max-w-4xl rounded-2xl bg-white px-5 py-8 shadow-sm ring-1 ring-[#DDE8DF] sm:px-8 sm:py-10 lg:px-12 lg:py-14">
          <div className="mb-8 border-b border-[#E1EAE3] pb-7 sm:mb-10 sm:pb-9">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#17805B]">
              RUBABA Policies
            </p>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-[#103C2B] sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#52645A] sm:text-base">
              {intro}
            </p>
            <p className="mt-4 text-xs font-medium text-[#74847A]">
              Last updated: December 17, 2026
            </p>
          </div>

          <div className="space-y-8 sm:space-y-9">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-headline text-lg font-bold text-[#174D36] sm:text-xl">
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-7 text-[#46584E] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#46584E] marker:text-[#17805B] sm:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </LandingPage>
  );
}
