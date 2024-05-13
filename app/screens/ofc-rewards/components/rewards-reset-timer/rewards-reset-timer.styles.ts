import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { ImageStyle } from 'app/components/custom-fast-image'

export const makeStyles = (colors: any, timerExpired: boolean) =>
  StyleSheet.create({
    TimerContainer: {
      flexDirection: 'row',
      paddingVertical: 4,
      backgroundColor: timerExpired ? colors.palette.redFBE : colors.palette.greyE5E,
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    TimerContent: {
      marginStart: 4,
      color: timerExpired ? colors.palette.redD5 : colors.palette.grey373,
      fontSize: timerExpired ? 11 : 9,
      letterSpacing: 0.036,
      fontFamily: fonts.regular,
    } as TextStyle,
    TimerText: {
      marginStart: 4,
      color: timerExpired ? colors.palette.redD5 : colors.palette.grey373,
      fontSize: timerExpired ? 11 : 9,
      letterSpacing: 0.036,
      fontFamily: fonts.bold,
      minWidth: 64,
    } as TextStyle,
    TimerImage: {
      width: 16,
      height: 16,
    } as ImageStyle
  })
