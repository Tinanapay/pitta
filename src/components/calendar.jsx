import "../styles/calendar.css";

function Calendar() {
  const today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth();

  const monthName = today.toLocaleString("default", {
    month: "long",
  });

  const firstDay = new Date(year, month, 1).getDay();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const days = [];

  // Empty spaces before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(
      <div key={`empty-${i}`} className="empty-day"></div>
    );
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <div key={day} className="day">
        {day}
      </div>
    );
  }

  return (
    <div className="calendar-panel">
      <h2>
        {monthName} {year}
      </h2>

      <div className="weekdays">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>

      <div className="calendar-grid">
        {days}
      </div>
    </div>
  );
}

export default Calendar;