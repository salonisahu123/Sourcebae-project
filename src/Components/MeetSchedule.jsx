
// import React, { useState } from "react";

// const MeetSchedule = () => {
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [selectedDate, setSelectedDate] = useState(null);

//   const year = currentDate.getFullYear();
//   const month = currentDate.getMonth();

//   // Days in month
//   const daysInMonth = new Date(year, month + 1, 0).getDate();

//   // First day index (Mon=0)
//   const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;

//   const handlePrev = () => {
//     setCurrentDate(new Date(year, month - 1, 1));
//   };

//   const handleNext = () => {
//     setCurrentDate(new Date(year, month + 1, 1));
//   };

//   const monthName = currentDate.toLocaleString("default", {
//     month: "long",
//   });



//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="w-full max-w-5xl h-[700px] bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

//         {/* Left Side */}
//         <div className="p-8 border-r border-gray-400 flex flex-col justify-between">
//           <div>
//           <div className="flex justify-center items-center gap-3 mb-5 border-b border-gray-400 pb-12">
//           <img className="w-50" src="./projectPH.png" alt="" />
//           </div>
//           <p className="text-gray-500 font-bold  text-lg">Shivangi Jain</p>
//           <h2 className="text-2xl font-bold mt-2">30 Minute Meeting</h2>

//           <div className="mt-10 text-gray-500 text- space-y-2">
//             <p>⏱️ 30 min</p>
//             <p>📹 Web conferencing details provided upon confirmation.</p>
//           </div>
        
//           </div>

//           <div className="mt-10 flex gap-4 text-sm text-blue-500">
//             <a href="#">Cookie settings</a>
//             <a href="#">Privacy Policy</a>
//           </div>
//         </div>

//          {/* Right Side */}
//         {/* <div className="p-8"> */}
//           <h2 className="text-lg font-semibold mb-4">Select a Date & Time</h2>

//           {/* Month */}
//           <div className="flex justify-between items-center mb-4">
//             <button className="text-gray-400">◀</button>
//             <span className="font-medium">March 2026</span>
//             <button className="text-gray-400">▶</button>
//           </div>

//           {/* Days */}
//           <div className="grid grid-cols-7 text-xs text-gray-400 mb-2">
//             {['MON','TUE','WED','THU','FRI','SAT','SUN'].map(day => (
//               <div key={day} className="text-center">{day}</div>
//             ))}
//           </div>

//           {/* Dates */}
//           <div className="grid grid-cols-7 gap-2 text-sm">
//             {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => (
//               <div
//                 key={date}
//                 className={`h-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-blue-100 ${date === 31 ? 'bg-blue-500 text-white' : ''}`}
//               >
//                 {date}
//               </div>
//             ))}
//           </div>

//           {/* Timezone */}
//           <div className="mt-6 text-sm text-gray-500">
//             <p className="font-medium">Time zone</p>
//             <p>🌐 India Standard Time (4:05pm)</p>
//           </div>
//         {/* </div> */}
//             <div className="p-8">
//       <h2 className="text-lg font-semibold mb-4">
//         Select a Date & Time
//       </h2>

//       {/* Month */}
//       <div className="flex justify-between items-center mb-4">
//         <button onClick={handlePrev} className="text-gray-400">
//           ◀
//         </button>
//         <span className="font-medium">
//           {monthName} {year}
//         </span>
//         <button onClick={handleNext} className="text-gray-400">
//           ▶
//         </button>
//       </div>

//       {/* Days */}
//       <div className="grid grid-cols-7 text-xs text-gray-400 mb-2">
//         {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((day) => (
//           <div key={day} className="text-center">
//             {day}
//           </div>
//         ))}
//       </div>

//       {/* Dates */}
//       <div className="grid grid-cols-7 gap-2 text-sm">
//         {/* Empty spaces */}
//         {Array.from({ length: firstDay }).map((_, i) => (
//           <div key={i}></div>
//         ))}

//         {/* Actual dates */}
//         {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
//           (date) => (
//             <div
//               key={date}
//               onClick={() => setSelectedDate(date)}
//               className={`h-10 flex items-center justify-center rounded-full cursor-pointer 
//                 hover:bg-blue-100 
//                 ${
//                   selectedDate === date
//                     ? "bg-blue-500 text-white"
//                     : ""
//                 }`}
//             >
//               {date}
//             </div>
//           )
//         )}
//       </div>

//       {/* Timezone */}
//       <div className="mt-6 text-sm text-gray-500">
//         <p className="font-medium">Time zone</p>
//         <p>🌐 India Standard Time</p>
//       </div>
//     </div>


//       </div>
//     </div>
//   );
// };

// export default MeetSchedule;

import React, { useState } from "react";

const MeetSchedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;

  const handlePrev = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNext = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-5xl h-[700px] bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Side */}
        <div className="p-8 border-r border-gray-400 flex flex-col justify-between">
          <div>
            <div className="flex justify-center items-center gap-3 mb-5 border-b border-gray-400 pb-12">
              <img className="w-50" src="./projectPH.png" alt="" />
            </div>

            <p className="text-gray-500 font-bold text-lg">Shivangi Jain</p>
            <h2 className="text-2xl font-bold mt-2">30 Minute Meeting</h2>

            <div className="mt-10 text-gray-500 space-y-2">
              <p>⏱️ 30 min</p>
              <p>📹 Web conferencing details provided upon confirmation.</p>
            </div>
          </div>

          <div className="mt-10 flex gap-4 text-sm text-blue-500">
            <a href="#">Cookie settings</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8">
          <h2 className="text-lg font-semibold mb-4">
            Select a Date & Time
          </h2>

          {/* Month */}
          <div className="flex justify-between items-center mb-4">
            <button onClick={handlePrev} className="text-gray-400">
              ◀
            </button>
            <span className="font-medium">
              {monthName} {year}
            </span>
            <button onClick={handleNext} className="text-gray-400">
              ▶
            </button>
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 text-xs text-gray-400 mb-2">
            {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((day) => (
              <div key={day} className="text-center">
                {day}
              </div>
            ))}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-7 gap-2 text-sm">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={i}></div>
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
              (date) => (
                <div
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`h-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-blue-100 ${
                    selectedDate === date
                      ? "bg-blue-500 text-white"
                      : ""
                  }`}
                >
                  {date}
                </div>
              )
            )}
          </div>

          {/* Timezone */}
          <div className="mt-6 text-sm text-gray-500">
            <p className="font-medium">Time zone</p>
            <p>🌐 India Standard Time</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MeetSchedule;



