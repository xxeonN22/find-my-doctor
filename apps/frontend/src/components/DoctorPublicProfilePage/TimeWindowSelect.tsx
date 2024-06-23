import React from "react";

const TimeWindowSelect = () => {
  const fakeData = ["7:00", "7:30", "8:00", "9:00"];
  return (
    <div className="flex gap-10 flex-wrap justify-center">
      {fakeData.map((data) => (
        <div className="flex w-20 h-10 bg-blue-100 rounded-sm justify-center items-center cursor-pointer" key={data}>
          <p>{data}</p>
        </div>
      ))}
    </div>
  );
};

export default TimeWindowSelect;
