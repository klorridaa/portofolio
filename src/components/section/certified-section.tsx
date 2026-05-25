/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

function CertificatePreview({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
        <span className="text-muted-foreground text-sm">Preview unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover rounded-lg"
      onError={() => setImageError(true)}
    />
  );
}

export default function CertifiedSection() {
  return (
    <section id="certified">
      <div className="flex min-h-0 flex-col gap-y-8">
        {/* Section Header */}
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                {DATA.sections.certified.label}
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>

          <div className="flex flex-col gap-y-3 items-center justify-center text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              {DATA.sections.certified.heading}
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance max-w-2xl">
              {DATA.sections.certified.text}
            </p>
          </div>
        </div>

        {/* Certificates List */}
        <div className="flex flex-col gap-6">
          {DATA.certificates.map((certificate, index) => (
            <BlurFade
              key={certificate.title}
              delay={BLUR_FADE_DELAY * 14 + index * 0.05}
            >
              <article className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition duration-200 hover:border-primary hover:shadow-md">
                <div className="flex flex-col lg:flex-row gap-6 p-6">
                  {/* Preview Image - A4 Landscape */}
                  <div className="flex-shrink-0 w-full lg:w-80">
                    <div className="aspect-[10/7] bg-muted rounded-lg overflow-hidden border border-border/50">
                      <CertificatePreview
                        src={certificate.preview}
                        alt={certificate.title}
                      />
                    </div>
                  </div>

                  {/* Certificate Information */}
                  <div className="flex flex-1 flex-col justify-between gap-1">
                    {/* Title and Meta */}
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        {certificate.issuer}
                      </p>
                      <h3 className="text-xl font-semibold leading-tight text-foreground mb-3">
                        {certificate.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {certificate.description}
                      </p>
                    </div>

                    {/* Date and Details */}
                    <div className="text-sm text-muted-foreground">
                      <p>Terbit pada: <span className="text-foreground font-medium">{certificate.date}</span></p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Button
                        asChild
                        variant="default"
                        size="sm"
                        className="transition-all duration-200 group-hover:bg-primary/90"
                      >
                        {/* <a
                          href={certificate.pdf}
                          download={`${certificate.title}.pdf`}
                          aria-label={`Download ${certificate.title} certificate`}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </a> */}
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="transition-all duration-200"
                      >
                        <a
                          href={certificate.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${certificate.title} certificate`}
                        >
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Certificate
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
