// reducer.js
import { SIGN_UP_REQUEST, SIGN_UP_SUCCESS, SIGN_UP_FAILURE } from '../actiontypes/SignUpActiontypes';

const initialState = {
  loading: false,
  Signup: [],
  error: null,
};
const SignUpReducer = (state = initialState, action) => {
  switch (action.type) {
    case SIGN_UP_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case SIGN_UP_SUCCESS:
        // console.log(action.payload, 'payload signup')
      return {
        ...state,
        loading: false,
        Signup: action.payload,
      };
    case SIGN_UP_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default SignUpReducer;
