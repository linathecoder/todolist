import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-task',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-task.component.html',
  styleUrls: ['./edit-task.component.css']
})
export class EditTaskComponent {
  @Input() task: any;
  @Output() taskEdited = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  changeState() {
    this.task.state = this.task.state === 'pending' ? 'done' : 'pending';
  }

  submitEdit() {
    this.taskEdited.emit(this.task);
  }
}
