import { Component, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from './model/todo';
import { TodoService } from './service/todo.service';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  providers: [TodoService],
})
export class TodoComponent {
  private todoService = inject(TodoService);

  /** Titre optionnel (utilisé par le WeekTodo pour afficher le jour) */
  title = input('');

  todos = this.todoService.getTodos();
  todo = new Todo();

  addTodo() {
    if (!this.todo.name.trim()) return;
    this.todoService.addTodo(this.todo);
    this.todo = new Todo();
  }

  deleteTodo(todo: Todo) {
    this.todoService.deleteTodo(todo);
  }

  logTodos() {
    this.todoService.logTodos();
  }
}
