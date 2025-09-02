// reducer.js
import { CHECK_USER_REQUEST, CHECK_USER_SUCCESS, CHECK_USER_FAILURE } from '../actiontypes/CheckUserActionTypes';

const initialState = {
  loading: false,
  CheckUser: [],
  error: null,
};
const CheckUserReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHECK_USER_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case CHECK_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        CheckUser: action.payload,
      };
    case CHECK_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default CheckUserReducer;
