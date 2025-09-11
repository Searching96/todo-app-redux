// import { legacy_createStore as createStore } from 'redux';
// import rootReducer from './reducer';
// import { composeWithDevTools } from 'redux-devtools-extension';

// const composedEnhancers = composeWithDevTools();

// const store = createStore(rootReducer, composedEnhancers);

// export default store;

/// With toolkit
import { configureStore } from '@reduxjs/toolkit';
import filterSlice from '../components/Filters/filterReducer';
import todoListSlice from '../components/Filters/todoListReducer';

// Dont need root reducer and other middleware
// Redux toolkit will automatically combine reducers and add redux devtools extension
const store = configureStore({
  reducer: {
    filter: filterSlice.reducer,
    todoList: todoListSlice.reducer
  }
});

export default store;