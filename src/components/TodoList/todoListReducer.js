const initState = [
		{ id: 1, name: 'Learn Yolo', completed: false, priority: 'Medium' },
		{ id: 2, name: 'Learn Fortran', completed: true, priority: 'Low' },
		{ id: 3, name: 'Learn Redux', completed: false, priority: 'High' }
	]

const todoListReducer = (state = initState, action) => {
	switch (action.type) {
		case 'todoList/addTodo':
			return [
					...state, 
					action.payload
				]
		default:
			return state;
	}
}

export default todoListReducer;