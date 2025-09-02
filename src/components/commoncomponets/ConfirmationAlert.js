import React, { useMemo } from "react";
import { Modal, Text, View } from "react-native";
import { Style, SweetaelertModalStyle } from '../../styles';
import { Colors, SF } from "../../utils";
import { useTranslation } from "react-i18next";
import VectorIcon from "./VectoreIcons";
import LottieView from "lottie-react-native";
import Buttons from "./Button";

function SweetaelertModal({
    message = '',
    modalVisible = false,
    setModalVisible = () => {},
    onPress = () => {},
    onPressCancel = () => {},
    buttonText = 'Ok',
    cancelButtonText = '',
    iconVisible = false,
    animationIcon = false,
    source = null,
    buttonminview = {},
    Lottiewidthstyle = {}
}) {
    const { t } = useTranslation();
    const SweetaelertModalStyles = useMemo(() => SweetaelertModalStyle(Colors), [Colors]);

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
                setModalVisible(!modalVisible);
            }}
        >
            <View style={Style.setbgcolorgrsay}>
                <View style={Style.CenteredView}>
                    <View style={Style.ModalView}>
                        {iconVisible && (
                            <View style={Style.setroundcenter}>
                                <View style={SweetaelertModalStyles.checkiconright}>
                                    <VectorIcon icon="AntDesign" color={Colors.theme_background} name="check" size={SF(45)} />
                                </View>
                            </View>
                        )}
                        {animationIcon && source && (
                            <View>
                                <LottieView
                                    source={source}
                                    Lottiewidthstyle={Lottiewidthstyle}
                                />
                            </View>
                        )}
                        <View style={Style.registertextset}>
                            <Text style={Style.settext}>{message}</Text>
                        </View>
                        <View style={[Style.buttonminview, { ...buttonminview }]} >
                            <View style={Style.setokbutton}>
                                <Buttons
                                    title={buttonText}
                                    onPress={onPress}
                                />
                            </View>
                            {cancelButtonText ? (
                                <View style={Style.setokbutton}>
                                    <Buttons
                                        title={cancelButtonText}
                                        onPress={onPressCancel}
                                    />
                                </View>
                            ) : null}
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

export default SweetaelertModal;