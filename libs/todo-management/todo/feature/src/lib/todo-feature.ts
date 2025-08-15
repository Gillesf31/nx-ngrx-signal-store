import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TodoUi } from '@nx-ngrx-signal-store/todo-ui';

@Component({
  selector: 'lib-todo-feature',
  imports: [CommonModule, TodoUi],
  templateUrl: './todo-feature.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoFeature {}
