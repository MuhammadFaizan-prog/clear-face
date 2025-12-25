import React from 'react';

const TestimonialQuote: React.FC = () => {
  return (
    <section className="flex flex-col overflow-hidden relative min-h-[421px] w-full px-[74px] max-md:max-w-full max-md:px-5">
      <img
        src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/2f2ee13fcd738f4f0de0e348ce70f8625cd87705?placeholderIfAbsent=true"
        className="absolute h-full w-full object-cover inset-0"
        alt="Testimonial background"
      />
      <div className="relative w-full py-12 max-md:max-w-full">
        <div className="items-stretch flex w-full flex-col pb-6 max-md:max-w-full">
          <div className="flex w-full items-stretch justify-center max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/675459b8b0fe732326cd79a2e4edbecaa3ceeac9?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-16"
              alt="Quote icon"
            />
          </div>
          <div className="self-center flex w-[670px] max-w-full flex-col items-center text-[22px] text-[#c7c7c7] font-normal text-center leading-[33px] mt-4">
            <blockquote className="max-md:max-w-full">
              Consult our dermatology professionals for personalized
              <br />
              skin care solutions and advanced laser treatments
              <br />
              tailored to your needs
            </blockquote>
          </div>
        </div>
        <div className="w-full mt-6 pb-4 max-md:max-w-full">
          <div className="flex w-full justify-center max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/30c8ce315396eaf979c9828fadbb28964de5a119?placeholderIfAbsent=true"
              className="aspect-[4.72] object-contain w-40"
              alt="Clear Face signature"
            />
          </div>
          <div className="flex w-full flex-col items-center text-base text-[#c7c7c7] font-normal text-center mt-6 max-md:max-w-full">
            <div>Clear Face Laser Clinic</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialQuote;
