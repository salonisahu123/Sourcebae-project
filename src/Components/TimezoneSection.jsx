import React, { useState } from "react";

const TimezoneSection = () => {
  const [open, setOpen] = useState(false);
  const [timezone, setTimezone] = useState("India Standard Time");

  const timezones = [
    "India Standard Time",
    "UTC",
    "Pacific Time",
    "Eastern Time",
    "Central European Time",
  ];

  const currentTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="mt-6 relative w-72">
      <p className="text-sm font-bold text-gray-600 ">Time zone</p>

      {/* CLICKABLE BOX */}
      <div
        onClick={() => setOpen(!open)}
        className="p-2 text-[15px] rounded-lg text-gray-700 cursor-pointer flex justify-between items-center bg-white hover:bg-gray-50"
      >
        <div>
          {timezone}
          <span className="ml-2 text-gray-500 text-sm">
            ({currentTime})
          </span>
        </div>

        <span className={`transition ${open ? "rotate-180" : ""}`}>
          ▼
        </span>
      </div>

      {/* DROPDOWN */}
      {open && (
        <div className="absolute mt-2 w-full bg-white border rounded-lg shadow-lg  z-10">
          {timezones.map((tz, index) => (
            <div
              key={index}
              onClick={() => {
                setTimezone(tz);
                setOpen(false);
              }}
              className="px-3 py-2 hover:bg-blue-100 cursor-pointer text-sm"
            >
              {tz}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimezoneSection;