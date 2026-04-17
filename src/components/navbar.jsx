import * as React from "react";



export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="max-w-[1400px] mx-auto px-6 lg:px-[96px] py-6 lg:py-[40px]">

      <div className="flex justify-between items-center">

        {/* LOGO */}
        <h1 className="font-newsreader text-[24px] lg:text-[32px] font-medium text-[#426B1F]">
          World Peas
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex gap-8 text-[16px]">
            <li><a href="#">Shop</a></li>
            <li><a href="#">Newstand</a></li>
            <li><a href="#">Who we are</a></li>
            <li><a href="#">My profile</a></li>
          </ul>

          <button className="bg-[#426B1F] text-white px-6 py-3 rounded-[8px] font-bold">
            Basket (3)
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden mt-6 flex flex-col gap-4">
          <a href="#">Shop</a>
          <a href="#">Newstand</a>
          <a href="#">Who we are</a>
          <a href="#">My profile</a>

          <button className="bg-[#426B1F] text-white px-6 py-3 rounded-[8px] font-bold">
            Basket (3)
          </button>
        </div>
      )}

    </nav>
  );
}
