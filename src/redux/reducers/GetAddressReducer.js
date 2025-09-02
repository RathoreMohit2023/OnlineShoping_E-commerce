// reducer.js
import { GET_ADDRESS_REQUEST, GET_ADDRESS_SUCCESS, GET_ADDRESS_FAILURE,CLEAR_ADD_ADDRESS } from '../actiontypes/GetAddressActionTypes';

const initialState = {
  loading: false,
  Add: [],
  error: null,
};
const GetAddressReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ADDRESS_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_ADDRESS_SUCCESS:
      return {
        ...state,
        loading: false,
        Add: action.payload,
      };
    case GET_ADDRESS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        Add : []
      };
      case CLEAR_ADD_ADDRESS: // New case to clear the AddAddress state
      return {
        ...state,
        Add: [],
        error: null, // Optionally clear the error state as well
      };
    default:
      return state;
  }
};

export default GetAddressReducer;
