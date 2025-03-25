import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

export const TOP_UP_MODAL_HEIGHT = 420
const DEFINED_SPACING = 16

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: Z_INDEX_MODALS.TOP_UP
  } as ViewStyle,

  SwipeModalWrapper: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalContentContainer: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderColor: colors.sideDrawerBackgroundColorV2,
    borderTopLeftRadius: DEFINED_SPACING,
    borderTopRightRadius: DEFINED_SPACING
  } as ViewStyle,

  Container: {
    padding: DEFINED_SPACING,
    paddingBottom: Device.insetBottom || DEFINED_SPACING,
    height: TOP_UP_MODAL_HEIGHT,
    justifyContent: 'center'
  } as ViewStyle,

  ContainerRestricted: {
    height: TOP_UP_MODAL_HEIGHT + 50
  },

  ModalInfoContainer: {
    justifyContent: 'space-between',
    flex: 1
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

  TopUpParentAndButtonContainer: {
    justifyContent: 'space-around',
    flex: 1
  } as ViewStyle,

  TopUpParentContainer: {
    justifyContent: 'space-around',
    flex: 1,
    marginVertical: DEFINED_SPACING
  } as ViewStyle,

  TopUpActionsContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: DEFINED_SPACING
  } as ViewStyle,

  AddCashBalanceContainer: {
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

  AddCashButton: {
    backgroundColor: colors.palette.green0F,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: DEFINED_SPACING,
    paddingVertical: 8
  } as ViewStyle,

  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  ContentContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    borderRadius: DEFINED_SPACING,
    padding: DEFINED_SPACING
  } as ViewStyle,

  TopUpTextAndInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  TopUpText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  TopUpInputContainer: {
    height: 36,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    borderRadius: 8,
    padding: 8
  } as ViewStyle,

  TopUpInputContainerFocused: {
    borderWidth: 1,
    borderColor: colors.palette.blue100,
    justifyContent: 'flex-end'
  } as ViewStyle,

  TopUpInput: {
    height: 36,
    borderRadius: 4,
    padding: 0,
    includeFontPadding: false,
    paddingHorizontal: 5
  } as ViewStyle,

  TopUpInputText: {
    fontSize: 18,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  } as TextStyle,

  EditIcon: {
    height: DEFINED_SPACING,
    width: DEFINED_SPACING
  } as ImageStyle,

  SliderContainerStyle: {
    height: 6
  } as ViewStyle,

  BalanceValue: {
    color: colors.palette.orange,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 14
  } as TextStyle,

  TopUpLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  BuyInLabel: {
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 8,
    minWidth: 100,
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

  WaitingListInfoContainer: {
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

  TopUpButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    includeFontPadding: false
  } as TextStyle,

  ErrorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    gap: DEFINED_SPACING * 2.5
  } as ViewStyle,

  ErrorTextContainer: {
    gap: 8
  } as ViewStyle,

  ErrorTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.white
  } as TextStyle,

  ErrorSubTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.palette.grey242
  } as TextStyle,

  ErrorImage: {
    height: 140,
    width: 140
  } as ImageStyle,

  TopUpButton: {
    backgroundColor: colors.palette.green0F,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 8
  } as ViewStyle,

  OverrideButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16
  } as ViewStyle,

  OverrideButton: {
    flex: 1,
    width: 156,
    height: 40
  } as ViewStyle,

  CancelButton: {
    backgroundColor: colors.palette.redAE3
  } as ViewStyle,

  PromoBalanceText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    includeFontPadding: false,
    textAlign: 'center',
    marginTop: 5
  } as TextStyle,

  StateRestrictNudge: {
    marginBottom: 16
  } as ViewStyle
})
