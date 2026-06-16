import type { Metadata } from "next";
import { legalPages, siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { readLegalContent } from "@/utils/readLegalContent";

export const metadata: Metadata = siteConfig.privacyMetadata;

const privacyContent = readLegalContent("privacy-content.html");
const page = legalPages.privacy;

export default function PrivacyPage() {
  return (
    <>
      <header className="page-hero relative overflow-hidden border-b border-[var(--b0)] bg-[var(--bg-1)] pt-[148px] pb-20">
        <Container>
          <Reveal>
            <Eyebrow center={false}>{page.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mb-3 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.025em]">
              {page.title}
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="text-[0.97rem] text-[var(--t2)]">{page.updated}</p>
          </Reveal>
        </Container>
      </header>

      <main className="py-20">
        <Container>
          <div
            className="legal-wrap"
            dangerouslySetInnerHTML={{ __html: privacyContent }}
          />
        </Container>
      </main>
    </>
  );
}
