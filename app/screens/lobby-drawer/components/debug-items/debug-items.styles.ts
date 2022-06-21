import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Button: {
    flexDirection: 'row',
    marginLeft: 24,
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 45,
    overflow: 'hidden'
  } as ViewStyle,

  AppVersionLogo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  } as ImageStyle,

  MenuItemText: {
    marginLeft: 16,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

})
