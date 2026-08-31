import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FileDown } from "lucide-react";
import { Link } from "react-router-dom";

import { GUIDE_PDF, ROUTES, WHATSAPP_URL } from "@/lib/constants";
import { sendLead } from "@/lib/leads";
import GuideDocumentIllustration from "@/components/illustrations/GuideDocumentIllustration";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const guideSchema = z.object({
  email: z
    .string()
    .min(1, "Veuillez saisir votre e-mail.")
    .email("Adresse e-mail invalide."),
  whatsapp: z
    .string()
    .min(6, "Veuillez saisir votre numéro WhatsApp (avec indicatif)."),
  consent: z.boolean().refine((value) => value === true, {
    message: "Votre consentement est requis pour recevoir le guide.",
  }),
});

type GuideFormValues = z.infer<typeof guideSchema>;

/**
 * Section 7 — Encart horizontal : téléchargement du
 * « Guide des impôts en Espagne » (PDF) contre e-mail + WhatsApp.
 *
 * TODO(client): brancher l'envoi réel (service d'e-mail / backend)
 * et héberger la version corrigée du PDF (GUIDE_PDF.url).
 */
function GuideSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GuideFormValues>({
    resolver: zodResolver(guideSchema),
    defaultValues: { email: "", whatsapp: "", consent: false },
  });

  const onSubmit = (values: GuideFormValues) => {
    sendLead("Guide des impôts (PDF)", {
      ...values,
      date: new Date().toISOString(),
    });
    setIsSubmitted(true);
    reset();
  };

  return (
    <Section id="guide">
      <Reveal>
        <div className="grid gap-10 rounded-lg border border-border bg-card p-8 md:p-10 lg:grid-cols-2 lg:items-center">
          {/* Colonne gauche — présentation du guide */}
          <div>
            <GuideDocumentIllustration className="mb-6 h-36 w-auto text-foreground" />
            <h2 className="text-2xl md:text-3xl">{GUIDE_PDF.title}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              Un document pratique pour comprendre le barème, les obligations
              d'un résident et les points de vigilance avant votre départ.
              Reçu par e-mail et sur WhatsApp.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Information générale à caractère pédagogique. Elle ne constitue
              pas un conseil fiscal individualisé.
            </p>
          </div>

          {isSubmitted ? (
            <div
              role="status"
              className="rounded-lg border border-border bg-muted p-6 text-sm leading-relaxed"
            >
              <p className="font-semibold">Merci.</p>
              <p className="mt-2 text-muted-foreground">
                Votre demande est enregistrée. Vous recevrez le guide par
                e-mail et sur WhatsApp sous peu. Pour toute question
                immédiate,{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  écrivez-nous sur WhatsApp
                </a>
                .
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="guide-email">Adresse e-mail</Label>
                <Input
                  id="guide-email"
                  type="email"
                  autoComplete="email"
                  placeholder="vous@exemple.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "guide-email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="guide-email-error" role="alert" className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="guide-whatsapp">Numéro WhatsApp (avec indicatif)</Label>
                <Input
                  id="guide-whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+225 07 00 00 00 00"
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={errors.whatsapp ? "guide-whatsapp-error" : undefined}
                  {...register("whatsapp")}
                />
                {errors.whatsapp && (
                  <p id="guide-whatsapp-error" role="alert" className="text-xs text-destructive">
                    {errors.whatsapp.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-start gap-2.5">
                  <input
                    id="guide-consent"
                    type="checkbox"
                    className="mt-0.5 size-4 shrink-0 accent-primary"
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "guide-consent-error" : undefined}
                    {...register("consent")}
                  />
                  <Label
                    htmlFor="guide-consent"
                    className="text-xs font-normal leading-relaxed text-muted-foreground"
                  >
                    J'accepte de recevoir le guide et d'être contacté(e) au
                    sujet de ma demande, conformément à la{" "}
                    <Link
                      to={ROUTES.confidentialite}
                      className="font-medium text-foreground underline underline-offset-4"
                    >
                      politique de confidentialité
                    </Link>
                    .
                  </Label>
                </div>
                {errors.consent && (
                  <p id="guide-consent-error" role="alert" className="text-xs text-destructive">
                    {errors.consent.message}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="h-11 px-6" disabled={isSubmitting}>
                <FileDown strokeWidth={1.5} aria-hidden="true" />
                Recevoir le guide
              </Button>
            </form>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

export default GuideSection;