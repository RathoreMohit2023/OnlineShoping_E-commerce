import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VectorIcon from './VectoreIcons';
import { SF, SH, SW, Fonts, Colors } from '../../utils';
import { useTranslation } from "react-i18next";
import RowComponent from './RowComponent';

function AppHeader({
    headerStyle = {},
    LeftIconStyle = {},
    rightView = {},
    LeftIconLeftStyle = {},
    headerTitle = '',
    onPress = () => {},
    titleStyle = {},
    Iconname = true // Default to true to show the icon unless specified otherwise
}) {
    const { t } = useTranslation();

    const styles = useMemo(
        () =>
            StyleSheet.create({
                container: {
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'relative',
                    ...headerStyle
                },
                leftView: {
                    width: '15%',
                    justifyContent: 'center',
                    alignItems: 'flex-start'
                },
                LeftImageViewStyle: {
                    height: SH(18),
                    width: SW(18),
                    resizeMode: 'contain'
                },
                headerTitle: {
                    fontSize: SF(20),
                    fontFamily: Fonts.Metropolis_SemiBold,
                    color: Colors.theme_background,
                    fontWeight: '700',
                    ...titleStyle
                },
                rightView: {
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    backgroundColor: Colors.white_text_color,
                    width: '100%',
                    height: SH(50),
                },
                rightImageStyle: {
                    resizeMode: 'contain',
                },
                LeftIconStyle: {
                    fontSize: SF(25),
                    color: Colors.theme_background,
                    paddingLeft: SH(15),
                    paddingRight: SH(30),
                    ...LeftIconStyle
                },
                LeftIconLeftStyle: {
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    ...LeftIconLeftStyle
                }
            }),
        [headerStyle, Colors, LeftIconStyle, LeftIconLeftStyle, titleStyle], // Added missing dependencies
    );
    
    return (
        <RowComponent rowStyle={styles.container}>
            <View style={[styles.rightView, { ...rightView }]}>
                <TouchableOpacity onPress={onPress} style={styles.LeftIconLeftStyle}>
                    {Iconname && <VectorIcon icon="AntDesign" name={'arrowleft'} style={styles.LeftIconStyle} />}
                    {headerTitle ? <Text style={styles.headerTitle}>{t(headerTitle)}</Text> : null}
                </TouchableOpacity>
            </View>
        </RowComponent>
    );
}

export default AppHeader;