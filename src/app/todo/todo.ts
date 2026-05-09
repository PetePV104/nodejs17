import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { addTodo, removeTodo, updateTodo } from '../store/todo.actions';

@Component({
  selector: 'app-todo',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {
  todos$: Observable<string[]>;
  text: string = '';

  constructor(private store: Store<{ todos: string[] }>) {
    this.todos$ = store.select('todos');
  }

  ngOnInit() {}

  add() {
    if (this.text.trim()) {
      this.store.dispatch(addTodo({ text: this.text }));
      this.text = '';
    }
  }

  remove(index: number) {
    this.store.dispatch(removeTodo({ index }));
  }

  update(index: number, oldText: string) {
    const newText = prompt('Update Todo', oldText);

    if (newText !== null && newText.trim()) {
      this.store.dispatch(
        updateTodo({
          index,
          text: newText,
        }),
      );
    }
  }
}
