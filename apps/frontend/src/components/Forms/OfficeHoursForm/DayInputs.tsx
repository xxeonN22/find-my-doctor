import React from "react";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

function DayInputs({ day, readOnly }: { day: string; readOnly: boolean }): React.JSX.Element {
  return (
    <div className="flex gap-12">
      <h2 className="w-10">{day}</h2>
      <FormField
        name={`${day.toLocaleLowerCase()}StartDay`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Začiatok prac. doby</FormLabel>
            <FormControl>
              <Input disabled={readOnly} {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        name={`${day.toLocaleLowerCase()}EndDay`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Koniec prac. doby</FormLabel>
            <FormControl>
              <Input disabled={readOnly} {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

export default DayInputs;
