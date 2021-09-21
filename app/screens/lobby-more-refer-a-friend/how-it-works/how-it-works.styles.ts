import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  HowItWorksContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  NoImageContainer: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  NoImageText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    marginTop: 50,
  } as TextStyle,
})
