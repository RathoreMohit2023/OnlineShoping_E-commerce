import axios from 'axios';
import { SETTING_REQUEST, SETTING_SUCCESS, SETTING_FAILURE } from '../actiontypes/SettingActionTypes';
import { BASE_URL, Setting_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const SettingRequest = () => ({
  type: SETTING_REQUEST,
});

export const SettingSuccess = (data) => ({
  type: SETTING_SUCCESS,
  payload: data,
});

export const SettingFailure = (error) => ({
  type: SETTING_FAILURE,
  payload: error,
});

export const Setting_Action = () => {
  return async (dispatch) => {
    dispatch(SettingRequest());

    try {
      const response = await axios.get(BASE_URL + Setting_Url);
      // console.log(response.data, 'Response settings');

      dispatch(SettingSuccess(response.data));
    } catch (error) {
      console.error('Error fetching settings:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(SettingFailure(errorMessage));
    }
  };
};
