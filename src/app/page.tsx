"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { MessageCircle, PenTool, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Elevate"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background="gradient-bars"
      title="Elevate Your Real Estate Success with AI"
      description="Stop losing leads to missed inquiries. We automate your client interactions and create stunning, AI-driven content that wins listings."
      leftCarouselItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/a-futuristic-ai-powered-real-estate-dash-1774947964832-60148622.png?_wi=1",
          imageAlt: "AI Dashboard",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/abstract-ai-networking-connection-in-rea-1774947930453-2dba9473.png?_wi=1",
          imageAlt: "Networking",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/friendly-chatbot-interface-helping-real--1774947930743-d60ea592.png?_wi=1",
          imageAlt: "Chatbot",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/generative-ai-workspace-creating-beautif-1774947933309-e4f833d2.png?_wi=1",
          imageAlt: "Workspace",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/a-futuristic-ai-powered-real-estate-dash-1774947964832-60148622.png?_wi=2",
          imageAlt: "Dashboard Detail",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/abstract-ai-networking-connection-in-rea-1774947930453-2dba9473.png?_wi=2",
          imageAlt: "Connection",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/a-futuristic-ai-powered-real-estate-dash-1774947964832-60148622.png?_wi=3",
          imageAlt: "Interface",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/friendly-chatbot-interface-helping-real--1774947930743-d60ea592.png?_wi=2",
          imageAlt: "Service",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/generative-ai-workspace-creating-beautif-1774947933309-e4f833d2.png?_wi=2",
          imageAlt: "Strategy",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/abstract-ai-networking-connection-in-rea-1774947930453-2dba9473.png?_wi=3",
          imageAlt: "High-Tech",
        },
      ]}
      buttons={[
        {
          text: "Start Automating",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-with-crossed-arms_23-2147955274.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/good-portrait-photo-senior-businessman-spacious-room-with-plants-holding-reading-documents_146671-14551.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/scenes-young-adult-business-company-office-worker-using-work-computer-analyze-charts-serious-confident-financial-advisor-reviewing-management-statistics-startup-project_482257-40375.jpg",
          alt: "User 4",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/friendly-chatbot-interface-helping-real--1774947930743-d60ea592.png",
          alt: "User 5",
        },
      ]}
      avatarText="Trusted by 500+ agencies"
      marqueeItems={[
        {
          type: "text",
          text: "AI Automation",
        },
        {
          type: "text",
          text: "Lead Conversion",
        },
        {
          type: "text",
          text: "Content Generation",
        },
        {
          type: "text",
          text: "Real Estate Growth",
        },
        {
          type: "text",
          text: "Smart Workflows",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Two Core Solutions for Growth"
      description="Our agency focuses on two high-leverage areas to accelerate your real estate business efficiency."
      bulletPoints={[
        {
          title: "AI Lead & Inquiry Automation",
          description: "Never miss a lead. Our AI handles initial inquiries, follow-ups, and scheduling in real-time.",
          icon: Zap,
        },
        {
          title: "Top-Tier Content Creation",
          description: "Generate high-converting property descriptions, social posts, and marketing visuals instantly.",
          icon: PenTool,
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/friendly-chatbot-interface-helping-real--1774947930743-d60ea592.png?_wi=3"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "24/7 Response System",
          tags: [
            "AI",
            "Speed",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/friendly-chatbot-interface-helping-real--1774947930743-d60ea592.png?_wi=4",
        },
        {
          id: "f2",
          title: "Intelligent Lead Qualification",
          tags: [
            "Leads",
            "Growth",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/generative-ai-workspace-creating-beautif-1774947933309-e4f833d2.png?_wi=3",
        },
        {
          id: "f3",
          title: "Automated Market Content",
          tags: [
            "Content",
            "Marketing",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BhilgI0sVOTaVpJMQlY4EkeqN6/a-futuristic-ai-powered-real-estate-dash-1774947964832-60148622.png?_wi=4",
        },
      ]}
      title="Why Real Estate Leaders Choose Elevate"
      description="Transform your agency's efficiency and conversion rates."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Game changer",
          quote: "My lead conversion rates doubled in just 30 days.",
          name: "Sarah Miller",
          role: "Broker",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-with-crossed-arms_23-2147955274.jpg?_wi=1",
        },
        {
          id: "2",
          title: "Incredible service",
          quote: "The content creation saves us hours every single day.",
          name: "Marcus Chen",
          role: "Owner",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
        },
        {
          id: "3",
          title: "Reliable automation",
          quote: "I finally don't worry about follow-ups.",
          name: "Elena Rodriguez",
          role: "Agent",
          imageSrc: "http://img.b2bpic.net/free-photo/good-portrait-photo-senior-businessman-spacious-room-with-plants-holding-reading-documents_146671-14551.jpg",
        },
        {
          id: "4",
          title: "Exceeded expectations",
          quote: "Best investment we've made this year.",
          name: "David Kim",
          role: "Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/scenes-young-adult-business-company-office-worker-using-work-computer-analyze-charts-serious-confident-financial-advisor-reviewing-management-statistics-startup-project_482257-40375.jpg",
        },
        {
          id: "5",
          title: "Scalable growth",
          quote: "Efficient, powerful, and truly game-changing for our team.",
          name: "Laura Vance",
          role: "Principal",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-with-crossed-arms_23-2147955274.jpg?_wi=2",
        },
      ]}
      title="Results You Can Trust"
      description="Real estate businesses just like yours are scaling faster with Elevate."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How does integration work?",
          content: "We sync directly with your CRM and lead portals.",
        },
        {
          id: "q2",
          title: "Is the content customizable?",
          content: "Yes, we tune our AI to match your specific brand tone.",
        },
        {
          id: "q3",
          title: "What tools are included?",
          content: "We use custom-trained LLM stacks tailored for real estate.",
        },
      ]}
      ctaTitle="Ready to scale your agency?"
      ctaDescription="Connect with us today for a demo of the Elevate AI workflow."
      ctaButton={{
        text: "Contact Us",
        href: "#",
      }}
      ctaIcon={MessageCircle}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Automation",
              href: "#",
            },
            {
              label: "Content",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Elevate"
      copyrightText="© 2025 Elevate AI Technologies"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
