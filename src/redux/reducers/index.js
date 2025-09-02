import {combineReducers} from 'redux';
import DataReducer from './DataReducer';
import ProductVartionReducer from './ProductVariationreducer';
import commonReducer from './CommonReducer';
import ProductReducer from './GetProductReducer';
import CategoryReducer from './GetCategoryReducer';
import OrderReducer from './CreateOrderReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistStore, persistReducer} from 'redux-persist';
import GetOrderReducer from './GetOrderReducer';
import AddressReducer from './CreateAddressReducer';
import GetAddressReducer from './GetAddressReducer';
import SignUpReducer from './SignUpReducer';
import GetCoupanReducer from './CoupanReducer';
import GetTokenReducer from './GetTokenReducer';
import GetUserDetailsReducer from './GetUserDetailsReducer';
import ShippmentReducer from './CreateShippmentReducer';
import GetTrackingReducer from './GetTrackingReducer';
import CancelOrderReducer from './CancelOrderReducer';
import ReviewReducer from './ReviewReducer';
import CreateReviewReducer from './CreateReviewReducer';
import UpdateReviewReducer from './UpdateReviewReducer';
import AllCustomerReducer from './GetAllCustomerReducer';
import ForgetPasswordReducer from './ForgetPasswordReducer';
import CheckUserReducer from './CheckUserReducer';
import SettingReducer from './SettingReducer';
import CartReducer from './CartReducer';
import GetCartReducer from './GetCartReducer';
import DeleteCartReducer from './DeleteCartReducer';
import DeviceTokenReducer from './DeviceTokenReducer';
import WishlistReducer from './CreateWishlistReducer';
import GetWishlistReducer from './GetWishlistReducer';
import DeleteWishlistReducer from './DeleteWishlistReducer';
import ClearCartReducer from './ClearCartReducer';
import GoogleUserCreateReducer from './GoogleUserCreateReducer';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: [
    'dataDetaile',
    'currentColor',
    'colorrdata',
    'Products',
    'Category',
    'GetOrders',
    'Orders',
    'Address',
    'Add',
    'Signup',
    'ProductVariation',
    'Coupan',
    'TokenData',
    'UserData',
    'isLoggedIn',
    'Shippment',
    'TrackingData',
    'CancelOrder',
    'Reviews',
    'CreateReview',
    'UpdateReview',
    'AllCustomer',
    'ResetPassword',
    'CheckUser',
    'SettingData',
    'Cart',
    'GetCart',
    'DeleteCart',
    'DeviceToken',
    'Wishlist',
    'GetWishlist',
    'DeleteWishlist',
    'ClearCart',
    'GoogleUserCreate',
    'loadingGoogle',
  ],
};

const rootReducers = combineReducers({
  appDataReducer: persistReducer(persistConfig, DataReducer),
  commonReducer: persistReducer(persistConfig, commonReducer),
  productVartionReducer: persistReducer(persistConfig, ProductVartionReducer),
  productReducer: persistReducer(persistConfig, ProductReducer),
  categoryReducer: persistReducer(persistConfig, CategoryReducer),
  orderReducer: persistReducer(persistConfig, OrderReducer),
  getOrderReducer: persistReducer(persistConfig, GetOrderReducer),
  addressReducer: persistReducer(persistConfig, AddressReducer),
  getAddressReducer: persistReducer(persistConfig, GetAddressReducer),
  signUpReducer: persistReducer(persistConfig, SignUpReducer),
  getCoupanReducer: persistReducer(persistConfig, GetCoupanReducer),
  getTokenReducer: persistReducer(persistConfig, GetTokenReducer),
  getUserDetailsReducer: persistReducer(persistConfig, GetUserDetailsReducer),
  shippmentReducer: persistReducer(persistConfig, ShippmentReducer),
  getTrackingReducer: persistReducer(persistConfig, GetTrackingReducer),
  cancelOrderReducer: persistReducer(persistConfig, CancelOrderReducer),
  reviewReducer: persistReducer(persistConfig, ReviewReducer),
  createReviewReducer: persistReducer(persistConfig, CreateReviewReducer),
  updateReviewReducer: persistReducer(persistConfig, UpdateReviewReducer),
  allCustomerReducer: persistReducer(persistConfig, AllCustomerReducer),
  forgetPasswordReducer: persistReducer(persistConfig, ForgetPasswordReducer),
  checkUserReducer: persistReducer(persistConfig, CheckUserReducer),
  settingReducer: persistReducer(persistConfig, SettingReducer),
  CartReducer: persistReducer(persistConfig, CartReducer),
  getCartReducer: persistReducer(persistConfig, GetCartReducer),
  deleteCartReducer: persistReducer(persistConfig, DeleteCartReducer),
  deviceTokenReducer: persistReducer(persistConfig, DeviceTokenReducer),
  wishlistReducer: persistReducer(persistConfig, WishlistReducer),
  getWishlistReducer: persistReducer(persistConfig, GetWishlistReducer),
  deleteWishlistReducer: persistReducer(persistConfig, DeleteWishlistReducer),
  clearCartReducer: persistReducer(persistConfig, ClearCartReducer),
  googleUserCreateReducer: persistReducer(persistConfig, GoogleUserCreateReducer),
});

export default rootReducers;
