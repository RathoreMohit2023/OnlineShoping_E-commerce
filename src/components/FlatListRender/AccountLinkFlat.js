import React, { useMemo } from 'react';
import { Text, View, TouchableOpacity, } from "react-native";
import { AccountTabStyle } from '../../styles';
import { Colors, SF, } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import VectorIcon from '../commoncomponets/VectoreIcons';

const AccountLinkFlat = (props) => {
    const { item, onPress } = props;
    const { t } = useTranslation();
    const { Colors } = useTheme();
    const AccountTabStyles = useMemo(() => AccountTabStyle(Colors), [Colors]);
    return (
        <TouchableOpacity onPress={() => onPress()}>
            <View style={AccountTabStyles.setbgcolordata}>
                <Text style={AccountTabStyles.usertextstyle}>{t(item.title)}</Text>
                <VectorIcon icon="Entypo" name="chevron-right" size={SF(20)} color={Colors.theme_background} />
            </View>
        </TouchableOpacity>
    )
}

export default AccountLinkFlat