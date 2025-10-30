import React from 'react';
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaYoutube } from "react-icons/fa";

const TopHeader = () => {
    return (
        <div className="bg-gradient-to-r from-[#6085F9] to-[#FC5976] py-1">
            <div className="flex justify-between items-center container mx-auto px-6 lg:px-24">

                {/* Left Side - Social Icons */}
                <div className="flex gap-6 justify-center w-full lg:w-auto text-white text-[16px] py-1">
                    <a href="#"><FaFacebookF /></a>
                    <a href="#"><FaYoutube /></a>
                    <a href="#"><FaInstagram /></a>
                    <a href="#"><FaTelegramPlane /></a>
                </div>

                {/* Right Side - Links (hidden on small screens) */}
                <div className="hidden lg:flex gap-8">
                    <a className="text-[#FFFFFF]" href="#">About Us</a>
                    <a className="text-[#FFFFFF]" href="#">Contact Us</a>
                    <a className="text-[#FFFFFF]" href="#">Success Story</a>
                </div>

            </div>
        </div>
    );
};

export default TopHeader;