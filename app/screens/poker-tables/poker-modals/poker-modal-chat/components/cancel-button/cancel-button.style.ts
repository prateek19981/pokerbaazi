import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ChatPhrasesFooterWrapper: {
    height: 63,
    justifyContent: 'flex-end',
  } as ViewStyle,

  ChatPhrasesFooterContainer: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13,
  } as ViewStyle,

  ChatPhrasesFooterText: {
    fontSize: 14,
    color: colors.palette.redAE,
    lineHeight: 20,
    fontFamily: fonts.regular,
  } as TextStyle,
})
