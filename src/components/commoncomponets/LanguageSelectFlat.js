import React, { useMemo } from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import { SF } from "../../utils";
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import VectorIcon from "./VectoreIcons";
import { LanguageStyles } from "../../styles";

const LanguageSelectFlat = (props) => {
    const { Colors } = useTheme(); 
    const LanguageStyless = useMemo(() => LanguageStyles(Colors), [Colors]);
    const { t } = useTranslation();

    const { item, onPress, isActive } = props;

    return (
        <TouchableOpacity
            style={LanguageStyless.LanguageMinView}
            onPress={onPress} 
        >
            <View>
                <Text style={LanguageStyless.TextStyle}>
                    {item && item.label ? t(item.label) : ''}
                </Text>
            </View>
            <View>
                <VectorIcon
                    icon="Fontisto"
                    name={isActive ? 'radio-btn-active' : 'radio-btn-passive'}
                    color={Colors.theme_background}
                    size={SF(25)}
                />
            </View>
        </TouchableOpacity>
    );
};

export default LanguageSelectFlat;