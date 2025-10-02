import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { Todo } from './todo/todo';

@Component({
  selector: 'app-root',
  imports:[Todo],
  templateUrl: './app.html',
  //template : '<h1> lina </h1>',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-app');
}
