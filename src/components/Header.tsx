import React from 'react';
import { Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="relative">
      <div className="max-w-[1140px] mx-auto justify-between flex w-full gap-[40px_100px] text-white flex-wrap px-3 border-b-[0.667px] border-b-[#C4C4C4] border-solid max-md:max-w-full">
        <div className="flex min-h-12 gap-2 text-base font-normal whitespace-nowrap leading-none py-2">
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="justify-center items-center border flex min-h-8 w-8 h-8 rounded-full border-solid border-white hover:bg-white/10 transition-colors"
          >
            <Facebook size={16} className="text-white" />
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="justify-center items-center border flex min-h-8 w-8 h-8 rounded-full border-solid border-white hover:bg-white/10 transition-colors"
          >
            <Instagram size={16} className="text-white" />
          </a>
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="justify-center items-center border flex min-h-8 w-8 h-8 rounded-full border-solid border-white hover:bg-white/10 transition-colors"
          >
            <Youtube size={16} className="text-white" />
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="justify-center items-center border flex min-h-8 w-8 h-8 rounded-full border-solid border-white hover:bg-white/10 transition-colors"
          >
            <Twitter size={16} className="text-white" />
          </a>
        </div>
        <div className="justify-center items-center flex min-w-60 min-h-12 gap-4">
          <a href="mailto:info@clearfacelaser.com" className="self-stretch flex items-center gap-2 font-normal whitespace-nowrap my-auto py-[5px] hover:text-white/80 transition-colors">
            <span className="text-base leading-none">📧</span>
            <span className="text-[13px]">info@clearfacelaser.com</span>
          </a>
          <a href="tel:7184282828" className="self-stretch flex items-center gap-2 my-auto py-1 hover:text-white/80 transition-colors">
            <span className="text-base font-black leading-none">📞</span>
            <span className="text-[13px] font-normal">718 428 2828</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
