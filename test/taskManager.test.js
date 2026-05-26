const TaskManager = require('../src/taskManager');

describe('TaskManager', () => {

    let manager;

    // Reinicia el estado antes de cada test
    beforeEach(() => {
        manager = new TaskManager();
    });

    // =========================
    // addTask()
    // =========================
    describe('addTask()', () => {

        it('una tarea nueva inicia con completed: false', () => {

            const task = manager.addTask('Aprender Jest');

            expect(task.completed).toBe(false);
        });

        it('después de agregar una tarea el total aumenta', () => {

            manager.addTask('Tarea 1');

            expect(manager.getAll().length).toBe(1);
        });

        it('lanza error si el título está vacío', () => {

            expect(() => manager.addTask(''))
                .toThrow(Error);

            expect(() => manager.addTask('   '))
                .toThrow(Error);
        });

    });

    // =========================
    // completeTask()
    // =========================
    describe('completeTask()', () => {

        it('marca la tarea como completada', () => {

            const task = manager.addTask('Estudiar Node');

            manager.completeTask(task.id);

            expect(manager.getCompleted().length).toBe(1);
            expect(manager.getCompleted()[0].completed).toBe(true);
        });

        it('no afecta otras tareas', () => {

            const t1 = manager.addTask('Tarea 1');
            const t2 = manager.addTask('Tarea 2');

            manager.completeTask(t1.id);

            expect(manager.getCompleted().length).toBe(1);
            expect(manager.getPending().length).toBe(1);

            expect(manager.getPending()[0].id).toBe(t2.id);
        });

        it('lanza error si el id no existe', () => {

            expect(() => manager.completeTask(999))
                .toThrow(Error);
        });

    });

    // =========================
    // removeTask()
    // =========================
    describe('removeTask()', () => {

        it('elimina la tarea y disminuye el total', () => {

            const task = manager.addTask('Eliminarme');

            expect(manager.getAll().length).toBe(1);

            manager.removeTask(task.id);

            expect(manager.getAll().length).toBe(0);
        });

        it('lanza error si el id no existe', () => {

            expect(() => manager.removeTask(999))
                .toThrow(Error);
        });

    });

    // =========================
    // getPending()
    // =========================
    describe('getPending()', () => {

        it('no incluye tareas completadas', () => {

            const t1 = manager.addTask('Pendiente');
            const t2 = manager.addTask('Completada');

            manager.completeTask(t2.id);

            const pending = manager.getPending();

            expect(pending.length).toBe(1);
            expect(pending[0].id).toBe(t1.id);
        });

    });

    // =========================
    // getCompleted()
    // =========================
    describe('getCompleted()', () => {

        it('no incluye tareas pendientes', () => {

            const t1 = manager.addTask('Pendiente');
            const t2 = manager.addTask('Terminada');

            manager.completeTask(t2.id);

            const completed = manager.getCompleted();

            expect(completed.length).toBe(1);
            expect(completed[0].id).toBe(t2.id);
        });

    });

});