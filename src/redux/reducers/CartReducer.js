// reducer.js
import { Cart_REQUEST, Cart_SUCCESS, Cart_FAILURE } from '../actiontypes/CartActionTypes';

const initialState = {
  loading: false,
  Cart: [],
  error: null,
};
const CartReducer = (state = initialState, action) => {
  switch (action.type) {
    case Cart_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case Cart_SUCCESS:
      return {
        ...state,
        loading: false,
        Cart: action.payload,
      };
    case Cart_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default CartReducer;
