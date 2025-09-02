// reducer.js
import { GET_ALL_CUSTOMER_REQUEST, GET_ALL_CUSTOMER_SUCCESS, GET_ALL_CUSTOMER_FAILURE } from '../actiontypes/GetAllCustomerActionTypes';

const initialState = {
  loading: false,
  AllCustomer: [],
  error: null,
};
const AllCustomerReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CUSTOMER_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_ALL_CUSTOMER_SUCCESS:
      return {
        ...state,
        loading: false,
        AllCustomer: action.payload,
      };
    case GET_ALL_CUSTOMER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default AllCustomerReducer;
