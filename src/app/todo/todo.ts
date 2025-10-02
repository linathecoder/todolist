import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class Todo {
  todos = [
    { id: 1, task: "presenter les composants angular", state: "done" },
    { id: 2, task: "presenter les types de biding", state: "pending" },
    { id: 3, task: "block iteratif et conditionel", state: "pending" }
  ];

  newTask: string = "";      
  editIndex: number | null = null; 

  addTask() {
    if (this.newTask.trim() !== "") {
      if (this.editIndex === null) {
        
        this.todos.push({
          id: this.todos.length + 1,
          task: this.newTask,
          state: "pending"
        });
      } else {
        
        this.todos[this.editIndex].task = this.newTask;
        this.editIndex = null;
      }
      this.newTask = "";
    }
  }

  deleteTask(index: number) {
    this.todos.splice(index, 1);
  }

  editTask(index: number) {
    this.newTask = this.todos[index].task;
    this.editIndex = index;
  }
}
