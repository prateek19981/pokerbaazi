import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors, isDark) => ({
  UpiNameContainer: {
    paddingHorizontal: 20,
    backgroundColor: colors.inverseWhiteBlackColor,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB
  } as ViewStyle,

  UpiNameContainerSelected: {
    borderColor: colors.palette.blue100,
    borderWidth: 1.5,
    backgroundColor: colors.palette.blue100 + '10',
    paddingHorizontal: 20,
    borderRadius: 8
  } as ViewStyle,

  BottomSheetContianer: { zIndex: 0 },
  StripContainer: {
    backgroundColor: isDark ? colors.palette.black : colors.palette.whiteF8F,
    paddingHorizontal: 17,
    borderRadius: 4,
    paddingVertical: 4
  },
  KeyAvoidingContainer: {
    flex: 1
  },
  ErrorText: {
    marginLeft: Device.isAndroid ? 20 : 28,
    marginTop: Device.isAndroid ? -10 : -5,
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.redFF
  },
  ExpiryContainer: {
    width: 132
  },
  CvvBetterContainer: {
    width: 130,
    marginBottom: 4
  },
  BetterInputStyle: {
    marginTop: 5,
    color: isDark ? colors.palette.white : colors.palette.black1D1
  },

  BetterPlaceholderStyle: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    fontSize: 14,
    paddingHorizontal: 6,
    marginTop: Device.isAndroid ? 10 : 14,
    marginHorizontal: 10,
    color: isDark ? colors.palette.grey7b : colors.palette.black1D1
  },
  BetterContainer: {
    marginTop: 0,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.grey7b : colors.palette.black494,
    borderRadius: 8,
    paddingLeft: 16
  },
  FlexGap: {
    flex: 1
  },
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.headerColor,
    padding: 10
  } as ViewStyle,
  HeaderText: {
    fontSize: 14,
    color: colors.text,
    marginHorizontal: 6
  } as TextStyle,
  HeaderPaymentText: {
    fontSize: 18,
    color: colors.text,
    fontFamily: fonts.medium,
    marginHorizontal: 6
  } as TextStyle,
  SubTitle: {
    fontSize: 10,
    color: colors.text,
    marginHorizontal: 6
  } as TextStyle,
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  InfoIconContainer: {
    height: 14,
    width: 14
  },
  AddAmountContainer: {
    height: 50,
    backgroundColor: colors.headerColor,
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  AddAmountText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor
  } as TextStyle,

  MasterCardImage: {
    height: 43,
    width: 50,
    top: -5
  } as ImageStyle,

  CardImageContainer: {
    alignItems: 'center',
    marginTop: 5
  } as ViewStyle,

  AddAmountValue: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor
  } as TextStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow
  } as ViewStyle,

  ContentContainer: {
    flex: 1
  } as ViewStyle,

  CVVContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14
  } as ViewStyle,

  Form: {
    borderRadius: 6,
    margin: 16,
    paddingTop: 21,
    paddingHorizontal: 10
  } as ViewStyle,

  UpiList: {
    marginTop: 24,
    paddingHorizontal: 16,
    borderRadius: 8,
    overflow: 'hidden'
  } as ViewStyle,

  ExpiryInputContainer: {
    minWidth: Device.horizontalScale(117)
  } as ViewStyle,

  CVVInputContainer: {
    minWidth: Device.horizontalScale(117)
  } as ViewStyle,

  PlaceholderStyle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 24
  } as TextStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    lineHeight: 20
  } as TextStyle,

  Button: {
    marginHorizontal: 10,
    marginTop: 9,
    marginBottom: 22,
    backgroundColor: colors.palette.green04,
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  KeyboardView: {
    flex: 1
  } as ViewStyle,

  CVVSecureTextContainer: {
    marginTop: 22,
    marginHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  CVVSecureText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: isDark ? colors.palette.grey7C : colors.palette.black494 + '66',
    marginLeft: 9,
    textAlign: 'center'
  } as TextStyle,

  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
    padding: 0,
    marginTop: 14,
    marginBottom: 18
  } as ViewStyle,

  CheckBoxText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    textAlign: 'left',
    color: isDark ? colors.palette.grey7C : colors.palette.grey909
  } as ViewStyle,

  RecommendedContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB
  } as ViewStyle,

  RecommendedImageContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  QuickPayButton: {
    height: 30,
    marginLeft: 14,
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(60),
    borderRadius: 4
  } as ViewStyle,

  QuickPayButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    lineHeight: 20
  } as TextStyle,

  UpiAppName: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  PaytmLogoContainer: {
    marginRight: 10
  } as ViewStyle,

  PaytmLogo: {
    height: 36,
    width: 36
  } as ImageStyle,

  MoreOptionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 60
  } as ViewStyle,

  NoteContainer: {
    flexDirection: 'row',
    marginBottom: 9
  } as ViewStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.red49,
    paddingRight: 16
  } as TextStyle,

  disabledMethodStyle: {
    opacity: 0.4
  } as ViewStyle,

  BottomSpaceSheetClosed: {
    height: 0
  } as ViewStyle,
  BottomSpaceSheetOpenAllBreakupClosed: {
    height: 148
  } as ViewStyle,
  BottomSpaceSheetOpenOnlyProcessingBreakupClosed: {
    height: 246
  } as ViewStyle,
  BottomSpaceSheetAllOpen: {
    height: 324
  } as ViewStyle,

  BottomSpaceSheetOpenAllBreakupClosedWithGst: {
    height: 180
  } as ViewStyle,
  BottomSpaceSheetOpenOnlyProcessingBreakupClosedWithGst: {
    height: 360
  } as ViewStyle,
  BottomSpaceSheetAllOpenWithGst: {
    height: 440
  } as ViewStyle
}))
