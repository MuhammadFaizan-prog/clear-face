import React from 'react';

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  price: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ image, title, description, price }) => {
  return (
    <div className="flex flex-col overflow-hidden relative min-h-[455px] w-full mt-6 pt-[188px] pb-[45px] px-[61px] max-md:max-w-full max-md:pt-[100px] max-md:px-5">
      <img
        src={image}
        className="absolute h-full w-full object-cover inset-0"
        alt={title}
      />
      <div className="relative max-w-md border bg-[#FDFDFD] min-h-[222px] overflow-hidden rounded-[10px] border-solid border-[#C4C4C4] max-md:max-w-full">
        <div className="bg-[#FDFDFD] w-full max-w-[426px] p-[30px] rounded-[10px] max-md:max-w-full max-md:px-5">
          <div className="w-full">
            <div className="w-full text-2xl text-[#112015] tracking-[-0.8px]">
              <h3>{title}</h3>
            </div>
            <div className="w-full text-base text-[#696969] leading-6 mt-4">
              <p>{description}</p>
            </div>
          </div>
          <div className="justify-center flex w-full gap-[40px_100px] mt-4 pt-2 border-t-[0.667px] border-t-[#DEE2E6] border-solid">
            <div className="text-[#112015] text-lg mt-[13px]">
              {price}
            </div>
            <div className="text-sm text-white flex-1">
              <button className="bg-[rgba(92,146,105,1)] flex px-6 py-[11px] rounded-[50px] max-md:px-5 hover:bg-[rgba(82,136,95,1)] transition-colors">
                <div>Learn More</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const services = [
    {
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/91b3523dd42f7139ccb0e5768696d7cc7cf3df19?placeholderIfAbsent=true",
      title: "Discoloration Laser",
      description: "Advanced laser treatment targeting skin\ndiscoloration for a clearer complexion",
      price: "Consult"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/80533d521821bf23c57fb34f3912fd789446b767?placeholderIfAbsent=true",
      title: "Hot Body Project",
      description: "Body contouring and skin tightening\ntreatments for your ideal silhouette",
      price: "Consult"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/0c65fcb2f97fcea9f2dff45fa65edcc2a4ea6e3d?placeholderIfAbsent=true",
      title: "Promotional Tuesdays & Saturdays",
      description: "Special offers on our most popular\ntreatments every week",
      price: "Consult"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/3929d6f28b3b237b1a0e2e389473158977725e59?placeholderIfAbsent=true",
      title: "One Day Lifting",
      description: "Quick and effective lifting procedures\nfor immediate visible results",
      price: "Consult"
    }
  ];

  return (
    <section className="items-center flex w-full flex-col bg-[#FFFBE9] max-md:max-w-full">
      <div className="items-stretch flex w-[1220px] max-w-full flex-col gap-12 pt-[84px] pb-[124px] max-md:pb-[100px]">
        <div className="self-center flex w-full justify-center flex-wrap">
          <div className="max-w-[1236px] min-w-60 flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
            <div className="max-w-[1236px] w-full px-2 max-md:max-w-full">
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
              <div className="w-full text-[56px] text-[#112015] font-normal tracking-[-1.3px] leading-[84px] max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                <h2 className="text-[56px] font-normal leading-[84px] tracking-[-1.3px] max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                  We Create the
                  <br />
                  Perfection
                </h2>
              </div>
            </div>
          </div>
          <div className="max-w-[1236px] min-w-60 text-base text-[#696969] font-normal leading-6 flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
            <div className="max-w-[1236px] w-full px-2 max-md:max-w-full">
              <p className="text-base font-normal leading-6 max-md:max-w-full">
                Clear Face Clinic is fully systemized with the latest innovative skin scare
                <br />
                technology. Our cutting-edge lasers and sophisticated skin care regimens
                <br />
                will enrich your skin with youth and energy
              </p>
            </div>
          </div>
        </div>
        <div className="w-full font-normal gap-6 mt-12 max-md:max-w-full max-md:mt-10">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              image={service.image}
              title={service.title}
              description={service.description}
              price={service.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
