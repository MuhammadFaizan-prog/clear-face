import React from 'react';

interface TestimonialCardProps {
  text: string;
  name: string;
  role: string;
  avatar: string;
  quoteIcon: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ text, name, role, avatar, quoteIcon }) => {
  return (
    <div className="max-w-[1156px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
      <div className="max-w-[1156px] w-full flex-1 px-2 max-md:max-w-full">
        <div className="border w-full overflow-hidden bg-[#FDFDFD] rounded-[10px] border-solid border-[#C4C4C4] max-md:max-w-full">
          <div className="items-stretch flex w-full max-w-[561px] flex-col gap-4 bg-[#FDFDFD] pl-[23px] pr-[30px] py-[30px] rounded-[10px] max-md:max-w-full max-md:px-5">
            <div className="w-full text-base text-[#696969] font-normal leading-6 max-md:max-w-full">
              <p className="text-base font-normal leading-6 max-md:max-w-full">
                {text}
              </p>
            </div>
            <div className="justify-between flex w-full max-w-[508px] gap-[40px_100px] flex-wrap mt-4 pt-4 max-md:max-w-full">
              <div className="items-stretch flex gap-2">
                <div className="w-[45px]">
                  <img
                    src={avatar}
                    className="aspect-[1] object-contain w-[45px] rounded-[23px]"
                    alt={name}
                  />
                </div>
                <div className="font-normal">
                  <div className="w-full text-lg text-[#5c9269]">
                    <div className="text-lg font-normal leading-[27px]">
                      {name}
                    </div>
                  </div>
                  <div className="w-full text-[13px] text-black whitespace-nowrap">
                    <div className="text-[13px] font-normal leading-[19.5px]">
                      {role}
                    </div>
                  </div>
                </div>
              </div>
              <div className="min-h-[66px] overflow-hidden w-[90px]">
                <img
                  src={quoteIcon}
                  className="aspect-[1.36] object-contain w-[90px]"
                  alt="Quote"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      text: "Clear Face Laser Clinic transformed my skin completely. The discoloration\nlaser treatment was exactly what I needed. The staff is professional and\nthe results speak for themselves.",
      name: "Sarah Johnson",
      role: "Customer",
      avatar: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/2f93e82a9bf299e48c75d30e97ad112e7f726445?placeholderIfAbsent=true",
      quoteIcon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/7f425e038ca2024f25c5d3dc4ce18c96c9b7f46e?placeholderIfAbsent=true"
    },
    {
      text: "The Hot Body Project exceeded my expectations. Clear Face has the\nlatest technology and the dermatologists really know what they are doing.\nHighly recommend their services!",
      name: "Michelle Park",
      role: "Customer",
      avatar: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/e488befc910b22b5bd24543f32e4b5e46a06281f?placeholderIfAbsent=true",
      quoteIcon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/7fc6fe67ad214e25dbdeaa03003a50d8ebfde36c?placeholderIfAbsent=true"
    },
    {
      text: "I visited on a Promotional Tuesday and got amazing value. The One Day\nLifting procedure gave me immediate results. Clear Face truly creates\nperfection!",
      name: "Jennifer Lee",
      role: "Customer",
      avatar: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/51f00731df3adf3f646b040b691f456ab52a080f?placeholderIfAbsent=true",
      quoteIcon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/4c3495dcfefacd4b18e1d547235ee3b509e5b19a?placeholderIfAbsent=true"
    },
    {
      text: "Consult our dermatology professionals - that was the best advice I ever\nfollowed. The team at Clear Face in Bayside, NY is phenomenal. My skin\nhas never looked better!",
      name: "Amanda Chen",
      role: "Customer",
      avatar: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/cb85ee74e3cc2d84d8d931368e282617cbc1346f?placeholderIfAbsent=true",
      quoteIcon: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/98aefe79094a6125b983a1194738ff17f3d662cb?placeholderIfAbsent=true"
    }
  ];

  return (
    <section className="items-center flex w-full flex-col bg-[#FFFBE9] max-md:max-w-full">
      <div className="w-[1220px] max-w-full pl-8 pr-10 pb-[100px] max-md:px-5">
        <div className="max-w-[1140px] w-full gap-8 max-md:max-w-full">
          <div className="flex w-full justify-center flex-wrap">
            <div className="max-w-[1156px] min-w-60 flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
              <div className="max-w-[1156px] w-full px-2 max-md:max-w-full">
                <div className="items-center flex w-full gap-[12.39px] text-[#5c9269] whitespace-nowrap flex-wrap pt-1 pb-px max-md:max-w-full">
                  <div className="justify-center items-center border self-stretch flex text-[15px] font-black leading-none w-[17px] h-[17px] my-auto rounded-[8.5px] border-solid border-[#5C9269]">
                    <div className="self-stretch my-auto">
                      <div className="text-[15px] font-black leading-[15px]">+</div>
                    </div>
                  </div>
                  <div className="text-sm font-normal leading-[21px] self-stretch my-auto">
                    TESTIMONIALS
                  </div>
                </div>
                <div className="w-full text-[56px] text-[#112015] font-normal tracking-[-1.3px] max-md:max-w-full max-md:text-[40px]">
                  <h2 className="text-[56px] font-normal leading-[84px] tracking-[-1.3px] max-md:max-w-full max-md:text-[40px]">
                    What Our Customers Say
                  </h2>
                </div>
              </div>
            </div>
            <div className="max-w-[1156px] min-w-60 text-sm text-white font-normal flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
              <div className="max-w-[1156px] flex w-full pt-4 px-2 max-md:max-w-full">
                <button className="bg-[rgba(92,146,105,1)] flex flex-col items-stretch justify-center px-6 py-3 rounded-[50px] max-md:px-5 hover:bg-[rgba(82,136,95,1)] transition-colors">
                  <div className="text-sm font-normal leading-[21px]">
                    More Testimonials
                  </div>
                </button>
              </div>
            </div>
          </div>
          <div className="w-full gap-1 mt-8 max-md:max-w-full">
            <div className="flex w-full items-stretch justify-center flex-wrap">
              {testimonials.slice(0, 2).map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
            <div className="flex w-full items-stretch justify-center flex-wrap mt-1">
              {testimonials.slice(2, 4).map((testimonial, index) => (
                <TestimonialCard key={index + 2} {...testimonial} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
