import React, { useMemo } from 'react';
import { Text, View, Image, TouchableOpacity } from 'react-native';
import { Colors, SF, SH } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import ReviewItemStyle from '../../styles/Defoltscreenstyle/ReviewItemStyle';
import { useSelector } from 'react-redux';
import VectorIcon from '../commoncomponets/VectoreIcons';
import Spacing from '../commoncomponets/Spacing';

const ReviewItem = props => {
  const { review, onPress } = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const ReviewItemStyles = useMemo(() => ReviewItemStyle(Colors), [Colors]);
  const {UserData} = useSelector(state => state.getUserDetailsReducer) || {};
 
  return (
    <View
      style={[ReviewItemStyles.reviewContainer, ReviewItemStyles.bgcolorset]}>
      <View style={ReviewItemStyles.leftContainer}>
        <Image
          style={ReviewItemStyles.reviewImage}
          resizeMode="contain"
          source={{ uri: review?.reviewer_avatar_urls?.[48] }}
        />
      </View>
      <View style={ReviewItemStyles.rightContainer}>
        <Text style={ReviewItemStyles.productName}>{review?.product_name}</Text>
        <Spacing space={SH(5)} />
        <Text style={ReviewItemStyles.reviewerName}>{review?.reviewer}</Text>
        <Spacing space={SH(5)} />
        <View style={ReviewItemStyles.ratingContainer}>
          {Array.from({ length: review?.rating }).map((_, index) => (
            <VectorIcon
              key={index}
              icon="AntDesign"
              name="star"
              size={SF(16)}
              color={Colors.banana_Yellow_color}
            />
          ))}
          <Text style={ReviewItemStyles.reviewerName}> {review?.rating}</Text>
        </View>
        <Spacing space={SH(5)} />
        <Text style={ReviewItemStyles.reviewText}>
          {review?.review.replace(/<\/?p>/g, '')}
        </Text>
      </View>
      <Spacing space={SH(5)} />
      <TouchableOpacity onPress={onPress}>
        {
          UserData?.email === review?.reviewer_email ? <VectorIcon
          icon="FontAwesome"
          name="edit"
          size={SF(16)}
          color={Colors.black_text_color}
        /> : null
        }
        
      </TouchableOpacity>
    </View>
  );
};

export default ReviewItem;
