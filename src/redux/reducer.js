import filterReducer from '../components/Filters/filterReducer'
import todoListReducer from '../components/TodoList/todoListReducer';

const rootReducer = (state = {}, action) => {
	return {
		filter: filterReducer(state.filter, action),
		todoList: todoListReducer(state.todoList, action),
	}
}

export default rootReducer;