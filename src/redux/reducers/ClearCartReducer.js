// reducer.js
import { CLEAR_CART_REQUEST, CLEAR_CART_SUCCESS, CLEAR_CART_FAILURE } from '../actiontypes/ClearCartActionTypes';

const initialState = {
  loading: false,
  ClearCart: [],
  error: null,
};
const ClearCartReducer = (state = initialState, action) => {
  switch (action.type) {
    case CLEAR_CART_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case CLEAR_CART_SUCCESS:
      return {
        ...state,
        loading: false,
        ClearCart: action.payload,
      };
    case CLEAR_CART_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default ClearCartReducer;
