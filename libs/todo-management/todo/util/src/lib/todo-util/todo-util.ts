import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-todo-util',
  imports: [CommonModule],
  templateUrl: './todo-util.html',
  styleUrl: './todo-util.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoUtil {}
