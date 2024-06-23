import React, { Dispatch, SetStateAction } from "react";
import { Button } from "../ui/button";

interface TimeWindowsProps {
  selectedTime: string;
  setSelectedTime: Dispatch<SetStateAction<string>>;
}

const TimeWindowSelect = ({ selectedTime, setSelectedTime }: TimeWindowsProps) => {
  const fakeData = ["7:00", "7:30", "8:00", "9:00"];
  return (
    <div className="flex gap-10 flex-wrap justify-center">
      {fakeData.map((data) => (
        <Button
          onClick={() => setSelectedTime(data)}
          className={`flex w-20 h-10 text-white rounded-sm justify-center items-center cursor-pointer ${selectedTime === data ? "bg-primary" : "bg-red-300"}`}
          key={data}
        >
          <p>{data}</p>
        </Button>
      ))}
    </div>
  );
};

export default TimeWindowSelect;
