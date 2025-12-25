import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer?: string;
  isOpen?: boolean;
  onToggle?: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen = false, onToggle }) => {
  return (
    <div className={`border w-full bg-white ${isOpen ? 'rounded-[6px_6px_10px_10px]' : 'rounded-[10px]'} border-solid border-[#C4C4C4] max-md:max-w-full`}>
      <button 
        onClick={onToggle}
        className="items-center flex max-w-full w-[545px] gap-[185.81px] flex-wrap pl-5 pr-[17px] py-4 rounded-[10px] w-full text-left"
      >
        <div className={`${isOpen ? 'text-[#112015]' : 'text-[#696969]'} text-base font-normal leading-6 tracking-[0.6px] self-stretch my-auto flex-1`}>
          {question}
        </div>
        <div className={`${isOpen ? 'rotate-180' : ''} self-stretch min-h-5 w-4 my-auto transition-transform`}>
          <div className="min-h-5 w-5 overflow-hidden">
            <img
              src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/120d31eb02f0b2c6b1f1b759c5f562c8b9c8a179?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-full"
              alt="Toggle"
            />
          </div>
        </div>
      </button>
      {isOpen && answer && (
        <div className="flex max-w-full w-[545px] flex-col items-stretch text-base text-[#212529] font-normal leading-6 justify-center px-5 py-4 rounded-[10px]">
          <div className="max-md:max-w-full">
            {answer}
          </div>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      question: "What services does Clear Face Laser Clinic offer?",
      answer: "Clear Face offers Discoloration Laser, Hot Body Project, Promotional Tuesdays & Saturdays specials, and One Day Lifting procedures using the latest innovative skin care technology."
    },
    {
      question: "Where is Clear Face located?"
    },
    {
      question: "Is a consultation required before my first treatment?"
    },
    {
      question: "How can I book a treatment at Clear Face?"
    },
    {
      question: "What are your operating hours?"
    },
    {
      question: "Do you offer promotional pricing?"
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="items-center flex w-full flex-col bg-[#FDFDFD] max-md:max-w-full">
      <div className="flex w-[1220px] max-w-full flex-col items-stretch justify-center px-7 py-[100px] max-md:px-5">
        <div className="flex min-h-[784px] w-full items-stretch flex-wrap max-md:max-w-full">
          <div className="max-w-[1164px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pl-3 pr-12 max-md:max-w-full max-md:pr-5">
            <img
              src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/cf036c400f955fb87513a1ddb2678b63e292fada?placeholderIfAbsent=true"
              className="aspect-[0.71] object-contain w-full flex-1 rounded-[10px] max-md:max-w-full"
              alt="FAQ illustration"
            />
          </div>
          <div className="max-w-[1164px] min-w-60 flex-1 shrink basis-6 gap-12 pl-6 pr-3 max-md:max-w-full max-md:pl-5">
            <div className="w-full max-md:max-w-full">
              <div className="items-center flex w-full gap-[12.39px] text-[#5c9269] whitespace-nowrap flex-wrap pt-1 pb-px max-md:max-w-full">
                <div className="justify-center items-center border self-stretch flex text-[15px] font-black leading-none w-[17px] h-[17px] my-auto rounded-[8.5px] border-solid border-[#5C9269]">
                  <div className="self-stretch my-auto">
                    <div className="text-[15px] font-black leading-[15px]">+</div>
                  </div>
                </div>
                <div className="text-sm font-normal leading-[21px] self-stretch my-auto">
                  FAQS
                </div>
              </div>
              <div className="w-full text-[56px] text-[#112015] font-normal tracking-[-1.3px] leading-[84px] max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                <h2 className="text-[56px] font-normal leading-[84px] tracking-[-1.3px] max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                  Frequently Asked
                  <br />
                  Questions
                </h2>
              </div>
            </div>
            <div className="w-full gap-[9.3px] mt-12 max-md:max-w-full max-md:mt-10 space-y-[9px]">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
