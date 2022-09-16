import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ButtonsBetweenMargin: {
    marginLeft: 20
  } as ViewStyle,

  ButtonContainer: {
    height: 44,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    marginBottom: 33
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle,

  SeparatorView: {
    backgroundColor: colors.palette.greyDB,
    height: 1,
    borderRadius: 2,
    marginVertical: 4,
  } as ViewStyle,

  NetPayAmount: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    lineHeight: 17,
    color: isDark ? colors.palette.white : colors.palette.black80
  } as TextStyle,

  ModalIconContainer: {
    zIndex: 1,
    position: 'absolute',
    right: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ModalIcon: {
    height: 76,
    width: 76,
  },

  WithdrawTitleContainer: {
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16,
    paddingHorizontal: 20,
    marginTop: 38,
    minHeight: 480 - 38,
    paddingTop: 54
  } as ViewStyle,

  WithdrawTitle: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,

  WithdrawSubText: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    color: isDark ? colors.palette.white : colors.palette.black,
    marginTop: 45
  } as TextStyle,

  WithdrawAmount: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: isDark ? colors.palette.white : colors.palette.black,
    marginTop: 10
  } as TextStyle,

  RupeeText: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: isDark ? colors.palette.white : colors.palette.black,
  } as TextStyle,

  WithdrawBreakupContainer: {
    marginTop: 15
  } as ViewStyle,

  BreakupRowContainer: {
    marginTop: 21,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  BreakupTitle: {
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.black,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  BreakupValue: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,

  BreakupNoteContainer: {
    // backgroundColor: isDark ? colors.palette.grey57 : colors.palette.black,
    width: '80%',
    borderRadius: 3,
    paddingVertical: 2,
    flexDirection: 'row',
    alignItems: 'center'
  } as TextStyle,

  BreakupNote: {
    fontFamily: fonts.regular,
    fontStyle: 'italic',
    fontSize: 11,
    color: isDark ? colors.palette.red : colors.palette.red,
  } as TextStyle,

  NetAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 21,
    marginTop: 10
  } as ViewStyle,

  CancelIcon: {
    width: 14,
    height: 14,
    tintColor: colors.palette.greyC9
  },

  CloseIconContainer: {
    position: 'absolute',
    bottom: 10,
    right: 32,
    zIndex: 9,
  },
})
