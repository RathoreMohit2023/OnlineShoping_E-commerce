import React, {useState, useEffect, useMemo, useRef} from 'react';
import {
  Text,
  View,
  Image,
  StatusBar,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  TextInput,
  Share,
} from 'react-native';
import {DetailsScreenStyle, Style} from '../../../styles';
import {SF, SH} from '../../../utils';
import {RouteName} from '../../../routes';
import {useSelector, useDispatch} from 'react-redux';
import {price_symbol_action} from '../../../redux/action/CommonAction';
import {useTranslation} from 'react-i18next';
import {useNavigation, useTheme} from '@react-navigation/native';
import RatingFun from '../../../components/commoncomponets/RatingFun';
import VectorIcon from '../../../components/commoncomponets/VectoreIcons';
import Spacing from '../../../components/commoncomponets/Spacing';
import Buttons from '../../../components/commoncomponets/Button';
import ConfirmationAlert from '../../../components/commoncomponets/ConfirmationAlert';
import {ScrollView} from 'react-native-virtualized-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SizeFlatList from '../../../components/FlatListRender/SizeFlatList';
import RenderHTML from 'react-native-render-html';
import ColorFlatList from '../../../components/FlatListRender/ColorFlatList';
import {Get_ProductVariation_Action} from '../../../redux/action/ProductVariationAction';
import {Review_Action} from '../../../redux/action/ReviewAction';
import ReviewItem from '../../../components/FlatListRender/ReviewFlatList';
import CommonLoader from '../../../components/commoncomponets/CommonLoader';
import {Create_Review_Action} from '../../../redux/action/CreateReviewAction';
import {Update_Review_Action} from '../../../redux/action/UpdateReviewAction';
import {Cart_Action} from '../../../redux/action/CartAction';
import {Get_Cart_Action} from '../../../redux/action/GetCartAction';
import images from '../../../assets/images';
import {Get_Token_Action} from '../../../redux/action/GetTokenAction';
import { Create_Wishlist_Action } from '../../../redux/action/CreateWishlistAction';
import { Get_Wishlist_Action } from '../../../redux/action/GetWishListAction';
import { Delete_Wishlist_Action } from '../../../redux/action/DeleteWishlistAction';

const tagsStyles = {
  div: {
    marginBottom: 10,
    color: '#333333',
  },
  h4: {
    color: '#333333',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  p: {
    color: '#333333',
    fontSize: 16,
    marginVertical: 5,
  },
  ul: {
    marginVertical: 10,
    paddingLeft: 20,
  },
  li: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 5,
  },
};

const ProductDetailesScreen = ({route}) => {
  const [openModel, setOpenModel] = useState(false);
  const [tab, setTab] = useState(0);
  const [product, setProduct] =useState([])
  const [liked, setLiked] = useState([]);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [availableSizes, setAvailableSizes] = useState([]);
  const [availableColors, setAvailableColors] = useState([]);
  const [editReviewModal, setEditReviewModal] = useState(false);
  const [reviewIdToEdit, setReviewIdToEdit] = useState(null);
  const [editRating, setEditRating] = useState(null);
  const [editReviewText, setEditReviewText] = useState('');
  const [reviewText, setReviewText] = useState(''); // State for review text
  const [showModal, setShowModal] = useState(false);
  const [addReviewModal, setAddReviewModal] = useState(false);
  const [rating, setRating] = useState(null);
  const modalRef = useRef(null);
  const {img, title, price, id} = route.params;
  const [selectedImage, setSelectedImage] = useState(null);
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);
  const [scale, setScale] = useState(1);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const [alertVisible1, setAlertVisible1] = useState(false);
  const [alertMessage1, setAlertMessage1] = useState('');

  const [alertVisible2, setAlertVisible2] = useState(false);
  const [alertMessage2, setAlertMessage2] = useState('');
  // console.log(product, 'cc')
  const [image, setImage] = useState('');
  const pinchRef = useRef(null);

  const {dataDetaile} = useSelector(state => state.appDataReducer) || {
    dataDetaile,
  };
  const {pricesymboldata} = useSelector(state => state.commonReducer) || {};
  const {Products} = useSelector(state => state.productReducer) || {};
  const {GetWishlist} = useSelector(state => state.getWishlistReducer) || {};
  const {Reviews, loading} = useSelector(state => state.reviewReducer) || {};
  const {UserData} = useSelector(state => state.getUserDetailsReducer) || {};
  const {Add} = useSelector(state => state.getAddressReducer) || {};
  const {ProductVariation} =
    useSelector(state => state.productVartionReducer) || {};
  console.log(ProductVariation, 'ProductVariation data:');
  
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const DetailsScreenStyles = useMemo(
    () => DetailsScreenStyle(Colors),
    [Colors],
  );
  const dispatch = useDispatch();
  const navigation = useNavigation();
  let PriceSymbol = '₹';
  useEffect(() => {
  if (id) {
    const data = Products.filter(item => item.id === id);
    // console.log(data[0].id,'date')
    if (data && data.length > 0) {
    setProduct(data[0])
    dispatch(Get_ProductVariation_Action(data[0].id));
    dispatch(Review_Action(data[0].id));
    }
  }
  }, [id])
  
 
  useEffect(() => {
    if (GetWishlist && GetWishlist.wishlist) {
      const likedItems = GetWishlist.wishlist.map(item => item.id);
      setLiked(likedItems);
    }
  }, [GetWishlist]);

  const LikUnlikeFun = async id => {
    try {
      if (id && id != null  && UserData && UserData?.id) {
        if (liked.includes(id)) {
          const delPost = {
            product_id: id
          };
          const delmsg = await dispatch(Delete_Wishlist_Action(delPost));
          if (delmsg && delmsg.status === "success") {
            dispatch(Get_Wishlist_Action()); 
            setAlertMessage1(delmsg?.message);
            setAlertVisible1(true);
          }
        } else {
          const postData = {
            product_id: id
          };
          const msg = await dispatch(Create_Wishlist_Action(postData));
          if (msg && msg.status === "success") {
            dispatch(Get_Wishlist_Action()); 
            setAlertMessage1(t('Product_Added_to_wishlist'));
            setAlertVisible1(true);
          } else if (msg && msg.code === "item_exists") {
            setAlertMessage1(t('Product_Already_in_Wishlist'));
            setAlertVisible1(true);
          }
        }
      }
      else {
        Alert.alert('Login Required', 'Please log in to continue.');
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      Alert.alert(t('There_was_an_error_updating_the_wishlist'));
    }
  };

  useEffect(() => {
    dispatch(price_symbol_action(PriceSymbol));
   
  }, []);

  useEffect(() => {
    dispatch(Get_Cart_Action());
  }, [dispatch]);

  const onoknutton = () => {
    dispatch(Get_Cart_Action());
    navigation.navigate(RouteName.CART_TAB);
    setAlertVisible(false);
  };
  const toggleModal = () => {
    setOpenModel(!openModel);
  };
  const handelLogin =() =>{
    navigation.replace(RouteName.LOGIN_AND_REGISTRATION);
    setOpenModel(!openModel)
  }
console.log(ProductVariation, 'ProductVariation');

  useEffect(() => {
    if (ProductVariation && product.id) {
      const uniqueSizes = new Set();
      const uniqueColors = new Set();

      ProductVariation.filter(
        variation => variation.parent_id === product.id,
      ).forEach(variation => {
        const attributes =
          variation.attributes.length > 0
            ? variation.attributes
            : product?.attributes;

        const sizeAttribute = attributes.find(
          attr => attr.name === 'Size' || attr.name === 'size',
        );
        if (sizeAttribute) {
          uniqueSizes.add(sizeAttribute.option);
        }

        const colorAttribute = attributes.find(
          attr => attr.name === 'Color' || attr.name === 'color',
        );
        if (colorAttribute) {
          uniqueColors.add(colorAttribute.option);
        }
      });

      setAvailableSizes(Array.from(uniqueSizes));
      setAvailableColors(Array.from(uniqueColors));
    }
  }, [ProductVariation, product.id]);

  useEffect(() => {
    if (selectedColor) {
      const matchingVariations = ProductVariation.filter(variation => {
        const attributes =
          variation.attributes.length > 0
            ? variation.attributes
            : product?.attributes;
        const colorAttribute = attributes.find(
          attr => attr.name === 'color' || attr.name === 'Color',
        );
        return (
          colorAttribute &&
          colorAttribute.option?.toLowerCase() ===
            selectedColor?.toLowerCase() &&
          variation.parent_id === product.id
        );
      });

      if (matchingVariations) {
        const imageSources = matchingVariations.map(
          variation => variation.image?.src,
        );

        if (imageSources.length > 0) {
          setImage(imageSources[0]);
          // setImages(imageSources);
        }
      }

      const availableSizes = new Set();
      matchingVariations.forEach(variation => {
        const sizeAttribute = variation.attributes.find(
          attr => attr.name === 'Size' || attr.name === 'size',
        );
        if (sizeAttribute) {
          availableSizes.add(sizeAttribute.option);
        }
      });

      setAvailableSizes(Array.from(availableSizes));
    } else {
      setAvailableSizes(
        Array.from(
          new Set(
            ProductVariation.filter(
              variation => variation.parent_id === product.id,
            )
              .map(variation => {
                const sizeAttribute = variation.attributes.find(
                  attr => attr.name === 'Size' || attr.name === 'size',
                );
                return sizeAttribute ? sizeAttribute.option : null;
              })
              .filter(Boolean),
          ),
        ),
      );
    }
  }, [selectedColor, ProductVariation, product.id]);

  const backarrow = () => {
    navigation.goBack();
  };

  const selectSizeTwo = id => {
    setSelectedSize(id);
    setSelectedColor(null);
  };

  const shareProduct = async () => {
    try {
      const result = await Share.share({
        message: `Check out this awesome product : ${product.permalink}`,
      });

      if (result.action === Share.sharedAction) {
        // console.log('Shared with ', result.activityType);
      } else if (result.action === Share.dismissedAction) {
        // console.log('Dismissed');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not share product.');
    }
  };

  const getPriceForSelectedVariation = () => {
    if (ProductVariation) {
      let matchingVariations = ProductVariation.filter(variation => {
        if (variation.parent_id !== product.id) {
          return false;
        }

        const attributes =
          variation.attributes.length > 0
            ? variation.attributes
            : product?.attributes;

        const sizeMatch = selectedSize
          ? attributes.find(
              attr =>
                attr.name.toLowerCase() === 'size' &&
                attr.option?.toLowerCase() === selectedSize?.toLowerCase(),
            )
          : true;

        const colorMatch = selectedColor
          ? attributes.find(
              attr =>
                attr.name.toLowerCase() === 'color' &&
                attr.option?.toLowerCase() === selectedColor?.toLowerCase(),
            )
          : true;

        return sizeMatch && colorMatch;
      });

      if (matchingVariations.length > 0) {
        const matchingVariation = matchingVariations[0];

        const regularPrice = parseFloat(matchingVariation.regular_price);
        const salePrice = parseFloat(matchingVariation.sale_price);

        const discountPercentage =
          ((regularPrice - salePrice) / regularPrice) * 100;

        return {
          regularPrice: regularPrice,
          salePrice: salePrice,
          discountPercentage: parseInt(discountPercentage.toFixed(2)),
        };
      }
    }
    return null;
  };

  const handleCart = async () => {
    if (product) {
      try {
        const matchingVariation = ProductVariation.find(variation => {
          const attributes =
            variation.attributes.length > 0
              ? variation.attributes
              : product?.attributes;
  
          const sizeMatch = attributes.find(
            attr =>
              (attr.name === 'Size' || attr.name === 'size') &&
              attr.option?.toLowerCase() === selectedSize?.toLowerCase(),
          );
  
          const colorMatch = attributes.find(
            attr =>
              (attr.name === 'Color' || attr.name === 'color') &&
              attr.option?.toLowerCase() === selectedColor?.toLowerCase(),
          );
  
          const hasColorAttribute = attributes.some(
            attr => attr.name === 'Color' || attr.name === 'color',
          );
  
          return (
            sizeMatch &&
            (!hasColorAttribute || colorMatch) &&
            variation.parent_id === product?.id
          );
        });
  
        if (selectedSize) {
          const hasColorAttribute = product?.attributes.some(
            attr => attr.name === 'Color' || attr.name === 'color',
          );
  
          if (hasColorAttribute && !selectedColor) {
            Alert.alert('', 'Please select a Color for this product.');
            return;
          }
  
          const postData = {
            product_id: product?.id,
            quantity: 1,
            variation_id: matchingVariation?.id,
            variations: {
              attribute_pa_size: selectedSize,
            },
          };
          if (selectedColor) {
            postData.variations.attribute_pa_color = selectedColor;
          }
  
          const postData1 = {
            attributes: {
              color: selectedColor || '',
              pa_size: selectedSize || '',
            },
            image_url: matchingVariation?.image?.src,
            price: matchingVariation?.sale_price,
            product_id: matchingVariation?.parent_id,
            product_name: matchingVariation?.image?.name,
            quantity: 1,
            variation_id: matchingVariation?.id,
          };
  
          if (Add && Add.billing && UserData && UserData.id) {
            dispatch(Cart_Action(postData)).then(response => {
              if (response.status === true) {
                setAlertMessage(response.message);
                setAlertVisible(true);
                dispatch(Get_Cart_Action());
              }
            });
          } else {
            const storedCart = await AsyncStorage.getItem('cartItem');
            let cartItems = storedCart ? JSON.parse(storedCart) : [];
  
            cartItems.push(postData1);
            await AsyncStorage.setItem('cartItem', JSON.stringify(cartItems));
  
            setAlertMessage('Added to cart');
            setAlertVisible(true);
          }
        } else {
          Alert.alert('', 'Please select a Size for this product.');
        }
      } catch (error) {
        console.error('Failed to add item to cart:', error);
      }
    }
  };
  

  const handelUpdate = item => {
    setReviewIdToEdit(item.id);
    setEditRating(item.rating);
    setEditReviewText(item.review.replace(/<\/?p>/g, ''));
    setShowModal(false);
    setEditReviewModal(true);
  };

  const submitEditedReview = async () => {
    const storedData = await AsyncStorage.getItem('User');
    const stringID = JSON.parse(storedData);
    const postData = {
      product_id: product.id,
      review: editReviewText,
      reviewer: stringID.first_name,
      reviewer_email: stringID.email,
      rating: editRating,
    };
    try {
      dispatch(Update_Review_Action(reviewIdToEdit, postData));
      dispatch(Review_Action(product.id));
      setAlertMessage1('Review updated successfully!');
      setAlertVisible1(true);
      setEditReviewModal(false); 
      setEditRating(null);
      setEditReviewText('');
      setReviewIdToEdit(null);
    } catch (error) {
      console.error('Error updating review:', error);
      setAlertMessage2('Error', 'Failed to update review');
      setAlertVisible2(true);
    }
  };

  const submitReview = async () => {
    const storedData = await AsyncStorage.getItem('User');
    const stringID = JSON.parse(storedData);
    const postData = {
      product_id: product.id,
      review: reviewText,
      reviewer: stringID.first_name,
      reviewer_email: stringID.email,
      rating: rating,
    };
    try {
      dispatch(Create_Review_Action(postData));
      dispatch(Review_Action(product.id));
      setAlertMessage1('Review submitted successfully!');
      setAlertVisible1(true);
      setReviewText('');
      setRating(null); 
      setAddReviewModal(false);
    } catch (error) {
      console.error('Error submitting review:', error);
      setAlertMessage2('Error', 'Failed to submit review');
      setAlertVisible2(true);
    }
  };

  const handleImagePress = image => {
    setSelectedImage(image);
    setIsImageModalVisible(true);
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => backarrow()}
        style={DetailsScreenStyles.settextstyle}>
        <View style={DetailsScreenStyles.setbgcolorviewtwoview}>
          <Text style={DetailsScreenStyles.textstyle}>
            <VectorIcon
              icon="FontAwesome5"
              name="angle-double-left"
              size={SF(27)}
              color={Colors.white_text_color}
            />
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => LikUnlikeFun(product.id)}
        style={DetailsScreenStyles.setbgcolorborder}>
        <VectorIcon
          icon="Ionicons"
          name="heart"
          size={SF(25)}
          style={{
            color: liked.includes(product.id)
              ? Colors.theme_background
              : Colors.gray_text_color,
          }}
        />
      </TouchableOpacity>
      {product.stock_quantity > 0 ? (
        <View style={DetailsScreenStyles.bottomButtonView}>
          <View style={DetailsScreenStyles.wishButton}>
            <Buttons
              title={t('Wishlist')}
              icon={
                <VectorIcon
                  icon="Ionicons"
                  name="heart"
                  size={20}
                  style={{
                    color: liked.includes(product.id)
                      ? Colors.lava_color
                      : Colors.bgwhite,
                  }}
                />
              }
              onPress={() => LikUnlikeFun(product.id)}
            />
          </View>

          <View style={DetailsScreenStyles.AddButton}>
            <Buttons
              icon={
                <VectorIcon
                  icon="FontAwesome"
                  name="shopping-cart"
                  size={20}
                  color="#ffffff"
                />
              }
              onPress={() => handleCart()}
              title={t('Add_To_Cart')}
            />
          </View>
        </View>
      ) : null}

      <Modal
        animationType="slide"
        visible={editReviewModal}
        onRequestClose={() => setEditReviewModal(false)}>
        <View style={DetailsScreenStyles.modalContainer2}>
          <TouchableOpacity
            style={DetailsScreenStyles.closeModalButton}
            onPress={() => setEditReviewModal(false)}>
            <VectorIcon
              icon="AntDesign"
              name="close"
              size={SF(24)}
              color={Colors.black_text_color}
            />
          </TouchableOpacity>
          <View style={DetailsScreenStyles.modalContent}>
            <Text style={DetailsScreenStyles.modalTitle}>
              {t('Edit_Review')}
            </Text>

            <View style={DetailsScreenStyles.ratingContainer}>
              <RatingFun
                type="custom"
                ratingColor={Colors.amber_color}
                ratingBackgroundColor={Colors.border_color}
                ratingCount={5}
                tintColor={Colors.bgwhite}
                imageSize={25}
                startingValue={editRating || 0} 
                onFinishRating={value => setEditRating(value)} 
                isDisabled={false}
              />
            </View>

            <TextInput
              style={DetailsScreenStyles.reviewInput}
              placeholder={t('Write_Review')}
              multiline
              numberOfLines={4}
              onChangeText={text => setEditReviewText(text)}
              value={editReviewText}
            />

            <Buttons
              title={t('Update_Review')}
              onPress={submitEditedReview}
              disabled={editRating === null}
            />
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        visible={addReviewModal}
        onRequestClose={() => setAddReviewModal(false)}>
        <View style={DetailsScreenStyles.modalContainer2}>
          <TouchableOpacity
            style={DetailsScreenStyles.closeModalButton}
            onPress={() => setAddReviewModal(false)}>
            <VectorIcon
              icon="AntDesign"
              name="close"
              size={SF(24)}
              color={Colors.black_text_color}
            />
          </TouchableOpacity>
          <View style={DetailsScreenStyles.modalContent}>
            <Text style={DetailsScreenStyles.modalTitle}>
              {t('Rate_Product')}
            </Text>

            <View style={DetailsScreenStyles.ratingContainer}>
              <RatingFun
                type="custom"
                ratingColor={Colors.amber_color}
                ratingBackgroundColor={Colors.border_color}
                ratingCount={5}
                tintColor={Colors.bgwhite}
                imageSize={25}
                startingValue={rating || 0} 
                onFinishRating={value => setRating(value)}
                isDisabled={false}
              />
            </View>

            <TextInput
              style={DetailsScreenStyles.reviewInput}
              placeholder={t('Write_Review')}
              placeholderTextColor={Colors.black_text_color}
              multiline
              numberOfLines={4}
              onChangeText={text => setReviewText(text)}
              value={reviewText}
            />

            <Buttons
              title={t('Submit_Review')}
              onPress={submitReview}
              disabled={rating === null} 
            />
          </View>
        </View>
      </Modal>

      <Modal
        visible={isImageModalVisible}
        onRequestClose={() => setIsImageModalVisible(false)}
        transparent={true}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Image
              source={{uri: selectedImage?.src}}
              resizeMode="cover"
              style={{
                width: 300, 
                height: 800,
                transform: [{scale: scale}],
              }}
            />
          </View>
          <TouchableOpacity
            style={{position: 'absolute', top: SH(20), right: SH(20)}}
            onPress={() => setIsImageModalVisible(false)}>
            <VectorIcon
              icon="AntDesign"
              name="close"
              size={SF(24)}
              color={Colors.white_text_color}
            />
          </TouchableOpacity>
        </View>
      </Modal>

      <ScrollView showsVerticalScrollIndicator={false}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={'transparent'}
          translucent
        />
        <View style={DetailsScreenStyles.Minviewbgcolorset}>
          <Spacing space={SH(55)} />
          <View style={DetailsScreenStyles.setimagestylewidth}>
            {image ? (
              <Image
                source={{uri: image}}
                width={360}
                height={300}
                resizeMode="contain"
              />
            ) : (
              <FlatList
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                data={product?.images}
                keyExtractor={item => item.id?.toString()}
                renderItem={({item}) => (
                  <TouchableOpacity onPress={() => handleImagePress(item)}>
                    <Image
                      source={{uri: item?.src}}
                      width={360}
                      height={300}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                )}
              />
            )}

            {/* <Text style={DetailsScreenStyles.stockTextStyle}>
                  Available Stock :{' '}
                  {product.stock_quantity > 0 ? product?.stock_quantity : ' 0'}
                </Text> */}
            <View style={DetailsScreenStyles.stockView}>
              <Text
                style={
                  product.stock_quantity > 0
                    ? DetailsScreenStyles.stockTextGreenStyle
                    : DetailsScreenStyles.stockTextRedStyle
                }>
                {product.stock_quantity > 0
                  ? product.stock_status
                  : 'Out of Stock'}
              </Text>
              <TouchableOpacity
                style={{justifyContent: 'flex-end', alignSelf: 'flex-end', marginRight : 10}}
                onPress={shareProduct}>
                <VectorIcon
                  icon="FontAwesome"
                  name="share-alt"
                  size={SF(16)}
                  color={Colors.theme_background}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={DetailsScreenStyles.Firstbgwhiteview}>
            {/* <Spacing /> */}
            <View style={DetailsScreenStyles.minviewsigninscreen}>
              <View style={DetailsScreenStyles.padH20}>
                <Spacing />
                <View style={DetailsScreenStyles.flexrowspace}>
                  <View style={DetailsScreenStyles.titleText}>
                    <Text style={DetailsScreenStyles.settextweight}>
                      {t(title)}
                    </Text>
                  </View>
                  <View style={DetailsScreenStyles.priceText}>
                    {/* Display price dynamically based on the selected variation */}
                    {getPriceForSelectedVariation() ? (
                      <>
                        {getPriceForSelectedVariation().salePrice ? (
                          <>
                            <Text
                              style={[
                                DetailsScreenStyles.crossPrice,
                                {textDecorationLine: 'line-through'},
                              ]}>
                              ₹{getPriceForSelectedVariation().regularPrice}
                            </Text>
                            <Text
                              style={[
                                DetailsScreenStyles.pricetextastyle,
                                {marginLeft: 10},
                              ]}>
                              ₹{getPriceForSelectedVariation().salePrice}
                            </Text>
                            <Text
                              style={[
                                DetailsScreenStyles.pricetextastyle2,
                                {marginRight: 10},
                              ]}>
                              {
                                getPriceForSelectedVariation()
                                  .discountPercentage
                              }{' '}
                              % off
                            </Text>
                          </>
                        ) : (
                          <Text style={DetailsScreenStyles.pricetextastyle}>
                            {getPriceForSelectedVariation().regularPrice
                              ? `₹${
                                  getPriceForSelectedVariation().regularPrice
                                }`
                              : `₹ ${product.price}`}
                          </Text>
                        )}
                      </>
                    ) : (
                      <Text style={DetailsScreenStyles.pricetextastyle}>
                        ₹ {product.price}
                      </Text>
                    )}
                  </View>
                </View>
                <Spacing space={SH(10)} />
                <View style={DetailsScreenStyles.flexRowAlcen}>
                  {product && product.rating_count ? (
                    <RatingFun
                      type="custom"
                      ratingColor={Colors.amber_color}
                      ratingBackgroundColor={Colors.border_color}
                      ratingCount={5}
                      tintColor={Colors.bgwhite}
                      imageSize={17}
                      readonly={true}
                      startingValue={product?.average_rating}
                      isDisabled={false}
                    />
                  ) : (
                    <RatingFun
                      type="custom"
                      ratingColor={Colors.gray_text_color}
                      ratingBackgroundColor={Colors.border_color}
                      ratingCount={5}
                      tintColor={Colors.bgwhite}
                      imageSize={17}
                      readonly={true}
                      startingValue={5}
                      isDisabled={false}
                    />
                  )}
                  {Reviews && Reviews != '' ? (
                    <Text style={DetailsScreenStyles.reviewText}>
                      {Reviews.length} {t('Review_Label')}
                    </Text>
                  ) : (
                    <Text style={DetailsScreenStyles.reviewText}>
                      {t('No_Review')}
                    </Text>
                  )}
                </View>
                <Spacing space={SH(10)} />

                {availableSizes.length > 0 && (
                  <View style={DetailsScreenStyles.attributeContainer}>
                    <Text style={DetailsScreenStyles.attributeName}>
                      Size : {selectedSize ? selectedSize : ''}
                    </Text>
                    <Spacing space={SH(10)} />
                    <FlatList
                      data={availableSizes}
                      renderItem={({item, index}) => (
                        <SizeFlatList
                          slectdate={selectedSize}
                          onPress={() => selectSizeTwo(item)}
                          item={item}
                        />
                      )}
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{paddingLeft: 5}}
                    />
                  </View>
                )}
                <Spacing space={SH(20)} />

                {availableColors.length > 0 && (
                  <ColorFlatList
                    selectedSize={selectedSize}
                    ProductVariation={ProductVariation}
                    Product={product}
                    selectedColor={selectedColor}
                    setSelectedColor={setSelectedColor}
                  />
                )}
                <Spacing space={SH(20)} />
                {/* <Text style={DetailsScreenStyles.stockTextStyle}>
                  Available Stock :{' '}
                  {product.stock_quantity > 0 ? product?.stock_quantity : ' 0'}
                </Text>
                <Text style={DetailsScreenStyles.stockTextStyle}>
                  Status :{' '}
                  {product.stock_quantity > 0
                    ? product.stock_status
                    : ' Out of Stock'}
                </Text> */}
                {/* <Spacing space={SH(10)} /> */}
                <View style={DetailsScreenStyles.shortDescription}>
                  {product.short_description ? (
                    <RenderHTML
                      contentWidth={500}
                      source={{html: product.short_description}}
                      tagsStyles={tagsStyles}
                    />
                  ) : (
                    <Text style={DetailsScreenStyles.DisText}>
                      {' '}
                      No short Description Available
                    </Text>
                  )}
                </View>
                <Spacing space={SH(10)} />
                <View style={DetailsScreenStyles.shortDescription}>
                  {product.description ? (
                    <RenderHTML
                      contentWidth={500}
                      source={{html: product.description}}
                      tagsStyles={tagsStyles}
                    />
                  ) : (
                    <Text style={DetailsScreenStyles.DisText}>
                      {' '}
                      No Description Available
                    </Text>
                  )}
                </View>
                <Spacing space={SH(30)} />
                <View style={DetailsScreenStyles.RatingReviewContainer}>
                  <Text style={DetailsScreenStyles.RatingReviewText}>
                    {t('Ratings_&_Reviews')}
                  </Text>
                  {
                    UserData && UserData.id ? <TouchableOpacity
                    style={DetailsScreenStyles.AddReviewContainer}
                    onPress={() => setAddReviewModal(true)}>
                    <Text style={DetailsScreenStyles.AddReviewText}>
                      {t('Rate_Product')}
                    </Text>
                  </TouchableOpacity> : <TouchableOpacity
                    style={DetailsScreenStyles.AddReviewContainer}
                    onPress={() => setOpenModel(true)}>
                    <Text style={DetailsScreenStyles.AddReviewText}>
                      {t('Rate_Product')}
                    </Text>
                  </TouchableOpacity>
                  }
                  
                </View>
                <View style={{marginBottom: SH(5)}}>
                  {Reviews && Reviews.length > 0 ? (
                    <>
                      <FlatList
                        data={Reviews.slice(0, 2)} // Show only the first 2 reviews
                        keyExtractor={item => item.id.toString()}
                        renderItem={({item}) => (
                          <ReviewItem
                            review={item}
                            onPress={() => handelUpdate(item)}
                          />
                        )}
                      />

                      {/* View All button to open the modal */}
                      {Reviews.length > 2 && (
                        <TouchableOpacity
                          style={DetailsScreenStyles.viewAllReviewsButton}
                          onPress={() => setShowModal(true)} // Open the modal
                        >
                          <Text style={DetailsScreenStyles.viewAllReviewsText}>
                            {t(`View all ${Reviews.length} review`)}
                          </Text>
                          <VectorIcon
                            icon="AntDesign"
                            name="right"
                            size={SF(16)}
                            color={'#000000'}
                          />
                        </TouchableOpacity>
                      )}
                    </>
                  ) : (
                    <View style={DetailsScreenStyles.NoReviewContainer}>
                      <Text style={DetailsScreenStyles.NoReviewText}>
                        {t('No_Review')}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Modal for showing all reviews */}
                <Modal
                  animationType="slide"
                  transparent={true}
                  visible={showModal}
                  onRequestClose={() => setShowModal(false)}
                  ref={modalRef}>
                  <View style={DetailsScreenStyles.modalContainer}>
                    <TouchableOpacity
                      style={DetailsScreenStyles.closeModalButton}
                      onPress={() => setShowModal(false)}>
                      <VectorIcon
                        icon="AntDesign"
                        name="close"
                        size={SF(24)}
                        color={Colors.black_text_color}
                      />
                    </TouchableOpacity>
                    <ScrollView contentContainerStyle={{padding: SH(20)}}
                    showsVerticalScrollIndicator={false}
                    >
                      <FlatList
                        data={Reviews}
                        keyExtractor={item => item.id.toString()}
                        renderItem={({item}) => (
                          <ReviewItem
                            review={item}
                            onPress={() => handelUpdate(item)} // Pass the review item to the handleUpdate function
                          />
                        )}
                      />
                    </ScrollView>
                  </View>
                </Modal>

                <Spacing space={SH(30)} />
              </View>
            </View>
            <Spacing space={SH(50)} />
          </View>
        </View>
      </ScrollView>
      <ConfirmationAlert
        message={alertMessage}
        modalVisible={alertVisible}
        setModalVisible={setAlertVisible}
        onPressCancel={() => setAlertVisible(!alertVisible)}
        onPress={() => {
          setAlertVisible(!alertVisible), onoknutton();
        }}
        cancelButtonText={t('Continue')}
        buttonText={t('Go to cart')}
        animationIcon={true}
        source={images.loginsuccessful}
      />
      <ConfirmationAlert
        message={alertMessage1}
        modalVisible={alertVisible1}
        setModalVisible={setAlertVisible1}
        onPressCancel={() => setAlertVisible1(!alertVisible1)}
        onPress={() => {
          setAlertVisible1(!alertVisible1);
        }}
        cancelButtonText={t('cancel')}
        buttonText={t('ok')}
        animationIcon={true}
        source={images.loginsuccessful}
      />
      <ConfirmationAlert
        message={alertMessage2}
        modalVisible={alertVisible2}
        setModalVisible={setAlertVisible2}
        onPressCancel={() => setAlertVisible2(!alertVisible2)}
        onPress={() => {
          setAlertVisible2(!alertVisible2);
        }}
        cancelButtonText={t('cancel')}
        buttonText={t('ok')}
        animationIcon={true}
        source={images.CancelAnimation}
      />

      {loading ? <CommonLoader /> : null}

      <Modal
    animationType="slide"
    transparent={true}
    visible={openModel}
    onRequestClose={toggleModal}>
    <View style={DetailsScreenStyles.modalBackground3}>
      <View style={DetailsScreenStyles.modalContainer3}>
      <StatusBar
        barStyle={'light-content' } // Change text color
        backgroundColor={'rgba(0, 0, 0, 0.5)'} // Change background color
      />
        <View style={DetailsScreenStyles.closeButton3}>
          <View>
            <Text style={DetailsScreenStyles.headerText3}>Hi, You're not logged in</Text>
            <Text style={DetailsScreenStyles.modalText3}>To get Started, please login!</Text>
          </View>
          <TouchableOpacity onPress={toggleModal}>
            <VectorIcon
              icon="FontAwesome"
              name="close"
              size={SF(25)}
              color={Colors.theme_background}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={DetailsScreenStyles.loginButtonCont3} onPress={handelLogin}>
          <Text style={DetailsScreenStyles.normalText3}>{t('Login_Text')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={DetailsScreenStyles.loginButtonCont3}
          onPress={() => setOpenModel(!openModel)}>
          <Text style={DetailsScreenStyles.normalText3}>{t('Continue')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
    </>
  );
};

export default ProductDetailesScreen;