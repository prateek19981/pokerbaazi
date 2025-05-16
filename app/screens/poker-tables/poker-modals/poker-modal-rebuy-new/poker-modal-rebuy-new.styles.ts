import { colors, fonts, pokerTableLightColors } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.REBUY,
    alignItems: 'center'
  } as ViewStyle,

  Container: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: Device.insetBottom || 14
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Header: {
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  Title: {
    color: colors.sideDrawerHeaderTextColorV2,
    fontFamily: fonts.semibold,
    fontSize: 16,
    textAlign: 'center'
  } as TextStyle,

  ProgressContainer: {
    position: 'absolute',
    right: 20,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ProgressNumberContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ProgressNumber: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.sideDrawerHeaderTextColorV2
  } as TextStyle,

  BalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
    borderColor: colors.sideDrawerSeparatorColorV2
  } as ViewStyle,

  InnerContainer: {
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  BalanceText: {
    fontFamily: fonts.medium,
    color: colors.sideDrawerSecondaryContentTextColorV2,
    fontSize: 14
  } as TextStyle,

  BalanceAmount: {
    color: colors.palette.yellow533,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9
  } as ViewStyle,

  InfoText: {
    color: colors.sideDrawerSecondaryContentTextColorV2,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  InfoAmount: {
    color: colors.sideDrawerContentTextColorV2,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoAmountBB: {
    fontSize: 10,
    fontFamily: fonts.semibold
  } as TextStyle,

  SectionTitle: {
    fontFamily: fonts.medium,
    color: colors.sideDrawerContentTextColorV2,
    fontSize: 12,
    marginVertical: 10
  } as TextStyle,

  MethodContainer: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    borderColor: colors.sideDrawerSeparatorColorV2,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center'
  } as ViewStyle,

  CashImage: {
    height: 22,
    width: 22
  } as ImageStyle,

  CashMethodContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  CashImageContainer: {
    backgroundColor: colors.palette.grey744,
    height: 32,
    width: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  } as ViewStyle,

  MethodText: {
    fontFamily: fonts.medium,
    color: colors.sideDrawerSecondaryContentTextColorV2,
    fontSize: 14,
    lineHeight: 14
  } as TextStyle,

  MethodAmount: {
    marginTop: 4,
    color: colors.sideDrawerContentTextColorV2,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  TicketsContainer: {
    borderColor: colors.sideDrawerSeparatorColorV2,
    borderWidth: 1,
    borderRadius: 12,
    padding: 8,
    maxHeight: 230
  } as ViewStyle,

  TicketTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.sideDrawerSecondaryContentTextColorV2,
    marginBottom: 4
  } as TextStyle,

  TicketItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: colors.sideDrawerSeparatorColorV2,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingLeft: 4,
    paddingRight: 6,
    marginVertical: 4
  } as ViewStyle,

  TicketItemSelected: {
    borderColor: colors.palette.white,
    zIndex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  TicketText: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'left',
    marginLeft: 7,
    flex: 0.95
  } as TextStyle,

  RadioButton: {
    color: colors.palette.grey999,
    fontSize: 18
  } as TextStyle,

  SelectedRadioButton: {
    color: colors.text,
    fontSize: 18
  } as TextStyle,

  ButtonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  CancelButton: {
    flex: 1,
    height: 44,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white004,
    borderColor: colors.palette.white20,
    borderWidth: 0.8,
    marginRight: 8
  } as ViewStyle,

  RebuyButton: {
    flex: 1,
    height: 44,
    backgroundColor: colors.palette.green04,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    letterSpacing: 0.07,
    lineHeight: 20
  } as TextStyle,

  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  } as ViewStyle,
  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4
  } as TextStyle,
  ToolTipIcon: {
    marginTop: Device.isAndroid ? 3 : 0,
    padding: 4,
    marginLeft: 4
  },
  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8,
    height: 'auto',
    width: 300,
    position: 'relative',
    bottom: 100,
    left: 50
  } as ViewStyle
})
