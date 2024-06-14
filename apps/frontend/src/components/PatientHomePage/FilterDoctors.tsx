import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SearchSelect from "@/components/SearchSelect/SearchSelect";
import { cities, doctorSpecializations } from "@/mockData/PatHomePage/docFilterData";

interface FilterDoctorsProps {
  setOpen(open: boolean): void;
}

const FilterDoctors = ({ setOpen }: FilterDoctorsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [specialization, setSpecialization] = useState(searchParams.get("specialization") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");

  const applyFilters = () => {
    const newParams = new URLSearchParams(searchParams);

    if (specialization) {
      newParams.set("specialization", specialization);
    }
    if (city) {
      newParams.set("city", city);
    }

    setSearchParams(newParams);
    setOpen(false);
  };

  useEffect(() => {
    setSpecialization(searchParams.get("specialization") || "");
    setCity(searchParams.get("city") || "");
  }, [searchParams]);

  return (
    <div className="flex flex-col items-center gap-5 py-5">
      <SearchSelect
        selectPlaceholder="Vyberte špecializáciu"
        searchPlaceholder="Vyhľadajte špecializáciu"
        selectOptions={doctorSpecializations}
        value={specialization}
        setValue={setSpecialization}
      />
      <SearchSelect
        selectPlaceholder="Vyberte mesto"
        searchPlaceholder="Vyhľadajte mesto"
        selectOptions={cities}
        value={city}
        setValue={setCity}
      />
      <Button onClick={applyFilters}>Aplikovať filtre</Button>
    </div>
  );
};

export default FilterDoctors;
