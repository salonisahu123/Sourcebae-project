import React from "react";

const SairaTransform = () => {
  const stats = [
    {
      number: "10,000+",
      title: "Interviews completed",
      desc: "Manual screening replaced at scale",
    },
    {
      number: "10×",
      title: "faster hiring cycles",
      desc: "From weeks to days",
    },
    {
      number: "90%",
      title: "lower interview costs",
      desc: "Less effort, better outcomes",
      Up:"Up to"

      

    },
  ];

  return (
    <div className="w-full py-20 flex flex-col items-center justify-center ">
        <div className="bg-red-400 w-[60%] flex  flex-col items-center py-10 bg-[url('/dot-bg.webp')] bg-cover bg-center">
      <h1 className="font-ivy-presto-headline1 text-6xl font-semibold pb-8 text-center tracking-tight ">
        Saira Transform – Hiring teams are moving faster with Saira
      </h1>

      <div className="grid md:grid-cols-3 gap-10 mt-14 max-w-5xl w-full">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white p-11 rounded-2xl shadow-sm text-center border border-gray-200"
          >
            <h1 className=" font-bold">
              <span className="text-xl font-semibold"> {item.Up}</span>
             <span className="text-6xl"> {item.number}</span>
             
            </h1>

            <p className="text-lg font-medium mt-3">
              {item.title}
            </p>

            <span className="text-gray-500 text-sm">
              {item.desc}
            </span>
          </div>
        ))}
      </div>
      <a href="/book-a-demo">
      <button className='bg-blue-700 text-white py-3 px-5 font-semibold  rounded-lg mt-17 mb-5 '>book a demo</button>
      </a>
      <p className="text-center font-inter text-[13px] italic text-[#4D4A54] md:text-[16px]">Spend time hiring the right people, not interviewing everyone.</p>
</div>
    </div>
  );
};

export default SairaTransform;

