import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Paging from "@/components/Paging/Paging";

interface TimeWindowsProps {
  selectedTime: string;
  setSelectedTime: Dispatch<SetStateAction<string>>;
}

const getItemsPerPage = () => {
  if (window.innerWidth >= 1280) {
    return 12;
  }
  if (window.innerWidth >= 640) {
    return 8;
  }
  return 6;
};

const TimeWindowSelect = ({ selectedTime, setSelectedTime }: TimeWindowsProps) => {
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const fakeData = [
    "7:00",
    "7:30",
    "8:00",
    "9:00",
    "10:00",
    "11:00",
    "11:30",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];
  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const paginatedRatings = fakeData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  return (
    <div className="flex gap-10 flex-wrap justify-center">
      {paginatedRatings.map((data) => (
        <Button
          onClick={() => setSelectedTime(data)}
          className={`flex w-20 h-10 text-white rounded-sm justify-center items-center cursor-pointer ${selectedTime === data ? "bg-primary" : "bg-red-300"}`}
          key={data}
        >
          <p>{data}</p>
        </Button>
      ))}
      <Paging className="" totalItems={fakeData.length} itemsPerPage={itemsPerPage} onPageChange={setCurrentPage} />
    </div>
  );
};

export default TimeWindowSelect;
