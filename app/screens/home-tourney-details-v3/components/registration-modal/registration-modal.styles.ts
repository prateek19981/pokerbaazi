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

  MethodContainerSelected: {
    borderColor: colors.palette.blue04,
    zIndex: 1,
    backgroundColor: colors.palette.blueF4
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
    fontSize: 17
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
    borderColor: colors.palette.blue04,
    zIndex: 1,
    backgroundColor: colors.palette.blueF4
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

  TourneyDescriptionContainer: {
    width: '100%'
  } as ViewStyle,

  TourneyNameText: {
    flex: 1,
    color: colors.palette.black00,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  TourneyDescriptionText: {
    marginTop: 8,
    color: colors.palette.grey4D5,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  buyinRightContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  originalAmount: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blackdull2,
    marginRight: 4,
    textDecorationLine: 'line-through'
  } as TextStyle,

  MemberIcon: {
    width: 24,
    height: 24,
    alignSelf: 'center'
  } as ImageStyle,

  BuyInPriceContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    position: 'relative',
    borderRadius: 4,
    borderWidth: 0.2,
    borderColor: colors.palette.blackdull,
    paddingHorizontal: 10,
    marginBottom: 5
  } as ImageStyle,

  DiscountChipImage: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 90,
    height: '100%'
  } as ImageStyle,

  MessageContainer: {
    backgroundColor: colors.palette.redFFF,
    padding: 8,
    borderWidth: 0.4,
    borderColor: colors.palette.black10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1
  } as ViewStyle,

  MessageInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
    gap: 5
  } as ViewStyle,

  MessageText: {
    color: colors.palette.orangeB01,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  MessageSeparator: {
    height: 0.4,
    backgroundColor: colors.palette.black10,
    width: '100%',
    marginVertical: 10
  } as ViewStyle,

  MessagePriceContainer: {
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5
  } as ViewStyle,

  MessagePriceLabel: {
    color: colors.palette.grey373,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  DiscountPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5
  } as ViewStyle,

  UpdateMessageContainer: {
    backgroundColor: colors.palette.successLight,
    paddingTop: 18,
    paddingBottom: 10,
    borderWidth: 0.4,
    borderColor: colors.palette.black10,
    borderBottomRightRadius: 12,
    borderBottomLeftRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -10,
    marginBottom: 10
  } as ViewStyle,

  UpdateMessageText: {
    color: colors.palette.green04,
    fontSize: 12,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  AlertContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderBottomRightRadius: 4,
    borderBottomLeftRadius: 4,
    borderTopColor: colors.palette.transparent,
    borderBottomColor: colors.palette.black10,
    borderLeftColor: colors.palette.black10,
    borderRightColor: colors.palette.black10,
    gap: 7,
    marginTop: -8,
    marginBottom: 10,
    paddingHorizontal: 5,
    paddingVertical: 6
  },
  SuccessAlert: {
    backgroundColor: colors.palette.successLight
  } as ViewStyle,

  ErrorAlert: {
    flexWrap: 'wrap'
  } as ViewStyle,

  WarningContainer: {
    maxWidth: '10%'
  },
  WarnMsgContainer: {
    maxWidth: '90%'
  },
  AlertText: {
    fontSize: 12,
    color: colors.palette.grey909
  } as TextStyle,

  WarningSign: {
    height: 16,
    width: 16
  } as ImageStyle
})
