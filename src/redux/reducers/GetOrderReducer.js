// reducer.js
import { GET_ORDER_REQUEST, GET_ORDER_SUCCESS, GET_ORDER_FAILURE,CLEAR_ORDERS } from '../actiontypes/GetOrderActionTypes';

const initialState = {
  loading: false,
  GetOrders: [],
  error: null,
};
const GetOrderReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ORDER_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        GetOrders: action.payload,
      };
    case GET_ORDER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        GetOrders : []
      };
      case CLEAR_ORDERS:  // New case to clear orders\
      return {
        ...state,
        GetOrders: [],
      };
    default:
      return state;
  }
};

export default GetOrderReducer;
