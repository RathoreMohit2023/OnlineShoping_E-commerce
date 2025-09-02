// reducer.js
import { FORGET_PASSWORD_REQUEST, FORGET_PASSWORD_SUCCESS, FORGET_PASSWORD_FAILURE } from '../actiontypes/ForgetPasswordActionTypes';

const initialState = {
  loading: false,
  ResetPassword: [],
  error: null,
};
const ForgetPasswordReducer = (state = initialState, action) => {
  switch (action.type) {
    case FORGET_PASSWORD_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case FORGET_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        ResetPassword: action.payload,
      };
    case FORGET_PASSWORD_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default ForgetPasswordReducer;
