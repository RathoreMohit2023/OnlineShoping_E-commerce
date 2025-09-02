import { StyleSheet } from 'react-native';
import { Colors, SF, SH } from '../../utils'; 

const ReviewItemStyle = (Colors) => StyleSheet.create({
  reviewContainer: {
    flexDirection: 'row',
    padding: SH(10),
    marginVertical: SH(5),
    borderRadius: SH(10),
    // backgroundColor: '#000000', 
    // borderWidth : 0.5
    marginTop : 20
  },
  bgcolorset: {
    backgroundColor: Colors.white_text_color, 
    // borderWidth : 0.2,
    elevation : 1
  },
  leftContainer: {
    width: SH(60), 
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewImage: {
    width: SH(50),
    height: SH(50),
    borderRadius: SH(25), 
  },
  rightContainer: {
    flex: 1, 
    marginLeft: SH(10),
  },
  productName: {
    fontSize: SF(12),
    fontWeight: 'bold',
    color: Colors.black_text_color, 
    width : '80%'
  },
  reviewerName: {
    fontSize: SF(14),
    color: Colors.black_text_color, 
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewText: {
    fontSize: SF(14),
    color: Colors.black_text_color, 
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.theme_background,
    justifyContent: 'flex-end',
  },
  modalContainer2: {
    flex: 1,
    backgroundColor: Colors.theme_background,
    justifyContent: 'flex-end',
  },
  closeModalButton: {
    position: 'absolute',
    top: SH(10),
    right: SH(20),
    zIndex: 2, // Ensure it's above other content
    backgroundColor : Colors.bgwhite,
    borderRadius : 20
  },
  modalContent: {
    backgroundColor: '#ffffff',
    padding: SH(20),
    borderTopLeftRadius: SH(20),
    borderTopRightRadius: SH(20),
  },
  modalTitle: {
    fontSize: SF(20),
    fontWeight: 'bold',
    marginBottom: SH(10),
  },
  reviewInput: {
    borderWidth: 1,
    borderColor: '#000000',
    padding: SH(10),
    borderRadius: SH(8),
    marginBottom: SH(15),
    textAlignVertical: 'top', // Ensure multiline input aligns to the top
  },

});

export default ReviewItemStyle;