import { Menu, Search, X } from "lucide-react";
import React, { useEffect, useState } from "react";

const Navbar = () => {
  const Navlinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/rooms" },
    { name: "Experience", path: "/" },
    { name: "About", path: "/about" },
  ];

  const [scrolled, setScrolled] = useState(false);

  //   const Navigate=UseNavi
  const [openMenu, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`flex items-center justify-between w-full fixed top-0 left-0 transition-all duration-500 z-50  ${
        scrolled
          ? "bg-white/80 shadow-lg text-gray-700  px-24 py-[18px]"
          : "bg-transparent text-white px-5 py-5 md:px-28 md:py-[22px]"
      }`}
    >
      <div className="flex items-center gap-1">
        <img
          className={` ${scrolled && "invert opacity-80"}`}
          src="/Vector.png"
          alt=""
        />
        <h1 className="font-semibold text-[28px] ">QuickStay</h1>
      </div>
      <div className="hidden md:flex items-center gap-10  ">
        {Navlinks.map((link, index) => (
          <h1
            className={`font-medium text-[15px] ${
              scrolled
                ? "hover:border-b border-b-black"
                : "hover:border-b border-b-white"
            } transition-all duration-300 cursor-pointer`}
          >
            {link.name}
          </h1>
        ))}
      </div>
      <div className=" items-center gap-10 hidden md:flex">
        <Search />
        <button className="bg-[#18181B] rounded-[22px] px-[30px] py-[7px] text-white">
          Login
        </button>
      </div>

      <Menu
        onClick={() => setMenuOpen(true)}
        className="md:hidden block"
        size={24}
      />
      {openMenu && (
        <div className="fixed top-0 left-0 w-full h-screen bg-white ">
          <div
            onClick={() => setMenuOpen(false)}
            className="w-full text-black flex justify-end items-end p-5"
          >
            <X />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
