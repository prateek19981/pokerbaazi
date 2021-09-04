import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center'
  },

  LoaderContainer: {
    flex: 1,
    height: Device.screenHeight - (Device.screenHeight / 1.5)
  } as ViewStyle,

  TransactionContainer: {
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 15,
    paddingVertical: 6
  },
  CardsContainer: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  Row: {
    flexDirection: 'row',
  },
  ButtonContainer: {
    margin: 8,
    zIndex: 3,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 12,
    marginVertical: 10,
  },

  leftText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
  },

  rightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  },

  textContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 12,
  },

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 8,
    width: '100%',
    flexDirection: 'row',
  },

  CouponCutIcon: {
    bottom: 11,
    left: 6
  },

  CouponView: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row'
  },

  CouponText: {
    fontSize: 10,
    textAlign: 'center',
    color: colors.palette.grey9A
  },

  CouponTextView: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderRadius: 2,
    height: 24,
    width: 81,
    justifyContent: 'center',
  },

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.palette.blue04,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.light,
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    paddingVertical: 5,
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.palette.blue04,
  } as TextStyle,

  IconContainer: {
    width: 30,
  } as ViewStyle,

  FilterOverlayIconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3,
  },

  CashBalanceValue: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  MV50: {
    marginVertical: 50
  },

  MV10: {
    marginVertical: 15
  }
})
