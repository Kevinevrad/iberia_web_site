import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ContactInfo } from "@/data/eligibilite";

const contactSchema = z.object({
  prenom: z.string().trim().min(2, "Veuillez indiquer votre prénom."),
  email: z.string().trim().email("Adresse e-mail invalide."),
  whatsapp: z
    .string()
    .trim()
    .min(6, "Numéro WhatsApp requis, avec l'indicatif international."),
  consent: z.boolean().refine((value) => value, {
    message: "Votre consentement est requis pour traiter vos données.",
  }),
  /** Honeypot anti-spam — doit rester vide. */
  website: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactStepProps {
  onBack: () => void;
  onSubmit: (contact: ContactInfo) => void;
}

/** Étape 6 — coordonnées, avec case de consentement et honeypot. */
function ContactStep({ onBack, onSubmit }: ContactStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { prenom: "", email: "", whatsapp: "", consent: false, website: "" },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(({ prenom, email, whatsapp }) =>
        onSubmit({ prenom, email, whatsapp }),
      )}
      className="space-y-5"
    >
      {/* Honeypot anti-spam (invisible pour l'utilisateur) */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Ne pas remplir
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div className="space-y-2">
        <Label htmlFor="sim-prenom">Prénom</Label>
        <Input
          id="sim-prenom"
          type="text"
          autoComplete="given-name"
          placeholder="Votre prénom"
          aria-invalid={Boolean(errors.prenom)}
          {...register("prenom")}
        />
        {errors.prenom && (
          <p className="text-sm text-destructive" role="alert">
            {errors.prenom.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="sim-email">E-mail</Label>
        <Input
          id="sim-email"
          type="email"
          autoComplete="email"
          placeholder="vous@exemple.com"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
        {errors.email && (
          <p className="text-sm text-destructive" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="sim-whatsapp">Numéro WhatsApp (avec indicatif)</Label>
        <Input
          id="sim-whatsapp"
          type="tel"
          autoComplete="tel"
          placeholder="+225 07 00 00 00 00"
          aria-invalid={Boolean(errors.whatsapp)}
          {...register("whatsapp")}
        />
        {errors.whatsapp && (
          <p className="text-sm text-destructive" role="alert">
            {errors.whatsapp.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <input
            id="sim-consent"
            type="checkbox"
            className="mt-1 size-4 accent-primary"
            aria-invalid={Boolean(errors.consent)}
            {...register("consent")}
          />
          <Label
            htmlFor="sim-consent"
            className="text-sm font-normal leading-relaxed text-muted-foreground"
          >
            J'accepte que mes réponses et coordonnées soient utilisées pour
            être recontacté au sujet de mon projet. Voir la politique de
            confidentialité.
          </Label>
        </div>
        {errors.consent && (
          <p className="text-sm text-destructive" role="alert">
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row-reverse">
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? "Envoi…" : "Voir mon résultat"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="w-full sm:w-auto"
        >
          Retour
        </Button>
      </div>
    </form>
  );
}

export default ContactStep;