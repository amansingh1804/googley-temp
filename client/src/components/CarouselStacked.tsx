import React from "react";
import { CoverflowCarousel, CoverflowSlide } from "./CoverflowCarousel";

const slides: CoverflowSlide[] = [
  {
    title: "White Story RK",
    subtitle: "An elegant fashion & apparel storefront engineered for modern brand storytelling and online shopping.",
    src: "/works/1.jpeg",
    alt: "White Story RK",
    url: "https://whitestoryrk.com",
    meta: [
      { label: "Platform", value: "Shopify" },
      { label: "Category", value: "E-Commerce" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "Lamont",
    subtitle: "A high-end corporate digital surface featuring refined layout geometry and responsive interactions.",
    src: "/works/2.jpeg",
    alt: "Lamont",
    url: "https://www.lamont.co.in/",
    meta: [
      { label: "Platform", value: "React" },
      { label: "Category", value: "Corporate Website" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "Eco Carry",
    subtitle: "A sustainable product showcase highlighting eco-conscious materials, brand story, and direct ordering.",
    src: "/works/3.jpeg",
    alt: "Eco Carry",
    url: "https://ecocarry.co",
    meta: [
      { label: "Platform", value: "Webflow" },
      { label: "Category", value: "Sustainable Brand" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "Auramed Enterprise",
    subtitle: "A medical and healthcare enterprise portal delivering clinical clarity, service breakdowns, and trust.",
    src: "/works/4.jpeg",
    alt: "Auramed Enterprise",
    url: "https://www.auramedenterprise.com/",
    meta: [
      { label: "Platform", value: "WordPress" },
      { label: "Category", value: "Healthcare Portal" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "My House Mart",
    subtitle: "A high-volume home & living marketplace optimized for intuitive product discovery and checkout.",
    src: "/works/5.jpeg",
    alt: "My House Mart",
    url: "https://myhousemart.shop",
    meta: [
      { label: "Platform", value: "Shopify" },
      { label: "Category", value: "Home Marketplace" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "Cartonlux",
    subtitle: "A custom B2B packaging solutions platform engineered for specification quotes and global logistics.",
    src: "/works/6.jpeg",
    alt: "Cartonlux",
    url: "https://www.cartonlux.com.au/",
    meta: [
      { label: "Platform", value: "Next.js" },
      { label: "Category", value: "B2B Solutions" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "The Brown",
    subtitle: "A rich aesthetic digital experience for a boutique culinary & lifestyle brand, crafted with fluid motion.",
    src: "/works/7.jpeg",
    alt: "The Brown",
    url: "https://thebrown.co.in/",
    meta: [
      { label: "Platform", value: "Framer" },
      { label: "Category", value: "Culinary & Lifestyle" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "Hiva Jewels",
    subtitle: "A luxury fine jewelry storefront featuring high-resolution craftsmanship display and bespoke buyer workflows.",
    src: "/works/8.jpeg",
    alt: "Hiva Jewels",
    url: "https://hivajewels.com",
    meta: [
      { label: "Platform", value: "Shopify" },
      { label: "Category", value: "Luxury Jewelry" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    title: "The Sleepstore",
    subtitle: "A D2C sleep & ergonomic comfort storefront featuring an interactive pillow finder, guided product discovery, and fast checkout.",
    src: "/works/9.jpeg",
    alt: "The Sleepstore",
    url: "https://thesleepstore.in/",
    meta: [
      { label: "Platform", value: "Shopify" },
      { label: "Category", value: "Sleep & Bedding D2C" },
      { label: "Year", value: "2026" }
    ]
  },
  {
    title: "Table Company",
    subtitle: "A luxury tableware & gifting storefront showcasing curated dinnerware, serveware, and bespoke personalized dining collections.",
    src: "/works/10.jpeg",
    alt: "Table Company",
    url: "https://tablecompany.co/",
    meta: [
      { label: "Platform", value: "Shopify" },
      { label: "Category", value: "Luxury Tableware" },
      { label: "Year", value: "2026" }
    ]
  },
  {
    title: "Klean Gypsy",
    subtitle: "A playful pet care & lifestyle D2C storefront crafted for dog accessories, grooming essentials, and custom brand storytelling.",
    src: "/works/11.jpeg",
    alt: "Klean Gypsy",
    url: "https://kleangypsy.com/",
    meta: [
      { label: "Platform", value: "Shopify" },
      { label: "Category", value: "Pet Care D2C" },
      { label: "Year", value: "2026" }
    ]
  },
  {
    title: "Ellore",
    subtitle: "A custom web experience currently under active development. Preview the build walkthrough in motion.",
    src: "",
    video: "https://ik.imagekit.io/7nsyhy1fv/Screen%20Recording%202026-12-22%20004358.mp4",
    alt: "Ellore preview video",
    status: "Under Development",
    meta: [
      { label: "Status", value: "Under Development" },
      { label: "Category", value: "Custom Build" },
      { label: "Year", value: "2026" }
    ]
  }
];

export function CarouselStacked() {
  return (
    <CoverflowCarousel
      slides={slides}
      rotate={40}
      depth={0.65}
      perspective={3.2}
      falloff={0.6}
      cardWidth="clamp(260px, 34vw, 440px)"
      gap={0.06}
      loop={true}
      showCaption={true}
      showPagination={true}
      showNavigation={true}
    />
  );
}
