"use client";

import { Calendar } from "@/components/ui/calendar";

type DatePickerProps = {
  date: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
};

export function DatePicker({ date, onDateChange }: DatePickerProps) {
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={onDateChange}
      className="w-full"
    />
  );
}
