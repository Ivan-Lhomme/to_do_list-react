import Task from "../models/Task.js";

export default class TaskManager {
  #tasks;

  constructor() {
    this.#tasks = [];
  }

  // CRUD
  createTask(newTask) {
    if (newTask) {
      this.#tasks.push(new Task(newTask.title, newTask.description));
      return true;
    }

    return false;
  }
  readTask(taskId) {
    return this.#tasks.find((task) => task.id === taskId).toJSON();
  }
  updateTaskTitle(taskId, newTitle) {
    const task = this.#tasks.find((task) => task.id === taskId);

    if (task) {
      task.changeTitle(newTitle);
      return true;
    }

    return false;
  }
  toggleTask(taskId) {
    const task = this.#tasks.find((task) => task.id === taskId);

    if (task) {
      task.toggle();
      return true;
    }

    return false;
  }
  deleteTask(taskId) {
    const task = this.#tasks.find((task) => task.id === taskId);

    if (task) {
      this.#tasks = this.#tasks.filter((task) => task.id !== taskId);
      return true;
    }

    return false;
  }

  getLastTask() {
    return this.#tasks[this.#tasks.length - 1];
  }

  getAllToJSON() {
    return this.#tasks.map((task) => task.toJSON());
  }
  loadFromJSON(jsonTasks) {
    this.#tasks = jsonTasks.map((jsonTask) => Task.fromJSON(jsonTask));
  }

  static loadFromLocal() {
    const taskManager = new TaskManager();
    const tasksLocal = localStorage.getItem("Tasks");

    if (tasksLocal) {
      taskManager.loadFromJSON(JSON.parse(tasksLocal));
    }

    return taskManager;
  }
  storeToLocal() {
    localStorage.setItem("Tasks", JSON.stringify(this.getAllToJSON()));
  }
}
