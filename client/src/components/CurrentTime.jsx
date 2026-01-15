import  { useEffect, useState } from "react";

const CurrentTime = () => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: "Asia/Kolkata", // Indian Time Zone
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const time = new Intl.DateTimeFormat("en-IN", options).format(new Date());
      setCurrentTime(time);
    };

    updateTime(); // Set the initial time
    const intervalId = setInterval(updateTime, 1000); // Update every second

    return () => clearInterval(intervalId); // Cleanup on component unmount
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Current Time in India (IST)</h2>
      <h3>{currentTime}</h3>
    </div>
  );
};

export default CurrentTime;
