import React, { useMemo } from "react";
import { Text, View, Image } from "react-native";
import { DetailsScreenStyle } from '../../styles';
import { SF, SH, Colors, } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import { RatingFun } from '../../components';
import Spacing from '../commoncomponets/Spacing';

const ReviewOfUsersFlatFun = (props) => {
   const { item, } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const DetailsScreenStyles = useMemo(() => DetailsScreenStyle(Colors), [Colors]);

   return (
      <View style={DetailsScreenStyles.commentBox}>
         <View style={DetailsScreenStyles.flexRowAlcen}>
            <Image source={item.avtar} style={DetailsScreenStyles.avtarStyle} />
            <View style={DetailsScreenStyles.avtarNameAndRevieBox}>
               <Text style={DetailsScreenStyles.avtarName}>{t(item.avtarName)}</Text>
               <RatingFun
                  type='custom'
                  ratingColor={Colors.amber_color}
                  ratingBackgroundColor={Colors.border_color}
                  ratingCount={5}
                  tintColor={Colors.bgwhite}
                  imageSize={17}
                  startingValue={item.review}
                  isDisabled={false}
               />
            </View>
            <Text style={DetailsScreenStyles.date}>{t(item.date)}</Text>
            <View>
            </View>
         </View>
         <Spacing />
         <Text style={DetailsScreenStyles.commentText}>{t(item.comment)}</Text>
      </View>
   )
}

export default ReviewOfUsersFlatFun