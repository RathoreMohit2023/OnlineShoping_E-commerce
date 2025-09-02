// reducer.js
import { POST_ADDRESS_REQUEST, POST_ADDRESS_SUCCESS, POST_ADDRESS_FAILURE } from '../actiontypes/CreateAddressActionTypes';

const initialState = {
  loading: false,
  Address: [],
  error: null,
};
const AddressReducer = (state = initialState, action) => {
  switch (action.type) {
    case POST_ADDRESS_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case POST_ADDRESS_SUCCESS:
      return {
        ...state,
        loading: false,
        Address: action.payload,
      };
    case POST_ADDRESS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default AddressReducer;
