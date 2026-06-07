"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="medium"
        sizing="medium"
        background="aurora"
        cardStyle="outline"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Gallery",
          id: "/gallery",
        },
        {
          name: "Reviews",
          id: "/reviews",
        },
        {
          name: "Reservations",
          id: "/reservations",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=f33d3g"
      logoAlt="Snafo's Logo"
      brandName="Snafo's"
      button={{
        text: "Order Online",
        href: "/menu",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="menu-items" data-section="menu-items">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "burger-grilled",
          name: "Special Grilled Burger",
          price: "PKR 950",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-burgers-counter-with-cutlery_23-2148784468.jpg",
          imageAlt: "Special Grilled Burger",
        },
        {
          id: "burger-classic",
          name: "Classic Beef Burger",
          price: "PKR 850",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-waitress-with-delicious-serving-dishes_23-2147874477.jpg",
          imageAlt: "Classic Beef Burger",
        },
        {
          id: "burger-chicken",
          name: "Chicken Burger",
          price: "PKR 750",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-tasty-chicken-sandwich-with-green-salad-vegetables-inside-plate-wooden-cream-floor-hamburger-fast-food-bun-burger_140725-40892.jpg",
          imageAlt: "Chicken Burger",
        },
        {
          id: "fries-cheese",
          name: "Cheese Loaded Fries",
          price: "PKR 500",
          imageSrc: "http://img.b2bpic.net/free-photo/teriyaki-chicken-burger_1339-3593.jpg",
          imageAlt: "Cheese Loaded Fries",
        },
        {
          id: "fries-spicy",
          name: "Spicy Loaded Fries",
          price: "PKR 550",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-tasty-french-fries-with-sauces-black_140725-104473.jpg",
          imageAlt: "Spicy Loaded Fries",
        },
        {
          id: "shake-chocolate",
          name: "Chocolate Shake",
          price: "PKR 400",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-cake-glass-assortment_23-2149030753.jpg",
          imageAlt: "Chocolate Shake",
        },
        {
          id: "shake-oreo",
          name: "Oreo Shake",
          price: "PKR 450",
          imageSrc: "http://img.b2bpic.net/free-photo/cocoa-glass-table_23-2147985569.jpg",
          imageAlt: "Oreo Shake",
        },
        {
          id: "shake-vanilla",
          name: "Vanilla Shake",
          price: "PKR 380",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-holding-board-with-dessert_23-2149214717.jpg",
          imageAlt: "Vanilla Shake",
        },
        {
          id: "mocktail-berry",
          name: "Berry Blast Mocktail",
          price: "PKR 420",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-fresh-cranberry-juice-inside-can-dark-bar-fruit-drink-photo-color_140725-92851.jpg",
          imageAlt: "Berry Blast Mocktail",
        },
        {
          id: "mocktail-citrus",
          name: "Citrus Mint Mocktail",
          price: "PKR 390",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-green-mojito-with-lemon_114579-4361.jpg",
          imageAlt: "Citrus Mint Mocktail",
        },
        {
          id: "mocktail-tropical",
          name: "Tropical Fusion Mocktail",
          price: "PKR 410",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-mai-thai-cocktail-pool-family-hotel-ko-samui-thailand_1258-181.jpg",
          imageAlt: "Tropical Fusion Mocktail",
        },
      ]}
      title="Explore Our Flavor-Packed Menu"
      description="From sizzling burgers to handcrafted shakes, discover your next craving."
    />
  </div>

  <div id="menu-faq" data-section="menu-faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Are there vegetarian options?",
          content: "Yes, we offer several delicious vegetarian options, including a veggie burger and plant-based loaded fries.",
        },
        {
          id: "q2",
          title: "Do you offer gluten-free items?",
          content: "While we strive to accommodate, our kitchen handles wheat. Please speak to our staff for options with less gluten.",
        },
        {
          id: "q3",
          title: "Where do you source your ingredients?",
          content: "We prioritize local suppliers for fresh, high-quality ingredients whenever possible to support our community.",
        },
      ]}
      sideTitle="Menu & Ingredients FAQ"
      sideDescription="Find answers to common questions about our dishes, ingredients, and dietary options."
      faqsAnimation="entrance-slide"
      textPosition="left"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Snafo's"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Menu",
              href: "/menu",
            },
            {
              label: "Gallery",
              href: "/gallery",
            },
            {
              label: "About Us",
              href: "/about",
            },
            {
              label: "Reviews",
              href: "/reviews",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com/snafos",
            },
            {
              label: "Google Maps",
              href: "https://maps.app.goo.gl/example",
            },
            {
              label: "Reservations",
              href: "/reservations",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          title: "Hours",
          items: [
            {
              label: "Daily",
              href: "#",
            },
            {
              label: "12 PM - 2 AM",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Snafo's. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
