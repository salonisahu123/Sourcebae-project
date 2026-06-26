import React, { useState } from "react";

const BookingUI = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let firstDay = new Date(year, month, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1;

  const dates = [];
  for (let i = 0; i < firstDay; i++) dates.push(null);
  for (let i = 1; i <= daysInMonth; i++) dates.push(i);

  const availableDates = [
    5, 6, 7, 8, 11, 12, 13, 14, 15,
    18, 19, 20, 21, 22, 25, 26, 27, 28, 29
  ];

  const timeSlots = [
    "11:30am","12:00pm","12:30pm",
    "3:30pm","4:00pm","5:00pm",
    "6:30pm","8:00pm","8:30pm",
    "9:00pm","9:30pm"
  ];

  const handlePrev = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleNext = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const getSelectedDay = () => {
    if (!selectedDate) return "";
    const d = new Date(year, month, selectedDate);
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="flex items-center justify-center mt-10">
      <div className="bg-white w-full max-w-6xl rounded-xl shadow flex overflow-hidden">

        {/* LEFT */}
        <div className="w-1/3 p-6 border-r border-gray-200  ">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            className="w-16 h-16 rounded-full mb-3"
          />
          <p className="text-gray-500">Achint Rane</p>

          <h2 className="text-xl font-bold mt-2 mb-4">
            Quality Hiring with Sourcebae
          </h2>

          <p className="text-gray-500 text-sm mb-2">⏱ 30 min</p>
          <p className="text-gray-500 text-sm">
            Web conferencing details provided upon confirmation.
          </p>
        </div>

        {/* CENTER */}
        <div className={`${selectedDate ? "w-1/3" : "w-2/3"} p-12 transition-all duration-300`}>
          <h2 className="text-lg font-semibold mb-4">
            Select a Date & Time
          </h2>

          {/* Month */}
          <div className="flex justify-between items-center mb-4">
            <button onClick={handlePrev}>{"<"}</button>
            <p>{monthName}</p>
            <button onClick={handleNext}>{">"}</button>
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 text-xs text-gray-400 mb-2 text-center">
            {["MON","TUE","WED","THU","FRI","SAT","SUN"].map((d,i)=>(
              <div key={i}>{d}</div>
            ))}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-7 gap-2 text-center">
            {dates.map((date, i) => {
              if (!date) return <div key={i}></div>;

              const isAvailable = availableDates.includes(date);

              return (
                <button
                  key={i}
                  onClick={() => {
                    if (isAvailable) {
                      setSelectedDate(date);
                      setSelectedTime(null);
                    }
                  }}
                  disabled={!isAvailable}
                  className={`w-10 h-10 rounded-full text-sm
                    ${
                      selectedDate === date
                        ? "bg-blue-600 text-white"
                        : isAvailable
                        ? "bg-blue-100 text-blue-600"
                        : "text-gray-300"
                    }`}
                >
                  {date}
                </button>
              );
            })}
          </div>

          <div className="mt-6 text-sm text-gray-600">
            🌍 India Standard Time
          </div>
        </div>

        {/* RIGHT (ONLY SHOW ON CLICK) */}
        {selectedDate && (
          <div className="w-1/3 py-12  px-5 animate-fadeIn">

            <h3 className="font-semibold mb-4">
              {getSelectedDay()}
            </h3>

            <div className="max-h-[400px] overflow-y-auto space-y-2">
              <div>
                {timeSlots.map((time, i) => (
                  <div key={i}>
                    <button
                      onClick={() => setSelectedTime(time)}
                      className={`w-full border rounded-lg py-3
                        ${
                          selectedTime === time
                            ? "bg-blue-600 text-white border-blue-600"
                            : "border-blue-400 text-blue-600 hover:bg-blue-50"
                        }`}
                    >
                      {time}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {selectedTime && (
              <button className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg">
                Confirm {selectedTime}
              </button>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default BookingUI;