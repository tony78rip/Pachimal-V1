import { app, BrowserWindow, ipcMain, Notification } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Stockage pour éviter les notifications en doublon
const notifiedTasks = new Set();

function notifyTask(task, count) {
  const taskKey = `${task.id}-${task.date}`;
  
  // Évite les doublons de notifications
  if (notifiedTasks.has(taskKey)) {
    return;
  }
  
  notifiedTasks.add(taskKey);

  const title = count > 1 ? `${count} tâches bientôt dues !` : "Tâche bientôt due";
  const body = count > 1 
    ? `Vous avez ${count} tâches qui arrivent à échéance dans 2 jours.`
    : `La tâche "${task.name}" arrive à échéance dans 2 jours.`;

  new Notification({
    title,
    body,
    icon: path.join(__dirname, 'build', 'pachimal.ico'),
  }).show();
}

function checkTasks(tasks) {
  if (!tasks || tasks.length === 0) return;

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const urgentTasks = [];

  tasks.forEach(task => {
    // Vérifier que la tâche n'est pas marquée comme complétée
    if (task.status === 'done') return;

    try {
      const taskDate = new Date(task.date);
      taskDate.setHours(0, 0, 0, 0);

      // Calculer la différence en jours
      const diffMs = taskDate - now;
      const diffDays = diffMs / (1000 * 60 * 60 * 24);

      // Si la tâche est dans moins de 2 jours (mais pas avant 0 jour)
      if (diffDays <= 2 && diffDays >= 0) {
        urgentTasks.push(task);
      }
    } catch (e) {
      console.error('Erreur parsing date pour tâche:', task.id, e);
    }
  });

  // Envoyer une notification si des tâches sont urgentes
  if (urgentTasks.length > 0) {
    notifyTask(urgentTasks[0], urgentTasks.length);
  }
}

// Écouter les vérifications de tâches depuis React
ipcMain.on('checkTasks', (event, tasks) => {
  checkTasks(tasks);
});

// Vérification toutes les 30 minutes
setInterval(() => {
  // Réinitialiser les tâches notifiées pour permettre une nouvelle notification
  notifiedTasks.clear();
}, 30 * 60 * 1000);

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // IMPORTANT : Vite build = dossier "dist"
  if (process.env.VITE_DEV_SERVER_URL) {
    // En développement
    win.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    // En production
    win.loadFile(path.join(__dirname, 'dist', 'index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});


