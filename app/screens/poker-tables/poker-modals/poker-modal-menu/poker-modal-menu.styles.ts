import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH, POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  PokerMenuModal: {
    flex: 1,
    width: MODAL_WIDTH,
    backgroundColor: colors.transparent,
    alignSelf: 'flex-start'
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.MENU
  } as ViewStyle,

  Container: {
    height: '100%',
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  Divider: {
    backgroundColor: colors.palette.grey69,
    opacity: 0.3
  } as ViewStyle,

  UserInfoContainer: {
    flexDirection: 'row',
    paddingTop: Device.statusBarHeight,
    height: 60 + Device.statusBarHeight,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    paddingBottom: 20
  } as ViewStyle,

  AvatarImage: {
    width: 44,
    height: 44,
    marginLeft: 16,
    marginRight: 8
  } as ImageStyle,

  UserDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  UserNickname: {
    marginLeft: 8,
    color: colors.palette.white,
    fontFamily: fonts.regular
  } as ViewStyle,

  UserLevel: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserLevelIcon: {
    width: 34,
    height: 26,
    marginLeft: 2
  } as ImageStyle,

  UserLevelText: {
    marginLeft: 0,
    color: colors.palette.white
  } as TextStyle,

  MenuOptionsContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    borderRadius: 12,
    alignSelf: 'center',
    marginBottom: 16,
    minWidth: 280
  } as ViewStyle,

  OfcMenuOptionsContainer: {
    backgroundColor: colors.palette.grey1F2D
  } as ViewStyle,

  PowerUpContainer: {
    padding: 16,
    minWidth: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  } as ViewStyle,

  PowerUpInfoContainer: {
    gap: 8
  } as ViewStyle,

  PowerUpHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  AICIcon: {
    width: 40,
    height: 40,
    marginLeft: -10
  } as ImageStyle,

  PowerUpPopUpHeader: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  PowerUpInfo: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center'
  } as ViewStyle,

  PowerUpInfoText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.palette.white
  } as TextStyle,

  PowerUpBars: {
    flexDirection: 'row',
    gap: 4,
    flex: 1,
    overflow: 'hidden'
  } as ViewStyle,

  PowerUpBar: {
    width: 4,
    height: 12,
    borderRadius: 4,
    backgroundColor: colors.palette.grey808
  } as ViewStyle,

  ActivePowerUpBar: {
    backgroundColor: colors.palette.orangeE5B
  } as ViewStyle,

  PowerUpActionContainer: {
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 11,
    borderWidth: 0.5,
    borderColor: colors.palette.goldCA9,
    backgroundColor: colors.palette.grey110,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  } as ViewStyle,

  RemainingTimeActionContainer: {
    borderRadius: 6,
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderWidth: 0.5,
    borderColor: colors.palette.goldCA9,
    backgroundColor: colors.palette.grey110,
    alignItems: 'center',
    minWidth: 80
  } as ViewStyle,

  ActivateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  } as ViewStyle,

  PowerUpIcon: {
    height: 16,
    width: 16
  } as ImageStyle,

  ActivateText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  DeactivateText: {
    color: colors.palette.white48
  } as TextStyle,

  RemainingText: {
    color: colors.palette.whiteE6F,
    fontFamily: fonts.regular,
    fontSize: 8
  } as TextStyle,

  RemainingTimeBlock: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center'
  } as ViewStyle,

  RemainingTime: {
    color: colors.palette.orangeE5B,
    fontFamily: fonts.bold,
    fontSize: 10
  } as TextStyle,

  PowerUpContainerBackground: {
    right: 0,
    height: 100,
    width: 200,
    position: 'absolute',
    zIndex: -1
  } as ImageStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  BottomSheetContainerStyle: {
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL
  } as ViewStyle,

  ParentContainer: {
    flex: 1
  } as ViewStyle,

  AICInfoPopupBackground: {
    height: 140,
    width: 140,
    right: 0,
    top: -14,
    position: 'absolute'
  } as ImageStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    gap: 8
  } as ViewStyle,

  PowerUpHeader: {
    textAlign: 'center',
    color: colors.sideDrawerHeaderTextColorV2,
    fontSize: 18,
    fontFamily: fonts.semibold
  } as TextStyle,

  PowerUpInfoIcon: {
    height: 16,
    width: 16
  } as ImageStyle,

  PopUpContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    gap: 8
  } as ViewStyle,

  PowerUpSubHeader: {
    color: colors.sideDrawerHeaderTextColorV2,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium
  } as TextStyle,

  PowerUpDescription: {
    color: colors.noteTextColor,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  Buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginVertical: 4
  } as ViewStyle,

  ConfirmButton: {
    borderRadius: 8,
    backgroundColor: colors.palette.black1A1,
    paddingVertical: 8,
    width: 156,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Proceed: {
    backgroundColor: colors.palette.green0F
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    lineHeight: 24,
    color: colors.palette.greyE9E,
    fontFamily: fonts.medium
  } as TextStyle,

  ProfileArrow: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: 24
  } as ViewStyle,

  CheckBoxImage: {
    tintColor: colors.palette.grey57,
    height: 20,
    width: 20,
    marginRight: 24
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue01,
    height: 20,
    width: 20,
    marginRight: 24
  } as ImageStyle,

  Button: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingLeft: 24,
    minWidth: '90%',
    alignItems: 'center'
  } as ViewStyle,

  DrawerRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 24,
    paddingVertical: 16,
    minWidth: '90%'
  } as ViewStyle,

  RightRowContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  InfoIconContainer: {
    marginLeft: 6
  } as ViewStyle,

  InfoIconContainerHitSlop: {
    right: 10,
    bottom: 10,
    top: 10
  },

  MenuItemText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  CashierButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    paddingTop: 20,
    paddingLeft: 24,
    paddingBottom: Device.insetBottom || 20
  } as ViewStyle,

  CashierWalletIcon: {
    width: 24,
    height: 24,
    marginTop: -2
  },

  CashierText: {
    marginLeft: 17,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  AddCashButton: {
    borderRadius: 40,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    backgroundColor: colors.palette.transparent,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginRight: 5,
    paddingHorizontal: 5,
    width: 100,
    height: 36
  } as ViewStyle,

  AmountText: {
    marginLeft: 6,
    color: colors.palette.white,
    alignItems: 'center',
    textAlign: 'center',
    fontSize: 16
  } as TextStyle,

  AddCashText: {
    marginLeft: 4,
    color: colors.palette.white,
    marginRight: 2,
    fontSize: 13,
    fontFamily: fonts.regular
  } as TextStyle,

  AddIconWrapper: {
    height: 20,
    width: 20,
    borderRadius: 10,
    backgroundColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HowToPlayTile: {
    marginTop: 12
  } as ViewStyle,

  RemoveChipsImage: {
    marginLeft: 2,
    width: 20,
    height: 20
  } as ImageStyle,

  ChipsOffloadIconContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TopUpArrow: {
    position: 'absolute',
    top: 17,
    right: -2
  }
})
