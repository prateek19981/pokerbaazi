import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { BIG_BUTTON_BORDER_RADIUS, BIG_BUTTON_HEIGHT, BIG_BUTTON_WIDTH, colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

const SLIDER_WIDTH = Device.screenWidth - 40

export const styles = StyleSheet.create({
  ModalContentContainer: {
    backgroundColor: colors.modalBackgroundColor,
    borderColor: colors.modalBorderColor,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  } as ViewStyle,

  AddCashBalanceContainer: {
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
    paddingTop: 23,
    paddingBottom: 23,
    flexDirection: 'row',
  },
  AddCashContainer: {
    flex: 1,
    alignItems: 'center',
  },
  AddCashButton: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.TOP_UP
  } as ViewStyle,

  BalanceContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  BalanceValue: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 18,
    lineHeight: 21,
  } as TextStyle,

  BuyInLabelContainer: {
    flexDirection: 'row',
    width: SLIDER_WIDTH - 30,
    marginBottom: 6,
    alignSelf: 'center',
    justifyContent: 'space-between',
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
  },
  ContentContainer: {
    backgroundColor: colors.palette.transparent,
    minHeight: 150,
    alignItems: 'center',
  },
  fs17: {
    fontSize: 17,
  },
  Header: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.modalHeaderBackgroundColor,
    height: 54,
    flexDirection: 'row',
  },
  Bar: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
  },
  Ranges: {
    flexDirection: 'row',
    marginTop: 100,
    height: 30,
  },
  Slider: {
    height: 60,
    width: Device.screenWidth,
  } as ViewStyle,

  SliderContainer: {
    width: '100%',
    justifyContent: 'center',
  } as ViewStyle,

  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
  },

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginLeft: 4,
  },

  CashEmoji: {
    height: 120,
    width: 120,
  },
  TopUpButton: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    width: BIG_BUTTON_WIDTH,
    height: BIG_BUTTON_HEIGHT,
    borderRadius: BIG_BUTTON_BORDER_RADIUS,
  } as ViewStyle,

  TopUpButtonOverride: {
    flex: 1,
    marginHorizontal: 6 * Device.tableScale,
  },

  CancelButton: {
    backgroundColor: colors.palette.redAE3,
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
  },

  TopUpButtonContainer: {
    marginTop: 20,
    marginBottom: 15,
  },
  TopUpButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
  },
  PromoBalanceText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    includeFontPadding: false,
    textAlign: 'center',
    marginBottom: 50,
    marginTop: 5
  },

  TopUpInputContainer: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    paddingLeft: 12,
  } as ViewStyle,

  EditIcon: {
    position: 'absolute',
    left: 12,
  },

  TopUpInput: {
    height: 36,
    width: 130,
    color: colors.palette.yellow42,
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 22,
    padding: 0,
    includeFontPadding: false,
    alignSelf: 'center'
  },
  TopUpText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginBottom: 12,
    marginTop: 16,
    textAlign: 'center',
    includeFontPadding: false
  },
  TopUpContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  Container: {
    height: 460,
  },
  LoaderContainer: {
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  Modal: {
    backgroundColor: colors.palette.transparent,
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  AvailabilityMessageContainer: {
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  TopupErrorMessageContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    marginHorizontal: 0,
    paddingTop: 20,
  },
  AvailabilityMessage: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 21,
    marginHorizontal: 24,
  },
  TopUpButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 10,
  },
  SwipeModalWrapper: {
    justifyContent: 'flex-end',
  },
  ButtonWidth: {
    width: 160,
  },

  WaitingListInfoContainer: {
    paddingVertical: 6,
    marginTop: 4,
  } as ViewStyle,

  WaitingListInfo: {
    alignSelf: 'center',
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.palette.blueBED,
  } as TextStyle,
})
