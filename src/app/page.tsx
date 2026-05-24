"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Réservation",
          id: "#reservation",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Thawenza"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Thawenza"
      description="Cuisine traditionnelle au cœur de Tizi Ouzou. Ouvert 24h/24 pour vous servir les saveurs authentiques de Kabylie."
      buttons={[
        {
          text: "📞 Appelez-nous maintenant",
          href: "tel:0559025465",
        },
        {
          text: "📋 Réserver une table",
          href: "#reservation",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/sadj-with-other-food-table_140725-3691.jpg",
          imageAlt: "Restaurant ambiance",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893413.jpg",
          imageAlt: "Top view over food banquet",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/eggplant-roll-walnuts-onion-garlic-cream-cheese-lettuce-side-view_141793-3720.jpg",
          imageAlt: "Eggplant roll walnuts onion garlic cream cheese on lettuce side view",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-skewers-with-sliced-potatoes-onions-herbs-sprinkled-with-sumac_141793-3978.jpg",
          imageAlt: "Top view chicken skewers with sliced potatoes onions and herbs sprinkled with sumac",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-side-dishes-bowls-with-hummus-aubergine-mixture-spicy-pepper-mixture_140725-5181.jpg",
          imageAlt: "Top view of side dishes bowls with hummus aubergine mixture and spicy pepper mixture",
        },
      ]}
    />
  </div>

  <div id="why-us" data-section="why-us">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Cuisine 100% traditionnelle",
          subtitle: "Recettes ancestrales",
          category: "Qualité",
          value: "Authenticité",
        },
        {
          id: "f2",
          title: "Ouvert 24h/24",
          subtitle: "À toute heure",
          category: "Service",
          value: "Disponibilité",
        },
        {
          id: "f3",
          title: "Prix accessibles",
          subtitle: "1 000 – 2 000 DA",
          category: "Budget",
          value: "Abordable",
        },
        {
          id: "f4",
          title: "Au centre-ville",
          subtitle: "Tizi Ouzou",
          category: "Accès",
          value: "Pratique",
        },
      ]}
      title="Pourquoi Thawenza ?"
      description="L'authenticité kabyle à chaque bouchée."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Couscous Royal",
          price: "1500 DA",
          variant: "Plat",
          imageSrc: "http://img.b2bpic.net/free-photo/saj-made-from-vegetables-meat-charcoal_140725-3569.jpg",
        },
        {
          id: "p2",
          name: "Grillades Mixtes",
          price: "1800 DA",
          variant: "Plat",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-mushrooms-wooden-board_140725-761.jpg",
        },
        {
          id: "p3",
          name: "Tajine traditionnel",
          price: "1200 DA",
          variant: "Plat",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-crackers-cakes-with-cranberries-top-inside-colored-plate_140725-29770.jpg",
        },
        {
          id: "p4",
          name: "Dessert maison",
          price: "500 DA",
          variant: "Boisson/Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-dessert-plate-with-tea-plants-high-angle-view-white-wooden-background_176474-3765.jpg",
        },
        {
          id: "p5",
          name: "Salade de saison",
          price: "600 DA",
          variant: "Entrée",
          imageSrc: "http://img.b2bpic.net/free-photo/greek-salad_23-2151992930.jpg",
        },
        {
          id: "p6",
          name: "Pain traditionnel",
          price: "200 DA",
          variant: "Accompagnement",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-delicous-fresh-baked-pastries-kumquats-with-stem-red-stripped-towel-cheese-flour-shaped-heart-form-cutting-board-dark-blackground_140725-96915.jpg",
        },
      ]}
      title="Nos Spécialités"
      description="Découvrez notre sélection de plats traditionnels préparés avec amour."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Ahmed",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-talking-by-lunch_1098-14622.jpg",
        },
        {
          id: "t2",
          name: "Fatima",
          imageSrc: "http://img.b2bpic.net/free-photo/he-is-satisfied-from-his-life_329181-2789.jpg",
        },
        {
          id: "t3",
          name: "Yacine",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-having-lipstick-stains-face_273609-41773.jpg",
        },
        {
          id: "t4",
          name: "Nora",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-conversating-restaurant_23-2148006709.jpg",
        },
        {
          id: "t5",
          name: "Karim",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-casual-african-man_171337-7357.jpg",
        },
      ]}
      cardTitle="4.6 ★ sur Google · 42 avis clients"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Quels sont vos horaires ?",
          content: "Nous sommes ouverts 24h/24, 7j/7.",
        },
        {
          id: "q2",
          title: "Faut-il réserver ?",
          content: "Il est conseillé de réserver, surtout les week-ends.",
        },
        {
          id: "q3",
          title: "Où êtes-vous situés ?",
          content: "Nous sommes sur l'Av. Larbi Ben M'hidi, Tizi Ouzou.",
        },
      ]}
      title="Questions Fréquentes"
      description="Besoin d'informations supplémentaires ?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="location" data-section="location">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Contactez-nous"
      tag="0559 02 54 65"
      metrics={[
        {
          id: "m1",
          value: "Adresse",
          description: "Av. Larbi Ben M'hidi, Tizi Ouzou",
        },
        {
          id: "m2",
          value: "Téléphone",
          description: "0559 02 54 65",
        },
        {
          id: "m3",
          value: "Horaire",
          description: "Ouvert 24h/24",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="reservation" data-section="reservation">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Réservez votre table"
      description="Réservez dès maintenant pour une expérience authentique."
      imageSrc="http://img.b2bpic.net/free-photo/ornate-windows-art-nouveau-style-with-stained-glass_23-2150975601.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Liens",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Réservation",
              href: "#reservation",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Légal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Thawenza"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
