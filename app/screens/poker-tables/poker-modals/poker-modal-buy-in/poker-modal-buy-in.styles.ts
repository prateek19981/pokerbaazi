import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

const SLIDER_WIDTH = Device.screenWidth - 40

export const styles = StyleSheet.create({
  AddCashProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingLeft: 30,
    paddingRight: 30,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1
  } as ViewStyle,

  BuyInHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1
  } as ViewStyle,

  AddCashButton: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8
  } as ViewStyle,

  AddCashButtonError: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    alignSelf: 'flex-end',
    borderRadius: 4,
    justifyContent: 'center',
    height: 25,
    width: 85,
    marginTop: 0,
    marginLeft: 100
  } as ViewStyle,

  AutoButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 35
  } as ViewStyle,

  AutoButton: {
    height: 35,
    width: 115,
    borderRadius: 4,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  AutoButtonLabel: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 7
  } as TextStyle,

  BorderColorActive: {
    borderColor: colors.palette.blue06
  },

  BorderColorInActive: {
    borderColor: colors.palette.black24
  },

  BGActiveColor: {
    backgroundColor: colors.palette.blue48
  },

  BGInActiveColor: {
    backgroundColor: colors.palette.black24
  },

  BalanceContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },

  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14
  } as TextStyle,

  BalanceValue: {
    fontFamily: fonts.medium,
    fontSize: 18
  } as TextStyle,

  Message: {
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.palette.white,
    includeFontPadding: false,
    marginVertical: 60
  } as TextStyle,

  BuyInLabelContainer: {
    flexDirection: 'row',
    width: SLIDER_WIDTH - 30,
    marginBottom: 6,
    alignSelf: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  BuyInLabel: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    backgroundColor: colors.modalHeaderBackgroundColor,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
    minWidth: 80,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: colors.palette.blue2AT
  } as TextStyle,

  PromoBalanceText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    includeFontPadding: false,
    textAlign: 'center',
    marginBottom: 55
  } as TextStyle,

  CheckBoxImage: {
    height: 20,
    width: 20
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue,
    height: 20,
    width: 20
  } as ImageStyle,

  BuyinErrorMessageContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    marginHorizontal: 0
  },

  ShowView: {
    display: 'flex'
  } as ViewStyle,

  HideView: {
    display: 'none'
  } as ViewStyle,

  ContentContainer: {
    minHeight: 150
  } as ViewStyle,

  ErrorBalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1
  } as ViewStyle,

  Header: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.modalHeaderBackgroundColor,
    height: 54,
    flexDirection: 'row'
  } as ViewStyle,

  H40: {
    position: 'absolute',
    right: 32,
    height: 36
  } as ViewStyle,

  ProgressNumber: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    padding: 0,
    includeFontPadding: false
  } as TextStyle,

  WaitingListInfoContainer: {
    paddingVertical: 6,
    marginTop: 4
  } as ViewStyle,

  WaitingListInfo: {
    alignSelf: 'center',
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.palette.blueBED
  } as TextStyle,

  SliderStyle: {
    width: SLIDER_WIDTH
  } as ViewStyle,

  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12
  },

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 15,
    textAlign: 'center'
  } as TextStyle,

  Chips: {
    height: 15,
    width: 15
  },

  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 11
  } as ViewStyle,

  ErrorButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20
  },

  AddCashErrorButton: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    width: 150,
    backgroundColor: colors.palette.green04,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 4
  },

  CloseErrorButton: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    width: 150,
    backgroundColor: colors.palette.green04,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    alignSelf: 'center'
  },

  AddCashButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular
  },

  AddCashButtonContainer: {
    alignItems: 'center'
  },

  BuyInButton: {
    backgroundColor: colors.palette.green04,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 16,
    marginBottom: 15
  } as ViewStyle,

  ShowBuyInButton: {
    opacity: 1,
    backgroundColor: colors.palette.green04
  } as ViewStyle,

  HideBuyInButton: {
    opacity: 0.25,
    backgroundColor: colors.palette.grey71
  } as ViewStyle,

  ErrorButton: {
    height: 41,
    width: 176,
    backgroundColor: colors.palette.blue4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BuyInButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

  BuyInInputContainer: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    paddingLeft: 12
  } as ViewStyle,

  EditIcon: {
    position: 'absolute',
    left: 12
  },

  BuyInInput: {
    height: 36,
    width: 130,
    color: colors.palette.yellow42,
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 22,
    padding: 0,
    includeFontPadding: false,
    alignSelf: 'center'
  } as TextStyle,

  BuyInText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginBottom: 12,
    marginTop: 16,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

  // BuyInContainer: {
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // } as ViewStyle,

  ModalContentContainer: {
    backgroundColor: colors.modalBackgroundColor,
    borderColor: colors.modalBorderColor,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50
  } as ViewStyle,

  Container: {
    height: 440
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.BUY_IN
  } as ViewStyle,

  FS17: {
    fontSize: 17
  } as TextStyle,

  InfoIcon: {
    position: 'absolute',
    top: -22,
    right: -2
  } as ViewStyle,

  LoaderContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  Slider: {
    height: 60,
    width: Device.screenWidth
  } as ViewStyle,

  SliderContainerStyle: {
    height: 6 * Device.tableScale
  } as ViewStyle,

  ShortCutBuyInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  ShortCutBuyInLabelContainer: {
    borderRadius: 8 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    paddingVertical: 6 * Device.tableScale,
    minWidth: 100 * Device.tableScale,
    textAlign: 'center',
    backgroundColor: colors.modalBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle

})
