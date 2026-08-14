import "../styles/planing.css"

function Planning() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const getCurrentWeek = () => {
    const today = new Date();

    const monday = new Date(today);

    monday.setDate(
      today.getDate() -
        today.getDay() +
        (today.getDay() === 0 ? -6 : 1)
    );

    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(monday);

      day.setDate(monday.getDate() + index);

      return day;
    });
  };

  const getDayStatusClass = (day) => {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const currentDay = new Date(day);

    currentDay.setHours(0, 0, 0, 0);

    if (today.getTime() === currentDay.getTime()) {
      return "current-day";
    }

    return "";
  };

  const weekDays = getCurrentWeek();

  return (
    <div className="planning-page">

      <hr />
      <h1 className="planning-title">Agenda de la semaine</h1>

      <hr />

      <div className="planning-container">
        
        {weekDays.map((day) => {
          const formattedDay = day.toLocaleDateString("sv-SE");

          const dayTasks = tasks.filter(
            (task) =>
              task.date === formattedDay &&
              task.status !== "done"
          );
        
        return (


              <div key={formattedDay} className={`planning-day ${getDayStatusClass(day)}`}>

                <h2 className="planning-day">
                  {day.toLocaleDateString("fr-FR", {
                    weekday: "long",
                    day: "numeric",
                    month: "numeric",
                  })}
                </h2>

                {dayTasks.length === 0 ? (
                  <p>Aucune tâche</p>
                ) : (
                  dayTasks.map((task) => (
                    <div key={task.id} className="planning-task">
                      <p>{task.name}</p>
                    </div>
                  ))
                )}
              </div>
            );
        })}
      </div>

    </div>
  );
}

export default Planning;