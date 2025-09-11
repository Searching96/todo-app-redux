import { createSelector } from 'reselect';

export const searchTextSelector = (state) => {
  return state.filter.search;
}

export const todoListSelector = (state) => {
  return state.todoList;
}

export const todoRemainingSelector = createSelector(
  todoListSelector,
  searchTextSelector,
  (todoList, searchText) => {
    return todoList.filter(todo => todo.name.toLowerCase().includes(searchText.toLowerCase()));
  }
);