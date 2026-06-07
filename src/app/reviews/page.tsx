"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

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

  <div id="all-customer-love" data-section="all-customer-love">
      <TestimonialCardSixteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Regular Customer",
          company: "Local Resident",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-wearing-yellow-bandana_273609-13320.jpg",
        },
        {
          id: "2",
          name: "Michael C.",
          role: "Food Blogger",
          company: "Taste Sialkot",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/person-expressing-appreciation-their-workmates_23-2149430622.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Family Visitor",
          company: "Weekend Diner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/image-young-modern-woman-relaxing-home-sitting-chair-using-smartphone-eating-green_1258-202960.jpg",
        },
        {
          id: "4",
          name: "David K.",
          role: "Evening Hangout",
          company: "Friend Group",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-male-bartender-holding-glass-yellow-wall-drink-alcohol-job-club-bar-night-male_140725-121204.jpg",
        },
        {
          id: "5",
          name: "Fatima A.",
          role: "Shake Enthusiast",
          company: "Sweet Tooth",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-outside_23-2149042107.jpg",
        },
        {
          id: "6",
          name: "Ali M.",
          role: "New Visitor",
          company: "First Timer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-african-man-with-headphones-his-nech-listening-streaming-music_176420-12667.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "99%",
          label: "Customer Satisfaction",
        },
        {
          value: "136+",
          label: "Positive Reviews",
        },
        {
          value: "Top Rated",
          label: "Local Favorite",
        },
      ]}
      title="What Our Customers Say"
      description="Read more authentic feedback from the Snafo's family."
    />
  </div>

  <div id="review-highlights" data-section="review-highlights">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "4.9/5",
          description: "Average Rating Across Platforms",
        },
        {
          id: "m2",
          value: "136+",
          description: "Verified Customer Reviews",
        },
        {
          id: "m3",
          value: "90%",
          description: "Repeat Customer Rate Annually",
        },
      ]}
      title="Snafo's By The Numbers"
      description="Key statistics reflecting our commitment to quality, service, and customer satisfaction."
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
