// reducer.js
import { DEVICE_TOKEN_REQUEST, DEVICE_TOKEN_SUCCESS, DEVICE_TOKEN_FAILURE } from '../actiontypes/DeviceTokenActionTypes';

const initialState = {
  loading: false,
  DeviceToken: [],
  error: null,
};
const DeviceTokenReducer = (state = initialState, action) => {
  switch (action.type) {
    case DEVICE_TOKEN_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case DEVICE_TOKEN_SUCCESS:
      return {
        ...state,
        loading: false,
        DeviceToken: action.payload,
      };
    case DEVICE_TOKEN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default DeviceTokenReducer;
