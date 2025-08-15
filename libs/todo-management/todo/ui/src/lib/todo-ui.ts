import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TodoInterface } from '@nx-ngrx-signal-store/todo-util';

@Component({
  selector: 'lib-todo-ui',
  imports: [CommonModule],
  templateUrl: './todo-ui.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoUi {
  public todo = input.required<TodoInterface>();

  public deleteEvent = output<number>();
  public toggleEvent = output<number>();
}
