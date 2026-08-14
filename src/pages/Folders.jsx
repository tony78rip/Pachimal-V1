import { useParams, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Foldersdisplay from "../componnent/Foldersdisplay";
import "../styles/folders.css"

function Folders() {
  //creation du tableau avec name relié au value des task a leurs saisie

  const { folderName } = useParams();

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
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const location = useLocation();

  const folderId = location.state?.folderId;

    useEffect(() => {

    if (folderId) {

      document
        .getElementById(`folder-${folderId}`)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

    }

  }, [folderId]);

  return (
    <div>
      <hr />
      <h1>Gestion des dossiers</h1>
      <hr />

      <div className="folders-container">
        {folders.map((folder) => (
          <Foldersdisplay
            key={folder.id}
            folder={folder}
            tasks={tasks}
            folderName={folderName}
          />
        ))}
      </div>
    </div>
  );
}

export default Folders;