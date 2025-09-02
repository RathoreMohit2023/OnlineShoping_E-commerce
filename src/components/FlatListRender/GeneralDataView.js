import React, { useMemo } from "react";
import { View, Text } from "react-native";
import { DetailsScreenStyle } from '../../styles';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import { VectoreIcons } from "../../components";

const GeneralDataView = (props) => {
    const { item, index, onPress } = props;
    const { t } = useTranslation();
    const { Colors } = useTheme();
    const DetailsScreenStyles = useMemo(() => DetailsScreenStyle(Colors), [Colors]);

    return (
        <View style={DetailsScreenStyles.Flexviewhigh}>
            <View style={DetailsScreenStyles.IconSpaceViewTwo}>
                <Text style={DetailsScreenStyles.TextStyles}>{t(item.title)}</Text>
            </View>
            <View style={DetailsScreenStyles.IconSpaceViewTwo}>
                <Text style={DetailsScreenStyles.TextColorBlack}>{t(item.smalltitle)}</Text>
            </View>
        </View>
    )
}

export default GeneralDataView;