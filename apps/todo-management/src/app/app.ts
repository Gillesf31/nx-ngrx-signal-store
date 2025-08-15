import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TodoFeature } from '@nx-ngrx-signal-store/todo-feature';

@Component({
  imports: [RouterModule, TodoFeature],
  selector: 'app-root',
  template: `
    <h1>Todo Management</h1>
    <lib-todo-feature></lib-todo-feature>
  `,
})
export class App {}
