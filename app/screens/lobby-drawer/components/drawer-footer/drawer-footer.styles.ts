import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
import { MenuItemColor } from '../drawer-menu-items/drawer-menu-items.styles'

export const makeStyles = createStyleSheet((colors, isDark) => ({

  FooterContainer: {
    paddingBottom: Device.insetBottom || 10
  } as ViewStyle,

  Divider: {
    width: '100%',
    backgroundColor: colors.palette.black10,
    height: 1
  } as ViewStyle,

  BottomFooter: {
    marginTop: isDark ? 4 : 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16
  } as ViewStyle,

  FooterItemContainer: {
    borderRadius: 8,
    height: 70,
    paddingHorizontal: 16,
    justifyContent: 'center'
  } as ViewStyle,

  HelpContainer: {
  } as ViewStyle,

  AppVersionContainer: {
  } as ViewStyle,

  IconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  IconInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  MenuIconColor: {
    fontSize: 24,
    color: MenuItemColor
  } as TextStyle,

  MenuIconColorLogo: {
    color: Device.isIOS ? MenuItemColor : colors.palette.green337
  } as TextStyle,

  FooterItemText: {
    marginTop: 8,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: MenuItemColor
  } as TextStyle,

  FooterItemTextVersion: {
    fontSize: 13,
    fontFamily: fonts.semibold
  } as TextStyle,

  HelpArrow: {
    marginLeft: 8,
    color: colors.inverseBlackWhiteColor
  } as ViewStyle,

  AppVersionLogo: {
    marginLeft: 6,
    width: 18,
    height: 18
  } as ImageStyle

}))
