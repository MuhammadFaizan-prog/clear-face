import React from 'react';

const WellnessShowcase: React.FC = () => {
  return (
    <section className="items-center flex w-full flex-col bg-[#FFFBE9] max-md:max-w-full">
      <div className="items-stretch flex w-[1220px] max-w-full flex-col gap-8 pt-4 pb-[100px]">
        <div className="flex w-full flex-col items-center max-md:max-w-full">
          <div className="items-center flex gap-[12.38px] text-[#5c9269] pt-1 pb-px">
            <div className="justify-center items-center border self-stretch flex text-[15px] font-black whitespace-nowrap leading-none w-[17px] h-[17px] my-auto rounded-[8.5px] border-solid border-[#5C9269]">
              <div className="self-stretch my-auto">
                <div className="text-[15px] font-black leading-[15px]">+</div>
              </div>
            </div>
            <div className="text-sm font-normal leading-[21px] self-stretch my-auto">
              CLINIC SHOWCASE
            </div>
          </div>
          <div className="text-[56px] text-[#112015] font-normal tracking-[-1.3px] max-md:max-w-full max-md:text-[40px]">
            <h2 className="text-[56px] font-normal leading-[84px] tracking-[-1.3px] max-md:max-w-full max-md:text-[40px]">
              Our Clinic Experience
            </h2>
          </div>
          <div className="flex w-[550px] max-w-full flex-col items-center text-base text-[#696969] font-normal text-center leading-6">
            <p className="text-base font-normal leading-6 max-md:max-w-full">
              Discover the essence of Clear Face Laser Clinic, where every visit brings you
              <br />
              closer to perfection
            </p>
          </div>
        </div>
        <img
          src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/7a2f8a99fe037dcebfbab774bfc98644c936499a?placeholderIfAbsent=true"
          className="aspect-[1.86] object-contain w-[1156px] self-center max-w-full mt-8"
          alt="Clinic experience showcase"
        />
      </div>
    </section>
  );
};

export default WellnessShowcase;
