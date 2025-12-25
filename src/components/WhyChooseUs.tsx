import React from 'react';

interface FeatureProps {
  icon: string;
  title: string;
  description: string;
  hasBorder?: boolean;
}

const Feature: React.FC<FeatureProps> = ({ icon, title, description, hasBorder = false }) => {
  const borderClasses = hasBorder 
    ? "border-r-[0.667px] border-r-white border-b-[0.667px] border-b-white border-solid"
    : "border-b-[0.667px] border-b-white border-solid";

  return (
    <div className={`max-w-[1164px] items-center flex min-h-[217px] grow flex-col px-3 ${borderClasses}`}>
      <div className="w-[52px] pt-6">
        <img
          src={icon}
          className="aspect-[1] object-contain w-full"
          alt={title}
        />
      </div>
      <div className="flex flex-col items-stretch text-2xl text-white font-normal tracking-[-0.8px] justify-center py-4">
        <h3>{title}</h3>
      </div>
      <div className="text-base text-white font-normal text-center leading-6 pb-6">
        <div className="flex flex-col items-center px-5">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

const WhyChooseUs: React.FC = () => {
  const topFeatures = [
    {
      icon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/e68e575458fa84c5e8694b0d25394b4b5f306133?placeholderIfAbsent=true",
      title: "Discoloration Laser",
      description: "Advanced laser technology targeting\nskin discoloration effectively",
      hasBorder: true
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/ba615d29b6b8fcbcd919af19d7b639e55c5419c9?placeholderIfAbsent=true",
      title: "Hot Body Project",
      description: "Body contouring and skin tightening\nfor your ideal silhouette"
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/b2318b0ba6fdf5e631a66b98eea07c43db9fa853?placeholderIfAbsent=true",
      title: "Expert Dermatologists",
      description: "Professional consultations with\nexperienced skin care specialists",
      hasBorder: true
    }
  ];

  const bottomFeatures = [
    {
      icon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/35de6a5ddf12e625999e47b74ef20acf9b6074b2?placeholderIfAbsent=true",
      title: "Promotional Tuesdays & Saturdays",
      description: "Special offers on popular\ntreatments every week",
      hasBorder: true
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/9eab7e9d1fa408c45b4cf103bef6d393853988d3?placeholderIfAbsent=true",
      title: "One Day Lifting",
      description: "Quick lifting procedures\nfor immediate results"
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/f4537c6a905afea740410aac025d5394ad700471?placeholderIfAbsent=true",
      title: "Proven Results",
      description: "With a 99% customer satisfaction rate, our\nclients consistently leave feeling revitalized",
      hasBorder: true
    }
  ];

  return (
    <section className="z-10 mt-[-201px] w-full bg-[#1D4026] px-[22px] max-md:max-w-full max-md:mt-[-200px] max-md:px-5">
      <div className="flex flex-col items-stretch overflow-hidden relative min-h-[942px] gap-12 py-[100px] max-md:max-w-full">
        <img
          src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/880e021a448b65fc518687593aaf581a1a29061f?placeholderIfAbsent=true"
          className="absolute h-full w-full object-cover inset-0"
          alt="Background"
        />
        <div className="relative items-stretch flex w-full flex-col text-white max-md:max-w-full">
          <div className="flex w-full items-stretch justify-center flex-wrap max-md:max-w-full">
            <div className="justify-center items-center border flex min-h-[17px] text-[15px] font-black whitespace-nowrap leading-none w-[17px] h-[17px] rounded-[8.5px] border-solid border-white">
              <div className="self-stretch my-auto">
                <div>+</div>
              </div>
            </div>
            <div className="flex flex-col items-stretch text-sm font-normal justify-center pl-2">
              <div className="flex-1">
                <div>WHY CLEAR FACE</div>
              </div>
            </div>
          </div>
          <div className="self-center flex w-[976px] max-w-full flex-col items-center text-[56px] font-normal text-center tracking-[-1.3px] leading-[84px] mt-1 max-md:text-[40px] max-md:leading-[67px]">
            <h2 className="max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
              The Ultimate Skin Care
              <br />
              Experience
            </h2>
          </div>
        </div>
        <div className="relative self-center w-[1164px] max-w-full mt-12 p-12 max-md:mt-10 max-md:px-5">
          <div className="max-md:max-w-full">
            <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
              {topFeatures.map((feature, index) => (
                <div key={index} className="w-[33%] max-md:w-full max-md:ml-0">
                  <Feature {...feature} />
                </div>
              ))}
            </div>
          </div>
          <div className="max-md:max-w-full">
            <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
              {bottomFeatures.map((feature, index) => (
                <div key={index} className="w-[33%] max-md:w-full max-md:ml-0">
                  <Feature {...feature} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="gap-12 mt-1 py-[100px] max-md:max-w-full">
        <div className="flex w-full flex-col items-center text-base text-[#c7c7c7] font-normal text-center max-md:max-w-full">
          <p className="text-base font-normal leading-6 max-md:max-w-full">
            Trusted by Leading Brands – Delivering Beauty Excellence Through Proven Technology
          </p>
        </div>
        <div className="max-w-[1220px] flex w-full items-center justify-center gap-12 flex-wrap mt-12 py-5 max-md:max-w-full max-md:mt-10 max-md:gap-8">
          <div className="text-[#c7c7c7] text-2xl font-bold tracking-wide opacity-80 hover:opacity-100 transition-opacity">
            XEOMIN
          </div>
          <div className="text-[#c7c7c7] text-2xl font-bold tracking-wide opacity-80 hover:opacity-100 transition-opacity">
            RADIESSE
          </div>
          <div className="text-[#c7c7c7] text-2xl font-bold tracking-wide opacity-80 hover:opacity-100 transition-opacity">
            BELOTERO
          </div>
          <div className="text-[#c7c7c7] text-2xl font-bold italic tracking-wide opacity-80 hover:opacity-100 transition-opacity">
            Restylane
          </div>
          <div className="text-[#c7c7c7] text-2xl font-bold tracking-wide opacity-80 hover:opacity-100 transition-opacity">
            MESO STAR
          </div>
          <div className="text-[#c7c7c7] text-2xl font-bold tracking-wide opacity-80 hover:opacity-100 transition-opacity">
            BYONIK
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
