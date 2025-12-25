import React from 'react';

const About: React.FC = () => {
  return (
    <section className="items-center flex w-full flex-col bg-[#FFFBE9] max-md:max-w-full">
      <div className="w-[1220px] max-w-full pt-[52px] pb-[100px] px-7 max-md:px-5">
        <div className="flex w-full items-stretch justify-center flex-wrap max-md:max-w-full">
          <div className="max-w-[1164px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pt-8 max-md:max-w-full">
            <div className="max-w-[1164px] w-full flex-1 px-2 max-md:max-w-full">
              <img
                src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/96f96080b1a5ff39ed5f33ba8798a5e812d97bb6?placeholderIfAbsent=true"
                className="aspect-[1] object-contain w-full max-md:max-w-full"
                alt="Clear Face treatment"
              />
            </div>
          </div>
          <div className="max-w-[1164px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pt-12 max-md:max-w-full">
            <div className="max-w-[1164px] w-full flex-1 pl-12 pr-4 max-md:max-w-full max-md:pl-5">
              <div className="w-full gap-6 max-md:max-w-full">
                <div className="items-center flex w-full gap-[12.39px] text-[#5c9269] flex-wrap pt-1 pb-px max-md:max-w-full">
                  <div className="justify-center items-center border self-stretch flex text-[15px] font-black whitespace-nowrap leading-none w-[17px] h-[17px] my-auto rounded-[8.5px] border-solid border-[#5C9269]">
                    <div className="self-stretch my-auto">
                      <div className="text-[15px] font-black leading-[15px]">+</div>
                    </div>
                  </div>
                  <div className="text-sm font-normal leading-[21px] self-stretch my-auto">
                    ABOUT US
                  </div>
                </div>
                <div className="w-full text-[56px] text-[#112015] font-normal tracking-[-1.3px] leading-[84px] mt-6 max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                  <h2 className="max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                    We Create the
                    <br />
                    Perfection
                  </h2>
                </div>
              </div>
              <div className="w-full text-base text-[#696969] font-normal leading-6 mt-6 max-md:max-w-full">
                <p className="text-base font-normal leading-6 max-md:max-w-full">
                  At Clear Face, we use cutting-edge lasers and sophisticated skin care regimens
                  <br />
                  to bring you miraculous beauty at your fingertips
                </p>
              </div>
              <div className="flex min-h-[116px] w-full items-stretch flex-wrap mt-6 max-md:max-w-full">
                <div className="flex flex-col items-stretch text-base text-[#5c9269] font-black whitespace-nowrap leading-none justify-center grow shrink w-[38px] py-4">
                  <div className="flex w-full max-w-12 items-center flex-1 h-full pr-4">
                    <div className="justify-center items-center border self-stretch flex min-h-8 w-8 h-8 my-auto rounded-2xl border-solid border-[#5C9269]">
                      <div className="self-stretch my-auto">
                        <div className="text-base font-black leading-4">✓</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="min-w-60 font-normal gap-[15.66px] pr-[43px] max-md:max-w-full">
                  <h3 className="text-[#112015] text-2xl font-normal leading-9 tracking-[-0.8px]">
                    Discoloration Laser
                  </h3>
                  <p className="text-[#696969] text-base font-normal leading-6 mt-4 max-md:max-w-full">
                    Advanced laser technology targeting skin discoloration
                    <br />
                    for a clearer, more even complexion.
                  </p>
                </div>
              </div>
              <div className="flex min-h-[116px] w-full items-stretch flex-wrap mt-6 max-md:max-w-full">
                <div className="flex flex-col items-stretch text-base text-[#5c9269] font-black whitespace-nowrap leading-none justify-center grow shrink w-[38px] py-4">
                  <div className="flex w-full max-w-12 items-center flex-1 h-full pr-4">
                    <div className="justify-center items-center border self-stretch flex min-h-8 w-8 h-8 my-auto rounded-2xl border-solid border-[#5C9269]">
                      <div className="self-stretch my-auto">
                        <div className="text-base font-black leading-4">✓</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="min-w-60 font-normal gap-[15.66px] pr-[43px] max-md:max-w-full">
                  <h3 className="text-[#112015] text-2xl font-normal leading-9 tracking-[-0.8px]">
                    Hot Body Project
                  </h3>
                  <p className="text-[#696969] text-base font-normal leading-6 mt-4 max-md:max-w-full">
                    Body contouring and skin tightening treatments
                    <br />
                    for your ideal silhouette.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
