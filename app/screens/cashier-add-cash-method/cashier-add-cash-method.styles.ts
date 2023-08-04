import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  StripContainer: {
    backgroundColor: isDark ? colors.palette.black : colors.palette.whiteF8F,
    paddingHorizontal: 16,
    // marginHorizontal: -10,
    borderRadius: 4,
    paddingVertical: 4
  },
  FlexGap: {
    flex: 1,
  },
  InfoIconContainer: {
    height: 14,
    width: 14,
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  PositionCenter: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  ContainerMain: {
    flex: 1,
    // backgroundColor: colors.screenBackgroundColorLow,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67,
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67,
  } as TextStyle,

  SdkInitiateFailedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  SdkInitiateFailedText: {
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0,
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
  } as TextStyle,

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5,
  } as ViewStyle,

  AddAmountContainer: {
    height: 50,
    backgroundColor: colors.headerColor,
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  MoreOptionContainer: {
    backgroundColor: colors.palette.white,
    paddingRight: 15,
    paddingLeft: 16,
    marginBottom: 15,
  } as ViewStyle,

  MoreOptionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
    height: 50,
  } as ViewStyle,

  PayMethod: {
    // marginTop: 12,
    marginHorizontal: 15,
    marginBottom: 35,
  } as ViewStyle,

  MethodRowWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  } as ViewStyle,

  MethodImageWrapper: {
    // flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  CardLogo: {
    height: 20,
    width: 60,
  } as ImageStyle,

  OptionWrapper: {
    minWidth: 52,
  } as ViewStyle,

  UpiLogo: {
    height: 10,
    width: 38,
  } as ViewStyle,

  MoreOptionText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.grey67,
  } as ViewStyle,

  AddAmountText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor,
  } as TextStyle,

  AddAmountValue: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor,
  } as TextStyle,

  SectionTitleText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 15,
    marginVertical: 0,
  } as TextStyle,

  SaveCardSectionContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 8,
    overflow: 'hidden'
  } as ViewStyle,

  LeftMargin: {
    marginLeft: 14,
  } as ViewStyle,

  ContentContainer: {
    // flexGrow: 1,
  },

  Form: {
    flex: 1,
    marginTop: '1%',
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
  },

  PaytmLogo: {
    height: 15,
    width: 40,
  } as ImageStyle,

  RecommendedImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '2%',
  } as ViewStyle,

  QuickPayButton: {
    height: 30,
    marginLeft: 14,
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(60),
    borderRadius: 4,
  } as ViewStyle,

  QuickPayButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
    // marginBottom: 18,
  } as ViewStyle,
  InnerContainer: {
    paddingHorizontal: 15,
  } as ViewStyle,
  RowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.headerColor,
    padding: 10,
  } as ViewStyle,
  HeaderText: {
    fontSize: 14,
    color: colors.text,
    marginHorizontal: 6,
  } as TextStyle,
  HeaderPaymentText: {
    fontSize: 18,
    color: colors.text,
    fontFamily: fonts.medium,
    marginHorizontal: 6,
  } as TextStyle,
  SubTitle: {
    fontSize: 10,
    color: colors.text,
    marginHorizontal: 6,
  } as TextStyle,
  CommonText: {
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginHorizontal: 12,
    fontSize: 14,
  } as TextStyle,
  MoneyText: {
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginHorizontal: 12,
    fontSize: 16,
  } as TextStyle,
  CommonTitle: {
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginVertical: 24,
    marginBottom: 8,
    fontSize: 14,
  } as TextStyle,

  BottomSpace: {
    height: 160,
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
  } as ViewStyle,

  GstFreeContainer: {
    marginVertical: 24,
    width: '100%'
  } as ViewStyle,

  GstFreeSubText: {
    color: colors.palette.greyA6A,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginBottom: 4,
  } as TextStyle,

  GstFreeText: {
    color: colors.palette.blueF7,
    fontSize: 16,
    fontFamily: fonts.bold,
    marginHorizontal: 6
  } as TextStyle,

  GstAmountContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.palette.blue5,
    backgroundColor: isDark ? colors.palette.blue20 : colors.palette.blue05,
    paddingVertical: 11,
    alignItems: 'center',
    marginTop: 24
  } as ViewStyle,

  GstAmountText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 22,
    fontFamily: fonts.medium
  } as TextStyle,

  GstAmountSubText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  GstNoteContainer: {
    borderRadius: 8,
    backgroundColor: isDark ? colors.palette.yellow20 : colors.palette.yellow005,
    marginTop: 12,
    padding: 5,
    alignItems: 'center'
  } as ViewStyle,

  GstNoteText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  GstNoteSubText: {
    color: colors.palette.orange,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  // GstPopupButtonContainer: {
  //   height: 40,
  //   borderRadius: 5,
  //   flexDirection: 'row',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   backgroundColor: colors.palette.blue04,
  //   marginVertical: 10
  // } as ViewStyle,

  // GstPopupButtonText: {
  //   fontFamily: fonts.regular,
  //   color: colors.palette.white,
  //   fontSize: 16
  // } as TextStyle,
})
