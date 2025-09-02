// reducer.js
import { Cancel_Order_REQUEST, Cancel_Order_SUCCESS, Cancel_Order_FAILURE } from '../actiontypes/CancelOrderActionTypes';

const initialState = {
  loading: false,
  CancelOrder: [],
  error: null,
};
const CancelOrderReducer = (state = initialState, action) => {
  switch (action.type) {
    case Cancel_Order_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case Cancel_Order_SUCCESS:
      return {
        ...state,
        loading: false,
        CancelOrder : action.payload,
      };
    case Cancel_Order_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default CancelOrderReducer;
