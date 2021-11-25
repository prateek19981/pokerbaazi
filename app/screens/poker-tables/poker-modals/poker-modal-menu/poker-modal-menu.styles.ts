import { ImageStyle, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const screenWidth = Device.screenWidth

export const styles = StyleSheet.create({

  PokerMenuModal: {
    flex: 1,
    width: screenWidth * 0.8,
    backgroundColor: colors.transparent,
    alignSelf: 'flex-start'
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.MENU
  } as ViewStyle,

  Container: {
    paddingTop: Device.insetTop ? Device.insetTop : StatusBar.currentHeight,
    height: '100%',
    backgroundColor: colors.palette.green29,
    // paddingBottom: Device.insetBottom,
  } as ViewStyle,

  Divider: {
    backgroundColor: colors.palette.greyDivider,
  } as ViewStyle,

  UserInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // paddingTop: 24,
    paddingBottom: 24,
  } as ViewStyle,

  AvatarImage: {
    width: 48,
    height: 48,
    marginLeft: 16,
    marginRight: 8,
  } as ImageStyle,

  UserDetails: {
    flexDirection: 'column',
  } as ViewStyle,

  UserNickname: {
    marginLeft: 8,
    color: colors.palette.white,
  } as ViewStyle,

  UserLevel: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  UserLevelIcon: {
    width: 34,
    height: 26,
    marginLeft: 2,
  } as ImageStyle,

  UserLevelText: {
    marginLeft: 0,
    color: colors.palette.white,
  } as TextStyle,

  ProfileArrow: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: 24,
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
    paddingLeft: 24,
    paddingTop: 16,
    paddingBottom: 16,
    alignItems: 'center',
  } as ViewStyle,

  DrawerRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 22,
    marginTop: 16,
    marginBottom: 16,
    display: 'flex',
  } as ViewStyle,

  RightRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  MenuItemText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  CashierButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.black1C,
    paddingTop: 24,
    paddingLeft: 24,
    paddingBottom: Device.insetBottom ? Device.insetBottom : 24,
  } as ViewStyle,

  CashierText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

})
