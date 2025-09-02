import React, { useEffect } from 'react';
import RootNavigator from './src/routes/RootNavigator';
import { Provider, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { MainRoute } from './src/routes';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { store, persistor } from './src/redux/store';
import { StripeProvider } from '@stripe/stripe-react-native';


const App = () => {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '673321995572-81ghvbr2radchf3spvpf3lb6i1l4q7nv.apps.googleusercontent.com',
      offlineAccess: true,
      forceRefresh: true,
    });
  }, []);

  return (

    <StripeProvider publishableKey='pk_test_51RjDtSQdg7tdVfhu5VN2uB0MLcSvRmufo9gGSzVqTnK4yxRDHw8SAxMRtuhBzN3vPFA6fG9NKIGN16pkLymOHTBR00JS2XBMQd'>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <MainRoute/>
        </PersistGate>
      </Provider>
    </StripeProvider>
    
  );
};

export default App;
