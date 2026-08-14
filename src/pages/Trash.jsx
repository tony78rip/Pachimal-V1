import { useEffect, useState } from "react";
import TrashAdd from "../componnent/Trashadd";
import "../styles/tasks.css";

const TRASH_RETENTION_MS = 5 * 24 * 60 * 60 * 1000;

function Trash() {
  const [trashTasks, setTrashTasks] = useState(() => {
    const savedTrash = localStorage.getItem("trash");
    const parsedTrash = savedTrash ? JSON.parse(savedTrash) : [];

    return parsedTrash.filter(
      (task) =>
        Date.now() - (task.deletedAt ?? 0) < TRASH_RETENTION_MS
    );
  });

  useEffect(() => {
    localStorage.setItem("trash", JSON.stringify(trashTasks));
  }, [trashTasks]);

  const restoreTask = (id) => {
    const taskToRestore = trashTasks.find((task) => task.id === id);
    if (!taskToRestore) return;

    const savedTasks = localStorage.getItem("tasks");
    const tasks = savedTasks ? JSON.parse(savedTasks) : [];

    const restoredTask = {
      id: taskToRestore.id,
      name: taskToRestore.name,
      description: taskToRestore.description,
      folder: taskToRestore.folder,
      date: taskToRestore.date,
      status: taskToRestore.status || "pending",
    };

    localStorage.setItem(
      "tasks",
      JSON.stringify([...tasks, restoredTask])
    );
    setTrashTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  const deleteForever = (id) => {
    setTrashTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <div>
      <hr />
      <h1>Corbeille</h1>
      <p>Les tâches supprimées sont conservées 5 jours avant suppression totale.</p>
      <div className="tasks-container">
        {trashTasks.length === 0 ? (
          <div className="card">
            <p>Aucune tâche dans la corbeille.</p>
          </div>
        ) : (
          trashTasks
            .slice()
            .sort((a, b) => b.deletedAt - a.deletedAt)
            .map((task) => (
              <TrashAdd
                key={task.id}
                task={task}
                onRestore={restoreTask}
                onDeleteForever={deleteForever}
              />
            ))
        )}
      </div>
    </div>
  );
}

export default Trash;
