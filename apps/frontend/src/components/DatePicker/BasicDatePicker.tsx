import * as React from "react";
import { format, isBefore } from "date-fns";
import { sk, Locale } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface BasicDatePickerProps {
  className?: string;
  disableBeforeDate?: Date;
  locale?: Locale;
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  id?: string;
}

export const BasicDatePicker: React.FC<BasicDatePickerProps> = ({
  className,
  disableBeforeDate,
  locale = sk,
  date,
  setDate,
  id,
}) => {
  const disableDates = (day: Date) => {
    if (disableBeforeDate) {
      return isBefore(day, disableBeforeDate);
    }
    return false;
  };

  return (
    <Popover>
      <PopoverTrigger asChild id={id}>
        <Button variant="outline" className={cn("justify-between font-normal", !date && "", className)}>
          {date ? format(date, "PPP", { locale }) : <span>Vyberte dátum</span>}
          <CalendarIcon className="h-6 w-6 text-primary" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={disableDates}
          initialFocus
          locale={locale}
        />
      </PopoverContent>
    </Popover>
  );
};
