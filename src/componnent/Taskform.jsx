function TaskForm({
  name,
  setName,
  description,
  setDescription,
  date,
  setDate,
  folder,
  setFolder,
  addTask,
  resetForm,
  setShowForm,
}) {

  return (
    <form onSubmit={addTask}>
      <input
        type="text"
        placeholder="Nom de la tâche"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <select
        value={folder}
        onChange={(e) => setFolder(e.target.value)}
      >
        <option value="">Sélectionnez un organisme</option>
        <option value="affaire générales">affaire générales</option>
        <option value="assurances">assurance</option>
        <option value="cabinet du maire">cabinet du maire</option>
        <option value="CCAS">CCAS</option>
        <option value="commande publique">commande publique</option>
        <option value="communication">communication</option>
        <option value="conseil de quartier">conseil de quartier</option>
        <option value="creche collective">crèche collective</option>
        <option value="creche familiale">crèche familiale</option>
        <option value="direction générale">direction générale</option>
        <option value="DPE">DPE</option>
        <option value="DREAG COMMUN">DREAG COMMUN</option>
        <option value="EPCI">EPCI</option>
        <option value="DSI">DSI</option>
        <option value="Ecomun">Ecomun</option>
        <option value="Elus municipaux">Elus municipaux</option>
        <option value="enfance">enfance</option>
        <option value="evenementielle">évenementielle</option>
        <option value="finances">finances</option>
        <option value="GUNI">GUNI</option>
        <option value="jeunesse et sport">jeunesse et sport</option>
        <option value="juridique">juridique</option>
        <option value="logement">logement</option>
        <option value="mediatheque">médiathèque</option>
        <option value="multi-acceuil">multi-acceuil</option>
        <option value="multi-acceuil equipes">multi-acceuil equipes</option>
        <option value="programation culturelle">programation culturelle</option>
        <option value="projet st">projet st</option>
        <option value="ressources humaines">ressources humaines</option>
        <option value="restauration">restauration</option>
        <option value="scolaire">scolaire</option>
        <option value="service technique">service technique</option>
        <option value="urbanisme">urbanisme</option>
        <option value="vie associative">vie associative</option>
        <option value="autres">autres</option>
      </select>

      <label>Date de fin:</label>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">
        Ajouter
      </button>

      <button
        type="button"
        onClick={resetForm}
      >
        Réinitialiser
      </button>

      <button
        type="button"
        onClick={() => setShowForm(false)}
      >
        Fermer
      </button>
    </form>
  );
}

export default TaskForm;