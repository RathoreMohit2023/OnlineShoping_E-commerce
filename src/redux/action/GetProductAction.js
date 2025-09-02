import axios from 'axios';
import { GET_PRODUCT_REQUEST, GET_PRODUCT_SUCCESS, GET_PRODUCT_FAILURE } from '../actiontypes/GetProductActionTypes';
import { BASE_URL, Get_Product_url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; // Import Base64 from js-base64

export const GetProductRequest = () => ({
  type: GET_PRODUCT_REQUEST,
});

export const GetProductSuccess = (data) => ({
  type: GET_PRODUCT_SUCCESS,
  payload: data,
});

export const GetProductFailure = (error) => ({
  type: GET_PRODUCT_FAILURE,
  payload: error,
});

export const Get_Product_Action = () => {
  return async (dispatch) => {
    dispatch(GetProductRequest());

    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials);

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };

      let allProducts = [];
      let page = 1;
      let totalPages = 1;

      const fetchProducts = async (page) => {
        const response = await axios.get(`${BASE_URL}${Get_Product_url}`, {
          headers,
          params: {
            per_page: 100,
            page: page 
          }
        });

        totalPages = parseInt(response.headers['x-wp-totalpages']);
        return response.data; 
      };

      while (page <= totalPages) {
        const products = await fetchProducts(page);
        allProducts = [...allProducts, ...products];
        page++;
      }

      dispatch(GetProductSuccess(allProducts));
    } catch (error) {
      console.error('Error fetching products:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetProductFailure(errorMessage));
    }
  };
};
