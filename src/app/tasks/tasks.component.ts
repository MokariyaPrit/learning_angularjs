import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../user/dummy-user';

type Task = {
  id: string;
  title: string;
  done: boolean;
};

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input() user?: User;

  private static readonly TASKS_BY_USER: Record<string, Task[]> = {
    u1: [
      { id: 't1', title: 'Prepare monthly report', done: false },
      { id: 't2', title: 'Email client updates', done: true },
      { id: 't3', title: 'Review team feedback', done: false },
    ],
    u2: [
      { id: 't4', title: 'Approve budgets', done: true },
      { id: 't5', title: 'Team standup', done: false },
    ],
    u3: [
      { id: 't6', title: 'Plan Q3 roadmap', done: false },
      { id: 't7', title: '1:1 with leads', done: false },
    ],
    u4: [
      { id: 't8', title: 'Vendor coordination', done: true },
    ],
    u5: [
      { id: 't9', title: 'Content review', done: false },
      { id: 't10', title: 'Publish blog post', done: false },
    ],
    u6: [
      { id: 't11', title: 'Security audit', done: false },
    ],
  };

  get tasks(): Task[] {
    if (!this.user) {
      return [];
    }
    return TasksComponent.TASKS_BY_USER[this.user.id] ?? [];
  }
}
