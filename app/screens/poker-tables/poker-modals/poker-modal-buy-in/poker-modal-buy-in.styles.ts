import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

export const BUY_IN_MODAL_HEIGHT = 420
const DEFINED_SPACING = 16

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.BUY_IN
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalContentContainer: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderColor: colors.palette.sideDrawerBackgroundColorV2,
    borderTopLeftRadius: DEFINED_SPACING,
    borderTopRightRadius: DEFINED_SPACING
  } as ViewStyle,

  Container: {
    padding: DEFINED_SPACING,
    paddingBottom: Device.insetBottom || DEFINED_SPACING,
    height: BUY_IN_MODAL_HEIGHT,
    justifyContent: 'center'
  } as ViewStyle,

  ContainerRestricted: {
    height: BUY_IN_MODAL_HEIGHT + 50
  },

  ModalInfoContainer: {
    flex: 1,
    justifyContent: 'space-between'
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    flex: 1,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: DEFINED_SPACING,
    textAlign: 'center'
  } as TextStyle,

  ProgressNumber: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    padding: 0,
    includeFontPadding: false
  } as TextStyle,

  BuyinParentAndButtonContainer: {
    justifyContent: 'space-between',
    flex: 1
  } as ViewStyle,

  ShowView: {
    display: 'flex'
  } as ViewStyle,

  HideView: {
    display: 'none'
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    marginTop: DEFINED_SPACING,
    justifyContent: 'space-around'
  } as ViewStyle,

  AddCashAndBuyInContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: DEFINED_SPACING
  } as ViewStyle,

  AddCashContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: DEFINED_SPACING
  } as ViewStyle,

  BalanceContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14
  } as TextStyle,

  BalanceValue: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.palette.orange
  } as TextStyle,

  AddCashButton: {
    backgroundColor: colors.palette.green0F,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: DEFINED_SPACING,
    paddingVertical: 8
  } as ViewStyle,

  InSuffFundsAddCashButton: {
    backgroundColor: colors.palette.green0F,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    alignSelf: 'center',
    paddingHorizontal: 27,
    paddingVertical: 12
  } as ViewStyle,

  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  BuyInContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    borderRadius: DEFINED_SPACING,
    padding: DEFINED_SPACING
  } as ViewStyle,

  InSufficientFundsTextContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    borderRadius: 8,
    padding: DEFINED_SPACING,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 16
  } as ViewStyle,

  BuyInTextAndInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  BuyInText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  SliderContainerStyle: {
    height: 6
  } as ViewStyle,

  ShortCutBuyInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  BuyInLabel: {
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 8,
    textAlign: 'center',
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BuyInLabelText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grayBD
  } as TextStyle,

  ErrorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  ErrorImage: {
    height: 140,
    width: 140
  } as ImageStyle,

  ErrorTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.white,
    marginTop: 40
  } as TextStyle,

  ErrorSubText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.palette.grey242,
    marginTop: 4
  } as TextStyle,

  WaitingListInfoContainer: {
    marginVertical: DEFINED_SPACING,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  WaitingListInfo: {
    alignSelf: 'center',
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.grayBD
  } as TextStyle,

  AddCashButtonText: {
    color: colors.palette.white,
    fontSize: DEFINED_SPACING,
    fontFamily: fonts.medium
  },

  MainButton: {
    backgroundColor: colors.palette.green0F,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 8
  } as ViewStyle,

  MainButtonDisabled: {
    opacity: 0.3
  } as ViewStyle,

  ShowBuyInButton: {
    opacity: 1,
    backgroundColor: colors.palette.green0F
  } as ViewStyle,

  HideBuyInButton: {
    opacity: 0.25,
    backgroundColor: colors.palette.grey71
  } as ViewStyle,

  BuyInButtonText: {
    color: colors.palette.white,
    fontSize: DEFINED_SPACING,
    fontFamily: fonts.regular,
    includeFontPadding: false
  } as TextStyle,

  BuyInInputContainer: {
    height: 36,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    borderRadius: 8,
    padding: 8
  } as ViewStyle,

  BuyInInput: {
    height: 36,
    borderRadius: 4,
    padding: 0,
    includeFontPadding: false,
    paddingHorizontal: 5
  } as TextStyle,

  BuyInInputContainerFocused: {
    borderWidth: 1,
    borderColor: colors.palette.blue100,
    justifyContent: 'flex-end'
  } as ViewStyle,

  BuyInInputText: {
    fontSize: 18,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  } as TextStyle,

  EditIcon: {
    height: DEFINED_SPACING,
    width: DEFINED_SPACING
  } as ImageStyle,

  PromoBalanceText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    includeFontPadding: false,
    textAlign: 'center',
    marginTop: 7
  } as TextStyle,

  StateRestrictNudge: {
    marginBottom: 16
  } as ViewStyle

})
