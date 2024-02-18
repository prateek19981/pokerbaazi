import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  AnimatedSplashAmountContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  AnimatedSplashAmountTextContainer: {
    overflow: 'hidden',
    backgroundColor: colors.palette.black16,
    marginRight: 3,
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
  } as ViewStyle,

  AnimatedItemContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  AnimatedSplashAmountText: {
    color: colors.palette.yellowF7,
    fontFamily: fonts.bold,
  } as TextStyle,

})
