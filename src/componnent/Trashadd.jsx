function TrashAdd({ task, onRestore, onDeleteForever }) {
  return (
    <div className="card trash-card">
      <h2>{task.name}</h2>
      <p>{task.description}</p>
      {task.folder && <p>Organisation : {task.folder}</p>}
      <p>Échéance : {new Date(task.date).toLocaleDateString("fr-FR")}</p>
      <p>Supprimée le : {new Date(task.deletedAt).toLocaleDateString("fr-FR")}</p>
      <div className="trash-actions">
        <button onClick={() => onRestore(task.id)}>
          Restaurer
        </button>
        <button onClick={() => onDeleteForever(task.id)}>
          Supprimer définitivement
        </button>
      </div>
    </div>
  );
}

export default TrashAdd;
