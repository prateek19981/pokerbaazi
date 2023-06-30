import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  ErrorDetail: {
    fontSize: 24,
    color: colors.palette.white,
    fontFamily: fonts.bold
  },
  ErrorContainer: {
    marginTop: 60
  }
})
