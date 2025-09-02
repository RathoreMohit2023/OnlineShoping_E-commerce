import React, { useState, useMemo } from "react";
import { View, FlatList, KeyboardAvoidingView, TouchableOpacity, } from "react-native";
import { SearchPopularPeoductStyle } from '../../../styles';
import { RouteName } from '../../../routes';
import { VectoreIcons, Input, SearchPopularFlattFun, Container, } from '../../../components';
import { SF } from "../../../utils";
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import images from '../../../index';
import { ScrollView } from 'react-native-virtualized-view';

const SearchPopularPeoduct = (props) => {
  const { navigation } = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const SearchPopularPeoductStyles = useMemo(() => SearchPopularPeoductStyle(Colors), [Colors]);
  const [search, setSearch] = useState();


  const SearchingShowListData = [

    {
        "id": 1,
        "image": images.SearchImg1,
        "product": "Search_Procuct_Label_1",
        "text": "Search_List_Name_Label_1",
    },
    {
        "id": 2,
        "image": images.SearchImg2,
        "product": "Search_Procuct_Label_2",
        "text": "Search_List_Name_Label_2",
    },
    {
        "id": 3,
        "image": images.SearchImg3,
        "product": "Search_Procuct_Label_3",
        "text": "Search_List_Name_Label_5",
    },
    {
        "id": 4,
        "image": images.SearchImg4,
        "product": "Search_Procuct_Label_4",
        "text": "Search_List_Name_Label_4",
    },
]

  return (
    <Container>
      <View style={SearchPopularPeoductStyles.minstyleviewphotograpgy}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={SearchPopularPeoductStyles.contentContainerStyle}>
          <KeyboardAvoidingView enabled>
            <View style={SearchPopularPeoductStyles.minflexview}>
              <View style={SearchPopularPeoductStyles.minviewsigninscreen}>
                <View style={SearchPopularPeoductStyles.setbgcolorred}></View>
                <View style={SearchPopularPeoductStyles.flexinputstyle}>
                  <View style={SearchPopularPeoductStyles.flextextinput}>
                    <Input
                      placeholder={t("Search_Label")}
                      value={search}
                      onChangeText={(searchInput) => setSearch(searchInput)}
                      leftIcon={<VectoreIcons icon="AntDesign" name={"search1"} size={SF(20)} />}
                    />
                  </View>
                  <TouchableOpacity onPress={()=> navigation.navigate(RouteName.FILTER_SCREEN)} style={SearchPopularPeoductStyles.seticonborder}>
                    <VectoreIcons icon="Entypo" name='flow-parallel' size={SF(20)} color={Colors.filterIcon} />
                  </TouchableOpacity>
                </View>
                <View style={SearchPopularPeoductStyles.setbgcolorviewmin}>
                  <View style={SearchPopularPeoductStyles.setspacecomeview}>
                    <FlatList
                      data={SearchingShowListData}
                      renderItem={({ item }) => (<SearchPopularFlattFun item={item} onPress={() => navigation.navigate((RouteName.PRODUCT_DETAILS_SCREEN), { img: item.image, title: item.product })} />)}
                      keyExtractor={item => item.id}
                      showsHorizontalScrollIndicator={false}
                    />
                  </View>
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </ScrollView>
      </View>
    </Container>
  );
};

export default SearchPopularPeoduct;
