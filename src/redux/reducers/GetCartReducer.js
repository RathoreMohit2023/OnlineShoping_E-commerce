// reducer.js
import { GET_CART_REQUEST, GET_CART_SUCCESS, GET_CART_FAILURE,CLEAR_CART } from '../actiontypes/GetCartActionTypes';

const initialState = {
  loading: false,
  GetCart: [],
  error: null,
};
const GetCartReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_CART_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_CART_SUCCESS:
      return {
        ...state,
        loading: false,
        GetCart: action.payload,
      };
    case GET_CART_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
      case CLEAR_CART: 
      return {
        ...state,
        GetCart: [],
      };
    default:
      return state;
  }
};

export default GetCartReducer;
