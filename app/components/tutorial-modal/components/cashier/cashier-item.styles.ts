import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Base: {
    height: '100%',
    width: '100%',
    //justifyContent: 'center',
    backgroundColor: colors.palette.transparent,
    // backgroundColor: colors.palette.red,
  } as ViewStyle,

  TopArrowView: {
    paddingVertical: 5,
    paddingTop: 120,
    paddingLeft: '50%',
    width: '100%',
  } as ViewStyle,

  TopArrowTextView: {
    paddingVertical: 10,
    paddingTop: 40,
  } as ViewStyle,

  ArrowText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  WithdrawArrowView: {
    paddingLeft: 50
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67,
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67,
  } as TextStyle,

  TableTopButtons: {
    paddingHorizontal: 24,
    paddingTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  Button: {
    flex: 2,
    height: 40,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  LeftButton: {
    backgroundColor: colors.palette.green22,
    marginRight: 10,
  },

  RightButton: {
    backgroundColor: colors.palette.blue04,
    marginLeft: 10,
  },

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  },
  BottomArrowView: {
    paddingLeft: 20,
    paddingVertical: 15,
    paddingTop: 30,
  } as ViewStyle,

  BottonArrowTextView: {
    paddingVertical: 10,
  } as ViewStyle,
})
