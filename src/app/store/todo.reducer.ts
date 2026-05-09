import { createReducer, on } from '@ngrx/store';
import { addTodo, removeTodo, updateTodo } from './todo.actions';

export const initialState: string[] = [];

export const todoReducer = createReducer(
  initialState,

  on(addTodo, (state, action) => {
    return [...state, action.text];
  }),

  on(removeTodo, (state, action) => {
    return state.filter((_, index) => index !== action.index);
  }),

  on(updateTodo, (state, action) => {
    return state.map((todo, index) => (index === action.index ? action.text : todo));
  }),
);
