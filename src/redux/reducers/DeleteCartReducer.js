// reducer.js
import { DELETE_CART_REQUEST, DELETE_CART_SUCCESS, DELETE_CART_FAILURE } from '../actiontypes/DeleteCartActionTypes';

const initialState = {
  loading: false,
  DeleteCart: [],
  error: null,
};
const DeleteCartReducer = (state = initialState, action) => {
  switch (action.type) {
    case DELETE_CART_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case DELETE_CART_SUCCESS:
      return {
        ...state,
        loading: false,
        DeleteCart: action.payload,
      };
    case DELETE_CART_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default DeleteCartReducer;
