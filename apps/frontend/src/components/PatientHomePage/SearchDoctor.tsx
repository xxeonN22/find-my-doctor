import React, { useState } from "react";
import { Filter } from "lucide-react";
import InputSearch from "@/components/Input/InputSearch";
import Modal from "@/components/Modal/Modal";
import FilterDoctors from "@/components/PatientHomePage/FilterDoctors";

interface SearchDoctorProps {
  width: string;
  filter: string;
  setFilter: (value: string) => void;
}

const SearchDoctor = ({ width, filter, setFilter }: SearchDoctorProps) => {
  const [open, setOpen] = useState(false);

  return (
    <InputSearch
      id="search-doctor"
      placeholder="Vyhľadajte lekára podľa mena..."
      filter={filter}
      onChange={setFilter}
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
