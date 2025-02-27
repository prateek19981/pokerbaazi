import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, pokerTableLightColors } from '@theme'
import { Device } from '@utils'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../../poker-tables/poker-modals/constants'

export const styles = StyleSheet.create({
  Modal: {
    alignItems: 'center'
  } as ViewStyle,

  Container: {
    backgroundColor: pokerTableLightColors.sideDrawerBackgroundColorV2,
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
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    color: pokerTableLightColors.sideDrawerHeaderTextColorV2,
    fontFamily: fonts.semibold,
    fontSize: 16,
    textAlign: 'center'
  } as TextStyle,

  InnerContainer: {
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: pokerTableLightColors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  BalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
    borderColor: pokerTableLightColors.sideDrawerSeparatorColorV2
  } as ViewStyle,

  BalanceText: {
    fontFamily: fonts.medium,
    color: pokerTableLightColors.sideDrawerSecondaryContentTextColorV2,
    fontSize: 14
  } as TextStyle,

  BalanceAmount: {
    color: pokerTableLightColors.sideDrawerContentTextColorV2,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9
  } as ViewStyle,

  InfoText: {
    color: pokerTableLightColors.sideDrawerSecondaryContentTextColorV2,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  InfoAmount: {
    color: pokerTableLightColors.sideDrawerContentTextColorV2,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoAmountBB: {
    fontSize: 10,
    fontFamily: fonts.semibold
  } as TextStyle,

  SectionTitle: {
    fontFamily: fonts.medium,
    color: pokerTableLightColors.sideDrawerContentTextColorV2,
    fontSize: 12,
    marginVertical: 10
  } as TextStyle,

  MethodContainer: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    borderColor: pokerTableLightColors.sideDrawerSeparatorColorV2,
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

  RadioButtonContainer: {
    height: 17,
    width: 17
  } as ViewStyle,

  CashImageContainer: {
    backgroundColor: pokerTableLightColors.sideDrawerSeparatorColorV2,
    height: 32,
    width: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  } as ViewStyle,

  MethodText: {
    fontFamily: fonts.medium,
    color: pokerTableLightColors.sideDrawerSecondaryContentTextColorV2,
    fontSize: 14
  } as TextStyle,

  MethodAmount: {
    marginTop: 4,
    color: pokerTableLightColors.sideDrawerContentTextColorV2,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  RadioButton: {
    color: colors.palette.blue04,
    fontSize: 17,
  } as TextStyle,

  SelectedRadioButton: {
    color: colors.palette.blue04,
    fontSize: 20
  } as TextStyle,

  TicketsContainer: {
    borderColor: pokerTableLightColors.sideDrawerSeparatorColorV2,
    borderWidth: 1,
    borderRadius: 12,
    padding: 8,
    maxHeight: 230
  } as ViewStyle,

  TicketTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: pokerTableLightColors.sideDrawerSecondaryContentTextColorV2,
    marginBottom: 4
  } as TextStyle,

  TicketItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: pokerTableLightColors.sideDrawerSeparatorColorV2,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingLeft: 4,
    paddingRight: 6,
    marginVertical: 4
  } as ViewStyle,

  TicketItemSelected: {
    borderColor: colors.palette.blue04
  } as ViewStyle,

  TicketText: {
    fontFamily: fonts.medium,
    color: pokerTableLightColors.sideDrawerContentTextColorV2,
    fontSize: 14,
    marginLeft: 7,
    flex: 0.95
  } as TextStyle,

  ButtonContainer: {
    flexDirection: 'row',
    marginTop: 10,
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
    borderColor: colors.palette.blue04,
    borderWidth: 0.8,
    marginRight: 8
  } as ViewStyle,

  RegisterButton: {
    flex: 1,
    height: 44,
    backgroundColor: colors.palette.green04,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8
  } as ViewStyle,

  buttonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  buttonTextCancel: {
    color: colors.palette.blue04
  } as TextStyle,

  BonusNotAllowedText: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 10,
    marginTop: 10,
    color: colors.palette.red06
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
