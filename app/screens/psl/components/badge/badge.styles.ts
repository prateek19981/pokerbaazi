import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  TimelineBage: {
    borderRadius: 20,
    height: 17,
    alignItems: 'flex-start',
    justifyContent: 'center',
    alignSelf: 'flex-start'
  } as ViewStyle,

  TimelineBageText: {
    fontSize: 10,
    fontFamily: fonts.semibold,
    lineHeight: 12,
    paddingHorizontal: 10
  } as TextStyle
})
