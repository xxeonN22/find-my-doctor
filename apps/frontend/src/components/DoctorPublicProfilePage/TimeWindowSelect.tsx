import React from "react";

const TimeWindowSelect = () => {
  const fakeData = ["7:00", "7:30", "8:00", "9:00"];
  return (
    <div>
      free times are:
      {fakeData.map((data) => (
        <p key={data}>{data}</p>
      ))}
    </div>
  );
};

export default TimeWindowSelect;
