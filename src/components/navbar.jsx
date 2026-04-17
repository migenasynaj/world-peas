// import * as React from "react";
// import { Link } from "gatsby";


// export default function Navbar() {
//   const [isOpen, setIsOpen] = React.useState(false);

//   return (
//     <nav className="max-w-[1400px] mx-auto px-6 lg:px-[96px] py-6 lg:py-[40px]">

//       <div className="flex justify-between items-center">

//         <h1 className="font-newsreader text-[24px] lg:text-[32px] font-medium text-[#426B1F]">
//           World Peas
//         </h1>

//         <div className="hidden lg:flex items-center gap-8">
//           <ul className="flex gap-8 text-[16px]">
//           <Link to="/shoppingCart">Shop</Link>
//             <li><a href="#">Newstand</a></li>
//             <li><a href="#">Who we are</a></li>
//             <li><a href="#">My profile</a></li>
//           </ul>

//           <Link 
//             to="/shoppingCart"  className="bg-[#426B1F] text-white px-6 py-3 rounded-[8px] font-bold">
//             Basket (3)
//           </Link>
//         </div>

//         <button
//           className="lg:hidden text-2xl"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           ☰
//         </button>

//       </div>

//       {isOpen && (
//         <div className="lg:hidden mt-6 flex flex-col gap-4">
//           <Link to="/shoppingCart">Shop</Link>
//           <a href="#">Newstand</a>
//           <a href="#">Who we are</a>
//           <a href="#">My profile</a>
//           <Link 
//             to="/shoppingCart" 
//             className="bg-[#426B1F] text-white px-6 py-3 rounded-[8px] font-bold">
//               Basket (3)
//           </Link>
//         </div>
//       )}

//     </nav>
//   );
// }


import * as React from "react";
import { Link } from "gatsby";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="max-w-[1400px] mx-auto px-6 lg:px-[96px] py-6 lg:py-[40px]">

      <div className="flex justify-between items-center">

        <h1 className="font-newsreader text-[24px] lg:text-[32px] font-medium text-[#426B1F]">
          World Peas
        </h1>

        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex gap-8 text-[16px]">
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/newstand">Newstand</Link></li>
            <li><Link to="/who-we-are">Who we are</Link></li>
            <li><Link to="/profile">My profile</Link></li>
          </ul>

          <Link 
            to="/shoppingCart" 
            className="bg-[#426B1F] text-white px-6 py-3 rounded-[8px] font-bold"
          >
            Basket (3)
          </Link>
        </div>

        <button
          className="lg:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

      </div>

      {isOpen && (
        <div className="lg:hidden mt-6 flex flex-col gap-4">
          <Link to="/shop">Shop</Link>
          <Link to="/newstand">Newstand</Link>
          <Link to="/who-we-are">Who we are</Link>
          <Link to="/profile">My profile</Link>

          <Link 
            to="/shoppingCart" 
            className="bg-[#426B1F] text-white px-6 py-3 rounded-[8px] font-bold"
          >
            Basket (3)
          </Link>
        </div>
      )}

    </nav>
  );
}