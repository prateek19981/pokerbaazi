import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { colors, createStyleSheet, fonts } from '@theme'

export const MenuItemColor = colors.palette.greyC37

export const makeStyles = createStyleSheet((colors, _isDark) => ({

  ScrollContentContainer: {
    marginHorizontal: 16
  } as ViewStyle,

  MenuItemsContainer: {
    marginTop: 8
  } as ViewStyle,

  MenuItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
    marginLeft: 8,
    flex: 1
  } as ViewStyle,

  MenuIconContainer: {
    width: 25,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MenuLabelContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  MenuLabel: {
    marginLeft: 14,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: MenuItemColor
  } as TextStyle,

  MenuImage: {
    height: 24,
    width: 24
  } as ImageStyle,

  MenuIcon: {
    color: colors.inverseBlackWhiteColor,
    height: 20,
    width: 20
  } as ViewStyle,

  MenuItemCountContainer: {
    marginLeft: 4,
    borderRadius: 10,
    backgroundColor: colors.palette.redD5,
    padding: 2,
    minWidth: 16,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  MenuItemCount: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.bold
  } as TextStyle,

  NewTagLottie: {
    width: 44,
    height: 44
  }

}))
