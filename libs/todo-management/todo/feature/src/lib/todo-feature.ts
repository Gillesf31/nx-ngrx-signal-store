import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodoUi } from '@nx-ngrx-signal-store/todo-ui';
import { TodoStore } from '@nx-ngrx-signal-store/todo-store';
import { TodoService } from '@nx-ngrx-signal-store/todo-data-access';
import { TodoInterface } from '@nx-ngrx-signal-store/todo-util';

@Component({
  selector: 'lib-todo-feature',
  imports: [CommonModule, TodoUi],
  providers: [TodoStore, TodoService],
  templateUrl: './todo-feature.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoFeature {
  readonly #store = inject(TodoStore);

  protected todoList = this.#store.todos;
  protected todosCount = this.#store.todosCount;
  protected completedCount = this.#store.completedTodosCount;
  protected pendingCount = this.#store.pendingTodosCount;
  protected isLoading = this.#store.isLoading;

  protected addTodo() {
    this.#store.addTodo({
      id: this.#store.lastId() + 1,
      title: 'Lorem ipsum dolor sit amet',
      completed: false,
    } satisfies TodoInterface);
  }

  protected removeTodo(id: number) {
    this.#store.removeTodo(id);
  }

  protected toggleTodo(id: number) {
    this.#store.toggleTodo(id);
  }

  protected clearTodos() {
    this.#store.clearTodos();
  }

  protected clearCompletedTodos() {
    this.#store.clearCompletedTodos();
  }
}
