import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface SortDoctorsProps {
  doctorsFound: number;
}

const SortDoctors: React.FC<SortDoctorsProps> = ({ doctorsFound }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortOrder, setSortOrder] = useState("");

  const handleSelectChange = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    const [order, sort] = value.split("&").map((param) => param.split("=")[1]);
    newParams.set("order", order);
    newParams.set("sort", sort);
    setSearchParams(newParams);
  };

  useEffect(() => {
    const order = searchParams.get("order");
    const sort = searchParams.get("sort");
    if (order && sort) {
      setSortOrder(`order=${order}&sort=${sort}`);
    } else {
      setSortOrder("");
    }
  }, [searchParams]);

  const handleClearFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="flex flex-col gap-4 items-center justify-between sm:justify-center w-full sm:flex-row md:gap-10">
      <span className="text-sm text-muted-foreground">Počet lekárov: {doctorsFound}</span>
      <Select value={sortOrder} onValueChange={handleSelectChange}>
        <SelectTrigger className="w-full sm:w-1/3 lg:w-1/4 xl:lg:w-1/6">
          <SelectValue placeholder="Zoradiť" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="order=asc&sort=surname">Vzostupne</SelectItem>
          <SelectItem value="order=desc&sort=surname">Zostupne</SelectItem>
          <SelectItem value="order=desc&sort=rating">Najlepsieho hodnotenia</SelectItem>
          <SelectItem value="order=asc&sort=rating">Najhorsieho hodnotenia</SelectItem>
        </SelectContent>
      </Select>
      {searchParams.toString() && (
        <Button variant="link" className="p-0" onClick={handleClearFilters}>
          <Cross2Icon className="" />
          <span>Odstrániť všetky filtre</span>
        </Button>
      )}
    </div>
  );
};

export default SortDoctors;
