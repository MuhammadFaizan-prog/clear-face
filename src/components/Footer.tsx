import React, { useState } from 'react';
import logo from '@/assets/logo.png';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <footer className="items-center flex w-full flex-col bg-[#1D4026] max-md:max-w-full">
      <div className="flex w-[1220px] max-w-full flex-col items-stretch justify-center px-10 py-[100px] max-md:px-5">
        <div className="max-w-[1140px] items-center flex w-full flex-col gap-12 pt-11 pb-[60px] max-md:max-w-full">
          <div className="flex w-full items-stretch justify-center flex-wrap">
            <div className="max-w-[1156px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
              <div className="max-w-[1156px] w-full flex-1 gap-6 px-2 max-md:max-w-full">
                <div className="flex w-full flex-col max-md:max-w-full">
                  <div className="flex w-56 max-w-full">
                    <img
                      src={logo}
                      className="aspect-[4] object-contain w-56"
                      alt="Clear Face Logo"
                    />
                  </div>
                </div>
                <div className="flex w-full flex-col text-base text-[#c7c7c7] font-normal leading-6 mt-6 max-md:max-w-full">
                  <div className="w-[337px] max-w-full">
                    <p className="text-base font-normal leading-6">
                      clearfaceclearface
                      <br />
                      718. 428. 2828
                    </p>
                  </div>
                </div>
                <div className="flex w-full gap-2 text-base text-white font-normal whitespace-nowrap leading-none flex-wrap mt-6 py-2 max-md:max-w-full">
                  <div className="justify-center items-center border bg-[#696969] flex min-h-8 w-8 h-8 rounded-2xl border-solid border-white">
                    <div className="self-stretch my-auto">
                      <div className="text-base font-normal leading-4">📘</div>
                    </div>
                  </div>
                  <div className="justify-center items-center border bg-[#696969] flex min-h-8 w-8 h-8 rounded-2xl border-solid border-white">
                    <div className="self-stretch my-auto">
                      <div className="text-base font-normal leading-4">📷</div>
                    </div>
                  </div>
                  <div className="justify-center items-center border bg-[#696969] flex min-h-8 w-8 h-8 rounded-2xl border-solid border-white">
                    <div className="self-stretch my-auto">
                      <div className="text-base font-normal leading-4">⭐</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="max-w-[1156px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
              <div className="max-w-[1156px] flex w-full flex-1 h-full px-2 max-md:max-w-full">
                <div className="min-w-60 w-[337px] gap-2 border-b-[0.667px] border-b-[#C9C9C9] border-solid">
                  <div className="w-full text-2xl text-white font-normal whitespace-nowrap tracking-[-0.8px] leading-[1.2]">
                    <h3 className="text-2xl font-normal leading-[28.8px] tracking-[-0.8px]">
                      Newsletter
                    </h3>
                  </div>
                  <form onSubmit={handleNewsletterSubmit} className="items-center flex w-full gap-[-0.01px] overflow-hidden mt-2 rounded-[5px]">
                    <div className="self-stretch flex min-w-60 flex-col overflow-hidden items-stretch text-base text-white font-normal justify-center flex-1 shrink basis-[26px] my-auto p-0.5">
                      <div className="opacity-80 w-full overflow-hidden">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your Email"
                          className="text-base font-normal bg-transparent text-white placeholder-white/80 outline-none w-full"
                          required
                        />
                      </div>
                    </div>
                    <button 
                      type="submit"
                      className="self-stretch flex items-center justify-center w-[62px] my-auto px-[15px] py-2.5 hover:bg-white/10 transition-colors rounded"
                    >
                      <img
                        src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/66c39d00c987e079b8efc2dd461e2811a2ddb173?placeholderIfAbsent=true"
                        className="aspect-[2.13] object-contain w-8 self-stretch my-auto"
                        alt="Submit"
                      />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full items-stretch font-normal flex-wrap mt-12 max-md:mt-10">
            <div className="max-w-[1164px] min-w-60 text-base text-[#c7c7c7] grow shrink w-[369px] pb-[93px] px-3">
              <h3 className="text-2xl text-white tracking-[-0.8px] leading-[1.2]">
                <div className="text-2xl font-normal leading-[28.8px] tracking-[-0.8px]">
                  ClearFaceLaser
                </div>
              </h3>
              <div className="mt-[23px]">
                <p className="text-base font-normal leading-6">
                  facebook insta yelp
                </p>
              </div>
              <div className="items-center flex gap-[4.39px] mt-6">
                <div className="text-base font-normal leading-4 self-stretch my-auto">
                  📍
                </div>
                <div className="text-base font-normal leading-6 self-stretch my-auto">
                  208-01 Northern Boulevard, 3rd Fl, Bayside, NY 11361
                </div>
              </div>
              <div className="items-center flex gap-[4.39px] mt-2">
                <div className="text-base font-normal leading-4 self-stretch my-auto">
                  📧
                </div>
                <div className="text-base font-normal leading-6 self-stretch my-auto">
                  info@clearfacelaser.com
                </div>
              </div>
            </div>
            <div className="max-w-[1164px] min-w-60 grow shrink w-[272px] gap-6 px-3">
              <div className="w-full gap-6">
                <h3 className="w-full text-2xl text-white whitespace-nowrap tracking-[-0.8px] leading-[1.2]">
                  <div className="text-2xl font-normal leading-[28.8px] tracking-[-0.8px]">
                    Address
                  </div>
                </h3>
                <div className="w-full text-base text-[#c7c7c7] leading-6 mt-6 pr-12 max-md:pr-5">
                  <address className="text-base font-normal leading-6 not-italic">
                    208-01(3rd Fl.) Northern Blvd.
                    <br />
                    Bayside, NY
                  </address>
                </div>
              </div>
              <div className="w-full gap-6 mt-6">
                <h3 className="w-full text-2xl text-white whitespace-nowrap tracking-[-0.8px] leading-[1.2]">
                  <div className="text-2xl font-normal leading-[28.8px] tracking-[-0.8px]">
                    Contact
                  </div>
                </h3>
                <div className="w-full text-base text-[#c7c7c7] mt-6">
                  <div className="w-full whitespace-nowrap">
                    <div className="text-base font-normal leading-6">
                      718 428 2828
                    </div>
                  </div>
                  <div className="w-full">
                    <div className="text-base font-normal leading-6">
                      info@clearfacelaser.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-[78px] shrink h-[251px] grow max-w-[1164px]" />
            <div className="max-w-[1164px] whitespace-nowrap grow shrink w-[175px] gap-6 px-3">
              <h3 className="w-full text-2xl text-white tracking-[-0.8px] leading-[1.2]">
                <div className="text-2xl font-normal leading-[28.8px] tracking-[-0.8px]">
                  Explore
                </div>
              </h3>
              <nav className="w-full text-base text-[#c7c7c7] gap-2.5 mt-6">
                <div className="flex w-full flex-col items-stretch justify-center">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      WHY CLEAR FACE
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      Clear Face SPECIALS
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      LASER
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      Procedures
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      Skin Care
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      Clear Face E-Shop
                    </a>
                  </div>
                </div>
              </nav>
            </div>
            <div className="max-w-[1164px] grow shrink w-[175px] gap-6 px-3">
              <h3 className="w-full text-2xl text-white whitespace-nowrap tracking-[-0.8px] leading-[1.2]">
                <div className="text-2xl font-normal leading-[28.8px] tracking-[-0.8px]">
                  Navigation
                </div>
              </h3>
              <nav className="w-full text-base text-[#c7c7c7] gap-2.5 mt-6">
                <div className="flex w-full flex-col items-stretch whitespace-nowrap justify-center">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      Blog
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch whitespace-nowrap justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      CONTACT
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch whitespace-nowrap justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      Privacy
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col items-stretch whitespace-nowrap justify-center mt-2.5">
                  <div className="flex w-full">
                    <a href="#" className="text-base font-normal leading-6 flex-1 shrink basis-[0%] hover:text-white transition-colors">
                      Terms
                    </a>
                  </div>
                </div>
              </nav>
            </div>
          </div>
          <div className="w-full text-center text-[#c7c7c7] text-sm mt-8">
            © 2025 clear Face Laser Clinic.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
