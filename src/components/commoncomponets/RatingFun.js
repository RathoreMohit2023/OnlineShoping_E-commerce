import React from 'react';
import { Rating } from 'react-native-ratings';

const RatingFun = ({
  type = 'star',
  ratingColor = '#f1c40f',
  ratingBackgroundColor = '#d3d3d3',
  ratingCount = 5,
  tintColor = '#fff',
  imageSize = 30,
  startingValue = 0,
  isDisabled = false,
  onFinishRating = () => {},
  readonly = false,
}) => {
  return (
    <Rating
      type={type}
      ratingColor={ratingColor}
      ratingBackgroundColor={ratingBackgroundColor}
      ratingCount={ratingCount}
      tintColor={tintColor}
      imageSize={imageSize}
      readonly={readonly}
      startingValue={startingValue}
      isDisabled={isDisabled}
      onFinishRating={onFinishRating}
    />
  );
};

export default RatingFun;
