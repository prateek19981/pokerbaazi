import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  HandTagTooltipContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderColor: colors.palette.white14,
    borderWidth: 0.5,
    borderRadius: 5
  } as ViewStyle,

  HandTagToolTipText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.greyE6E
  } as TextStyle,

  HandTagButton: {
    marginRight: 8,
    height: 32,
    width: 32,
    borderRadius: 16,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderColor: colors.palette.white14,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HandTagImage: {
    height: 21,
    width: 21
  } as ImageStyle
})
