import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ChatPhrasesFooterWrapper: {
    height: 63,
    justifyContent: 'flex-end',
  } as ViewStyle,

  ChatPhrasesFooterContainer: {
    backgroundColor: colors.modalContentBackgroundColorV2,
    borderWidth: 1,
    borderColor: colors.modalBorderColorV2,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13,
  } as ViewStyle,

  ChatPhrasesFooterText: {
    fontSize: 14,
    color: colors.palette.redAE,
    fontFamily: fonts.semibold,
  } as TextStyle,
})
