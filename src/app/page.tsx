"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSmallSizeMediumTitles"
        background="none"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Results",
          id: "#results",
        },
        {
          name: "Solutions",
          id: "#solutions",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="The Deep Creative Collective"
      button={{
        text: "Book a Strategy Call",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "plain",
      }}
      imagePosition="right"
      title="Scale Your Business With Strategic Coaching"
      description="We combine proven business frameworks with data-driven marketing to help ambitious leaders grow revenue and build sustainable systems."
      buttons={[
        {
          text: "Book a Strategy Call",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/business-people-video-call-meeting_53876-20929.jpg"
      imageAlt="Professional business meeting and coaching session"
      mediaAnimation="entrance-slide"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cherful-positive-young-colleagues-using-laptop-computer_171337-754.jpg",
          alt: "Cherful positive young colleagues using laptop computer.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/colleagues-working-together-project_23-2149286156.jpg",
          alt: "Colleagues working together on project",
        },
        {
          src: "http://img.b2bpic.net/free-photo/multiethnic-businesspeople-startup-company-looking-paperwork_482257-123633.jpg",
          alt: "Multiethnic businesspeople in startup company looking at paperwork",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-successful-young-businesswoman-with-colleagues_1262-20313.jpg",
          alt: "Portrait of successful young businesswoman with colleagues",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-diverse-business-people-standing-row_1262-863.jpg",
          alt: "Cheerful Diverse Business People Standing in Row",
        },
      ]}
      avatarText="Join 5,000+ businesses thriving with us"
      marqueeItems={[
        {
          type: "text",
          text: "Strategic Growth",
        },
        {
          type: "text",
          text: "Marketing Mastery",
        },
        {
          type: "text",
          text: "Business Transformation",
        },
        {
          type: "text",
          text: "Client Success Stories",
        },
        {
          type: "text",
          text: "Expert Coaching",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "The Deep Creative Collective started with a simple, powerful idea: to amplify voices. With every superhero who joined this adventure, our vision became clearer, and our voice grew louder. We are a powerhouse of visual talent – a collective of creatives, filmmakers, and producers. Brands partner with us because we show them that together, we can cut through the noise and stand out in today's chaotic world. Our mission is to cultivate an inspiring environment for our team, enabling us to help brands thrive. The vision is clear: to make every story captivating and every brand unforgettable. We're here to transform your narrative into a compelling journey.",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Social Media Marketing",
          description: "Unlock the full potential of your brand with our Social Media Strategy and execution. With a deep understanding of your audience and a touch of creative alchemy, we craft and execute campaigns that captivate, inspire, and convert.",
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-beauty-blogger-woman-recording-video-her-putting-makeup-talking-camera-making_1258-255065.jpg",
          imageAlt: "Social media icons on smartphone",
        },
        {
          title: "Content Strategy",
          description: "Don’t just follow trends! If you tell stories the same way everyone does, you'll blend in. We help you tell unique stories that resonate and convert, standing out from the crowd.",
          imageSrc: "http://img.b2bpic.net/free-photo/social-media-business-concept-with-wooden-blocks-notebook-glasses-pen-keyboard-white-background-flat-lay_176474-7865.jpg",
          imageAlt: "Person writing content strategy",
        },
        {
          title: "Video Production",
          description: "From concept to screen, our expert team produces high-quality video content designed to engage your audience and drive action across all platforms.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-photographers-with-camera_23-2148503554.jpg",
          imageAlt: "Video camera filming",
        },
        {
          title: "Your TikTok Channel",
          description: "Master the art of short-form video. We build and manage your TikTok presence, creating viral content that connects with Gen Z and beyond, transforming views into valuable leads.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-hand-taking-food-photo_23-2149453022.jpg",
          imageAlt: "TikTok logo on a phone screen",
        },
      ]}
      title="Unlock Your Full Potential with Our Strategic Services"
      description="We craft and execute campaigns that captivate, inspire, and convert, driving measurable outcomes for your business."
    />
  </div>

  <div id="results" data-section="results">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "followers",
          value: "9.5M+",
          title: "Followers for Trendsetter Brands",
          items: [
            "Audience Expansion",
            "Engagement Boost",
            "Brand Visibility",
          ],
        },
        {
          id: "campaigns",
          value: "100+",
          title: "Successful Campaigns Launched",
          items: [
            "Strategic Execution",
            "Creative Development",
            "Market Impact",
          ],
        },
        {
          id: "roi",
          value: "250%+",
          title: "Average Client ROI",
          items: [
            "Revenue Growth",
            "Cost Efficiency",
            "Sustainable Profit",
          ],
        },
      ]}
      title="Proven Results That Speak for Themselves"
      description="We empower brands to achieve unparalleled growth through our data-driven strategies and personalized coaching."
    />
  </div>

  <div id="solutions" data-section="solutions">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "coaching-basic",
          brand: "Coaching",
          name: "Accelerate Foundations",
          price: "$1,500/mo",
          rating: 5,
          reviewCount: "12 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/man-woman-discussing-hiring-application-queue-waiting-join-job-interview-meeting-nervous-people-with-employment-papers-cv-having-conversation-office-lobby-work-selection_482257-44175.jpg",
          imageAlt: "One-on-one coaching session",
        },
        {
          id: "coaching-pro",
          brand: "Coaching",
          name: "Scale Mastermind",
          price: "$2,900/mo",
          rating: 5,
          reviewCount: "8 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-adults-studying-together_23-2150331677.jpg",
          imageAlt: "Group coaching session",
        },
        {
          id: "marketing-full",
          brand: "Marketing",
          name: "Done-For-You Elite",
          price: "$5,000/mo",
          rating: 5,
          reviewCount: "15 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/marketing-advertising-commercial-strategy-concept_53876-13733.jpg",
          imageAlt: "Marketing agency working on campaigns",
        },
        {
          id: "strategy-intensive",
          brand: "Coaching",
          name: "Strategy Intensive",
          price: "$999 (one-time)",
          rating: 4,
          reviewCount: "10 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/excited-businessman-raising-his-arms-against-sky_23-2147956326.jpg",
          imageAlt: "Business growth chart",
        },
        {
          id: "online-masterclass",
          brand: "Coaching",
          name: "Online Masterclass",
          price: "$499 (course)",
          rating: 4,
          reviewCount: "20 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/photovoltaics-factory-managers-analyzing-data-using-green-screen-laptop_482257-123391.jpg",
          imageAlt: "Online coaching video call",
        },
        {
          id: "custom-package",
          brand: "Custom",
          name: "Bespoke Solutions",
          price: "Contact for Quote",
          rating: 5,
          reviewCount: "7 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-different-business-notes-notepad-dark-background-business-job-teamwork-leadership-plan-strategy-work-marketing_179666-19755.jpg",
          imageAlt: "Custom marketing plan",
        },
      ]}
      title="Our Tailored Solutions for Your Business Growth"
      description="From one-on-one coaching to comprehensive marketing, find the perfect fit for your ambitious goals and accelerate your success."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Exceptional Growth Partner",
          quote: "The Deep Creative Collective transformed our marketing approach. Their strategic insights led to a significant increase in engagement and a clear ROI. Highly recommend for any business aiming to scale!",
          name: "Sarah Johnson",
          role: "CEO, TechInnovate",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-working-outdoors_23-2148765437.jpg",
          imageAlt: "Portrait of Sarah Johnson",
        },
        {
          id: "2",
          title: "Game-Changing Coaching",
          quote: "Working with their business coaches was a game-changer. They provided actionable frameworks that helped us streamline operations and identify new revenue streams. Our team is more focused and productive than ever.",
          name: "Michael Chen",
          role: "Founder, GrowthCo",
          imageSrc: "http://img.b2bpic.net/free-photo/waist-up-confident-businessman-office_329181-19349.jpg",
          imageAlt: "Portrait of Michael Chen",
        },
        {
          id: "3",
          title: "Masterful Content Strategy",
          quote: "Their content strategy is masterful. They helped us craft compelling narratives that deeply resonated with our audience, boosting our brand's authority and lead generation exponentially. A true creative partner!",
          name: "Emily Rodriguez",
          role: "Marketing Director, Visionary Brands",
          imageSrc: "http://img.b2bpic.net/free-photo/business-people-working-laptop_53876-20848.jpg",
          imageAlt: "Portrait of Emily Rodriguez",
        },
        {
          id: "4",
          title: "Unmatched Expertise",
          quote: "The expertise across both business coaching and marketing is unmatched. They understood our challenges deeply and provided tailored solutions that drove real, measurable results for our small business.",
          name: "David Kim",
          role: "Owner, Local Bites",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-hipster-cafe_1098-14569.jpg",
          imageAlt: "Portrait of David Kim",
        },
        {
          id: "5",
          title: "Sustainable Systems Built",
          quote: "Thanks to their guidance, we now have sustainable systems in place that ensure continuous growth. They don't just offer advice; they help implement and optimize. A valuable investment for any business.",
          name: "Jessica Lee",
          role: "COO, ScaleUp Solutions",
          imageSrc: "http://img.b2bpic.net/free-photo/womens-meeting-office_23-2148461395.jpg",
          imageAlt: "Portrait of Jessica Lee",
        },
        {
          id: "6",
          title: "Strategic Partnership",
          quote: "Choosing The Deep Creative Collective was one of our best decisions. They act as an extension of our team, providing strategic direction and executing campaigns flawlessly. They truly understand our vision.",
          name: "Robert Green",
          role: "VP Operations, Innovate Now",
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-pressing-buzzer-button_23-2149586564.jpg",
          imageAlt: "Portrait of Robert Green",
        },
      ]}
      title="What Our Clients Say About Us"
      description="Hear directly from ambitious leaders who have transformed their businesses and achieved remarkable growth with our coaching and marketing expertise."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "What types of businesses do you work with?",
          content: "We primarily partner with small to mid-market business owners, typically with revenues between $500K and $5M, who are seeking strategic growth and marketing expertise. We also collaborate with marketing directors at growing companies looking for measurable campaign outcomes.",
        },
        {
          id: "faq-2",
          title: "What is your business coaching methodology?",
          content: "Our coaching methodology combines proven business frameworks with data-driven insights. We focus on practical, actionable strategies tailored to your unique business challenges, emphasizing sustainable systems and measurable ROI. We believe in empowering leaders with the tools and knowledge to drive long-term success.",
        },
        {
          id: "faq-3",
          title: "How quickly can I expect to see results?",
          content: "The timeline for results varies depending on the service and your specific goals. For marketing campaigns, we often see initial engagement boosts within weeks. For business coaching, sustainable shifts in strategy and operations can yield significant results within 3-6 months. We set clear KPIs and regularly track progress to ensure transparent and tangible outcomes.",
        },
        {
          id: "faq-4",
          title: "Do you offer custom service packages?",
          content: "Yes, we understand that every business is unique. We offer a range of tailored solutions, from one-on-one coaching to comprehensive done-for-you marketing packages. We're happy to discuss your specific needs and create a custom plan that aligns perfectly with your objectives and budget.",
        },
        {
          id: "faq-5",
          title: "What makes your agency different?",
          content: "Our distinction lies in our integrated approach, combining deep business acumen with cutting-edge marketing strategies. We're not just marketers; we're business strategists committed to understanding your entire ecosystem to deliver holistic growth. Our focus on data, creativity, and partnership ensures exceptional results.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/group-business-workers-smiling-happy-confident-meeting-working-together-looking-presentation-using-board-laptop-applauding-office_839833-16233.jpg"
      imageAlt="People asking questions and finding solutions"
      mediaAnimation="entrance-slide"
      mediaPosition="left"
      title="Frequently Asked Questions"
      description="Find answers to common questions about our business coaching, marketing services, and how we partner with clients to achieve their growth objectives."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Ready to Scale? Let's Talk Strategy. Book a call to discover how we can elevate your business to its full potential."
      buttons={[
        {
          text: "Book a Strategy Call",
          href: "mailto:letsbefriends@thedeepcc.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="The Deep Creative Collective"
      leftLink={{
        text: "Contact",
        href: "mailto:letsbefriends@thedeepcc.com",
      }}
      rightLink={{
        text: "Privacy Policy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
