export default class Task {
  #id;
  #title;
  #description;
  #completed;

  constructor(
    title,
    description = "",
    completed = false,
    id = crypto.randomUUID(),
  ) {
    if (typeof title !== "string") {
      throw new Error("Title isn't a string.");
    }
    if (title.trim() === "") {
      throw new Error("Title can't be empty");
    }

    this.#id = id;
    this.#title = title;
    this.#description = description;
    this.#completed = completed;
  }

  get id() {
    return this.#id;
  }
  get title() {
    return this.#title;
  }
  get description() {
    return this.#description;
  }
  get completed() {
    return this.#completed;
  }

  changeTitle(newTitle) {
    this.#title = newTitle;
  }

  toggle() {
    this.#completed = !this.#completed;
  }

  toJSON() {
    return {
      id: this.#id,
      title: this.#title,
      description: this.#description,
      completed: this.#completed,
    };
  }

  static fromJSON(jsonTask) {
    return new Task(
      jsonTask.title,
      jsonTask.description,
      jsonTask.completed,
      jsonTask.id,
    );
  }
}
