import React, { useMemo } from 'react';
import { Modal, View, Pressable } from 'react-native';
import PropTypes from 'prop-types';
import { ModalStyle } from '../../styles';
import { useTheme } from '@react-navigation/native';

function ModalComponent({
  children,
  modalVisible,
  setModalVisible,
  close,
  ModalViewStyle,
  modalbuttonClose,
}) {
  const { Colors } = useTheme();
  const ModalStyles = useMemo(() => ModalStyle(Colors), [Colors]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}
    >
      <View style={ModalStyles.ModalCenteredView}>
        <View style={[ModalStyles.ModalView, ModalViewStyle]}>
          {/* Close button */}
          {close && (
            <Pressable
              style={[ModalStyles.ModalButtonClose, modalbuttonClose]}
              onPress={() => close()}
            >
              {/* You should add an icon or text here for the close button */}
            </Pressable>
          )}

          {/* Modal content */}
          {children}
        </View>
      </View>
    </Modal>
  );
}

ModalComponent.defaultProps = {
  setModalVisible: () => {},
  modalVisible: false,
  close: null,
  ModalViewStyle: {},
  modalbuttonClose: {},
};

ModalComponent.propTypes = {
  setModalVisible: PropTypes.func,
  modalVisible: PropTypes.bool,
  close: PropTypes.func,
  ModalViewStyle: PropTypes.object,
  modalbuttonClose: PropTypes.object,
  children: PropTypes.node,
};

export default ModalComponent;
