import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { UserComponent } from './user/user.component';
import { DUMMY_USERS, User } from './user/dummy-user';
import { TasksComponent } from './tasks/tasks.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users: User[] = DUMMY_USERS;
  selectedUserId? : string;

  get selectedUser(): any {
    return this.users.find((user) => user.id === this.selectedUserId);
  }

  onUpdateUser(id: string): void {
    this.selectedUserId = id;
    console.log("AppComponent selected user id:", id);
  }
}
