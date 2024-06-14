import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface SortDoctorsProps {
  doctorsFound: number;
}

const SortDoctors = ({ doctorsFound }: SortDoctorsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortOrder, setSortOrder] = useState(searchParams.get("order-by") || "");

  const handleSelectChange = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("order-by", value);
    setSearchParams(newParams);
  };

  useEffect(() => {
    setSortOrder(searchParams.get("order-by") || "");
  }, [searchParams]);

  return (
    <div className="flex flex-col gap-4 items-center justify-between sm:justify-center w-full sm:flex-row md:gap-10">
      <span className="text-sm text-muted-foreground">Počet lekárov: {doctorsFound}</span>
      <Select value={sortOrder} onValueChange={handleSelectChange}>
        <SelectTrigger className="w-full sm:w-1/3 lg:w-1/4 xl:lg:w-1/6">
          <SelectValue placeholder="Zoradit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="name-asc">Vzostupne</SelectItem>
          <SelectItem value="name-desc">Zostupne</SelectItem>
          <SelectItem value="rating-desc">Najlepsieho hodnotenia</SelectItem>
          <SelectItem value="rating-asc">Najhorsieho hodnotenia</SelectItem>
        </SelectContent>
      </Select>
      {searchParams.size > 0 && (
        <Button variant="link" className="p-0" onClick={() => setSearchParams({})}>
          <Cross2Icon className="" />
          <span>Odstranit vsetky filtre</span>
        </Button>
      )}
    </div>
  );
};

export default SortDoctors;
