import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-todo-store',
  imports: [CommonModule],
  templateUrl: './todo-store.html',
  styleUrl: './todo-store.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoStore {}
