import React from 'react';
import BottomTab from './BottomTab';
import { Fonts, SF, Colors } from '../../utils';
import { RouteName } from '../../routes';
import VectorIcon from './VectoreIcons';

function BottomTabMenu(props) {

  const { navigation, selected } = props;
  const tabs = [
    {
      id: '1',
      activeIcon: <VectorIcon
        color={Colors.white_text_color}
        name="home"
        icon="FontAwesome"
        size={SF(22)}
      />,
      inactiveIcon: <VectorIcon
        color={Colors.white_text_color}
        name="home"
        icon="FontAwesome"
        size={SF(22)}
      />
    },
    {
      id: '2',
      activeIcon: <VectorIcon
        color={Colors.white_text_color}
        icon="Octicons"
        size={SF(22)}
        name="list-unordered"
      />,
      inactiveIcon: <VectorIcon
        color={Colors.white_text_color}
        icon="Octicons"
        size={SF(22)}
        name="list-unordered"
      />
    }, 
    {
      id: '3',
      activeIcon: <VectorIcon
        color={Colors.white_text_color}
        icon="FontAwesome"
        size={SF(22)}
        name="user-o"
      />,
      inactiveIcon: <VectorIcon
        color={Colors.white_text_color}
        icon="FontAwesome"
        size={SF(22)}
        name="user-o"
      />
    },


  ];
 const onPressHandle = (id) => {
    // console.log(id)
    id == 1 ?
      navigation.replace(RouteName.HOME_SCREEN)
      : id == 2 ?
        navigation.navigate(RouteName.YOUR_ORDER_SCREEN)
        : navigation.navigate(RouteName.ACCOUNT_TAB_SET)
  }
  return (
    <>
      <BottomTab
        tabs={tabs}
        tabBarContainerBackground={Colors.theme_background}
        tabBarBackground={Colors.white_text_color}
        activeTabBackground={Colors.theme_background}
        labelStyle={{ color: Colors.theme_background, fontSize: SF(10), fontFamily: Fonts.RobotoCondensed_Bold }}
        onTabChange={(e) => onPressHandle(e.id)}
        defaultActiveTabIndex={selected}
      />
    </>
  );
}

export default BottomTabMenu;
