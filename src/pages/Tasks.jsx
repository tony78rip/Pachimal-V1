import { useEffect, useState } from "react";
import TaskForm from "../componnent/Taskform";
import "../styles/tasks.css";
import { useLocation } from "react-router-dom";

function Tasks() {
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [folder, setFolder] = useState("");
  const [search, setSearch] = useState("");
  const TRASH_RETENTION_MS = 5 * 24 * 60 * 60 * 1000;

  /*const les task garder dans le local storage le json parse sert a passer du string  a cause de jsx a un retour tableau */
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [trashTasks, setTrashTasks] = useState(() => {
    const savedTrash = localStorage.getItem("trash");
    const parsedTrash = savedTrash ? JSON.parse(savedTrash) : [];
    return parsedTrash.filter(
      (task) => Date.now() - (task.deletedAt ?? 0) < TRASH_RETENTION_MS
    );
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("trash", JSON.stringify(trashTasks));
  }, [trashTasks]);

  // Vérifier les notifications Windows quand les tâches changent
  useEffect(() => {
    if (window.electronAPI && tasks.length > 0) {
      window.electronAPI.checkTasksNotification(tasks);
    }
  }, [tasks]);

  /*sert a reset les champs du formulaire */
  const resetForm = () => {
    setName("");
    setDescription("");
    setFolder("");
    setDate("");
  };

  /*const de l'add task verifie l'event avec ce que les champs ont recue */
  const addTask = (e) => {
    e.preventDefault();

    if (editingTask) {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === editingTask
            ? {
                ...task,
                name,
                description,
                folder,
                date,
              }
            : task
        )
      );
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now(),
        name,
        description,
        folder,
        date,
        status: "pending",
      };

      setTasks((prevTasks) => [...prevTasks, newTask]);
    }

    resetForm();
    setShowForm(false);
  };


  const deleteTask = (id) => {
    const taskToDelete = tasks.find((task) => task.id === id);
    if (!taskToDelete) return;

    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );

    setTrashTasks((prevTrash) => [
      ...prevTrash,
      {
        ...taskToDelete,
        deletedAt: Date.now(),
      },
    ]);
  };

  const copyTaskToClipboard = (task) => {
    const formattedDate = task.date
      ? new Date(task.date).toLocaleDateString("fr-FR")
      : "date non définie";
    const textToCopy = `Bonjour,

    En mon absence, voici la tâche que je vous délègue

    Nom : ${task.name}, 

    Description : ${task.description}, 

    À finir avant le ${formattedDate}

    Demander par : ${task.folder || "organisme non défini"}
    
    Cordialement.`;

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        alert("Texte de la tâche copié dans le presse-papiers.");
      })
      .catch(() => {
        alert("Impossible de copier le texte. Vérifiez les permissions du navigateur.");
      });
  };

  /*defini le statut de la tache en cliquant sur le bouton pour changer on statue */
  const toggleTaskStatus = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "done"
                  ? "pending"
                  : "done",
            }
          : task
      )
    );
  };

  /*ca c'est pour verifier le statut de la tache par rapport a la date de fin donné */
  const getTaskStatusClass = (task) => {
    const today = new Date();
    const taskDate = new Date(task.date);

    today.setHours(0, 0, 0, 0);
    taskDate.setHours(0, 0, 0, 0);

    if (task.status === "done") {
      return "task-done";
    }

    if (taskDate < today) {
      return "task-overdue";
    }

    return "task-pending";
  };

  /*edit la task avec le boutton de modification */
  const [editingTask, setEditingTask] = useState(null);

    const modifyTask = (task) => {
    setName(task.name);
    setDescription(task.description);
    setDate(task.date);
    setFolder(task.folder);

    setEditingTask(task.id);

    setShowForm(true);
  };

  const closeForm = () => {
    resetForm();
    setEditingTask(null);
    setShowForm(false);
  };

  const location = useLocation();

  const taskId = location.state?.taskId;
  useEffect(() => {

    if (taskId) {

      document
        .getElementById(`task-${taskId}`)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

    }

  }, [taskId]);
  return (
    <div>
      <hr />
      <h1>Gestion des tâches</h1>

      <button onClick={() => setShowForm(true)}>
        Ajouter une tâche
      </button>

      {showForm && (
        <div
          className="modal-overlay"
          onClick={closeForm}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <TaskForm
              name={name}
              setName={setName}
              description={description}
              setDescription={setDescription}
              folder={folder}
              setFolder={setFolder}
              date={date}
              setDate={setDate}
              addTask={addTask}
              resetForm={resetForm}
              setShowForm={setShowForm}
            />
          </div>
        </div>
      )}

      <hr />

      <div className="search-bar">
        <input
          type="search"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <hr />

      <div className="tasks-container">
        {[...tasks]
          .filter((task) =>
            task.name.toLowerCase().includes(search.toLowerCase())
          )
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .map((task) => (
          <div
            id={`task-${task.id}`}
            className={`card ${getTaskStatusClass(task)}`}
            key={task.id}
          >
            <h2>{task.name}</h2>
            <p>{task.description}</p>

            <p>
              {new Date(task.date).toLocaleDateString("fr-FR")}
            </p>

            <div className="task-actions">
              <button onClick={() => deleteTask(task.id)}>
                Supprimer
              </button>

              <button onClick={() => copyTaskToClipboard(task)}>
                Copier
              </button>

              <button onClick={() => toggleTaskStatus(task.id)}>
                {task.status === "done"
                  ? "Remettre en cours"
                  : "Marquer comme terminée"}
              </button>

              <button onClick={() => modifyTask(task)}>
                Modifier
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;