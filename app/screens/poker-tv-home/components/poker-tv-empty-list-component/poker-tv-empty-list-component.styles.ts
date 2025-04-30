import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 18,
    color: colors.palette.white,
    fontFamily: fonts.bold
  },
  ErrorContainer: {
    alignSelf: 'center'
  },
  ErrorInfo: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.grayBD
  }
})
