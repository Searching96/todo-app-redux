import { createSelector } from '@reduxjs/toolkit';

export const todoListSelector = (state) => state.todoList;
export const searchTextSelector = (state) => state.filter.search
export const filterStatusSelector = (state) => state.filter.status;
export const filterPrioritiesSelector = (state) => state.filter.priorities;

export const todoRemainingSelector = createSelector(
  todoListSelector,
  searchTextSelector,
  filterStatusSelector,
  filterPrioritiesSelector,
  (todoList, searchText, status, priorities) => {
    return todoList.filter(todo => 
      todo.name
        .toLowerCase()
        .includes(searchText.toLowerCase()) &&
      (status === 'All' ? 
        true : status === 'Completed' ? 
          todo.completed : !todo.completed) &&
      (priorities.length === 0 ? 
        true : priorities.includes(todo.priority)));
  }
);