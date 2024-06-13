import React from "react";
import { Moon, Sun } from "lucide-react";
import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useTheme } from "@/components/Theme/theme-provider";
import DropDown from "@/components/DropDown/DropDown";

const ICON_SIZE = 6;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <DropDown
      trigger={
        theme === "dark" ? (
          <Moon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />
        ) : (
          <Sun className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />
        )
      }
    >
      <DropdownMenuContent align="start">
        <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
      </DropdownMenuContent>
    </DropDown>
  );
}
