import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-todo-data-access',
  imports: [CommonModule],
  templateUrl: './todo-data-access.html',
  styleUrl: './todo-data-access.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoDataAccess {}
