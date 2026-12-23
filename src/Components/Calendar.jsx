import React, { useState } from "react";
import TimezoneSection from "./TimezoneSection";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  // Get first day of month
  const firstDay = new Date(year, month, 1).getDay();
  const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;

  // Total days in month
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Previous / Next Month
  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Generate calendar cells
  const dates = [];

  for (let i = 0; i < adjustedFirstDay; i++) {
    dates.push(null);
  }

  for (let i = 1; i <= totalDays; i++) {
    dates.push(i);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white min-h-[600px] md:h-[700px] rounded-2xl shadow-xl w-full max-w-4xl grid md:grid-cols-2 overflow-hidden">

        {/* LEFT PANEL */}
        <div className="p-6 border-b md:border-b-0 md:border-r border-gray-200 flex flex-col justify-between">
            <div>
          <h2 className="text-gray-700 font-medium">Navniet Siviyya</h2>
          <h1 className="text-2xl font-bold mt-2">30 Minute Meeting</h1>


          <div className="mt-6 space-y-3 text-gray-600">
            <p>⏱ 30 min</p>
            <p>📹 Web conferencing details provided upon confirmation</p>
          </div>
            </div>
          <div className="text-[13px] font-bold text-blue-600 ">
            <a className="mr-5 hover:border-b" href="">Cookie settings</a>
            <a className="hover:border-b" href="https://calendly.com/legal/privacy-notice">Privacy Policy</a>
          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4">
            Select a Date & Time
          </h2>

          {/* Month Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={prevMonth}
              className="px-3 py-1 rounded-lg hover:bg-gray-200"
            >
              ◀
            </button>

            <h3 className="font-semibold">
              {months[month]} {year}
            </h3>

            <button
              onClick={nextMonth}
              className="px-3 py-1 rounded-lg hover:bg-gray-200"
            >
              ▶
            </button>
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 text-center text-sm text-gray-500 mb-2">
            {days.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-7 gap-2">
            {dates.map((date, index) => (
              <button
                key={index}
                disabled={!date}
                onClick={() => setSelectedDate(date)}
                className={`p-2 rounded-full text-sm transition
                  ${
                    date === selectedDate
                      ? "bg-blue-600 text-white"
                      : "hover:bg-blue-100"
                  }
                  ${!date ? "invisible" : ""}
                `}
              >
                {date}
              </button>
            ))}
          </div>

          {/* Timezone */}
          <div className="mt-6">
            {/* <p className="text-sm text-gray-500">Time zone</p> */}
            <div className="mt-1 p-2  rounded-lg text-gray-700">
              <TimezoneSection/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;