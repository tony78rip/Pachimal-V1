import "../styles/dashboard.css"
import { Link } from "react-router-dom";

function Dashboard () {

    const folders = [
        { id: 1, name: "affaire générales" },
        { id: 2, name: "assurances" },
        { id: 3, name: "cabinet du maire" },
        { id: 4, name: "CCAS" },
        { id: 5, name: "commande publique" },
        { id: 6, name: "communication" },
        { id:7, name: "conseil de quartier" },
        { id: 8, name: "creche collective" },
        { id: 9, name: "creche familiale" },
        { id: 10, name: "direction générale" },
        { id: 11, name: "DPE" },
        { id: 12, name: "DREAG COMMUN" },
        { id: 13, name: "DSI" },
        { id: 14, name: "EPCI"},
        { id: 15, name: "Ecomun" },
        { id: 16, name: "Elus municipaux" },
        { id: 17, name: "enfance" },
        { id: 18, name: "evenementielle" },
        { id: 19, name: "finances" },
        { id: 20, name: "GUNI" },
        { id: 21, name: "jeunesse et sport" },
        { id: 22, name: "juridique" },
        { id: 23, name: "logement" },
        { id: 24, name: "mediatheque" },
        { id: 25, name: "multi-acceuil" },
        { id: 26, name: "multi-acceuil equipes" },
        { id: 27, name: "programation culturelle" },
        { id: 28, name: "projet st" },
        { id: 29, name: "ressources humaines" },
        { id: 30, name: "restauration" },
        { id: 31, name: "scolaire" },
        { id: 32, name: "service technique" },
        { id: 33, name: "urbanisme" },
        { id: 34, name: "vie associative" },
        { id: 35, name: "autres" }
    ];
    /**recuperer les task dans le locale storage */
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    /*const les dates de aujourd'hui demain et surlendemain */
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const dayAfterTomorrow = new Date(today);
    dayAfterTomorrow.setDate(today.getDate() + 2);

    /*pour recuperer les dates donc celle actuelle puis celle de demain et surlendemain */
    const getTasksForDay = (day) => {
        const formattedDay = day.toLocaleDateString("sv-SE");

        return tasks.filter(
            (task) =>
            task.date === formattedDay &&
            task.status !== "done"
        );
    };

    const todayTasks = getTasksForDay(today);
    const tomorrowTasks = getTasksForDay(tomorrow);
    const dayAfterTomorrowTasks = getTasksForDay(dayAfterTomorrow);

    return (
        <div className="dashboard">

            <div className="planning-preview">

                <Link to="/planning"><h2>Agenda</h2></Link>
                
                <div className="planing">

                    <p className="today">
                        Aujourd'hui : {todayTasks.length}
                    </p>

                    <p className="tomorow">
                        Demain : {tomorrowTasks.length}
                    </p>

                    <p className="atomorow">
                        Après-demain : {dayAfterTomorrowTasks.length}
                    </p>
                </div>


            </div>

            <div className="task-preview">
                
                <Link to="/tasks"><h2>taches</h2></Link>

                {[...tasks]
                    /*filtre si la tache a été faite alors pas comptabiliser dans le slice*/
                    .filter((task) => task.status !== "done")
                    /*ordre chornologique */
                    .sort((a, b) => new Date(a.date) - new Date(b.date))
                    /*slice affiche uniquement une fourchette */
                    .slice(0, 5)
                    /*selectione avec point ma les task */
                    .map((task) => (
                        <Link key={task.id} to={`/tasks/${task.id}`}>
                            <div className="tasks">
                                <p>{task.name}</p>

                                <small>
                                    {new Date(task.date).toLocaleDateString("fr-FR")}
                                </small>
                            </div>
                        </Link>
                ))}

            </div>

            <div className="folders-preview">

                <Link to="/folders">
                    <h2>Dossiers</h2>
                </Link>

                <div className="folders-carousel">

                    {folders.map((folder) => (
                    <Link
                        key={folder.id}
                        to={`/folders/${folder.name}`}
                        state={{ folderId: folder.id}}
                    >
                        <div className="folder-card-preview">
                            {folder.name}
                        </div>
                    </Link>
                    ))}

                </div>

            </div>

        </div>
    );

}

export default Dashboard;