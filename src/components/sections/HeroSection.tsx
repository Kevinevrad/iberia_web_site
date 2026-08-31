import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import heroImage from "@/assets/images/spain/valencia.webp";

/**
 * Section 1 — Hero pleine hauteur.
 * Photographie d'architecture espagnole contemporaine (Valence —
 * Ciudad de las Artes y las Ciencias) sous voile sombre uni.
 * TODO(client): remplacer par la photographie fournie le cas échéant
 * (voir src/assets/images/spain/ et public/images/CREDITS.md).
 */
export default function HeroSection() {
  return (
    <section
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-foreground text-white"
      aria-labelledby="hero-title"
    >
      {/* Photographie d'architecture espagnole + voile sombre (LCP : chargée en priorité) */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#111114]/85" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 lg:px-12">
        <div className="max-w-3xl">
          <p className="inline-flex max-w-max items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium tracking-wide text-white/80">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            Accompagnement administratif · Abidjan → Espagne
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Votre projet de vie en Espagne, structuré du premier jour à la carte
            de résident.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            Iberia Nomad Agency accompagne les particuliers, entrepreneurs et
            travailleurs à distance d'Afrique francophone dans leurs démarches
            d'installation, de séjour et d'activité en Espagne.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-12 px-7 text-base"
              render={<Link to={ROUTES.eligibilite} />}
            >
              Vérifier mon éligibilité
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 border-white/30 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
              render={<Link to={ROUTES.rdv} />}
            >
              Prendre rendez-vous
            </Button>
          </div>

          <p className="mt-8 max-w-xl text-xs leading-relaxed text-white/50">
            Iberia Nomad Agency est une agence d'accompagnement administratif.
            Elle ne délivre aucun titre de séjour et ne garantit aucune décision
            administrative.
          </p>
        </div>
      </div>
      {/* Crédit photo — attribution requise par la licence CC BY-SA */}
      <p className="absolute bottom-3 right-4 text-[10px] text-white/40">
        Photo : Diego Delso — Wikimedia Commons · CC BY-SA 3.0
      </p>
    </section>
  );
}


