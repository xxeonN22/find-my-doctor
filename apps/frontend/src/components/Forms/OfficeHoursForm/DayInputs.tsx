import React from "react";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

function DayInputs({ day }: { day: string }): React.JSX.Element {
  return (
    <div className="flex gap-12">
      <h2 className="w-10">{day}</h2>
      <FormField
        name={`${day}start`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Začiatok prac. doby</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        name={`${day}end`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Koniec prac. doby</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

export default DayInputs;
