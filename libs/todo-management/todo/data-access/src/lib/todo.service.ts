import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TodoInterface } from '@nx-ngrx-signal-store/todo-util';

@Injectable()
export class TodoService {
  readonly #httpClient = inject(HttpClient);

  public getTodos(): Observable<TodoInterface[]> {
    return this.#httpClient.get<TodoInterface[]>(
      'https://jsonplaceholder.typicode.com/todos'
    );
  }
}
