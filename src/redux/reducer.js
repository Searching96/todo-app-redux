import filterReducer from '../components/Filters/filterReducer'
import todoListReducer from '../components/TodoList/todoListReducer';
import { combineReducers } from 'redux';

const rootReducer = combineReducers({
	filter: filterReducer,
	todoList: todoListReducer,
});

export default rootReducer;