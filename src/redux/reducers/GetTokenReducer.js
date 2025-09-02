// reducer.js
import { GET_TOKEN_REQUEST, GET_TOKEN_SUCCESS, GET_TOKEN_FAILURE } from '../actiontypes/GetTokenActionTypes';

const initialState = {
  loading: false,
  TokenData: [],
  error: null,
};
const GetTokenReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_TOKEN_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_TOKEN_SUCCESS:
      return {
        ...state,
        loading: false,
        TokenData: action.payload,
      };
    case GET_TOKEN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default GetTokenReducer;
