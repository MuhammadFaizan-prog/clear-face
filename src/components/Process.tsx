import React from 'react';

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description }) => {
  return (
    <div className="max-w-[1156px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pl-2 pr-[7px] pt-4">
      <div className="justify-center items-center border flex min-h-[278px] w-full flex-col overflow-hidden aspect-[1] bg-white rounded-[10px] border-solid border-[#C4C4C4]">
        <div className="max-w-full w-[272px] flex-1 gap-4 bg-[#FFFBE9] p-[30px] rounded-[10px] max-md:px-5">
          <div className="w-full whitespace-nowrap tracking-[-0.8px]">
            <div className="text-2xl font-normal leading-9 tracking-[-0.8px]">{number}</div>
          </div>
          <div className="w-full tracking-[-0.8px] mt-4">
            <h3 className="text-2xl font-normal leading-9 tracking-[-0.8px]">{title}</h3>
          </div>
          <div className="w-full text-base text-[#696969] leading-6 mt-4">
            <p className="text-base font-normal leading-6">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Process: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Discoloration Laser",
      description: "Advanced laser treatment\ntargeting skin discoloration\nfor a clearer complexion"
    },
    {
      number: "02", 
      title: "Hot Body Project",
      description: "Body contouring and skin\ntightening treatments for\nyour ideal silhouette"
    },
    {
      number: "03",
      title: "Promotional Tuesdays & Saturdays", 
      description: "Special offers on our most\npopular treatments\nevery week"
    },
    {
      number: "04",
      title: "One Day Lifting",
      description: "Quick and effective\nlifting procedures for\nimmediate results"
    }
  ];

  return (
    <section className="items-center flex w-full flex-col bg-[#FFFBE9] pb-[200px] max-md:max-w-full max-md:pb-[100px]">
      <div className="items-stretch flex w-[1220px] max-w-full flex-col gap-[-16px] py-[100px]">
        <div className="w-full gap-6 max-md:max-w-full">
          <div className="items-center flex w-full gap-[12.39px] text-[#5c9269] flex-wrap pt-1 pb-px max-md:max-w-full">
            <div className="justify-center items-center border self-stretch flex text-[15px] font-black whitespace-nowrap leading-none w-[17px] h-[17px] my-auto rounded-[8.5px] border-solid border-[#5C9269]">
              <div className="self-stretch my-auto">
                <div className="text-[15px] font-black leading-[15px]">+</div>
              </div>
            </div>
            <div className="text-sm font-normal leading-[21px] self-stretch my-auto">
              OUR SERVICES
            </div>
          </div>
          <div className="w-full text-[56px] text-[#112015] font-normal tracking-[-1.3px] mt-6 max-md:max-w-full max-md:text-[40px]">
            <h2 className="text-[56px] font-normal leading-[84px] tracking-[-1.3px] max-md:max-w-full max-md:text-[40px]">
              We Create the Perfection
            </h2>
          </div>
        </div>
        <div className="self-center flex w-[1156px] max-w-full items-stretch text-2xl text-[#112015] font-normal justify-center flex-wrap">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
