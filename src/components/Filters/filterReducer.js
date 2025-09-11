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
		default:
			return state;
	}
};

export default filterSlicedReducer;