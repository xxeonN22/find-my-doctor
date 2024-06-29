import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface SearchSelectProps {
  selectPlaceholder: string;
  searchPlaceholder: string;
  selectOptions: string[];
  value: string;
  setValue: (value: string) => void;
}

const SearchSelect: React.FC<SearchSelectProps> = ({
  selectPlaceholder,
  searchPlaceholder,
  selectOptions,
  value,
  setValue,
}) => {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="w-full justify-between">
          {value ? selectOptions.find((selectOption) => selectOption === value) : selectPlaceholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>Žiadna zhoda</CommandEmpty>
            <CommandGroup>
              {selectOptions.map((selectOption) => (
                <CommandItem
                  key={selectOption}
                  value={selectOption}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check className={cn("mr-2 h-4 w-4", value === selectOption ? "opacity-100" : "opacity-0")} />
                  {selectOption}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SearchSelect;
