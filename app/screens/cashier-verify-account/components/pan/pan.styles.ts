import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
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
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  PanForm: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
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
    color: colors.palette.grey61,
    marginLeft: 11,
  } as TextStyle,

  InputContainer: {
    marginTop: 8,
  } as ViewStyle,

  VerifyButtonContainer: {
    height: 50,
    marginHorizontal: 15,
    marginTop: 14,
    backgroundColor: colors.palette.green22,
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
    borderColor: colors.palette.goldFB,
    borderWidth: 1,
    shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
  } as ViewStyle,

  NextButtonContainer: {
    height: 50,
    marginHorizontal: 30,
    marginTop: 37,
    backgroundColor: colors.palette.blue04,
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
    borderColor: colors.palette.green22,
    borderWidth: 1,
    shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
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
    color: colors.palette.grey61,
  } as TextStyle,
  PanTextTwo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,
})
