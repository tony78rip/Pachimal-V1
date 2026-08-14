import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  checkTasksNotification: (tasks) => {
    ipcRenderer.send('checkTasks', tasks);
  },
  onTaskNotified: (callback) => {
    ipcRenderer.on('taskNotified', (event, data) => callback(data));
  },
});
