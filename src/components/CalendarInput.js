import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const CalendarInput = ({ selectedDate, onDateChange }) => {
  const [isDatePickerOpen, setDatePickerOpen] = useState(false);

  const handleDateChange = (date) => {
    const formattedDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    onDateChange(formattedDate);
    setDatePickerOpen(false);
  };

  return (
    <div className="calendar">
      <DatePicker
        name="date"
        selected={selectedDate}
        onChange={handleDateChange}
        open={isDatePickerOpen}
        dateFormat="MMMM d, yyyy"
        placeholderText="January 28, 2024"
        onFocus={() => setDatePickerOpen(!isDatePickerOpen)}
        onBlur={() => setDatePickerOpen(false)}
      />
    </div>
  );
};

export default CalendarInput;
