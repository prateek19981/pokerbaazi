import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

const SLIDER_WIDTH = Device.screenWidth - 40

export const styles = StyleSheet.create({

  AddCashProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 12,
    paddingLeft: 50,
    paddingRight: 30,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
  } as ViewStyle,

  BuyInHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
  } as ViewStyle,

  AddCashButton: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    borderRadius: 4,
    justifyContent: 'center',
    height: 25,
    marginTop: 7,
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
    marginLeft: 100,
  } as ViewStyle,

  AutoButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 35,
  } as ViewStyle,

  AutoButton: {
    height: 35,
    width: 115,
    borderRadius: 4,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  AutoButtonLabel: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 7,
  } as TextStyle,

  BorderColorActive: {
    borderColor: colors.palette.blue06,
  },

  BorderColorInActive: {
    borderColor: colors.palette.black24,
  },

  BGActiveColor: {
    backgroundColor: colors.palette.blue48,
  },

  BGInActiveColor: {
    backgroundColor: colors.palette.black24,
  },

  BalanceContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    includeFontPadding: false
  } as TextStyle,

  Message: {
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.palette.white,
    includeFontPadding: false,
    marginVertical: 60,
  } as TextStyle,

  BuyInLabelContainer: {
    flexDirection: 'row',
    width: SLIDER_WIDTH - 30,
    marginTop: 5,
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  } as ViewStyle,

  BuyInLabel: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    includeFontPadding: false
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
    width: 20,
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue,
    height: 20,
    width: 20,
  } as ImageStyle,

  BuyinErrorMessageContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    marginHorizontal: 0,
  },

  ShowView: {
    display: 'flex',
  } as ViewStyle,

  HideView: {
    display: 'none',
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.palette.white02,
    minHeight: 150,
  } as ViewStyle,

  ErrorBalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
  } as ViewStyle,

  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  } as ViewStyle,

  Bar: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
  } as ViewStyle,

  ProgressNumber: {
    color: colors.palette.white,
    fontSize: 20,
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    padding: 0,
    includeFontPadding: false
  } as TextStyle,

  WaitingListInfo: {
    alignSelf: 'center',
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  SliderStyle: {
    width: SLIDER_WIDTH,
  } as ViewStyle,

  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    paddingHorizontal: 5,
    paddingVertical: 0,
  },

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginLeft: 4,
  } as TextStyle,

  Chips: {
    height: 15,
    width: 15,
  },

  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 11,
  } as ViewStyle,

  ErrorButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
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
    alignSelf: 'center',
  },

  AddCashButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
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
    marginTop: 20,
    marginBottom: 15,
  } as ViewStyle,

  ShowBuyInButton: {
    opacity: 1,
    backgroundColor: colors.palette.green04,
  } as ViewStyle,

  HideBuyInButton: {
    opacity: 0.25,
    backgroundColor: colors.palette.grey71,
  } as ViewStyle,

  ErrorButton: {
    height: 41,
    width: 176,
    backgroundColor: colors.palette.blue4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  BuyInButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,

  BuyInInput: {
    height: 35,
    width: 130,
    backgroundColor: colors.palette.black15,
    color: colors.palette.yellow42,
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 22,
    padding: 0,
    includeFontPadding: false,
    alignSelf: 'center'
  } as TextStyle,

  BuyInText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginBottom: 8,
    marginTop: 16,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

  // BuyInContainer: {
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    height: 420,
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.BUY_IN
  } as ViewStyle,

  FS17: {
    fontSize: 17,
  } as TextStyle,

  InfoIcon: {
    position: 'absolute',
    top: -22,
    right: -2,
  } as ViewStyle,

  LoaderContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  ErrorMessageContainer: {
    display: 'none',
    flex: 1,
    justifyContent: 'space-evenly',
    paddingHorizontal: 20,
    alignItems: 'center'
  } as ViewStyle,

  Slider: {
    height: 60,
    width: Device.screenWidth,
  } as ViewStyle,

  H40: {
    height: 40
  }

})
