"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TeamCardSix from '@/components/sections/team/TeamCardSix';
import { Award, Star, Users } from "lucide-react";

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

  <div id="our-story" data-section="our-story">
      <AboutMetric
      useInvertedBackground={false}
      title="Our Story: Built Around Great Food & Great Company"
      metrics={[
        {
          icon: Star,
          label: "Since",
          value: "2023",
        },
        {
          icon: Award,
          label: "Quality",
          value: "Guaranteed",
        },
        {
          icon: Users,
          label: "Community",
          value: "Focused",
        },
      ]}
      metricsAnimation="entrance-slide"
      description="Snafo's started with a simple vision: to create a premium social food destination where great burgers, loaded fries, shakes, and late-night vibes come together. We're not just serving fast food; we're crafting experiences."
    />
  </div>

  <div id="our-team" data-section="our-team">
      <TeamCardSix
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      members={[
        {
          id: "m1",
          name: "Ahmed Khan",
          role: "Head Chef",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-casual-wear-home_624325-4164.jpg",
        },
        {
          id: "m2",
          name: "Sara Ali",
          role: "Restaurant Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/man-talking_23-2148006272.jpg",
        },
        {
          id: "m3",
          name: "Usman Tariq",
          role: "Lead Server",
          imageSrc: "http://img.b2bpic.net/free-photo/cool-student-man-notebook_1149-1788.jpg",
        },
        {
          id: "m4",
          name: "Maria Iqbal",
          role: "Beverage Specialist",
          imageSrc: "http://img.b2bpic.net/free-photo/young-cool-waiter-black-cap-apron-standing-holding-tray-with-cup-coffee-while-dreamily-looking-camera-cafe_574295-3440.jpg",
        },
      ]}
      title="Meet Our Friendly Team"
      description="The passionate faces behind Snafo's, dedicated to serving you with a smile and ensuring a wonderful experience."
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
