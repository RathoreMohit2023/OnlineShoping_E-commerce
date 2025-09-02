// reducer.js
import { CREATE_SHIPPMENT_REQUEST, CREATE_SHIPPMENT_SUCCESS, CREATE_SHIPPMENT_FAILURE } from '../actiontypes/CreateShippmentActionTypes';

const initialState = {
  loading: false,
  Shippment: [],
  error: null,
};
const ShippmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_SHIPPMENT_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case CREATE_SHIPPMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        Shippment: action.payload,
      };
    case CREATE_SHIPPMENT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default ShippmentReducer;
