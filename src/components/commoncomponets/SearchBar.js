import { View,  TextInput, StyleSheet, TouchableOpacity, Keyboard } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/FontAwesome';

const SearchBar = ({onSearch}) => {
    const [searchValue, SetSearchValue] = useState('');

    const handelSearch = (searchValue) => {
      onSearch(searchValue)
      SetSearchValue(searchValue)
    }
    const handleClear = () => {
        SetSearchValue('');
        onSearch('');
        Keyboard.dismiss();
        
      };

  return (
    <View style={styles.container}>
        <Icon name="search" size={20} style={styles.icon} color={"#000000"}/>
      <TextInput
        style={styles.input}
        placeholder='Search...'
        onChangeText={handelSearch}
        placeholderTextColor={"#000000"}
      />
      {searchValue.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            <Icon name="times-circle" size={20} style={styles.icon} color={"#000000"}/>
          </TouchableOpacity>
        )}
    </View>
  )
}
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 0.8,
        borderRadius: 5,
        borderColor: 'gray',
        paddingHorizontal: 10,
        // margin : 10,
        backgroundColor : '#ffffff'
    },
    input: {
        flex: 1,
        height: 40,
        color : '#000000'
    },
    icon: {
        marginRight: 10,
      },
      clearButton: {
        padding: 5,
      },
  });
export default SearchBar