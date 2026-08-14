import { useState } from "react";
import { Link } from "react-router-dom";

function Foldersdisplay({ folder, tasks, folderName }) {
  // gestion open close folder
  const [isOpen, setIsOpen] = useState(folder.name === folderName);

  const foldersTasks = tasks.filter(
    (task) => task.folder === folder.name
  );

  return (

    /* preparer la div pour card & verif open if click*/
    <div
      id={`folder-${folder.id}`}
      className="folder-card"
      onClick={() => setIsOpen(!isOpen)}
    >

      <h2>{folder.name}</h2>

      {/*permet d'affiché ce qui changera le usestate*/}
      <p>
        {isOpen ? "▼ Masquer" : "▶ Afficher"}
      </p>

      {/*creation du changement de use state et ce qu'il affiche */}
      {isOpen && (
        <div className="folder-content">
            {/*ask si folder contien rien alors print p */}
          {foldersTasks.length === 0 ? (
            <p>Aucune tâche</p>
          ) : (

              /*sinon il affiche les info de la task en l'occurence son nom*/
            foldersTasks.map((task) => (
            <Link key={task.id} to={`/tasks/${task.id}`} state={{ taskId: task.id }}>

              <div className="folder-task">
                <h3>{task.name}</h3>
              </div>
            </Link>
            ))
          )}

        </div>
      )}
    </div>
  );
}

export default Foldersdisplay;