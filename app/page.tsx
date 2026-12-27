import { ApplicationForm } from '@/components/ApplicationForm';
import { Eligibility } from '@/components/Eligibility';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Judging } from '@/components/Judging';
import { Offer } from '@/components/Offer';
import { Requests } from '@/components/Requests';
import { Timeline } from '@/components/Timeline';
import { apply } from '@/lib/content';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Offer />
        <Requests />
        <Eligibility />
        <Timeline />
        <Judging />
        <section className="apply" id="apply">
          <div className="wrap">
            <h2>{apply.heading}</h2>
            <p className="lead">{apply.lead}</p>
            <ApplicationForm />
          </div>
        </section>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
