"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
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

  <div id="contact-us" data-section="contact-us">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Contact Snafo's"
      description="Have questions, feedback, or need assistance? Reach out to us, and our friendly team will be happy to help."
      inputPlaceholder="Your Message"
      buttonText="Send Message"
      termsText="You can also reach us via phone: +923001234567 or email: info@snafos.com"
    />
  </div>

  <div id="location-hours" data-section="location-hours">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "loc",
          value: "Sialkot",
          description: "Main Branch, ABC Street, Sialkot",
        },
        {
          id: "open",
          value: "12 PM - 2 AM",
          description: "Daily (Late Night Dining)",
        },
        {
          id: "phone",
          value: "+923001234567",
          description: "Call for inquiries",
        },
      ]}
      title="Visit Us"
      description="Find us at our Sialkot location and check our opening hours."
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
