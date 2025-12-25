import React, { useState } from 'react';
import logo from '@/assets/logo.png';
import { ChevronDown } from 'lucide-react';

const Navigation: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="w-full flex items-center justify-center px-4 py-3 max-md:px-5">
      <div className="max-w-[1140px] w-full flex items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img
            src={logo}
            className="h-12 w-auto object-contain"
            alt="Clear Face Logo"
          />
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 text-[14px] text-[#c7c7c7]">
          <a href="#" className="text-white font-normal whitespace-nowrap px-3 py-2 hover:text-white/80 transition-colors">
            WHY CLEAR FACE
          </a>
          <a href="#" className="font-normal whitespace-nowrap px-3 py-2 hover:text-white transition-colors">
            Clear Face SPECIALS
          </a>
          <a href="#" className="font-normal whitespace-nowrap px-3 py-2 hover:text-white transition-colors">
            LASER
          </a>
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('procedures')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 font-normal hover:text-white transition-colors">
              <span>Procedures</span>
              <ChevronDown size={14} />
            </button>
            {activeDropdown === 'procedures' && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg py-2 min-w-[180px] z-50">
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Discoloration Laser</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Hot Body Project</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">One Day Lifting</a>
              </div>
            )}
          </div>
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('skincare')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 font-normal hover:text-white transition-colors">
              <span>Skin Care</span>
              <ChevronDown size={14} />
            </button>
            {activeDropdown === 'skincare' && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg py-2 min-w-[180px] z-50">
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Facial Treatments</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Skin Rejuvenation</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Anti-Aging</a>
              </div>
            )}
          </div>
          <a href="#" className="font-normal whitespace-nowrap px-3 py-2 hover:text-white transition-colors">
            Clear Face E-Shop
          </a>
          <a href="#" className="font-normal whitespace-nowrap px-3 py-2 hover:text-white transition-colors">
            Blog
          </a>
        </div>

        {/* CTA Button */}
        <div className="flex-shrink-0">
          <button className="bg-[rgba(92,146,105,1)] text-white text-sm font-normal px-6 py-3 rounded-[50px] hover:bg-[rgba(82,136,95,1)] transition-colors">
            CONTACT
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
