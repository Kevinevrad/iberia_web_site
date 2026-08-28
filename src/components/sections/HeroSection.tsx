import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const benefits = [
    "Orientation claire",
    "Accompagnement personnalisé",
    "Suivi des procédures",
  ];

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#FBFAFA] flex items-center">
      <div className="relative mx-auto max-w-7xl w-full px-6 py-16 lg:px-12 grid gap-12 lg:grid-cols-2 items-center">
        {/* =====================================================
              HERO CONTENT (Gauche - Infos d'origine)
          ===================================================== */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          {/* Eyebrow / Badge */}
          <div className="mb-6 inline-flex items-center gap-2 max-w-max rounded-full border border-[#171719]/10 bg-white px-4 py-1.5 text-xs font-medium text-[#171719] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#DD082C]" />
            Mobilité internationale · Iberia Nomad
          </div>

          {/* Heading (Style épuré et grand de l'image) */}
          <h1 className="text-balance text-5xl font-bold tracking-tight text-[#171719] sm:text-6xl lg:text-6.5xl leading-[1.15]">
            Construisez votre projet de vie{" "}
            <span className="text-[#DD082C]">en Espagne.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#555558] sm:text-lg">
            Iberia Nomad Agency vous accompanies dans vos projets
            d’installation, de travail, d’entrepreneuriat et de séjour en
            Espagne, avec une orientation claire et un accompagnement adapté à
            votre profil.
          </p>

          {/* Actions (Retour strict à vos boutons initiaux) */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-13 rounded-xl bg-[#DD082C] px-7 text-base font-medium text-white shadow-lg shadow-[#DD082C]/20 transition-all hover:bg-[#c70727] hover:shadow-xl hover:shadow-[#DD082C]/25"
            >
              <Link to="/contact">
                Vérifier mon éligibilité
                <ArrowRight className="ml-2 h-4 w-4 inline-block" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-13 rounded-xl border-[#171719]/15 bg-white px-7 text-base text-[#171719] hover:bg-[#171719] hover:text-white"
            >
              <Link to="/services">Découvrir nos services</Link>
            </Button>
          </div>

          {/* Reassurance */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 pt-6 border-t border-black/5">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-2 text-xs font-medium text-[#6B6B6F]"
              >
                <CheckCircle2 className="h-4 w-4 text-[#DD082C]" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* =====================================================
              HERO VISUAL (Droite - Grille d'images de la maquette)
          ===================================================== */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative w-full max-w-xl mx-auto h-120 sm:h-130 flex items-center justify-center lg:justify-end"
        >
          {/* Bloc Image Supérieur (Fond Vert d'eau) */}
          <div className="absolute top-4 left-6 sm:left-12 w-55 sm:w-65 aspect-4/5 rounded-xl bg-[#BACDBF] overflow-hidden shadow-md z-10">
            <div className="w-full h-full opacity-80 bg-linear-to-t from-black/20 to-transparent" />
            {/* <img src="URL_VOTRE_IMAGE_1" alt="Accompagnement" className="w-full h-full object-cover" /> */}
          </div>

          {/* Bloc Image Inférieur (Fond Violet décalé) */}
          <div className="absolute bottom-4 right-12 sm:right-20 w-55 sm:w-65 aspect-4/5 rounded-xl bg-[#B5A8E2] overflow-hidden shadow-xl z-20">
            <div className="w-full h-full opacity-80 bg-linear-to-t from-black/20 to-transparent" />
            {/* <img src="URL_VOTRE_IMAGE_2" alt="Installation Espagne" className="w-full h-full object-cover" /> */}
          </div>

          {/* Widget Statistique Flottant (Top Right) */}
          <div className="absolute top-0 right-4 sm:right-10 bg-[#171719] text-white p-4 rounded-xl shadow-xl z-30 min-w-37.5">
            <p className="text-[10px] text-white/65 uppercase tracking-wider">
              Membres Actifs
            </p>
            <p className="text-xl font-bold mt-1 tracking-tight">3,580</p>
            <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[9px] text-white/50">
              <span>Iberia Nomad</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </div>

          {/* Widget Onde Sonore Flottant (Middle Left) */}
          <div className="absolute bottom-1/3 left-0 bg-white border border-black/5 rounded-xl p-3 shadow-xl z-30 flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#171719] flex items-center justify-center text-white text-xs pl-0.5">
              ▶
            </div>
            <div className="flex items-center gap-0.75 h-5">
              <span className="w-0.75 h-3 bg-black/30 rounded-full" />
              <span className="w-0.75 h-5 bg-black rounded-full" />
              <span className="w-0.75 h-4 bg-black rounded-full" />
              <span className="w-0.75 h-2 bg-black/40 rounded-full" />
              <span className="w-0.75 h-5 bg-[#DD082C] rounded-full" />
              <span className="w-0.75 h-3 bg-black rounded-full" />
              <span className="w-0.75 h-4 bg-black/60 rounded-full" />
            </div>
          </div>

          {/* Élément Graphique Orange Abstrait */}
          <div className="absolute bottom-16 left-20 w-28 h-6 bg-[#FE6A35] -rotate-6 rounded-sm z-10 opacity-95" />

          {/* Badge Circulaire Flottant (Bottom Right) */}
          <div className="absolute bottom-8 right-2 sm:right-8 w-24 h-24 rounded-full bg-[#1B4B93] text-white flex flex-col items-center justify-center text-center p-2 shadow-2xl z-30 border border-white/10 rotate-12">
            <span className="text-sm font-bold tracking-tight">500+</span>
            <span className="text-[9px] uppercase tracking-wider font-medium opacity-85 leading-tight">
              Projets
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
