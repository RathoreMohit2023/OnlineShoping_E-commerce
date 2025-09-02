// reducer.js
import { GET_USERDETAILS_REQUEST, GET_USERDETAILS_SUCCESS, GET_USERDETAILS_FAILURE, LOGOUT } from '../actiontypes/GetUserDetailsActionTypes';

const initialState = {
  loading: false,
  UserData: [],
  isLoggedIn : false,
  error: null,
};
const GetUserDetailsReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USERDETAILS_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_USERDETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        UserData: action.payload,
        isLoggedIn : true
      };
    case GET_USERDETAILS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
      case LOGOUT:
        return {
          ...state,
          isLoggedIn: false,
          UserData: [],
        };
    default:
      return state;
  }
};

export default GetUserDetailsReducer;
