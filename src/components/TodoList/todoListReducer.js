// const initState = [
// 		{ id: 1, name: 'Learn Yolo', completed: false, priority: 'Medium' },
// 		{ id: 2, name: 'Learn Fortran', completed: true, priority: 'Low' },
// 		{ id: 3, name: 'Learn Redux', completed: false, priority: 'High' }
// 	]

// const todoListReducer = (state = initState, action) => {
// 	switch (action.type) {
// 		case 'todoList/addTodo':
// 			return [
// 					...state, 
// 					action.payload
// 				]
// 		case 'todoList/toggleTodoStatus':
// 			return state.map(todo => 
// 				todo.id === action.payload ? 
// 					{ ...todo, completed: !todo.completed } : todo
// 			)
// 		default:
// 			return state;
// 	}
// }

// export default todoListReducer;

import { createSlice } from '@reduxjs/toolkit';

export default todoListSlice = createSlice({
	name: 'todoList',
	initialState: [
		{ id: 1, name: 'Learn Yolo', completed: false, priority: 'Medium' },
		{ id: 2, name: 'Learn Fortran', completed: true, priority: 'Low' },
		{ id: 3, name: 'Learn Redux', completed: false, priority: 'High' }
	],
	reducers: {
		addTodo: (state, action) => {
			state.push(action.payload);
		},
		toggleTodoStatus: (state, action) => {
			const todo = state.find(todo => todo.id === action.payload);
			if (todo) {
				todo.completed = !todo.completed;
			}
		}
	}
});