import React from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import TestimonialQuote from '@/components/TestimonialQuote';
import Process from '@/components/Process';
import WhyChooseUs from '@/components/WhyChooseUs';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import WellnessShowcase from '@/components/WellnessShowcase';
import FAQ from '@/components/FAQ';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';

const Index: React.FC = () => {
  return (
    <div className="bg-white pb-[9px]">
      <div className="flex flex-col relative min-h-[1091px] w-full max-md:max-w-full">
        <img
          src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/31190ee13e2307f913828192b9e1f521f6545bb6?placeholderIfAbsent=true"
          className="absolute h-full w-full object-cover inset-0"
          alt="Hero background"
        />
        <div className="relative bg-[rgba(17,32,21,0.60)] flex w-full flex-col items-center pb-[108px] max-md:max-w-full max-md:pb-[100px]">
          <Header />
          <Navigation />
          <Hero />
        </div>
      </div>
      
      <main>
        <About />
        <TestimonialQuote />
        <Process />
        <WhyChooseUs />
        <Services />
        <Testimonials />
        <WellnessShowcase />
        <FAQ />
        <Blog />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
