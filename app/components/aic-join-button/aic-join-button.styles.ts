import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  JoinButton: {
    marginHorizontal: 16,
    backgroundColor: colors.palette.yellowB5,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46
  } as ViewStyle,
  JoinText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.white
  } as TextStyle
})
