import { createSelector } from 'reselect';

export const todoListSelector = (state) => state.todoList;
export const searchTextSelector = (state) => state.filter.search
export const statusFilterSelector = (state) => state.filter.status;

export const todoRemainingSelector = createSelector(
  todoListSelector,
  searchTextSelector,
  statusFilterSelector,
  (todoList, searchText, status) => {
    return todoList.filter(todo => 
      todo.name
        .toLowerCase()
        .includes(searchText.toLowerCase()) &&
      (status === 'All' ? 
        true : status === 'Completed' ? 
          todo.completed : !todo.completed));
  }
);