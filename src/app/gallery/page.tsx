"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';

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

  <div id="food-gallery" data-section="food-gallery">
      <BlogCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Delicious Creations"
      description="A visual feast of our signature burgers, loaded fries, and handcrafted beverages. See what makes Snafo's special."
      blogs={[
        {
          id: "g1",
          category: "Burgers",
          title: "The Special Grilled Burger Up Close",
          excerpt: "Witness the perfect grill marks and juicy patty.",
          imageSrc: "http://img.b2bpic.net/free-photo/burger-buns-with-sesame-top_140725-3343.jpg",
          imageAlt: "Special Grilled Burger",
          authorName: "Snafo's Kitchen",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=2sx7ur",
          date: "2024-07-20",
        },
        {
          id: "g2",
          category: "Fries",
          title: "Mouth-watering Loaded Fries",
          excerpt: "Layers of cheese, sauce, and toppings.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-eating-dish-poutine_23-2149486022.jpg",
          imageAlt: "Loaded Fries",
          authorName: "Snafo's Kitchen",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=homdus",
          date: "2024-07-20",
        },
        {
          id: "g3",
          category: "Shakes",
          title: "Creamy Chocolate Shake Perfection",
          excerpt: "Indulge in our rich and decadent shakes.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-desserts-jars-with-pretzels-donuts_23-2148603232.jpg",
          imageAlt: "Chocolate Shake",
          authorName: "Snafo's Kitchen",
          authorAvatar: "http://img.b2bpic.net/free-vector/burger-hotdog-logo-design_474888-2240.jpg",
          date: "2024-07-20",
        },
        {
          id: "g4",
          category: "Mocktails",
          title: "Refreshing Berry Blast Mocktail",
          excerpt: "A vibrant and fresh drink for any time.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-red-blue-smoothies_23-2148303013.jpg",
          imageAlt: "Berry Blast Mocktail",
          authorName: "Snafo's Kitchen",
          authorAvatar: "http://img.b2bpic.net/free-vector/burger-line-art-icon-set_80328-58.jpg",
          date: "2024-07-20",
        },
        {
          id: "g5",
          category: "Ambience",
          title: "Cozy Outdoor Seating",
          excerpt: "The perfect spot to hang out with friends.",
          imageSrc: "http://img.b2bpic.net/free-photo/how-is-rich-people-have-supper-prepared-desk-waiting-food-visitors-evening-time_146671-14412.jpg",
          imageAlt: "Cozy Outdoor Seating",
          authorName: "Snafo's Kitchen",
          authorAvatar: "http://img.b2bpic.net/free-photo/eat-eating-ordering-food-concept_53876-120787.jpg",
          date: "2024-07-20",
        },
        {
          id: "g6",
          category: "Friends",
          title: "Shared Moments at Snafo's",
          excerpt: "Laughter, conversations, and great food.",
          imageSrc: "http://img.b2bpic.net/free-photo/funny-time-with-best-friend_329181-2903.jpg",
          imageAlt: "Friends Enjoying Food",
          authorName: "Snafo's Kitchen",
          authorAvatar: "http://img.b2bpic.net/free-photo/funny-3d-illustration-cartoon-teenage-girl_183364-80139.jpg",
          date: "2024-07-20",
        },
      ]}
    />
  </div>

  <div id="instagram-wall" data-section="instagram-wall">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "User Content",
        "Foodie Favorites",
        "Hangout Vibes",
        "Late Night Bites",
        "Friends & Family",
        "Sialkot Eats",
        "#SnafosMoments",
      ]}
      title="Your #SnafosMoments"
      description="See how our community enjoys Snafo's. Share your moments with #SnafosMoments!"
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
