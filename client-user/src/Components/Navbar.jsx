import React from "react";
import Logo from '../assets/Logo.png'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="shadow-md w-full top-0 left-0">
      <div className="md:flex items-center justify-between bg-yellow-400 py-4 md:px-10 px-7">
        <Link to="/">
        
        <img src={Logo} alt="" className="w-38 h-14 ml-1 cursor-pointer" />
        </Link>
        <ul className="md:flex md:items-center">
            <li className="md:ml-8 text-xl">
                <Link to="/" className="text-black hover:text-white">Home</Link>
            </li>

            <li className="md:ml-8 text-xl">
                <a href="/menu" className="text-black hover:text-white">Our Menu</a>
            </li>
            <li className="md:ml-8 text-xl">
                <a href="/" className="text-black hover:text-white">Our Offers</a>
            </li>

            <li className="md:ml-8 text-xl">
                <a href="/" className="text-black hover:text-white">Our Service</a>
            </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
