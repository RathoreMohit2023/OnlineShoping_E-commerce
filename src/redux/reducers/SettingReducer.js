// reducer.js
import { SETTING_REQUEST, SETTING_SUCCESS, SETTING_FAILURE } from '../actiontypes/SettingActionTypes';

const initialState = {
  loading: false,
  SettingData: [],
  error: null,
};
const SettingReducer = (state = initialState, action) => {
  switch (action.type) {
    case SETTING_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case SETTING_SUCCESS:
      return {
        ...state,
        loading: false,
        SettingData: action.payload,
      };
    case SETTING_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default SettingReducer;
