"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Landmark,
  PlayCircle,
  Target,
  Lightbulb,
  Rocket,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Handshake,
  Database,
  MessageCircle,
  Zap,
  UserCheck,
  BookOpen,
  Users,
  ClipboardCheck,
  Sparkles,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import dynamic from "next/dynamic";

const Silk = dynamic(() => import("@/components/silk"), { ssr: false });

export default function Home() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-background flex flex-col items-center">
      {/* ── Navigation ── */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <Image src="/logo-icon.png" alt="Afrogate Institute" width={40} height={40} className="rounded-xl" />
          <span className="text-xl font-bold tracking-tight text-foreground hidden sm:inline">
            Afrogate Institute
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-muted-foreground">
          <a href="#solutions" className="hover:text-primary transition-colors">
            {t("nav.solutions")}
          </a>
          <a
            href="#methodology"
            className="hover:text-primary transition-colors"
          >
            {t("nav.methodology")}
          </a>
          <a href="#about" className="hover:text-primary transition-colors">
            {t("nav.about")}
          </a>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href="https://educated.afrogate-institute.dz"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              className="hidden sm:flex border-primary/20 hover:bg-primary/5 hover:text-primary"
            >
              {t("nav.login")}
            </Button>
          </a>
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25">
            {t("nav.contact")}
          </Button>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative w-full overflow-hidden">
        {/* Silk WebGL Background */}
        <div className="absolute inset-0 -z-10">
          <Silk speed={3} scale={1} color="#3300ff" noiseIntensity={1.5} rotation={0} />
        </div>
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/70 to-background" />

        <div className="max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col gap-8 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium w-fit border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            {t("hero.badge")}
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
            {t("hero.title")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-500">
              {t("hero.titleHighlight")}
            </span>
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
            {t("hero.description")}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/30 group"
            >
              {t("hero.cta")}
              <ArrowRight className="ms-2 w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="w-full sm:w-auto text-lg h-14 px-8 hover:bg-transparent hover:text-primary group"
            >
              <PlayCircle className="me-2 w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              {t("hero.ctaSecondary")}
            </Button>
          </div>

          <div className="pt-8 border-t border-border mt-4 flex items-center gap-6 text-sm text-muted-foreground font-medium">
            <span>{t("hero.trust")}</span>
            <div className="flex gap-4 opacity-50 grayscale">
              <div className="h-6 w-24 bg-foreground/20 rounded" />
              <div className="h-6 w-24 bg-foreground/20 rounded" />
            </div>
          </div>
        </motion.div>

        {/* Hero Visual — Educated Platform Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full max-w-md lg:max-w-lg relative"
        >
          <div className="relative w-full rounded-3xl bg-gradient-to-tr from-card to-background border border-border shadow-2xl p-6 flex flex-col gap-5 overflow-hidden">
            <div className="absolute top-0 end-0 w-64 h-64 bg-primary/10 rounded-bl-full blur-[60px]" />
            {/* Header */}
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <GraduationCap className="text-primary w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  Educated Platform
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("educated.subtitle")}
                </p>
              </div>
            </div>
            {/* Feature cards */}
            <div className="space-y-3 relative z-10">
              {[
                { icon: BookOpen, colorClass: "bg-blue-500/10 text-blue-600", key: "data" },
                { icon: Users, colorClass: "bg-emerald-500/10 text-emerald-600", key: "communication" },
                { icon: Award, colorClass: "bg-amber-500/10 text-amber-600", key: "automation" },
                { icon: Sparkles, colorClass: "bg-purple-500/10 text-purple-600", key: "personalization" },
              ].map(({ icon: Icon, colorClass, key }) => (
                <div
                  key={key}
                  className="w-full bg-background rounded-xl border border-border flex items-center px-4 py-3 gap-4 hover:border-primary/30 hover:shadow-sm transition-all"
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground leading-tight truncate">
                      {t(`educated.${key}.title`)}
                    </p>
                    <p className="text-xs text-muted-foreground leading-tight mt-0.5 line-clamp-1">
                      {t(`educated.${key}.sub`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {/* CTA */}
            <div className="relative z-10">
              <a
                href="https://educated.afrogate-institute.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button className="w-full py-5 text-sm bg-foreground hover:bg-foreground/90 text-background gap-2 group">
                  {t("nav.login")}
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
        </div>
      </section>

      {/* ── Market Segmentation / Solutions ── */}
      <section id="solutions" className="w-full bg-card border-y border-border py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              {t("solutions.title")}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t("solutions.description")}
            </p>
          </div>

          <Tabs defaultValue="b2b" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-muted/50 border border-border border-b-0 rounded-b-none rounded-t-2xl">
              <TabsTrigger
                value="b2b"
                className="py-4 data-[state=active]:bg-card data-[state=active]:shadow-sm rounded-xl text-base gap-2"
              >
                <Building2 className="w-5 h-5" />
                {t("solutions.b2b.tab")}
              </TabsTrigger>
              <TabsTrigger
                value="b2g"
                className="py-4 data-[state=active]:bg-card data-[state=active]:shadow-sm rounded-xl text-base gap-2"
              >
                <Landmark className="w-5 h-5" />
                {t("solutions.b2g.tab")}
              </TabsTrigger>
              <TabsTrigger
                value="b2c"
                className="py-4 data-[state=active]:bg-card data-[state=active]:shadow-sm rounded-xl text-base gap-2"
              >
                <GraduationCap className="w-5 h-5" />
                {t("solutions.b2c.tab")}
              </TabsTrigger>
            </TabsList>

            <div className="border border-border bg-card rounded-b-2xl p-8 md:p-12 shadow-sm">
              {/* B2B */}
              <TabsContent value="b2b" className="mt-0">
                <SolutionTab
                  icon={<Building2 className="w-8 h-8" />}
                  iconBg="bg-blue-500/10 text-blue-600"
                  dotColor="bg-primary"
                  title={t("solutions.b2b.title")}
                  description={t("solutions.b2b.description")}
                  features={[
                    t("solutions.b2b.features.0"),
                    t("solutions.b2b.features.1"),
                    t("solutions.b2b.features.2"),
                    t("solutions.b2b.features.3"),
                  ]}
                  cta={t("solutions.b2b.cta")}
                  ctaClass="bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20"
                  imageSrc="/b2b.png"
                  imageAlt={t("solutions.b2b.imageAlt")}
                />
              </TabsContent>

              {/* B2G */}
              <TabsContent value="b2g" className="mt-0">
                <SolutionTab
                  icon={<Landmark className="w-8 h-8" />}
                  iconBg="bg-emerald-500/10 text-emerald-600"
                  dotColor="bg-emerald-500"
                  title={t("solutions.b2g.title")}
                  description={t("solutions.b2g.description")}
                  features={[
                    t("solutions.b2g.features.0"),
                    t("solutions.b2g.features.1"),
                    t("solutions.b2g.features.2"),
                    t("solutions.b2g.features.3"),
                  ]}
                  cta={t("solutions.b2g.cta")}
                  ctaClass="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20"
                  imageSrc="/b2g.png"
                  imageAlt={t("solutions.b2g.imageAlt")}
                />
              </TabsContent>

              {/* B2C */}
              <TabsContent value="b2c" className="mt-0">
                <SolutionTab
                  icon={<GraduationCap className="w-8 h-8" />}
                  iconBg="bg-amber-500/10 text-amber-600"
                  dotColor="bg-amber-500"
                  title={t("solutions.b2c.title")}
                  description={t("solutions.b2c.description")}
                  features={[
                    t("solutions.b2c.features.0"),
                    t("solutions.b2c.features.1"),
                    t("solutions.b2c.features.2"),
                    t("solutions.b2c.features.3"),
                  ]}
                  cta={t("solutions.b2c.cta")}
                  ctaClass="bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/20"
                  imageSrc="/b2c.png"
                  imageAlt={t("solutions.b2c.imageAlt")}
                />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      {/* ── Methodology ── */}
      <section
        id="methodology"
        className="w-full py-24 bg-gradient-to-b from-background to-card"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              {t("methodology.title")}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t("methodology.description")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[Target, Lightbulb, Rocket].map((Icon, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative group"
              >
                <div className="rounded-2xl border border-border bg-card p-8 h-full hover:shadow-lg hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-4xl font-black text-primary/20 group-hover:text-primary/40 transition-colors">
                      {t(`methodology.steps.${i}.number`)}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {t(`methodology.steps.${i}.title`)}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(`methodology.steps.${i}.description`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="w-full py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
                {t("about.title")}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {t("about.description")}
              </p>

              <div className="space-y-6">
                <div className="rounded-xl border border-border p-6 bg-background">
                  <h3 className="font-bold text-foreground mb-2">
                    {t("about.mission.title")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("about.mission.text")}
                  </p>
                </div>
                <div className="rounded-xl border border-border p-6 bg-background">
                  <h3 className="font-bold text-foreground mb-2">
                    {t("about.vision.title")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("about.vision.text")}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-3 gap-6"
            >
              {(["programs", "sectors", "satisfaction"] as const).map((key) => (
                <div
                  key={key}
                  className="rounded-2xl border border-border bg-background p-6 text-center hover:shadow-md hover:border-primary/30 transition-all"
                >
                  <div className="text-3xl md:text-4xl font-black text-primary mb-2">
                    {t(`about.stats.${key}Value`)}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {t(`about.stats.${key}`)}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Partners ── */}
      <section className="w-full py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Handshake className="w-10 h-10 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            {t("partners.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-12">
            {t("partners.description")}
          </p>

          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-16 w-36 rounded-xl border border-border bg-card flex items-center justify-center opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
              >
                <div className="h-6 w-24 bg-foreground/15 rounded" />
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            className="border-primary/30 text-primary hover:bg-primary/5"
          >
            {t("partners.cta")}
            <ArrowRight className="ms-2 w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="w-full bg-foreground text-background py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Image src="/logo-icon.png" alt="Afrogate Institute" width={32} height={32} className="rounded-lg" />
                <span className="font-bold text-lg">Afrogate Institute</span>
              </div>
              <p className="text-sm opacity-70 leading-relaxed">
                {t("footer.description")}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">{t("footer.quickLinks")}</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li>
                  <a href="#solutions" className="hover:opacity-100 transition-opacity">
                    {t("nav.solutions")}
                  </a>
                </li>
                <li>
                  <a href="#methodology" className="hover:opacity-100 transition-opacity">
                    {t("nav.methodology")}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:opacity-100 transition-opacity">
                    {t("nav.about")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">{t("footer.services")}</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li>{t("footer.corporateTraining")}</li>
                <li>{t("footer.publicSector")}</li>
                <li>{t("footer.certifications")}</li>
                <li>
                  <a
                    href="https://educated.afrogate-institute.dz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-100 transition-opacity"
                  >
                    {t("footer.elearning")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">{t("footer.contact")}</h4>
              <ul className="space-y-3 text-sm opacity-70">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  {t("footer.address")}
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0" />
                  {t("footer.email")}
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0" />
                  {t("footer.phone")}
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm opacity-50">
            <span>
              © {new Date().getFullYear()} Afrogate Institute.{" "}
              {t("footer.rights")}
            </span>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-100 transition-opacity">
                {t("footer.privacy")}
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                {t("footer.terms")}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ── Extracted Solution Tab Component ── */
function SolutionTab({
  icon,
  iconBg,
  dotColor,
  title,
  description,
  features,
  cta,
  ctaClass,
  imageSrc,
  imageAlt,
}: {
  icon: React.ReactNode;
  iconBg: string;
  dotColor: string;
  title: string;
  description: string;
  features: string[];
  cta: string;
  ctaClass: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <div className="flex flex-col md:flex-row gap-12 items-start">
      <div className="flex-1 space-y-6">
        <div
          className={`inline-flex items-center justify-center p-3 rounded-xl mb-2 ${iconBg}`}
        >
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>
        <ul className="space-y-3 pt-4 border-t border-border">
          {features.map((feature, i) => (
            <li
              key={i}
              className="flex items-center gap-3 text-foreground font-medium"
            >
              <div className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
              {feature}
            </li>
          ))}
        </ul>
        <div className="pt-6">
          <Button className={ctaClass}>{cta}</Button>
        </div>
      </div>
      <div className="flex-1 w-full bg-muted rounded-2xl aspect-[4/3] border border-border relative overflow-hidden">
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
      </div>
    </div>
  );
}
