// Reducer ------------------------------------------------
const reducer = (state, action) => {
    switch (action.type) {
        case "ADD_PRODUCT":
            return { ...state, products: [...state.products, action.payload] };

        case "REMOVE_PRODUCT":
            return {
                ...state,
                products: state.products.filter((product) => product.id !== action.payload),
            };

        case "UPDATE_PRODUCT":
            return {
                ...state,
                products: state.products.map((product) =>
                    product.id === action.payload.id ? { ...product, ...action.payload } : product
                ),
            };

        case "SET_PRODUCTS":
            return { ...state, products: action.payload };

        case "SET_SEARCH":
            return { ...state, search: action.payload };

        default:
            return state;
    }
};
export default reducer;