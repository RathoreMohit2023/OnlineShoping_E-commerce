// import React, { useEffect, useState } from 'react';
// import messaging from '@react-native-firebase/messaging';
// import { Alert, PermissionsAndroid, Platform } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useDispatch } from 'react-redux';

// export const FCMManager = () => {
//   const [notificationPermission, setNotificationPermission] = useState(false);
//  const dispatch = useDispatch();
//   useEffect(() => {
//     const initialize = async () => {
//       await checkNotificationPermission();
//       await getToken();

//       const unsubscribeOnTokenRefresh = messaging().onTokenRefresh(token => {
//         console.log('FCM onTokenRefresh ', token);
//       });

//       messaging().setBackgroundMessageHandler(async remoteMessage => {
//         console.log('Message handled in the background!', remoteMessage);
//         await saveNotification(remoteMessage);
//       });

//       const initialNotification = await messaging().getInitialNotification();
//       if (initialNotification) {
//         console.log('Message handled in the background on app launch!', initialNotification);
//         await saveNotification(initialNotification);
//       }

//       const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
//         console.log('Message handled in the foreground!', remoteMessage);
//         if (remoteMessage) {
//           const notification = remoteMessage.notification;
//           const title = notification?.title;
//           const body = notification?.body;

//           if (title && body) {
//             Alert.alert('You have a new notification!', `${title}\n${body}`);
//           } else {
//             Alert.alert('You have a new notification!', JSON.stringify(notification));
//           }
//           await saveNotification(remoteMessage);
//         }
//       });

//       return () => {
//         unsubscribeOnTokenRefresh();
//         unsubscribeOnMessage();
//       };
//     };

//     initialize().catch(error => console.error('Initialization error:', error));
//   }, []);

//   const checkNotificationPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
//           {
//             title: 'Notification Permission',
//             message: 'This app would like to send you notifications.',
//             buttonNegative: 'Deny',
//             buttonPositive: 'Allow',
//           }
//         );
//         if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//           setNotificationPermission(true);
//           // console.log('You have granted the permission.');
//         } else {
//           setNotificationPermission(false);
//           // console.log('You have not granted the permission.');
//         }
//       } catch (err) {
//         console.warn('Permission error:', err);
//       }
//     } else if (Platform.OS === 'ios') {
//       try {
//         const authorizationStatus = await messaging().requestPermission();
//         setNotificationPermission(
//           authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED
//         );
//         if (authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED) {
//           // console.log('iOS: Notification permission granted');
//         } else {
//           // console.log('iOS: Notification permission denied');
//         }
//       } catch (err) {
//         console.warn('Permission error:', err);
//       }
//     }
//   };

//   const getToken = async () => {
//     try {
//       const token = await messaging().getToken();
//       console.log('FCM token:', token);
  
//       if (token) {
//         await AsyncStorage.setItem('fcmToken', JSON.stringify(token));
//         // console.log('FCM token stored successfully.');
//       }
//     } catch (error) {
//       console.error('Error getting FCM token:', error);
//     }
//   };
  

//   const saveNotification = async notification => {
//     try {
//       const storedData = await AsyncStorage.getItem('User');
//       if (storedData) {
//         const { id: customerId } = JSON.parse(storedData);

//         const existingNotifications = await AsyncStorage.getItem(
//           `notifications_${customerId}`
//         );
//         const notifications = existingNotifications
//           ? JSON.parse(existingNotifications)
//           : [];

//         notifications.push({
//           id: notification.messageId,
//           notification: notification.notification,
//           timestamp: new Date(notification.sentTime).toISOString(),
//           read: false,
//         });

//         await AsyncStorage.setItem(
//           `notifications_${customerId}`,
//           JSON.stringify(notifications)
//         );
//       } else {
//         console.warn('No user data found in AsyncStorage');
//       }
//     } catch (error) {
//       console.error('Error saving notification:', error);
//     }
//   };

//   return null;
// };


import React, { useEffect, useState } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { getApp } from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';

export const FCMManager = () => {
  const [notificationPermission, setNotificationPermission] = useState(false);
  const dispatch = useDispatch();
  const app = getApp(); // get default app

  useEffect(() => {
    const initialize = async () => {
      await checkNotificationPermission();
      await getToken();

      const unsubscribeOnTokenRefresh = messaging(app).onTokenRefresh(token => {
        console.log('FCM onTokenRefresh ', token);
      });

      messaging(app).setBackgroundMessageHandler(async remoteMessage => {
        console.log('Message handled in the background!', remoteMessage);
        await saveNotification(remoteMessage);
      });

      const initialNotification = await messaging(app).getInitialNotification();
      if (initialNotification) {
        console.log('Message handled in the background on app launch!', initialNotification);
        await saveNotification(initialNotification);
      }

      const unsubscribeOnMessage = messaging(app).onMessage(async remoteMessage => {
        console.log('Message handled in the foreground!', remoteMessage);
        if (remoteMessage) {
          const { title, body } = remoteMessage.notification || {};
          Alert.alert(
            'You have a new notification!',
            title && body ? `${title}\n${body}` : JSON.stringify(remoteMessage.notification)
          );
          await saveNotification(remoteMessage);
        }
      });

      return () => {
        unsubscribeOnTokenRefresh();
        unsubscribeOnMessage();
      };
    };

    initialize().catch(error => console.error('Initialization error:', error));
  }, []);

  const checkNotificationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          {
            title: 'Notification Permission',
            message: 'This app would like to send you notifications.',
            buttonNegative: 'Deny',
            buttonPositive: 'Allow',
          }
        );
        setNotificationPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
      } catch (err) {
        console.warn('Permission error:', err);
      }
    } else if (Platform.OS === 'ios') {
      try {
        const authorizationStatus = await messaging(app).requestPermission();
        setNotificationPermission(
          authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED
        );
      } catch (err) {
        console.warn('Permission error:', err);
      }
    }
  };

  const getToken = async () => {
    try {
      const token = await messaging(app).getToken();
      console.log('FCM token:', token);
      if (token) await AsyncStorage.setItem('fcmToken', token);
    } catch (error) {
      console.error('Error getting FCM token:', error);
    }
  };

  const saveNotification = async notification => {
    try {
      const storedData = await AsyncStorage.getItem('User');
      if (!storedData) return console.warn('No user data found in AsyncStorage');

      const { id: customerId } = JSON.parse(storedData);
      const existingNotifications = await AsyncStorage.getItem(`notifications_${customerId}`);
      const notifications = existingNotifications ? JSON.parse(existingNotifications) : [];

      notifications.push({
        id: notification.messageId,
        notification: notification.notification,
        timestamp: new Date(notification.sentTime).toISOString(),
        read: false,
      });

      await AsyncStorage.setItem(`notifications_${customerId}`, JSON.stringify(notifications));
    } catch (error) {
      console.error('Error saving notification:', error);
    }
  };

  return null;
};



