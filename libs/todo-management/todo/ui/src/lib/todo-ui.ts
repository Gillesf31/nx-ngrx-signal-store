import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lib-todo-ui',
  imports: [CommonModule],
  templateUrl: './todo-ui.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoUi {}
