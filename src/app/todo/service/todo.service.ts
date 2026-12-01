import { Injectable, signal } from '@angular/core';
import { Todo } from '../model/todo';

/**
 * Pas de providedIn ici : le service est fourni au niveau du composant TodoComponent
 * (providers: [TodoService]). Grâce à la DI hiérarchique, chaque instance de
 * TodoComponent a donc sa propre liste de todos (utile pour le WeekTodo).
 */
@Injectable()
export class TodoService {
  readonly #todos = signal<Todo[]>([]);

  /** Récupérer la liste des todos (en lecture seule) */
  getTodos() {
    return this.#todos.asReadonly();
  }

  /** Ajouter un todo */
  addTodo(todo: Todo): void {
    this.#todos.update((todos) => [...todos, todo]);
  }

  /** Supprimer un todo */
  deleteTodo(todo: Todo): boolean {
    const exists = this.#todos().includes(todo);
    if (exists) {
      this.#todos.update((todos) => todos.filter((t) => t !== todo));
    }
    return exists;
  }

  /** Logger les todos */
  logTodos(): void {
    console.log(this.#todos());
  }
}
