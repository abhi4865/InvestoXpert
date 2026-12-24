import { Awards } from "@/components/sections/Awards";
import { Consultation } from "@/components/sections/Consultation";
import { Developers } from "@/components/sections/Developers";
import { DreamCta } from "@/components/sections/DreamCta";
import { Events } from "@/components/sections/Events";
import { Faq } from "@/components/sections/Faq";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Insights } from "@/components/sections/Insights";
import { Journey } from "@/components/sections/Journey";
import { Markets } from "@/components/sections/Markets";
import { Presence } from "@/components/sections/Presence";
import { Testimonials } from "@/components/sections/Testimonials";
import { Values } from "@/components/sections/Values";
import { WhyUs } from "@/components/sections/WhyUs";
import { getFeaturedProjects, parseSearch } from "@/lib/projects";

type HomeProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/**
 * Server Component. Reading `searchParams` opts this route into dynamic rendering,
 * so the HTML is generated on the server for every request (SSR).
 */
export default async function Home({ searchParams }: HomeProps) {
  const search = parseSearch(await searchParams);
  const projects = await getFeaturedProjects(search);

  return (
    <>
      <main>
        <Hero query={search.query} />
        <Developers />
        <FeaturedProjects projects={projects} search={search} />
        <Markets />
        <Insights />
        <Awards />
        <Consultation />
        <WhyUs />
        <Presence />
        <Testimonials />
        <Events />
        <Journey />
        <Values />
        <DreamCta />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
