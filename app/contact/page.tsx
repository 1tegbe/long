import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { Card } from "@/components/ui/Card";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project, request a product demo, or ask about our pricing packages.",
};

interface ContactPageProps {
  searchParams: Promise<{
    plan?: string;
    product?: string;
  }>;
}

async function ContactFormWithSearchParams({
  searchParams,
}: ContactPageProps) {
  const params = await searchParams;
  const initialInterest = params.plan
    ? `${params.plan} Package`
    : params.product ?? "";
  const accessKey = process.env.API_SECRET_KEY ?? "";

  return <ContactForm accessKey={accessKey} initialInterest={initialInterest} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {

  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Start Your Next Digital Project"
        description="Share your requirements below or reach out directly using the placeholder contact details."
      />

      <section className="py-16 sm:py-24 bg-[#F4F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <Card variant="dark" className="p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                  Direct Channels
                </span>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  Let&apos;s Talk Scope &amp; Timeline
                </h2>
                <p className="mt-3 text-sm text-white/75 leading-relaxed">
                  Reach out directly via email or phone, or send your project
                  details using the form.
                </p>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-white/80 hover:text-white transition-colors"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Phone</p>
                      <div className="flex flex-col gap-1 mt-0.5">
                        <a
                          href={`tel:${SITE_CONFIG.phone}`}
                          className="text-white/80 hover:text-white transition-colors"
                        >
                          {SITE_CONFIG.phone}
                        </a>
                        <a
                          href={`tel:${SITE_CONFIG.secondaryPhone}`}
                          className="text-white/80 hover:text-white transition-colors"
                        >
                          {SITE_CONFIG.secondaryPhone}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Location</p>
                      <p className="text-white/75">{SITE_CONFIG.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Clock className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Response Window</p>
                      <p className="text-white/75">Within 1 business day</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[520px] rounded-2xl bg-white border border-[#DCE3F2] animate-pulse" />
                }
              >
                <ContactFormWithSearchParams searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
