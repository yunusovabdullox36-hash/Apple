import React from "react";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="max-w-[85%] mx-auto rounded-t-2xl bg-white px-4 shadow-md mt-16 shadow-gray-300">
      <div className=" py-6 flex justify-between items-center">

        <div className="font-bold text-xl tracking-wide">
          QPICK
        </div>

        <div className="flex gap-16 text-sm text-gray-700">

          <div className="flex flex-col gap-1">
            <span className="hover:text-black cursor-pointer">Избранное</span>
            <span className="hover:text-black cursor-pointer">Корзина</span>
            <span className="hover:text-black cursor-pointer">Контакты</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="hover:text-black cursor-pointer">Условия сервиса</span>
            <div className="flex gap-2 mt-1 text-xs text-gray-500">
              <span className="cursor-pointer hover:text-black">Каз</span>
              <span className="cursor-pointer hover:text-black">Рус</span>
              <span className="cursor-pointer hover:text-black">Eng</span>
            </div>
          </div>

        </div>

        <div className="flex gap-4 text-xl text-gray-700">
          <FaInstagram className="cursor-pointer hover:text-black transition" />
          <FaTelegramPlane className="cursor-pointer hover:text-black transition" />
          <FaWhatsapp className="cursor-pointer hover:text-black transition" />
        </div>

      </div>
    </footer>
  );
};

export default Footer;
