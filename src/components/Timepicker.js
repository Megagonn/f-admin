// import React from "react";
import React from "react";
import DatePicker from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import "react-datepicker/dist/react-datepicker.css";


const Timepicker = ({ value, onChange }) => {
  const handleDateTimeChange = (newTime) => {
    // const formattedTime = newTime.format("hh:mm:ss A");
    onChange(newTime); 
  };

  return (
    <div className="calendar">
      <DatePicker
        disableDayPicker
        value={value}
        onChange={handleDateTimeChange}
        format="hh:mm A"
        placeholder="02:00 PM"
        plugins={[<TimePicker hideSeconds position="bottom" />]}
      />
    </div>
  );
};

export default Timepicker;
