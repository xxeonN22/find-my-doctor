import React, { useState, useEffect } from "react";
import { Filter } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import InputSearchField from "@/components/Input/InputSearchField";
import Modal from "@/components/Modal/Modal";
import FilterDoctors from "@/components/DefaultHomePage/FilterDoctors";

interface SearchDoctorProps {
  width: string;
  filter: string;
  setFilter: (value: string) => void;
}

const SearchDoctor: React.FC<SearchDoctorProps> = ({ width, filter, setFilter }) => {
  const [open, setOpen] = useState(false);
  const [debouncedFilter, setDebouncedFilter] = useState(filter);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const handler = setTimeout(() => {
      setFilter(debouncedFilter);
      const newParams = new URLSearchParams(searchParams);
      if (debouncedFilter) {
        newParams.set("surname", debouncedFilter);
      } else {
        newParams.delete("surname");
      }
      setSearchParams(newParams);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [debouncedFilter, setFilter, searchParams, setSearchParams]);

  const handleChange = (value: string) => {
    setDebouncedFilter(value);
  };

  return (
    <InputSearchField
      id="search-doctor"
      placeholder="Vyhľadajte lekára podľa mena..."
      filter={debouncedFilter}
      onChange={handleChange}
      icon={
        <Modal
          open={open}
          onOpenChange={setOpen}
          trigger={<Filter className="text-primary z-10 cursor-pointer w-4 h-4" />}
        >
          <FilterDoctors setOpen={setOpen} />
        </Modal>
      }
      width={width}
    />
  );
};

export default SearchDoctor;
