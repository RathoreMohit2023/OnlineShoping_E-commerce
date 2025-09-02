import axios from 'axios';
import { GET_ORDER_REQUEST, GET_ORDER_SUCCESS, GET_ORDER_FAILURE,CLEAR_ORDERS } from '../actiontypes/GetOrderActionTypes';
import { BASE_URL, Get_Order_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; // Import Base64 from js-base64
import { Alert } from 'react-native';

export const GetOrderRequest = () => ({
  type: GET_ORDER_REQUEST,
});

export const GetOrderSuccess = (data) => ({
  type: GET_ORDER_SUCCESS,
  payload: data,
});

export const GetOrderFailure = (error) => ({
  type: GET_ORDER_FAILURE,
  payload: error,
});

export const clearOrdersAction = () => ({
    type: CLEAR_ORDERS,
});


export const Get_Order_Action = (id) => {
  return async (dispatch) => {
    dispatch(GetOrderRequest());
    
    const credentials = `${Username}:${Password}`;
    const encodedCredentials = Base64.encode(credentials);
    const headers = {
      'Authorization': `Basic ${encodedCredentials}`
    };

    const fetchOrders = async (page = 1, allOrders = []) => {
      try {
        const url = `${BASE_URL}${Get_Order_Url}?customer=${id}&page=${page}&per_page=100`;

        const response = await axios.get(url, { headers });

        const mergedOrders = [...allOrders, ...response.data];

        const totalPages = parseInt(response.headers['x-wp-totalpages']);
        if (page < totalPages) {
          return fetchOrders(page + 1, mergedOrders);
        }

        return mergedOrders;
      } catch (error) {
        throw error;
      }
    };

    try {
      const allOrders = await fetchOrders();
      dispatch(GetOrderSuccess(allOrders));
    } catch (error) {
      console.error('Error fetching Orders:', error.response ? error.response.data : error.message);
      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetOrderFailure(errorMessage));
    }
  };
};
