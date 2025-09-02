import React, { useMemo } from "react";
import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { useTheme } from "@react-navigation/native";
import Spacing from "../commoncomponets/Spacing";
import VectorIcon from "../commoncomponets/VectoreIcons";
import {Clipboard} from 'react-native';
// import Clipboard from '@react-native-clipboard/clipboard';
import { SF } from "../../utils";

const OfferTabFlatFun = props => {
  const {item, onPress} = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const OffersTabStyles = useMemo(() => OffersTabStyle(Colors), [Colors]);
  const code = item.code;
  const description = item.description;
  const dateExpires = new Date(item.date_expires_gmt);
  const handleCopy = code => {
    Clipboard.setString(code);
  }

  return (
    <TouchableOpacity style={OffersTabStyles.touchableContainer} onPress={onPress}>
      <View style={OffersTabStyles.setSingleBox}>
        <View style={OffersTabStyles.offercontent}>
          <Spacing />
          <View style={OffersTabStyles.iconContainer}>
            <VectorIcon 
              icon="FontAwesome5"
              name="gift"
              size={SF(40)}
              color={Colors.white_text_color}
            />
          </View>
          <Text style={OffersTabStyles.description}>
            {description}
          </Text>
          <Text style={OffersTabStyles.CartValue}>
            Min Cart Value : {parseInt(item.minimum_amount)}
          </Text>
          <Spacing />
          <View style={OffersTabStyles.codeContainer}>
            <Text style={OffersTabStyles.code}>{code}</Text>
            <TouchableOpacity style={OffersTabStyles.copyContainer} onPress={() => handleCopy(code)}>
              <Text style={OffersTabStyles.copyText}>Copy</Text>
            </TouchableOpacity>
          </View>
          <Spacing />
          <View style={OffersTabStyles.expirationContainer}>
            <Text style={OffersTabStyles.expirationText}>Expires on {dateExpires.toLocaleDateString()}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const OffersTabStyle = Colors => StyleSheet.create({
  touchableContainer:{
    flex:1,
    margin:5
  },
  setSingleBox:{
    flex:1,
    backgroundColor:Colors.theme_background,
    borderRadius:10,
    padding:10,
    borderWidth:0.5,
    borderColor:Colors.border_color || '#ffffff',
  },
  offercontent:{
    flex:1,
    alignItems:'center',
    justifyContent:'center'
  },
  iconContainer:{
    alignItems:'center',
  },
  description:{
    fontSize:16,
    color:Colors.description_color || '#ffffff',
    fontWeight:'bold',
    textAlign:'center',
  },
  CartValue:{
    fontSize:13,
    color:Colors.description_color || '#ffffff',
    textAlign:'center',
  },
  codeContainer:{
    flexDirection:"row",
    alignItems:'center',
    justifyContent:'space-between',
    borderWidth:1,
    borderColor:Colors.border_color || '#ffffff',
    borderRadius:5,
    borderStyle:'dashed',
    paddingVertical:5,
    paddingHorizontal:10,
    width:'100%',
  },
  code:{
    fontSize:18,
    color:Colors.code_color || '#ffffff',
    fontWeight:'bold',
  },
  copyContainer:{
    backgroundColor: "#000000",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  copyText:{
    color: "#ffffff",
  },
  expirationContainer:{
    alignItems:'center',
  },
  expirationText:{
    fontSize:16,
    color: Colors.expires_color || '#ffffff',
    fontWeight:'bold',
  },

})

export default OfferTabFlatFun;