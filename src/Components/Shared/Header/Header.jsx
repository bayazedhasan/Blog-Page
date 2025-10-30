import React, { useState } from 'react';
import Logo from '../../../assets/logo.png';
import { FaTelegramPlane } from 'react-icons/fa';
import { FaCartShopping } from 'react-icons/fa6';
import { CiMenuBurger, CiSearch } from 'react-icons/ci';
import { IoClose } from 'react-icons/io5';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-[#FFFFFF] text-black shadow-xl">
      <div className="flex justify-between items-center container mx-auto px-6 lg:px-24">

        {/* Left Side - Logo */}
        <div>
          <img className="w-28" src={Logo} alt="Logo" />
        </div>

        {/* Right Side - Desktop Menu */}
        <div className="hidden lg:flex gap-5 items-center text-[14px]">
          <a href="">Home</a>
          <a href="">Success Story</a>
          <a href="">About</a>
          <a href="">Blog</a>
          <a href="">Contact</a>
          <div className="flex items-center gap-2 border w-30 justify-center py-2 px-3 rounded-lg bg-[#FB5875] border-none cursor-pointer text-[#FFFFFF]">
            <FaTelegramPlane />
            <p>Join Now</p>
          </div>
            <div className="flex gap-5 text-[18px] ">
            <a href=""><CiSearch /></a>
            <a href=""><FaCartShopping /></a>
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <div className="lg:hidden text-[25px] cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <IoClose /> : <CiMenuBurger />}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md py-4 px-6 space-y-3 text-[15px]">
          <a className="block" href="">Home</a>
          <a className="block" href="">Success Story</a>
          <a className="block" href="">About</a>
          <a className="block" href="">Blog</a>
          <a className="block" href="">Contact</a>
          <div className="flex items-center gap-2 justify-center border w-full py-2 rounded-lg bg-[#FB5875] border-none cursor-pointer text-[#FFFFFF]">
            <FaTelegramPlane />
            <p>Join Now</p>
          </div>
          <div className="flex gap-5 justify-center text-[18px]">
            <a href=""><CiSearch /></a>
            <a href=""><FaCartShopping /></a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
