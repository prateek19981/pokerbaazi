import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AddedCardCVVContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  DeleteButton: {
    backgroundColor: colors.palette.redC5,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  DeleteIcon: {
    height: 32,
    width: 32
  } as ImageStyle,

  CVVTextContainer: {
    height: 35,
    width: Device.horizontalScale(65),
    borderWidth: 1,
    borderColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0
  } as ViewStyle,

  PayButton: {
    height: 35,
    marginLeft: 14,
    backgroundColor: colors.palette.green22,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(194),
    borderRadius: 2
  } as ViewStyle,

  PayButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  AddedCardContainerSelected: {
    borderWidth: 1.5,
    borderRadius: 8,
    borderColor: colors.palette.blue100,
    backgroundColor: colors.palette.blue100 + '10',
    paddingVertical: 16,
    paddingHorizontal: 16,
  } as ViewStyle,

  AddedCardContainerNotSelected: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  } as ViewStyle,

  AddedCardInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  CardNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,
  Flex: {
    flex: 1,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center'
  },

  CardImageContainer: {
    minWidth: 40,
    alignItems: 'center',
    marginRight: 14
  } as ViewStyle,

  RecommendedIconContainer: {
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    padding: 10,
    borderWidth: 1,
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  } as ViewStyle,

  MasterCardImage: {
    height: 36,
    width: 36,
    resizeMode: 'contain'
  } as ImageStyle,

  CardNumberText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey8C,
  } as TextStyle,

  VerticalLine: {
    height: 14,
    width: 1,
    backgroundColor: colors.palette.green4E,
    marginHorizontal: 6,
  } as ViewStyle,

  SecuredStyle: {
    color: colors.palette.green4E,
    fontFamily: fonts.medium,
    fontSize: 16,
  } as TextStyle,

  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
    marginVertical: 5,
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    marginRight: 3
  } as ViewStyle,

  RadioButton: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: colors.palette.greyBB,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CVVText: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.black153,
    height: 35,
    width: Device.horizontalScale(65)
  } as TextStyle,

  CvvBetterContainer: {
    width: 160,
    marginTop: 16
  },

  NotFocusedBorderColor: {
    borderColor: colors.palette.grey54F
  },

  BetterInputStyle: {
    marginTop: 5,
    color: isDark ? colors.palette.white : colors.palette.black1D1
  },

  BetterPlaceholderStyle: {
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.bluef2f0,
    fontSize: 14,
    paddingHorizontal: 6,
    marginTop: Device.isAndroid ? 10 : 14,
    marginHorizontal: 10,
    color: colors.palette.grey54F
  },

  BetterPlaceholderStyleSelected: {
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.bluef2f,
    fontSize: 14,
    paddingHorizontal: 6,
    marginTop: Device.isAndroid ? 10 : 14,
    marginHorizontal: 10,
    color: colors.palette.blue208
  },
  BetterContainer: {
    margin: 0,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.palette.blue208,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 8,
    paddingLeft: 16,
  },
  ErrorText: {
    marginLeft: Device.isAndroid ? 20 : 28,
    marginTop: Device.isAndroid ? -10 : -5,
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.redFF,
  } as TextStyle,

  disabledMethodStyle: {
    opacity: 0.4
  } as ViewStyle,

  LowSuccessRateImage: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 16,
    height: 16
  } as ImageStyle,

  LowSuccessStyle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.redC5,
    lineHeight: 14,
    marginTop: 2,
    marginLeft: 4
  } as TextStyle
})
