import { Platform, StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Title: {
    fontSize: 16,
    color: colors.palette.greyDAE,
    fontFamily: fonts.medium
  },
  SubTitle: {
    marginVertical: 2,
    fontSize: 34,
    fontFamily: fonts.bold,
    color: colors.palette.grey577,
  },
})
