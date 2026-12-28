function formatTime(dateTime) {
  if (!dateTime) return "--:--";

  // API se city ke local time ko extract karna
  const timePart = dateTime.split("T")[1];

  if (!timePart) return "--:--";

  const [hour, minute] = timePart.split(":");

  const hours = Number(hour);
  const period = hours >= 12 ? "PM" : "AM";
  const formattedHour = hours % 12 || 12;

  return `${formattedHour}:${minute} ${period}`;
}

function SunTimes({ daily }) {
  if (!daily?.sunrise?.[0] || !daily?.sunset?.[0]) {
    return null;
  }

  const sunrise = formatTime(daily.sunrise[0]);
  const sunset = formatTime(daily.sunset[0]);

  return (
    <section className="sun-times-section">
      <h2>Sunrise & Sunset</h2>
      <p className="sun-subtitle">
        Today's sunlight schedule
      </p>

      <div className="sun-times-container">
        <div className="sun-card sunrise-card">
          <span className="sun-icon">🌅</span>

          <div>
            <p>Sunrise</p>
            <h3>{sunrise}</h3>
          </div>
        </div>

        <div className="sun-card sunset-card">
          <span className="sun-icon">🌇</span>

          <div>
            <p>Sunset</p>
            <h3>{sunset}</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SunTimes;