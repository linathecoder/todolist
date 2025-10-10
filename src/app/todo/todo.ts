import { Component } from '@angular/core';
import { AddTaskComponent } from '../add-task/add-task.component';
import { EditTaskComponent } from '../edit-task/edit-task.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, AddTaskComponent, EditTaskComponent],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class TodoComponent {
  todos = [
    { id: 1, task: "Présenter les composants Angular", state: "done" },
    { id: 2, task: "Présenter les types de binding", state: "pending" },
    { id: 3, task: "Blocks itératifs et conditionnels", state: "pending" }
  ];

  action = '';
  taskToEdit: any = null;

  setAction(newAction: string) {
    this.action = newAction;
  }

  addTask(newTask: string) {
    const task = {
      id: this.todos.length ? this.todos[this.todos.length - 1].id + 1 : 1,
      task: newTask,
      state: 'pending'
    };
    this.todos = [...this.todos, task];
    this.setAction('');
  }

  showTaskToEdit(task: any) {
    this.taskToEdit = { ...task };
    this.setAction('edit');
  }

  editTask(updatedTask: any) {
    this.todos = this.todos.map(todo => todo.id === updatedTask.id ? updatedTask : todo);
    this.setAction('');
  }

  deleteTask(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
}
