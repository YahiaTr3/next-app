// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import type { RootState, AppDispatch } from "../../store";
// import { fetchCurrency } from "../../features/currency/currencyThunks";
// import { setCurrency } from "../../features/currency/currencySlice";

// export default function Header() {
//   const { currencies, selectedCurrency, status } = useSelector(
//     (state: RootState) => state.currency
//   );
//   const dispatch = useDispatch<AppDispatch>();

//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     dispatch(fetchCurrency());
//   }, [dispatch]);

//   const handleSelect = (currency: any) => {
//     dispatch(setCurrency(currency));
//     setOpen(false);
//   };

//   return (
//     <header className="flex items-center justify-between px-6 py-3 bg-white relative">
//       <Link href="/">
//         <Image
//           src="/assets/images/Logo.svg"
//           alt="Tripto Logo"
//           width={100}
//           height={40}
//           priority
//         />
//       </Link>

//       <div className="flex items-center gap-3">
//         <div className="relative">
//           <div
//             className="flex items-center gap-1 text-sm text-gray-600 cursor-pointer"
//             onClick={() => setOpen(!open)}
//           >
//             {selectedCurrency && (
//               <Image
//                 src={selectedCurrency.flag}
//                 alt={selectedCurrency.name}
//                 width={20}
//                 height={20}
//               />
//             )}
//             {status === "loading" ? (
//               <div className="flex items-center gap-2">
//                 <div className="w-5 h-5 bg-gray-300 rounded-full animate-pulse" />
//                 <div className="w-10 h-3 bg-gray-300 rounded animate-pulse" />
//               </div>
//             ) : status === "failed" ? (
//               <span className="text-red-500">Error</span>
//             ) : (
//               <span>{selectedCurrency?.code}</span>
//             )}
//           </div>

//           {open && (
//             <div className="absolute mt-4 w-32 bg-white border border-gray-200 rounded-lg shadow-lg">
//               {currencies.map((c) => (
//                 <div
//                   key={c.code}
//                   className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-100"
//                   onClick={() => handleSelect(c)}
//                 >
//                   <Image src={c.flag} alt={c.name} width={20} height={20} />
//                   <span>{c.code}</span>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <Link href="/contact-us" className="p-2 rounded-full hover:bg-gray-100">
//           <Image
//             src="/assets/images/contactUs-icon.png"
//             alt="Contact Us Icon"
//             width={20}
//             height={20}
//           />
//         </Link>

//         <Link
//           href="/login"
//           className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
//         >
//           Login
//         </Link>
//       </div>
//     </header>
//   );
// }


"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store";
import { fetchCurrency } from "../../features/currency/currencyThunks";
import { setCurrency } from "../../features/currency/currencySlice";
import AuthModal from "../shared/authModal";

export default function Header() {
  const { currencies, selectedCurrency, status } = useSelector(
    (state: RootState) => state.currency
  );
  const dispatch = useDispatch<AppDispatch>();

  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCurrency());
  }, [dispatch]);

  const handleSelect = (currency: any) => {
    dispatch(setCurrency(currency));
    setOpen(false);
  };

  return (
    <header className="flex items-center justify-between px-7 py-5 bg-white relative z-50 shadow-md">
      <Link href="/">
        <Image
          src="/assets/images/Logo.svg"
          alt="Tripto Logo"
          width={100}
          height={40}
          priority
        />
      </Link>

      <div className="flex items-center gap-3">
        <div className="relative">
          <div
            className="flex items-center gap-1 text-sm text-gray-600 cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {selectedCurrency && (
              <Image
                src={selectedCurrency.flag}
                alt={selectedCurrency.name}
                width={20}
                height={20}
              />
            )}
            {status === "loading" ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-gray-300 rounded-full animate-pulse" />
                <div className="w-10 h-3 bg-gray-300 rounded animate-pulse" />
              </div>
            ) : status === "failed" ? (
              <span className="text-red-500">Error</span>
            ) : (
              <span>{selectedCurrency?.code}</span>
            )}
          </div>

          {open && (
            <div className="absolute mt-4 w-32 bg-white border border-gray-200 rounded-lg shadow-lg">
              {currencies.map((c) => (
                <div
                  key={c.code}
                  className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSelect(c)}
                >
                  <Image src={c.flag} alt={c.name} width={20} height={20} />
                  <span>{c.code}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <Link href="/contact-us" className="p-2 rounded-full hover:bg-gray-100">
          <Image
            src="/assets/images/contactUs-icon.png"
            alt="Contact Us Icon"
            width={20}
            height={20}
          />
        </Link>

        <button
          onClick={() => setAuthOpen(true)}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Login
        </button>
      </div>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  );
}
