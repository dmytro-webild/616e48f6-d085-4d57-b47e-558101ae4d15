"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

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

  <div id="reservation-form" data-section="reservation-form">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Secure Your Spot"
      title="Book Your Table at Snafo's"
      description="Planning a gathering? Reserve your table for a seamless and delightful dining experience. For immediate assistance, call us directly."
      inputPlaceholder="Your Name / Party Size (e.g. John Doe / 4)"
      buttonText="Confirm Reservation"
      termsText="Please provide your details, and we'll confirm your reservation via email/phone. You can also:"
      buttons={[
        {
          text: "Call Us Now",
          href: "tel:+923001234567",
        },
        {
          text: "WhatsApp Us",
          href: "https://wa.me/923001234567",
        },
      ]}
    />
  </div>

  <div id="reservation-faq" data-section="reservation-faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "rf1",
          title: "How far in advance should I book?",
          content: "We recommend booking at least 24 hours in advance, especially for weekend evenings, to ensure your preferred time.",
        },
        {
          id: "rf2",
          title: "Can I book for a large group?",
          content: "Yes, for groups larger than 8, please contact us directly via phone or email so we can best accommodate you.",
        },
        {
          id: "rf3",
          title: "Do you accept walk-ins?",
          content: "Walk-ins are always welcome, but seating is subject to availability. Reservations are highly recommended for peak hours.",
        },
      ]}
      sideTitle="Reservation FAQs"
      sideDescription="Common questions about booking a table, group sizes, and special requests."
      faqsAnimation="entrance-slide"
      textPosition="right"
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
