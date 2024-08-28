import React, { useState } from "react";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const DatePicker = ({ selectedDate = null, onDateChange }) => {
  const [isDatepickerOpen, setDatepickerOpen] = useState(false);

  const handleDateChange = (date) => {
    const formattedDate = new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    onDateChange(formattedDate);
    setDatepickerOpen(false);
  };

  return (
    <div className="calendar">
      <Datepicker
        name="date"
        selected={selectedDate ? new Date(selectedDate) : null}
        onChange={handleDateChange}
        dateFormat="MMMM d, yyyy"
        placeholderText="January 28, 2024"
        open={isDatepickerOpen}
        onFocus={() => setDatepickerOpen(!isDatepickerOpen)}
        onBlur={() => setDatepickerOpen(false)}
      />
    </div>
  );
};


export default DatePicker;
