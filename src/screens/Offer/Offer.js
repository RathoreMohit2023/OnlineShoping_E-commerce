import React, { useEffect, useMemo} from "react";
import { View, Text, Image, TouchableOpacity, FlatList, KeyboardAvoidingView } from "react-native";
import { OffersTabStyle } from "../../styles";
// import images from "../../index";
import { RouteName } from "../../routes";
import { useTranslation } from "react-i18next";
import { useTheme } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { ScrollView } from 'react-native-virtualized-view';
// import { SF } from "../../utils";
import { Get_Coupan_Action } from "../../redux/action/GetCoupanAction";
import CommonLoader from "../../components/commoncomponets/CommonLoader";
import  OfferTabFlatFun  from "../../components/FlatListRender/OfferTabFlatFun";

const Offer = props => {
    const {navigation} = props;
    const {t} = useTranslation();
    const {Colors} = useTheme();
    const OffersTabStyles = useMemo(() => OffersTabStyle(Colors), [Colors]);
    const {Coupan, loading} = useSelector(state => state.getCoupanReducer) || {};
    const largeDiscount = () => {
        navigation.navigate(RouteName.PRODUCT_LIST_ITEM);
    }
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(Get_Coupan_Action());
    }, [])

    return(
        <>
            {loading ? <CommonLoader /> : <View style={OffersTabStyles.minstyleviewphotograpgy}>
                {Coupan && Coupan != '' ? (<ScrollView
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={OffersTabStyles.contentContainerStyle}
                    showsVerticalScrollIndicator={false}
                  >
                    <KeyboardAvoidingView enabled>
                        <View style={OffersTabStyles.minflexview}>
                            <View style={OffersTabStyles.minviewsigninscreen}>
                                <View>
                                    <FlatList
                                        data={Coupan}
                                        renderItem={({ item, index}) => (
                                            <OfferTabFlatFun item={item} onPress={() => largeDiscount()} />
                                        )}
                                        keyExtractor={item => item.id}
                                        // keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                                        numColumns={2}
                                        showsHorizontalScrollIndicator={false}
                                        style={OffersTabStyles.flatelistGrid}
                                    />
                                </View>
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                 </ScrollView>
                ) : (
                    <View style={OffersTabStyles.nodataContainer}>
                        <Text style={OffersTabStyles.nodataText}>{t("No_Offers_Available")}</Text>
                    </View>
                )}
            </View>}
        </>
    );
};

export default Offer;