const initState = {
	search: '',
	status: 'All',
	priorities: [],
}

const filterSlicedReducer = (state = initState, action) => {
	switch(action.type) {
		case 'filter/searchFilterChange':
			return {
				...state,
				search: action.payload
			};
		case 'filter/statusFilterChange':
			return {
				...state,
				status: action.payload
			};
		default:
			return state;
	}
};

export default filterSlicedReducer;