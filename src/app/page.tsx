"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, Cake, Coffee, Flame, Heart, Home, MessageSquare, Smile, Sparkles, Star, Sun, Tag, Users, Utensils } from "lucide-react";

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

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Snafo's"
      description="Premium burgers, loaded fries, handcrafted shakes and unforgettable evenings in Sialkot."
      buttons={[
        {
          text: "Explore Menu",
          href: "/menu",
        },
        {
          text: "Reserve Table",
          href: "/reservations",
        },
      ]}
      videoSrc="http://img.b2bpic.net/free-photo/juicy-bacon-cheeseburger_23-2151950563.jpg?_wi=1"
      imageAlt="Slow-motion video of burger grilling, cheese melting, fries, and shakes"
      showDimOverlay={true}
      imageSrc="http://img.b2bpic.net/free-photo/juicy-bacon-cheeseburger_23-2151950563.jpg?_wi=2"
    />
  </div>

  <div id="social-proof-bar" data-section="social-proof-bar">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Loved by locals",
        "136+ Reviews",
        "Premium Fast Food",
        "Fresh Ingredients",
        "Late Night Dining",
        "Cozy Outdoor Seating",
        "Friendly Staff",
      ]}
      title="Loved by locals"
      description="Premium Fast Food with Fresh Ingredients and Late Night Dining."
    />
  </div>

  <div id="why-love-snafos" data-section="why-love-snafos">
      <FeatureCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Flavor First",
          description: "Every bite is packed with taste from our premium ingredients.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/vegan-food-cutting-boards-white-wooden-table_23-2148305742.jpg",
            imageAlt: "Juicy burger",
          },
          items: [
            {
              icon: Flame,
              text: "Signature Grills",
            },
            {
              icon: Utensils,
              text: "Fresh Ingredients",
            },
            {
              icon: Tag,
              text: "Unique Recipes",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=f33d3g",
          imageAlt: "juicy grilled burger close up",
        },
        {
          title: "Relaxed Ambience",
          description: "A peaceful place to unwind and enjoy your meal.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/adult-woman-sits-chair-with-candles-wine-glasses-outdoor-part-restaurant_146671-14424.jpg",
            imageAlt: "Cozy outdoor seating",
          },
          items: [
            {
              icon: Coffee,
              text: "Cozy Outdoors",
            },
            {
              icon: Smile,
              text: "Chill Vibes",
            },
            {
              icon: Sun,
              text: "Day & Night",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/juicy-bacon-cheeseburger_23-2151950563.jpg?_wi=3",
          imageAlt: "juicy grilled burger close up",
        },
        {
          title: "Friendly Hospitality",
          description: "Welcoming staff and attentive service make every visit special.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/group-happy-creative-colleagues-having-fun-while-toasting-with-beer-eating-pizza-office_637285-2690.jpg",
            imageAlt: "Smiling staff member serving food",
          },
          items: [
            {
              icon: HandHeart,
              text: "Professional Team",
            },
            {
              icon: MessageSquare,
              text: "Great Service",
            },
            {
              icon: Star,
              text: "Customer Focus",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/best-friends-are-chatting-laughing-with-tasty-snacks-terrace_8353-10306.jpg",
          imageAlt: "juicy grilled burger close up",
        },
        {
          title: "Made For Gatherings",
          description: "Perfect for friends and family to create shared moments.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-hairdresser-apron-making-heart-gesture-with-fingers-smiling-cheerfully-standing-green-wall_141793-64654.jpg?_wi=1",
            imageAlt: "Group of friends enjoying food outdoors",
          },
          items: [
            {
              icon: Users,
              text: "Friends & Family",
            },
            {
              icon: Sparkles,
              text: "Unforgettable Evenings",
            },
            {
              icon: Cake,
              text: "Special Occasions",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/cooking-vlogger_23-2148161769.jpg?_wi=1",
          imageAlt: "juicy grilled burger close up",
        },
      ]}
      title="Why People Love Snafo's"
      description="Experience the difference with our flavor-packed offerings and inviting atmosphere."
    />
  </div>

  <div id="customer-love" data-section="customer-love">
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
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-hairdresser-apron-making-heart-gesture-with-fingers-smiling-cheerfully-standing-green-wall_141793-64654.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael C.",
          role: "Food Blogger",
          company: "Taste Sialkot",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cooking-vlogger_23-2148161769.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Family Visitor",
          company: "Weekend Diner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/two-women-showing-defocused-shopping-bags-after-shopping-spree_23-2148673204.jpg",
        },
        {
          id: "4",
          name: "David K.",
          role: "Evening Hangout",
          company: "Friend Group",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-businessman-sitting-sofa-waiting-area_107420-95816.jpg",
        },
        {
          id: "5",
          name: "Fatima A.",
          role: "Shake Enthusiast",
          company: "Sweet Tooth",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/photo-pleasant-looking-afro-american-woman-enjoys-time-cafeteria_273609-28704.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "5 Stars",
          label: "Average Rating",
        },
        {
          value: "136+",
          label: "Happy Reviews",
        },
        {
          value: "Since 2023",
          label: "Serving Sialkot",
        },
      ]}
      title="Customer Love"
      description="Hear what our happy visitors have to say about their Snafo's experience."
    />
  </div>

  <div id="about-snafos" data-section="about-snafos">
      <AboutMetric
      useInvertedBackground={false}
      title="Built Around Great Food & Great Company"
      metrics={[
        {
          icon: Award,
          label: "Flavor-Packed",
          value: "Burgers & Fries",
        },
        {
          icon: Home,
          label: "Relaxing",
          value: "Atmosphere",
        },
        {
          icon: Heart,
          label: "Shared",
          value: "Moments",
        },
      ]}
      metricsAnimation="entrance-slide"
      description="At Snafo's, we believe memorable meals start with quality ingredients and end with meaningful moments. Whether you're grabbing a quick bite or spending the evening with friends, every detail is designed to make you feel welcome. From casual meetups to late-night cravings, Snafo's is where conversations, laughter, and great food come together."
    />
  </div>

  <div id="reservation-cta" data-section="reservation-cta">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Book Your Table"
      title="Your Table Is Waiting"
      description="Secure your spot for an unforgettable dining experience at Snafo's."
      inputPlaceholder="Your Email (for confirmation)"
      buttonText="Confirm Reservation"
      termsText="Alternatively, use the buttons below for direct contact."
      buttons={[
        {
          text: "Reserve Now",
          href: "/reservations",
        },
        {
          text: "Order Online",
          href: "/menu",
        },
        {
          text: "Call Us",
          href: "tel:+923001234567",
        },
      ]}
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
