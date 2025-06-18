import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { BIG_BUTTON_BORDER_RADIUS, BIG_BUTTON_HEIGHT, BIG_BUTTON_WIDTH, colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view-ofc.config'
import { POPUP_WIDTH } from '../../../poker-modals/constants'

const SLIDER_WIDTH = Device.screenWidth - 40
const OFC_GAME_TYPE_HEIGHT = 80
const OFC_GAME_TYPE_WIDTH = OFC_GAME_TYPE_HEIGHT * (132 / 60)

const CLOSE_BUTTON_SIZE = 54

export const styles = StyleSheet.create({
  AddCashProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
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
    marginVertical: 20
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
    paddingVertical: 10,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
    marginTop: OFC_GAME_TYPE_HEIGHT / 2.6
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

  ProgressNumberContainer: {} as ViewStyle,

  ProgressNumber: {
    color: colors.palette.green11B,
    fontSize: 16,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  ProgressNumberLabel: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.medium,
    textAlign: 'center'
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
    fontFamily: fonts.medium,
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
    marginHorizontal: 20
  },

  AddCashErrorButton: {
    backgroundColor: colors.palette.green04,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: 15
  },

  CloseErrorButton: {
    backgroundColor: colors.palette.green04,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: 15
  },

  AddCashButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
    includeFontPadding: false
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
    marginTop: 30,
    marginBottom: 15,
    width: BIG_BUTTON_WIDTH,
    height: BIG_BUTTON_HEIGHT,
    borderRadius: BIG_BUTTON_BORDER_RADIUS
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
    fontFamily: fonts.medium,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

  BuyInInput: {
    // color: colors.palette.yellowE3,
    fontSize: 18,
    fontFamily: fonts.semibold
  } as TextStyle,

  BuyInInputContainer: {
    borderWidth: 1,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.modalHeaderBackgroundColor,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 10
  } as ViewStyle,

  EditIcon: {
    position: 'absolute',
    left: 12
  },

  BuyInText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginBottom: 12,
    marginTop: 20,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

  ModalContentContainer: {
    backgroundColor: colors.palette.black181F,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.palette.grey2F3,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    width: POPUP_WIDTH,
    overflow: 'visible'
  } as ViewStyle,

  Container: {
    height: 340
  } as ViewStyle,

  ContainerWithNudge: {
    height: 400
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
    overflow: 'visible'
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.BUY_IN,
    overflow: 'visible'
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

  ErrorMessageContainer: {
    display: 'none',
    flex: 1,
    justifyContent: 'space-evenly',
    paddingHorizontal: 20,
    alignItems: 'center'
  } as ViewStyle,

  Slider: {
    height: 60,
    width: Device.screenWidth
  } as ViewStyle,

  AutoReadyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 35,
    backgroundColor: colors.modalHeaderBackgroundColor,
    borderWidth: 1,
    borderColor: colors.palette.blue48,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 5
  } as ViewStyle,

  AutoReadyContainerChecked: {
    borderColor: colors.palette.green11B
  } as ViewStyle,

  AutoReadyText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 5
  } as TextStyle,

  PokerBreakContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    alignSelf: 'center',
    marginTop: 30,
    backgroundColor: colors.palette.navyblue100
  } as ViewStyle,
  PokerBreakTagline: {
    color: colors.palette.white,
    fontSize: 18,
    marginVertical: 5,
    marginTop: 15
  } as TextStyle,

  GamePlayDisabledTagline: {
    marginTop: 15,
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,
  PokerBreakTime: {
    color: colors.palette.redF27,
    fontFamily: fonts.medium,
    fontSize: 16,
    marginVertical: 5
  } as TextStyle,

  ErrorEmoji: {
    height: 130,
    width: 130,
    alignSelf: 'center'
  } as ImageStyle,

  M35: {
    marginTop: 35
  } as ImageStyle,

  OFCGameTypeImage: {
    width: OFC_GAME_TYPE_WIDTH,
    marginLeft: (POPUP_WIDTH - OFC_GAME_TYPE_WIDTH) / 2 - 10,
    height: OFC_GAME_TYPE_HEIGHT,
    position: 'absolute',
    top: -(OFC_GAME_TYPE_HEIGHT / 2),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  OFCGameTypeShadow: {
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 10
    },
    shadowOpacity: Device.isIOS ? 0.3 : 0,
    shadowRadius: Device.isIOS ? 8 : 0
  } as ViewStyle,

  PointsImage: {
    marginLeft: 16,
    width: 16,
    height: 16,
    marginRight: 4
  },

  PointsValue: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 0
  } as TextStyle,

  CrossButton: {
    position: 'absolute',
    top: -(OFC_GAME_TYPE_HEIGHT / 2) - CLOSE_BUTTON_SIZE - 10,
    marginLeft: (POPUP_WIDTH - CLOSE_BUTTON_SIZE) / 2,
    width: CLOSE_BUTTON_SIZE,
    height: CLOSE_BUTTON_SIZE,
    borderRadius: CLOSE_BUTTON_SIZE / 2,
    backgroundColor: colors.palette.black50,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1
  },
  StateRestrictNudge: {
    marginTop: 10
  },
  NudgeContainer: {
    marginHorizontal: 10
  }
})
