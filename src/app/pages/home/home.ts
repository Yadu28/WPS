import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgForOf } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { Task } from './../../modelos/task.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  tasks = signal<Task[]>([
      {
        id: Date.now(),
        title: 'Creacion de proyecto',
        completed: false
      },
      {
        id: Date.now(),
        title: 'Creacion de componentes',
        completed: false
      },
  ]);

  newTaskCtrl = new FormControl('', {
    nonNullable: true,
    validators: [

    ]
  });


  changeHandler(event: Event) {
    const input = event.target as HTMLInputElement;
    const newTask = input.value;
    this.addTask(newTask);
  }

  addTask(title: string) {
     const newTask ={
       id: Date.now(),
       title,
       completed: false,
     };
      this.tasks.update((tasks) => [...tasks, newTask]);
  }

  deleteTask(index: number) {
   this.tasks.update((tasks) => tasks.filter((task, position) => position !== index));
  }
  updateTask(index: number) {
    this.tasks.update((tasks) => {
      return tasks.map((task, position) => {
        if (position === index) {
          return{
            ...task,
            completed: !task.completed
          }
        }
        return task;
      })
    })
  }
}
