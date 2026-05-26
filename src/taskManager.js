class TaskManager {

    constructor() {
        this.tasks = [];
        this.currentId = 1;
    }

    // Agregar tarea
    addTask(title) {

        if (!title || title.trim() === '') {
            throw new Error('El título es obligatorio.');
        }

        const task = {
            id: this.currentId++,
            title,
            completed: false,
            createdAt: new Date()
        };

        this.tasks.push(task);

        return task;
    }

    // Completar tarea
    completeTask(id) {

        const task = this.tasks.find(t => t.id === id);

        if (!task) {
            throw new Error('Tarea no encontrada.');
        }

        task.completed = true;
    }

    // Eliminar tarea
    removeTask(id) {

        const index = this.tasks.findIndex(t => t.id === id);

        if (index === -1) {
            throw new Error('Tarea no encontrada.');
        }

        this.tasks.splice(index, 1);
    }

    // Obtener tareas pendientes
    getPending() {
        return this.tasks.filter(t => !t.completed);
    }

    // Obtener tareas completadas
    getCompleted() {
        return this.tasks.filter(t => t.completed);
    }

    // Obtener todas las tareas
    getAll() {
        return this.tasks;
    }

}

module.exports = TaskManager;