import * as React from "react";
import { format, isBefore, startOfToday } from "date-fns";
import { sk, Locale } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface BasicDatePickerProps {
  className?: string;
  shouldDisable?: boolean;
  locale?: Locale;
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
}

export const BasicDatePicker = ({
  className,
  shouldDisable = false,
  locale = sk,
  date,
  setDate,
}: BasicDatePickerProps) => {
  const disablePastDates = (day: Date) => isBefore(day, startOfToday());

  const disableDates = shouldDisable ? disablePastDates : undefined;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn("justify-between font-normal h-12", !date && "text-muted-foreground", className)}
        >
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
