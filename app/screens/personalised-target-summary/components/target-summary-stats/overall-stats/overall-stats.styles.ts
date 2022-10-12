import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    marginBottom: 32,
    flexDirection: 'row',
    minHeight: 43,
    justifyContent: 'space-around',
  } as ViewStyle,

  DisplayAmount: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  StatContainer: {
    flexDirection: 'row',
    marginTop: 6,
    justifyContent: 'center',
  } as ViewStyle,

  StatTitle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey050,
    textAlign: 'center',
  } as TextStyle,

  InfoIcon: {
    marginLeft: 5,
  } as ViewStyle,
})
