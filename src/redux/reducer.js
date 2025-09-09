const initState = {
	filter: {
		search: '',
		status: 'All',
		priority: []
	},
	todoList: [
		{ id: 1, name: 'Learn Yolo', completed: false, priority: 'Medium' },
		{ id: 2, name: 'Learn Fortran', completed: true, priority: 'Low' },
		{ id: 3, name: 'Learn Redux', completed: false, priority: 'High' }
	]
}

const rootReducer = (state = initState, action) => {
	console.log({ state, action });
	switch (action.type) {
		case 'todoList/addTodo':
			return {
				...state,
				todoList: [
					...state.todoList, 
					action.payload
				]
			}
		default:
			return state;
	}
}

export default rootReducer;