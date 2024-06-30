import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SearchSelect from "@/components/SearchSelect/SearchSelect";
import { mockSpecializations, mockCities } from "@/mockData/Data/mockData";

interface FilterDoctorsProps {
  setOpen(open: boolean): void;
}

const FilterDoctors: React.FC<FilterDoctorsProps> = ({ setOpen }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [specialization, setSpecialization] = useState(searchParams.get("focus") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");

  const applyFilters = () => {
    const newParams = new URLSearchParams(searchParams);

    if (specialization) {
      newParams.set("focus", specialization);
    } else {
      newParams.delete("focus");
    }
    if (city) {
      newParams.set("city", city);
    } else {
      newParams.delete("city");
    }

    setSearchParams(newParams);
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-center gap-5 py-5">
      <SearchSelect
        selectPlaceholder="Vyberte špecializáciu"
        searchPlaceholder="Vyhľadajte špecializáciu"
        selectOptions={mockSpecializations}
        value={specialization}
        setValue={setSpecialization}
      />
      <SearchSelect
        selectPlaceholder="Vyberte mesto"
        searchPlaceholder="Vyhľadajte mesto"
        selectOptions={mockCities}
        value={city}
        setValue={setCity}
      />
      <Button onClick={applyFilters}>Aplikovať filtre</Button>
    </div>
  );
};

export default FilterDoctors;
