import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    TimerText: {
      color: colors.palette.redF27,
      fontSize: 12,
      fontFamily: fonts.semibold
    }
  })
