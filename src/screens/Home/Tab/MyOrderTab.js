import React, { useState, useEffect, useMemo, useCallback} from "react";
import {
  View,
  Text,
  FlatList,
  KeyboardAvoidingView,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { YourOrderScreenStyle } from "../../../styles";
import { RouteName } from "../../../routes";
import { useTranslation } from "react-i18next";
import { useTheme } from "@react-navigation/native";
import { SH } from "../../../utils";
import Spacing from "../../../components/commoncomponets/Spacing";
import MyOrderFlatFun  from "../../../components/FlatListRender/MyOrderFlatFun";
import BottomTabMenu from "../../../components/commoncomponets/BottomTabMenu";
import images from "../../../index";
import { ScrollView } from "react-native-virtualized-view";
import { useDispatch, useSelector } from "react-redux";
import { Get_Order_Action } from "../../../redux/action/GetOrderAction";
import CommonLoader from "../../../components/commoncomponets/CommonLoader";
import AsyncStorage from "@react-native-async-storage/async-storage";


const MyOrderTab = props => {
    const [signUpData, setSignUpData] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const {navigation} = props;
    const {t} = useTranslation();
    const {Colors} = useTheme();
    const YourOrderScreenStyles = useMemo(() => YourOrderScreenStyle(Colors), [Colors]);
    const {GetOrders, loading} = useSelector(state => state.getOrderReducer) || {};
    const dispatch = useDispatch();

    useEffect(() => {
      const fetchData = async () => {
        try{
          const storedData = await AsyncStorage.getItem('User');
          const token = await AsyncStorage.getItem('token');
          setSignUpData(token);
          if(storedData && token){
            const data = JSON.parse(storedData);
            dispatch(Get_Order_Action(data.id));
          }
          }catch (error) {
          console.error('Error fetching data:', error);
        }
      };
      fetchData();
    }, []); 


    const onRefresh = useCallback(async () => {
      setRefreshing(true);
      try{
        const storedData = await AsyncStorage.getItem('User');
        const token = await AsyncStorage.getItem('token');
        setSignUpData(token);
        if(storedData && token){
          const data = JSON.parse(storedData);
          dispatch(Get_Order_Action(data.id));
        }
        await new Promise(resolve => setTimeout(resolve, 1000)); // 1-second delay
      }
      catch(error){
        console.error('Error during refresh:', error);
      } finally {
        setRefreshing(false);
      }
    }, []);

    return (
      <View style={[
        YourOrderScreenStyles.minstyleviewphotograpgy,YourOrderScreenStyles.bgcolorset
        ]}>
        <BottomTabMenu {...props} selected={1} />
        {GetOrders?.length > 0 && signUpData ? (
          <ScrollView 
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={YourOrderScreenStyles.contentContainerStyle}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
            <KeyboardAvoidingView enabled>
              <View style={YourOrderScreenStyles.minflexview}>
                <View style={YourOrderScreenStyles.minviewsigninscreen}>
                  <View style={YourOrderScreenStyles.paddingtopset}>
                    <FlatList 
                      data={GetOrders ? GetOrders : {}}
                      renderItem={({ item, index }) => (
                          <MyOrderFlatFun
                            item={item}
                            index={index}
                          />
                      )}
                      keyExtractor={item => item.id}
                    />
                  </View>
                </View>
              </View>
            </KeyboardAvoidingView>
          <Spacing  space={SH(70)}/>
          </ScrollView>
        ):(
          <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
            <Text style={{color: '#000000'}}>No Orders</Text>
          </View>
        )}

        {loading ? <CommonLoader /> : null}
      </View>
  );
};

export default MyOrderTab;

