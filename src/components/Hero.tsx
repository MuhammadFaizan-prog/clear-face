import React, { useState } from 'react';

interface BookingFormData {
  name: string;
  phone: string;
  date: string;
}

const Hero: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    date: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
  };

  return (
    <section className="max-w-[1140px] mb-[-22px] w-full mt-36 px-3 max-md:max-w-full max-md:mt-10 max-md:mb-2.5">
      <div className="w-full text-white max-md:max-w-full">
        <div className="items-center flex w-full gap-2 flex-wrap pt-1 pb-px max-md:max-w-full">
          <div className="justify-center items-center border self-stretch flex text-[15px] font-black whitespace-nowrap leading-none w-[17px] h-[17px] my-auto rounded-[8.5px] border-solid border-white">
            <div className="self-stretch my-auto">
              <div>+</div>
            </div>
          </div>
          <div className="text-sm font-normal self-stretch my-auto">
            CLEAR FACE - LASER CLINIC
          </div>
        </div>
        <div className="w-[815px] max-w-full text-[80px] font-normal tracking-[-1.3px] leading-[88px] mt-4 max-md:text-[40px] max-md:leading-[49px]">
          <h1 className="max-md:max-w-full max-md:text-[40px] max-md:leading-[49px]">
            Witness our 10-minute
            <br />
            beauty miracle!
          </h1>
        </div>
        <div className="flex w-full flex-col text-base text-[#c7c7c7] font-normal leading-6 mt-4 pt-8 max-md:max-w-full">
          <div className="w-[670px] max-w-full">
            <p className="max-md:max-w-full">
              Clear Face Clinic is fully systemized with the latest innovative skin scare technology
            </p>
          </div>
        </div>
      </div>
      <div className="items-stretch flex w-full gap-6 text-white font-normal flex-wrap mt-2 max-md:max-w-full">
        <div className="text-sm">
          <button className="bg-[rgba(92,146,105,1)] flex px-6 py-2.5 rounded-[50px] max-md:px-5 hover:bg-[rgba(82,136,95,1)] transition-colors">
            <div>Contact Us</div>
          </button>
        </div>
        <div className="flex min-w-60 min-h-[88px] flex-col items-stretch text-base leading-6 justify-center pt-6 max-md:max-w-full">
          <div className="items-stretch flex gap-6 flex-1 h-full max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/328032f2208c87d8d5d7d79c44bdfa60f497f768?placeholderIfAbsent=true"
              className="aspect-[2.48] object-contain w-[159px] shrink-0 gap-[-7px]"
              alt="Customer satisfaction"
            />
            <div className="flex min-w-60 flex-col pr-[84px]">
              <div className="max-w-full w-[195px]">
                <div>
                  99% of customers enjoy total
                  <br />
                  satisfaction
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="items-stretch flex w-full gap-[40px_48px] flex-wrap mt-2 pt-[88px] max-md:max-w-full">
        <div className="max-w-[1000px] items-stretch border flex min-w-60 flex-col justify-center flex-1 shrink basis-[0%] p-5 rounded-[10px] border-solid border-white max-md:max-w-full">
          <form onSubmit={handleSubmit} className="justify-between items-center flex max-w-full w-[771px] gap-10 flex-wrap">
            <div className="self-stretch text-white font-normal w-48 my-auto pb-4">
              <div className="max-w-full w-48 pt-1">
                <label className="text-sm block mb-1">YOUR NAME</label>
                <div className="border w-full overflow-hidden text-base pt-0.5 pb-[3px] px-2.5 rounded-md border-solid border-white">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="w-full bg-transparent text-white placeholder-white/70 outline-none py-2.5 px-2.5"
                    required
                  />
                </div>
              </div>
            </div>
            <div className="self-stretch text-white font-normal w-[191px] my-auto pb-4">
              <div className="max-w-full w-[191px] pt-1">
                <label className="text-sm block mb-1">YOUR NUMBER</label>
                <div className="border w-full overflow-hidden text-base pt-0.5 pb-[3px] px-2.5 rounded-md border-solid border-white">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Your Number"
                    className="w-full bg-transparent text-white placeholder-white/70 outline-none py-2.5 px-2.5"
                    required
                  />
                </div>
              </div>
            </div>
            <div className="self-stretch w-[155px] my-auto pb-4">
              <div className="max-w-full w-[155px] pt-1">
                <label className="text-white text-sm font-normal block mb-1">Date</label>
                <div className="items-stretch border flex w-full flex-col overflow-hidden justify-center p-2.5 rounded-md border-solid border-white">
                  <div className="items-center flex">
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="self-stretch overflow-hidden text-base text-white font-normal bg-transparent outline-none flex-1"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch text-sm text-white font-normal text-center my-auto pt-4">
              <button 
                type="submit"
                className="bg-[rgba(92,146,105,1)] flex items-center justify-center px-6 py-3 rounded-[50px] max-md:px-5 hover:bg-[rgba(82,136,95,1)] transition-colors"
              >
                <div className="self-stretch my-auto">Book Now</div>
              </button>
            </div>
          </form>
        </div>
        <div className="flex min-w-60 gap-4 text-base text-[#fffefa] font-normal whitespace-nowrap h-full">
          <div>
            <div>Laser</div>
          </div>
          <div>
            <div>Skin Care</div>
          </div>
          <div>
            <div>Procedures</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
