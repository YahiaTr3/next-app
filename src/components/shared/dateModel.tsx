"use client";

import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface CustomDateProps {
  placeholder?: string;
}

export default function DateModel({ placeholder }: CustomDateProps) {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePicker
      selected={date}
      onChange={(newDate) => setDate(newDate)}
      placeholderText={placeholder || "Select date"}
      className="w-full mt-1 px-3 py-2 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      popperClassName="shadow-lg rounded-lg border border-gray-200"
    />
  );
}
