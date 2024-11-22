import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    TimerText: {
      color: colors.palette.redF27,
      fontSize: 12,
      fontFamily: fonts.semibold
    },
    Row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },
    DefaultClock: {
      width: 12,
      height: 12,
      marginRight: 3
    }
  })
