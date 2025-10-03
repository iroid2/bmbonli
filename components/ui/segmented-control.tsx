"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SegmentedControlProps {
  options: { label: string; value: string }[];
  initialValue?: string;
  onValueChange?: (value: string) => void;
  name: string;
}

export function SegmentedControl({
  options,
  initialValue,
  onValueChange,
  name,
}: SegmentedControlProps) {
  const [selectedValue, setSelectedValue] = useState(
    initialValue || options[0]?.value
  );

  const handleClick = (value: string) => {
    setSelectedValue(value);
    if (onValueChange) {
      onValueChange(value);
    }
  };

  return (
    <div className="flex w-full rounded-xl bg-muted p-1">
      <input type="hidden" name={name} value={selectedValue} />
      {options.map(({ label, value }) => (
        <Button
          key={value}
          type="button"
          onClick={() => handleClick(value)}
          variant="ghost"
          className={cn(
            "flex-1 rounded-lg text-base h-11",
            selectedValue === value ? "bg-card shadow-sm" : " bg-muted/50  "
          )}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
