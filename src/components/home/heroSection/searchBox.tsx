// "use client";

// import { useEffect, useState } from "react";
// import { Search } from "lucide-react";

// export default function SearchBox() {
//   const [tabs, setTabs] = useState<string[]>([]);
//   const [selectedTab, setSelectedTab] = useState("");
//   const [loading, setLoading] = useState(true);

//   // fetch property types from API
//   useEffect(() => {
//     const fetchTabs = async () => {
//       try {
//         const res = await fetch("/api/property-types");
//         if (!res.ok) throw new Error("Failed to fetch property types");
//         const data = await res.json();
//         const names = data.map((t: any) => t.name);
//         setTabs(names);
//         if (names.length) setSelectedTab(names[0]);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTabs();
//   }, []);

//   return (
//     <div className="absolute -bottom-0 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl z-30 pointer-events-auto">
//       {/* tabs */}
//       <div className="flex justify-center mb-4">
//         <div className="flex gap-2 bg-white/30 backdrop-blur-md rounded-full px-2 py-1 overflow-x-auto shadow-lg border border-white/20">
//           {loading ? (
//             // shimmer skeletons
//             Array.from({ length: 5 }).map((_, i) => (
//               <div
//                 key={i}
//                 className="w-20 h-8 rounded-full bg-white/40 animate-pulse"
//               />
//             ))
//           ) : tabs.length ? (
//             tabs.map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setSelectedTab(tab)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition ${
//                   selectedTab === tab
//                     ? "bg-white/70 text-gray-900 shadow"
//                     : "text-white hover:bg-white/20"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))
//           ) : (
//             <span className="text-red-200 text-sm px-4 py-2">
//               No types found
//             </span>
//           )}
//         </div>
//       </div>

//       {/* search card */}
//       <div className="bg-white shadow-2xl rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-4 items-center">
//         <div className="sm:col-span-2">
//           <label className="block text-xs font-medium text-gray-500">
//             Location
//           </label>
//           <input
//             type="text"
//             placeholder="Where are you going?"
//             className="w-full mt-1 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <div>
//           <label className="block text-xs font-medium text-gray-500">
//             Check In
//           </label>
//           <input
//             type="date"
//             className="w-full mt-1 border border-gray-200 rounded-md px-3 py-2 text-sm"
//           />
//         </div>

//         <div>
//           <label className="block text-xs font-medium text-gray-500">
//             Check Out
//           </label>
//           <input
//             type="date"
//             className="w-full mt-1 border border-gray-200 rounded-md px-3 py-2 text-sm"
//           />
//         </div>

//         <div>
//           <label className="block text-xs font-medium text-gray-500">
//             Rooms and Guests
//           </label>
//           <input
//             type="text"
//             placeholder="1 room, 2 adults"
//             className="w-full mt-1 border border-gray-200 rounded-md px-3 py-2 text-sm"
//           />
//         </div>

//         <button className="flex items-center justify-center gap-2 bg-blue-600 text-white rounded-lg px-4 py-3 hover:bg-blue-700 transition">
//           <Search className="w-4 h-4" />
//           Search
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import DateModel from "@/components/shared/dateModel";

export default function SearchBox() {
  const [tabs, setTabs] = useState<string[]>([]);
  const [selectedTab, setSelectedTab] = useState("");
  const [loading, setLoading] = useState(true);

  // fetch property types from API
  useEffect(() => {
    const fetchTabs = async () => {
      try {
        const res = await fetch("/api/property-types");
        if (!res.ok) throw new Error("Failed to fetch property types");
        const data = await res.json();
        const names = data.map((t: any) => t.name);
        setTabs(names);
        if (names.length) setSelectedTab(names[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTabs();
  }, []);

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl z-30 pointer-events-auto">
      {/* tabs */}
      <div className="flex justify-center mb-4">
        <div className="flex gap-2 bg-white/30 backdrop-blur-md rounded-full px-2 py-1 overflow-x-auto shadow-lg border border-white/20">
          {loading ? (
            // shimmer skeletons
            Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-20 h-8 rounded-full bg-white/40 animate-pulse"
              />
            ))
          ) : tabs.length ? (
            tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${selectedTab === tab
                  ? "bg-white/70 text-gray-900 shadow"
                  : "text-white hover:bg-white/20"
                  }`}
              >
                {tab}
              </button>
            ))
          ) : (
            <span className="text-red-200 text-sm px-4 py-2">
              No types found
            </span>
          )}
        </div>
      </div>

      {/* search card */}
      <div className="bg-white shadow-2xl rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:divide-x divide-gray-200">
        {/* Location */}
        <div className="flex-1 px-4 py-2">
          <label className="block text-xs font-medium text-gray-500">
            Location
          </label>
          <input
            type="text"
            placeholder="Where are you going?"
            className="w-full mt-1 border-0 focus:ring-0 px-0 py-1 text-sm"
          />
        </div>

        {/* Check In */}
        <div className="flex-1 px-4 py-2">
          <label className="block text-xs font-medium text-gray-500">
            Check In
          </label>
          <DateModel placeholder="Select check-in" />
        </div>

        {/* Check Out */}
        <div className="flex-1 px-4 py-2">
          <label className="block text-xs font-medium text-gray-500">
            Check Out
          </label>
          <DateModel placeholder="Select check-out" />
        </div>

        {/* Rooms & Guests */}
        <div className="flex-1 px-4 py-2">
          <label className="block text-xs font-medium text-gray-500">
            Rooms and Guests
          </label>
          <input
            type="text"
            placeholder="1 room, 2 adults"
            className="w-full mt-1 border-0 focus:ring-0 px-0 py-1 text-sm"
          />
        </div>

        {/* Search Button */}
        <div className="px-4 py-2 flex justify-center">
          <button className="flex items-center justify-center gap-2 bg-blue-600 text-white rounded-lg px-6 py-3 hover:bg-blue-700 transition">
            <Search className="w-4 h-4" />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
