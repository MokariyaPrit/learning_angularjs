import { Component, Input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../user/dummy-user';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input() user!: User;

  select = output<User>()

  onSelectUser() {
    this.select.emit(this.user);
    console.log("Selected user:", this.user);
  }
}
