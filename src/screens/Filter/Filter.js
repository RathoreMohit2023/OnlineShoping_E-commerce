import React, { useState, useMemo } from "react";
import { Text, View, FlatList } from "react-native";
import { useTranslation } from 'react-i18next';
import { FilterStyle } from '../../styles';
import { SH, SF, filterSortData } from '../../utils';
import { Container, FilterCategoryFlatFun, Spacing, FilterSortFlatFun, SliderFilter, VectoreIcons, Button } from "../../components";
import { useTheme } from '@react-navigation/native';
import { RouteName } from "../../routes";
import { ScrollView } from 'react-native-virtualized-view';

const Filter = (props) => {
   const { navigation } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const FilterStyles = useMemo(() => FilterStyle(Colors), [Colors]);

   const [selectCategory, setSelectCategoty] = useState(0);
   const [selectSort, setSelecSort] = useState(2);

   const ArrayList = {
      sliderValue: 60,
      sliderMaxValue: 200,
   }
   const [value, setValue] = useState(ArrayList);

   const filterCatagoryData = [
      {
          id: 1,
          title: "Filter_Category_Label_1"
      },
      {
          id: 2,
          title: "Filter_Category_Label_2"
      },
      {
          id: 3,
          title: "Filter_Category_Label_3"
      },
      {
          id: 4,
          title: "Filter_Category_Label_4"
      },
      {
          id: 5,
          title: "Filter_Category_Label_5"
      },
  ]

   return (
      <Container>
         <ScrollView>
            <View style={FilterStyles.paHd20}>
               <Text style={FilterStyles.FilterTitleStyle}>{t("Select_Category_Label")}</Text>
               <Spacing />
               <FlatList
                  data={filterCatagoryData}
                  renderItem={({ item, index }) => (<FilterCategoryFlatFun item={item} index={index}
                     selectCategory={selectCategory} setSelectCategoty={setSelectCategoty}
                  />)}
                  numColumns={3}
               />
               <Spacing space={SH(20)} />
               <Text style={FilterStyles.FilterTitleStyle}>{t("Sort_Watches_By_Label")}</Text>
               <Spacing />
               <FlatList
                  data={filterSortData}
                  renderItem={({ item, index }) => (<FilterSortFlatFun item={item} index={index}
                     selectSort={selectSort} setSelecSort={setSelecSort}
                  />)}
                  numColumns={3}
               />
               <View style={FilterStyles.MainboxSlider}>
                  <Spacing space={SH(20)} />
                  <Text style={FilterStyles.MinivalueStyle}>{t("Minvalue_Label")}</Text>
                  <Spacing />
                  <View style={[FilterStyles.MinValueBox, FilterStyles.FlexRow]}>
                     <VectoreIcons icon="FontAwesome" name='dollar' size={SF(16)} color={Colors.black_text_color} /><Text style={FilterStyles.ValueStyle}>{value.sliderValue}</Text>
                  </View>
                  <SliderFilter
                     style={FilterStyles.MinLengthSlider}
                     minimumValue={60}
                     maximumValue={2000}
                     minimumTrackTintColor={Colors.theme_background}
                     maximumTrackTintColor="#000000"
                     thumbTintColor={Colors.theme_background}
                     step={1}
                     value={value.sliderValue}
                     onValueChange={
                        (minValue) => setValue({ ...value, sliderValue: minValue })
                     }
                  />
               </View>
               <Spacing space={SH(20)} />
               <View style={FilterStyles.MainboxSlider}>
                  <Text style={FilterStyles.MinivalueStyle}>{t("MaxValue_Label")}</Text>
                  <Spacing />
                  <View style={[FilterStyles.MinValueBox, FilterStyles.FlexRow]}>
                     <VectoreIcons icon="FontAwesome" name='dollar' size={SF(16)} color={Colors.black_text_color} />
                     <Text style={FilterStyles.ValueStyle}>{value.sliderMaxValue}</Text>
                  </View>
                  <SliderFilter
                     style={FilterStyles.MinLengthSlider}
                     minimumValue={0}
                     maximumValue={5000}
                     minimumTrackTintColor={Colors.theme_background}
                     maximumTrackTintColor="#000000"
                     thumbTintColor={Colors.theme_background}
                     step={1}
                     value={value.sliderMaxValue}
                     onValueChange={
                        (maxValue) => setValue({ ...value, sliderMaxValue: maxValue })
                     }
                  />
               </View>
            </View>
         </ScrollView>
         <View style={[FilterStyles.FlextRowJusSpBtn, FilterStyles.BtnWarp]}>
            <View style={FilterStyles.width50}>
               <Button title={t("ClearAll_Label")} buttonStyle={FilterStyles.ClearBtnStyle} buttonTextStyle={FilterStyles.ClearBtnText} />
            </View>
            <View style={FilterStyles.width50}>
               <Button title={t("Apply_Label")} buttonStyle={FilterStyles.BtnStyle} onPress={() => navigation.navigate(RouteName.PRODUCT_LIST_ITEM)} />
            </View>
         </View>
      </Container>
   )
}


export default Filter