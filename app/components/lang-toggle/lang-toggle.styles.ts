import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LangToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 16,
    alignContent: 'center',
    height: 26,
  } as ViewStyle,

  LangSwitchText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyD3 : colors.palette.greyD4D,
  } as TextStyle,

  LangSwitchLottie: {
    width: 36,
    height: 36,
    marginBottom: 12,
  } as ViewStyle,
})
