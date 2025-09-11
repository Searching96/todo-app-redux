// const initState = {
// 	search: '',
// 	status: 'All',
// 	priorities: [],
// }

// const filterSlicedReducer = (state = initState, action) => {
// 	switch(action.type) {
// 		case 'filter/searchFilterChange':
// 			return {
// 				...state,
// 				search: action.payload
// 			};
// 		case 'filter/statusFilterChange':
// 			return {
// 				...state,
// 				status: action.payload
// 			};
// 		case 'filter/prioritiesFilterChange':
// 			return {
// 				...state,
// 				priorities: action.payload
// 			};
// 		default:
// 			return state;
// 	}
// };

// export default filterSlicedReducer;

/// With toolkit
import { createSlice } from '@reduxjs/toolkit';

export default filterSlice = createSlice({
	name: 'filter',
	initialState: {
		search: '',
		status: 'All',
		priorities: [],
	},
	// Need not write switch case for each action 
	// Hence we dont need action.js anymore 
	// Need not return new state 
	// Since toolkit uses immer library internally 
	// to handle immutable state in a mutable disguise
	reducers: {
		searchFilterChange: (state, action) => {
			state.search = action.payload;
		},
		statusFilterChange: (state, action) => {
			state.status = action.payload;
		},
		prioritiesFilterChange: (state, action) => {
			state.priorities = action.payload;
		}
	}
});