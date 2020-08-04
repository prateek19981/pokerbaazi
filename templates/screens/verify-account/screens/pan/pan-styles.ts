import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../../app/theme'

export default StyleSheet.create({
  LoginInput: {
    marginHorizontal: 15,
  },
  LoginInputText: {
    marginHorizontal: 15,
    marginTop: 2,
  },
  ScrollableContainer: {
    flexGrow: 1,
  },
  Root: {
    backgroundColor: colors.palette.grey_F2,
  } as ViewStyle,

  PanForm: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  PanTextContainer: {
    flexDirection: 'row',
    marginTop: 17,
    marginLeft: 16,
    alignItems: 'center',
  } as ViewStyle,

  PanDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey_6FC,
    marginLeft: 11,
  } as TextStyle,

  InputContainer: {
    marginTop: 8,
  } as ViewStyle,

  VerifyButtonContainer: {
    height: 50,
    marginHorizontal: 15,
    marginTop: 14,
    backgroundColor: colors.palette.green_22,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 27,
  } as ViewStyle,

  VerifyText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  UnderProcessPanCardView: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    height: 66,
    borderColor: colors.palette.gold_FB,
    borderWidth: 1,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  NextButtonContainer: {
    height: 50,
    marginHorizontal: 30,
    marginTop: 37,
    backgroundColor: colors.palette.blue_04,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  VerifiedPanCardView: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    height: 66,
    borderColor: colors.palette.green_22,
    borderWidth: 1,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  UnderProcessVerifiedContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 16,
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  PanIconTextView: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  PanTextView: {
    lineHeight: 24,
    marginLeft: 11,
  } as ViewStyle,

  PanTextOne: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey_6FC,
  } as TextStyle,
  PanTextTwo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey_B3,
  } as TextStyle,
})
