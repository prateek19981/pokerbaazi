import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    TimerText: {
      fontSize: 10,
      fontFamily: fonts.bold
    },
    OrangeText: {
      color: colors.palette.redF27
    },
    RedText: {
      color: colors.palette.redD5
    }
  })
